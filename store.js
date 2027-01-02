/* Owen英语私厨 · 学习记录与复习（原生普通脚本，非 ES 模块）
 * 暴露 window.Study = { ... }，全部 API 均为同步函数。
 *
 * 存储：localStorage 首次读取兼容旧版存档及旧字段 lesson。
 *      读取失败、数据损坏、写入失败（隐私模式 / 配额不足 / 被禁用）时，
 *      自动降级为当前页面的内存状态，所有 API 仍可用；
 *      一旦存储恢复可写，下一次操作会把完整状态重新落盘。
 *
* 课程分组：
 *  - 商务课程 id 取自 window.FOOD + window.SALES + window.REPORTING 的 id；
 *    REPORTING 缺失或为空时行为与旧版一致（默认 1..12）。
*  - 日常课程 id 取自 window.DAILY 的 id；未提供时默认 13..18。
 *  - 汇报专项（REPORTING，如 19..24）不单独建组，统一归入商务组：
 *    与 FOOD/SALES 共用 lessons.business、done、positions 等全部状态；
 *    同一课号重复时商务优先，日常组再剔除已被商务占用的课号。
 *  - 两条线各自保存当前课（lessons.business / lessons.daily），
 *    跨天只在同组内向前推进；手动 choose 的当天不自动前移，刷新后仍保留。
 *
 * 其他约定：
 *  - 日期一律为本地 YYYY-MM-DD，不经过 UTC。
 *  - finish / learn / rate 都算学习行为，记录当天学习日期；
 *    choose / save / star / due / lesson / stats / look 不记录学习日。
 *  - 词句键格式：课号-w序号 或 课号-p序号，如 1-w0、13-p2、18-w4。
 *  - 复习队列按入队顺序排序；learn 首次入队，rate(key,false) 移到队尾。
 *  - rate(key,true) 的间隔依次为 1、3、7、14、30 天，此后每次 30 天。
 *  - 单词卡评分 reviewCard(key, grade) 与 rate 相互独立：grade 为 again / hard / good；
 *    只有尚未进入 items 的词首次通过卡片引入时才计入 cardNew 当日新词计数。
 *  - 公仔装扮姿势保存在 look { outfit: 0..5, pose: 0..4 }，默认 { outfit: 0, pose: 1 }。
 *  - 备份：exportBackup / importBackup 只包含学习状态本身，不含任何浏览器或个人信息；
 *    importBackup 只恢复清理后的合法学习状态，不记录学习日，失败时不改内存状态、不写存储。
 */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'Owen英语私厨.study.v1';
  var GROUPS = ['business', 'daily'];
  var TASK_MIN = 0;
  var TASK_MAX = 2;
  var INTERVALS = [1, 3, 7, 14, 30];
  var ITEM_KEY_RE = /^([1-9][0-9]*)-([wp])(0|[1-9][0-9]*)$/;
  var POSITION_KEY_RE = /^([1-9][0-9]*)-([0-2])$/;
 var STAR_KEY_RE = /^[A-Za-z0-9_.:-]{1,64}$/;
 var DATE_RE = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/;
  var BACKUP_FORMAT = 'owen-study-backup';
  var BACKUP_VERSION = 1;

  var state;              // 当前状态，始终驻留内存
  var persistent = false; // 最近一次写入并校验是否成功
  var groups;             // { business: [课号...], daily: [课号...] }

  /* ---------- 通用小工具 ---------- */

  function isPlainObject(value) {
    return !!value && typeof value === 'object' && !Array.isArray(value);
  }

  function toInteger(value) {
    if (typeof value === 'number') {
      return Number.isSafeInteger(value) ? value : null;
    }
    if (typeof value === 'string') {
      var text = value.replace(/^\s+|\s+$/g, '');
      if (/^[0-9]+$/.test(text)) {
        var parsed = parseInt(text, 10);
        if (Number.isSafeInteger(parsed)) return parsed;
      }
    }
    return null;
  }

  function numericOrder(a, b) {
    return a - b;
  }

  function collectIds(list) {
    var out = [];
    if (!Array.isArray(list)) return out;
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (!item || typeof item !== 'object') continue;
      var id = toInteger(item.id);
      if (id !== null && id > 0 && out.indexOf(id) === -1) out.push(id);
    }
    return out;
  }

  function uniqueSorted(ids) {
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      if (out.indexOf(ids[i]) === -1) out.push(ids[i]);
    }
    out.sort(numericOrder);
    return out;
  }

  function rangeIds(from, to) {
    var out = [];
    for (var i = from; i <= to; i++) out.push(i);
    return out;
  }

  // 商务（含汇报专项）/ 日常课号由页面数据数组决定；数组未提供或没有合法 id 时使用默认区间。
  function buildGroups() {
    var business = uniqueSorted(
      collectIds(root.FOOD).concat(collectIds(root.SALES), collectIds(root.REPORTING))
    );
    if (!business.length) business = rangeIds(1, 12);
    var daily = uniqueSorted(collectIds(root.DAILY));
    if (!daily.length) daily = rangeIds(13, 18);
    // 万一数据重复：同一课号归商务，避免 choose 产生歧义。
    daily = daily.filter(function (id) { return business.indexOf(id) === -1; });
    if (!daily.length) daily = rangeIds(13, 18);
    return { business: business, daily: daily };
  }

  groups = buildGroups();

  function isKnownLesson(id) {
    return groups.business.indexOf(id) !== -1 || groups.daily.indexOf(id) !== -1;
  }

  function lessonGroupOf(id) {
    if (groups.business.indexOf(id) !== -1) return 'business';
    if (groups.daily.indexOf(id) !== -1) return 'daily';
    return null;
  }

  function toLessonId(value) {
    var n = toInteger(value);
    return n !== null && isKnownLesson(n) ? n : null;
  }

  function toGroupLessonId(value, group) {
    var n = toInteger(value);
    if (n === null) return null;
    var ids = groups[group];
    return ids && ids.indexOf(n) !== -1 ? n : null;
  }

  function toTaskId(value) {
    var n = toInteger(value);
    return n !== null && n >= TASK_MIN && n <= TASK_MAX ? n : null;
  }

  function isItemKey(key) {
    if (typeof key !== 'string') return false;
    var m = ITEM_KEY_RE.exec(key);
    if (!m) return false;
    return isKnownLesson(parseInt(m[1], 10));
  }

  function isStarKey(key) {
    return typeof key === 'string' && STAR_KEY_RE.test(key);
  }

  function validOutfit(value) {
    return Number.isInteger(value) && value >= 0 && value < 6;
  }

  function validPose(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value && value >= 0 && value <= 4;
  }

  /* ---------- 本地日期 ---------- */

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatDate(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }

  function today() {
    return formatDate(new Date());
  }

  // 严格校验 YYYY-MM-DD（含真实存在的日历日），返回年月日或 null。
  function parseDateString(text) {
    if (typeof text !== 'string') return null;
    var m = DATE_RE.exec(text);
    if (!m) return null;
    var y = parseInt(m[1], 10);
    var mo = parseInt(m[2], 10);
    var d = parseInt(m[3], 10);
    if (y < 1970 || y > 9999) return null;
    var date = new Date(y, mo - 1, d, 12, 0, 0, 0);
    if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
    return { y: y, m: mo, d: d };
  }

  function isValidDateString(text) {
    return parseDateString(text) !== null;
  }

  // 取本地正午做日期加减，避开夏令时切换导致的午夜偏移。
  function addDays(dateText, amount) {
    var p = parseDateString(dateText);
    if (!p) return null;
    var date = new Date(p.y, p.m - 1, p.d + amount, 12, 0, 0, 0);
    return formatDate(date);
  }

  /* ---------- 状态与清理 ---------- */

  function freshLook() {
    return { outfit: 0, pose: 1 };
  }

  function freshState() {
    var firstBusiness = groups.business.length ? groups.business[0] : 1;
    var firstDaily = groups.daily.length ? groups.daily[0] : 13;
    return {
      lesson: firstBusiness, // 当前组当前课；保留旧字段便于旧数据读取
      group: 'business',     // 当前所在分组
      lessons: { business: firstBusiness, daily: firstDaily }, // 各组保存的当前课
      manualOn: { business: '', daily: '' }, // 各组最近一次手动选课的本地日期
      days: [],          // 学习日期，升序去重
      done: {},          // { 课号: [任务编号...] }
      completedOn: {},   // { 课号: 三任务全部完成的首个日期 }
      recent: {},
      positions: {},     // { '课号-任务': 续学索引 }
      stars: [],         // 收藏键，按收藏顺序
      items: {},         // { 词句键: { due, stage, seq } }
      seq: 0,            // 复习队列递增序号
     reviews: 0,        // 累计复习次数
      look: freshLook(), // 公仔装扮与姿势
      cardNew: { day: '', count: 0 } // 当日通过单词卡首次引入的新词计数
   };
 }

  function taskIndexOf(list, task) {
    return list ? list.indexOf(task) : -1;
  }

  function isLessonCompleteIn(s, id) {
    var list = s.done[String(id)];
    return taskIndexOf(list, 0) !== -1 && taskIndexOf(list, 1) !== -1 && taskIndexOf(list, 2) !== -1;
  }

  // 把任意来源的存储数据清理成可信状态，任何字段异常都不会抛出。
  function sanitize(raw) {
    var s = freshState();
    var i, key, value, list, group;

    // 当前组：旧版只有 lesson（1..12 商务），默认归商务；新版同时保存 group。
    var topLesson = toLessonId(raw.lesson);
    var rawGroup = raw.group === 'business' || raw.group === 'daily' ? raw.group : null;
    if (rawGroup === null && topLesson !== null) rawGroup = lessonGroupOf(topLesson);
    if (rawGroup === null) rawGroup = 'business';
    s.group = rawGroup;

    // 各组位置：旧版顶层 lesson 兼容为对应组的位置；缺失组取该组默认课号。
    var rawLessons = isPlainObject(raw.lessons) ? raw.lessons : null;
    for (i = 0; i < GROUPS.length; i++) {
      group = GROUPS[i];
      var groupLesson = null;
      if (rawLessons) groupLesson = toGroupLessonId(rawLessons[group], group);
      if (groupLesson === null && topLesson !== null && lessonGroupOf(topLesson) === group) {
        groupLesson = topLesson;
      }
      s.lessons[group] = groupLesson !== null ? groupLesson : groups[group][0];
    }
    s.lesson = s.lessons[s.group];

    if (isPlainObject(raw.manualOn)) {
      for (i = 0; i < GROUPS.length; i++) {
        group = GROUPS[i];
        if (isValidDateString(raw.manualOn[group])) s.manualOn[group] = raw.manualOn[group];
      }
    }

    if (Array.isArray(raw.days)) {
      for (i = 0; i < raw.days.length; i++) {
        value = raw.days[i];
        if (isValidDateString(value) && s.days.indexOf(value) === -1) s.days.push(value);
      }
      s.days.sort();
    }

    if (isPlainObject(raw.done)) {
      var doneKeys = Object.keys(raw.done);
      for (i = 0; i < doneKeys.length; i++) {
        key = doneKeys[i];
        var doneId = toLessonId(key);
        if (doneId === null || !Array.isArray(raw.done[key])) continue;
        list = [];
        for (var j = 0; j < raw.done[key].length; j++) {
          var task = toTaskId(raw.done[key][j]);
          if (task !== null && list.indexOf(task) === -1) list.push(task);
        }
        if (list.length) {
          list.sort(function (a, b) { return a - b; });
          var doneKey = String(doneId);
          var existingDone = s.done[doneKey];
          if (existingDone) {
            // 同一课号的别名键（如 '1' 与 '01'）按并集合并，不覆盖先前任务。
            for (var u = 0; u < list.length; u++) {
              if (existingDone.indexOf(list[u]) === -1) existingDone.push(list[u]);
            }
            existingDone.sort(function (a, b) { return a - b; });
          } else {
            s.done[doneKey] = list;
          }
        }
      }
    }

    // 只有三任务齐全的课程才保留完成日期；缺失或非法时回退到最近学习日。
    var fallbackDay = s.days.length ? s.days[s.days.length - 1] : today();
    var completed = isPlainObject(raw.completedOn) ? raw.completedOn : {};
    var allLessonIds = uniqueSorted(groups.business.concat(groups.daily));
    for (i = 0; i < allLessonIds.length; i++) {
      var id = allLessonIds[i];
      if (!isLessonCompleteIn(s, id)) continue;
      var on = completed[String(id)];
      s.completedOn[String(id)] = isValidDateString(on) ? on : fallbackDay;
    }

    if (isPlainObject(raw.recent)) {
      Object.keys(raw.recent).forEach(function (id) {
        var recentLesson = toLessonId(id);
        var task = toTaskId(raw.recent[id]);
        if (recentLesson !== null && task !== null) s.recent[String(recentLesson)] = task;
      });
    }
    if (isPlainObject(raw.positions)) {
      var posKeys = Object.keys(raw.positions);
      for (i = 0; i < posKeys.length; i++) {
        key = posKeys[i];
        var pm = POSITION_KEY_RE.exec(key);
        if (!pm) continue;
        var posLesson = parseInt(pm[1], 10);
        if (!isKnownLesson(posLesson)) continue;
        var pos = toInteger(raw.positions[key]);
        if (pos === null || pos < 0) continue;
        s.positions[posLesson + '-' + pm[2]] = pos;
      }
    }

    if (Array.isArray(raw.stars)) {
      for (i = 0; i < raw.stars.length; i++) {
        value = raw.stars[i];
        if (isStarKey(value) && s.stars.indexOf(value) === -1) s.stars.push(value);
      }
    }

    if (isPlainObject(raw.items)) {
      var itemKeys = Object.keys(raw.items);
      for (i = 0; i < itemKeys.length; i++) {
        key = itemKeys[i];
        var im = ITEM_KEY_RE.exec(key);
        if (!im) continue;
        var itemLesson = parseInt(im[1], 10);
        if (!isKnownLesson(itemLesson)) continue;
        value = raw.items[key];
        if (!isPlainObject(value)) continue;
        var due = isValidDateString(value.due) ? value.due : today();
        var stage = toInteger(value.stage);
        if (stage === null || stage < 0) stage = 0;
        if (stage > INTERVALS.length) stage = INTERVALS.length;
        var seq = toInteger(value.seq);
        if (seq === null || seq < 0) seq = 0;
        s.items[key] = { due: due, stage: stage, seq: seq };
        if (seq > s.seq) s.seq = seq;
      }
    }
    var storedSeq = toInteger(raw.seq);
    if (storedSeq !== null && storedSeq > s.seq) s.seq = storedSeq;

    var reviews = toInteger(raw.reviews);
    if (reviews !== null && reviews > 0) s.reviews = reviews;

   if (isPlainObject(raw.look)) {
     if (validOutfit(raw.look.outfit)) s.look.outfit = raw.look.outfit;
     if (validPose(raw.look.pose)) s.look.pose = raw.look.pose;
   }

    // 每日新词计数：只有 day 为合法日期且 count 为非负整数时才保留，否则回退安全默认。
    if (isPlainObject(raw.cardNew) &&
        isValidDateString(raw.cardNew.day) &&
        Number.isInteger(raw.cardNew.count) && raw.cardNew.count >= 0) {
      s.cardNew = { day: raw.cardNew.day, count: raw.cardNew.count };
    }

   return s;
 }

  /* ---------- 持久化 ---------- */

  var lastSnapshot = null;
  var STATE_FIELDS = ['lesson', 'group', 'lessons', 'manualOn', 'days', 'done', 'completedOn', 'recent', 'positions', 'stars', 'items', 'seq', 'reviews', 'look', 'cardNew'];

  // 解析存储文本：只接受可解析为普通对象的 JSON，空白、损坏或非对象返回 null。
  function parseStoredObject(raw) {
    if (typeof raw !== 'string') return null;
    if (raw.replace(/^\s+|\s+$/g, '') === '') return null;
    try {
      var value = JSON.parse(raw);
      return isPlainObject(value) ? value : null;
    } catch (error) { return null; }
  }

  // 含至少一个本应用状态字段的合法快照，才视为可采纳的并发/恢复写入。
  function parseAppSnapshot(raw) {
    var parsed = parseStoredObject(raw);
    if (!parsed) return null;
    for (var i = 0; i < STATE_FIELDS.length; i++) {
      if (Object.prototype.hasOwnProperty.call(parsed, STATE_FIELDS[i])) return parsed;
    }
    return null;
  }

  function sameValue(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b || a === null || b === null) return false;
    if (typeof a !== 'object') return false;
    return JSON.stringify(a) === JSON.stringify(b);
  }

  // 三向合并：以 lastSnapshot 为基线，保留本页未落盘改动并采纳远端快照中的新增改动。
  // 仅用于降级恢复或写后并发写入，正常多标签同步仍整包采纳远端快照。
  function mergeStates(base, local, remote) {
    var baseState = base || freshState();
    var merged = {};
    var i, key, g;

    merged.group = local.group;
    merged.lessons = {};
    for (i = 0; i < GROUPS.length; i++) {
      g = GROUPS[i];
      merged.lessons[g] = !sameValue(local.lessons[g], baseState.lessons[g])
        ? local.lessons[g] : remote.lessons[g];
    }
    merged.lesson = merged.lessons[merged.group];

    merged.manualOn = {};
    for (i = 0; i < GROUPS.length; i++) {
      g = GROUPS[i];
      merged.manualOn[g] = !sameValue(local.manualOn[g], baseState.manualOn[g])
        ? local.manualOn[g] : remote.manualOn[g];
    }

    merged.days = local.days.slice();
    for (i = 0; i < remote.days.length; i++) {
      if (merged.days.indexOf(remote.days[i]) === -1) merged.days.push(remote.days[i]);
    }
    merged.days.sort();

    merged.done = {};
    var doneIds = Object.keys(local.done).concat(Object.keys(remote.done));
    for (i = 0; i < doneIds.length; i++) {
      key = doneIds[i];
      if (Object.prototype.hasOwnProperty.call(merged.done, key)) continue;
      var union = [];
      var localList = local.done[key] || [];
      var remoteList = remote.done[key] || [];
      for (var li = 0; li < localList.length; li++) {
        if (union.indexOf(localList[li]) === -1) union.push(localList[li]);
      }
      for (var ri = 0; ri < remoteList.length; ri++) {
        if (union.indexOf(remoteList[ri]) === -1) union.push(remoteList[ri]);
      }
      union.sort(function (a, b) { return a - b; });
      merged.done[key] = union;
    }

    merged.completedOn = {};
    for (i = 0; i < doneIds.length; i++) {
      key = doneIds[i];
      if (Object.prototype.hasOwnProperty.call(merged.completedOn, key)) continue;
      var dates = [baseState.completedOn[key], local.completedOn[key], remote.completedOn[key]];
      var chosen = null;
      for (var di = 0; di < dates.length; di++) {
        if (isValidDateString(dates[di]) && (chosen === null || dates[di] < chosen)) chosen = dates[di];
      }
      if (chosen !== null) merged.completedOn[key] = chosen;
    }

    merged.recent = {};
    var recentIds = Object.keys(local.recent).concat(Object.keys(remote.recent));
    for (i = 0; i < recentIds.length; i++) {
      key = recentIds[i];
      if (Object.prototype.hasOwnProperty.call(merged.recent, key)) continue;
      var hasL = Object.prototype.hasOwnProperty.call(local.recent, key);
      var hasR = Object.prototype.hasOwnProperty.call(remote.recent, key);
      var lChanged = hasL && !sameValue(local.recent[key], baseState.recent[key]);
      if (lChanged) merged.recent[key] = local.recent[key];
      else if (hasR) merged.recent[key] = remote.recent[key];
      else if (hasL) merged.recent[key] = local.recent[key];
    }

    merged.positions = {};
    var mergePosKeys = Object.keys(local.positions).concat(Object.keys(remote.positions));
    for (i = 0; i < mergePosKeys.length; i++) {
      key = mergePosKeys[i];
      if (Object.prototype.hasOwnProperty.call(merged.positions, key)) continue;
      var plHas = Object.prototype.hasOwnProperty.call(local.positions, key);
      var prHas = Object.prototype.hasOwnProperty.call(remote.positions, key);
      var plChanged = plHas && !sameValue(local.positions[key], baseState.positions[key]);
      if (plChanged) merged.positions[key] = local.positions[key];
      else if (prHas) merged.positions[key] = remote.positions[key];
      else if (plHas) merged.positions[key] = local.positions[key];
    }

    merged.stars = [];
    var starKeys = [];
    var starLists = [baseState.stars, local.stars, remote.stars];
    for (var sl = 0; sl < starLists.length; sl++) {
      for (i = 0; i < starLists[sl].length; i++) {
        if (starKeys.indexOf(starLists[sl][i]) === -1) starKeys.push(starLists[sl][i]);
      }
    }
    for (i = 0; i < starKeys.length; i++) {
      key = starKeys[i];
      var inBase = baseState.stars.indexOf(key) !== -1;
      var inLocal = local.stars.indexOf(key) !== -1;
      var inRemote = remote.stars.indexOf(key) !== -1;
      var keep;
      if (inLocal === inBase) keep = inRemote;
      else if (inRemote === inBase) keep = inLocal;
      else keep = inLocal;
      if (keep) merged.stars.push(key);
    }

    merged.items = {};
    var itemIds = Object.keys(local.items).concat(Object.keys(remote.items));
    for (i = 0; i < itemIds.length; i++) {
      key = itemIds[i];
      if (Object.prototype.hasOwnProperty.call(merged.items, key)) continue;
      var ilHas = Object.prototype.hasOwnProperty.call(local.items, key);
      var irHas = Object.prototype.hasOwnProperty.call(remote.items, key);
      var ilChanged = ilHas && !sameValue(local.items[key], baseState.items[key]);
      if (ilChanged) merged.items[key] = local.items[key];
      else if (irHas) merged.items[key] = remote.items[key];
      else if (ilHas) merged.items[key] = local.items[key];
    }

    merged.seq = Math.max(local.seq, remote.seq);
    for (key in merged.items) {
      if (merged.items[key].seq > merged.seq) merged.seq = merged.items[key].seq;
    }

    merged.reviews = base
      ? Math.max(0, local.reviews + remote.reviews - baseState.reviews)
      : Math.max(local.reviews, remote.reviews);

    merged.look = { outfit: remote.look.outfit, pose: remote.look.pose };
    if (!sameValue(local.look.outfit, baseState.look.outfit)) merged.look.outfit = local.look.outfit;
    if (!sameValue(local.look.pose, baseState.look.pose)) merged.look.pose = local.look.pose;

    merged.cardNew = !sameValue(local.cardNew, baseState.cardNew)
      ? local.cardNew : remote.cardNew;

    return sanitize(merged);
  }

  // 写入前和收到跨页变更时读取新快照。存储临时不可用时保留本页学习数据；
  // 降级恢复后先读取存储，若存在其他标签页的新快照则与本页未落盘改动合并。
  function sync() {
    try {
      var raw = root.localStorage.getItem(STORAGE_KEY);
      if (raw === lastSnapshot) return false;
      if (persistent) {
        var updated = raw === null ? {} : parseStoredObject(raw);
        if (updated === null) return false;
        state = sanitize(updated);
        lastSnapshot = raw;
        return true;
      }
      var remote = parseAppSnapshot(raw);
      if (remote === null) return false;
      var baseParsed = parseAppSnapshot(lastSnapshot);
      state = mergeStates(baseParsed ? sanitize(baseParsed) : null, state, sanitize(remote));
      lastSnapshot = raw;
      return true;
    } catch (error) { return false; }
  }
  function recent(id) {
    var value = state.recent[id];
    return value === undefined ? null : value;
  }
  function scheduled(key) {
    return isItemKey(key) && state.items[key] ? state.items[key].due : null;
  }
  function readState() {
    var parsed = null;
    try {
      var storage = root.localStorage;
      if (storage && typeof storage.getItem === 'function') {
        // 当前键为空、纯空白、不可解析或不是对象时才回退旧键；当前键合法时绝不读旧键。
        parsed = parseStoredObject(storage.getItem(STORAGE_KEY));
        if (parsed === null) parsed = parseStoredObject(storage.getItem('tianpuleshi.study.v1'));
      }
    } catch (error) {
      parsed = null;
    }
    if (isPlainObject(parsed)) {
      try {
        return sanitize(parsed);
      } catch (error) {
        return freshState();
      }
    }
    return freshState();
  }

  // 写入后立即读回校验：setItem 抛错、被禁用或静默丢写都会判定为未持久化。
  function persist() {
    persistent = false;
    try {
      var storage = root.localStorage;
      if (!storage || typeof storage.setItem !== 'function' || typeof storage.getItem !== 'function') {
        return false;
      }
      var before = storage.getItem(STORAGE_KEY);
      var data = JSON.stringify(state);
      storage.setItem(STORAGE_KEY, data);
      var back = storage.getItem(STORAGE_KEY);
      if (back === data) {
        lastSnapshot = data;
        persistent = true;
        return true;
      }
      // 读回既不是本次写入、也不是写入前旧快照：可能是另一标签页并发写入。
      // 仅当读回是合法且含已知状态字段的本应用快照时采纳并合并，保持持久化可用；
      // 读回为空或仍等于旧快照（静默丢写）则按写入失败降级。
      if (back !== before) {
        var remote = parseAppSnapshot(back);
        if (remote !== null) {
          var baseParsed = parseAppSnapshot(before);
          state = mergeStates(baseParsed ? sanitize(baseParsed) : null, state, sanitize(remote));
          lastSnapshot = back;
          persistent = true;
          return true;
        }
      }
      return false;
    } catch (error) {
      return false;
    }
  }

  function recordDay(dateText) {
    if (state.days.indexOf(dateText) === -1) {
      state.days.push(dateText);
      state.days.sort();
      return true;
    }
    return false;
  }

  /* ---------- 课程与任务 ---------- */

  // 只在分组内部推进：当前课已完成且完成日早于今天（未来完成日视为可前移），
  // 且今天不是手动选课时，顺延到该组后面第一门未完成课；后面没有未完成课时保持原课。
  function advanceGroup(group) {
    var day = today();
    var ids = groups[group];
    if (!ids || !ids.length) return false;
    var current = state.lessons[group];
    var at = ids.indexOf(current);
    if (at === -1) return false;
    if (state.manualOn[group] === day) return false;
    if (!isLessonCompleteIn(state, current)) return false;
    var finishedOn = state.completedOn[String(current)];
    // 正常完成日当天不前移；完成日晚于今天（系统时钟先超前再校正）按已完成处理，避免长期冻结。
    if (!finishedOn || finishedOn === day) return false;
    var next = null;
    for (var i = at + 1; i < ids.length; i++) {
      if (!isLessonCompleteIn(state, ids[i])) {
        next = ids[i];
        break;
      }
    }
    if (next === null) return false;
    state.lessons[group] = next;
    if (group === state.group) state.lesson = next;
    return true;
  }

  // 不带参数返回当前组的当前课；传 "business" / "daily" 只查询该组课号，不切换当前组。
  function lesson(groupArg) {
    sync();
    var group = groupArg === 'business' || groupArg === 'daily' ? groupArg : state.group;
    if (advanceGroup(group)) persist();
    return state.lessons[group];
  }

  // 手动选课：切换当前组并记录手动选择日期（当天不自动前移，刷新保留）。
  function choose(id) {
    sync();
    var lessonId = toLessonId(id);
    if (lessonId !== null) {
      var group = lessonGroupOf(lessonId);
      state.group = group;
      state.lessons[group] = lessonId;
      state.manualOn[group] = today();
      state.lesson = lessonId;
      persist();
    }
    return state.lesson;
  }

  function done(id) {
    var lessonId = toLessonId(id);
    if (lessonId === null) return [];
    var list = state.done[String(lessonId)];
    return list ? list.slice() : [];
  }

  // 幂等累计任务编号；记录学习日；三任务齐全时只写入首次完成日期。
  function finish(id, task) {
    sync();
    var lessonId = toLessonId(id);
    var taskId = toTaskId(task);
    if (lessonId === null) return [];
    if (taskId === null) return done(lessonId);
    var key = String(lessonId);
    var list = state.done[key];
    if (!list) list = state.done[key] = [];
    var changed = false;
    if (list.indexOf(taskId) === -1) {
      list.push(taskId);
      list.sort(function (a, b) { return a - b; });
      changed = true;
    }
    var day = today();
    if (recordDay(day)) changed = true;
    if (isLessonCompleteIn(state, lessonId) && !state.completedOn[key]) {
      state.completedOn[key] = day;
      changed = true;
    }
    if (changed) persist();
    return list.slice();
  }

  function position(id, task) {
    var lessonId = toLessonId(id);
    var taskId = toTaskId(task);
    if (lessonId === null || taskId === null) return 0;
    var value = state.positions[lessonId + '-' + taskId];
    return typeof value === 'number' && isFinite(value) && value >= 0 ? value : 0;
  }

  function save(id, task, index) {
    sync();
    var lessonId = toLessonId(id);
    var taskId = toTaskId(task);
    if (lessonId === null || taskId === null) return 0;
    var current = position(lessonId, taskId);
    var numeric;
    if (typeof index === 'number') numeric = index;
    else if (typeof index === 'string' && /^\s*[0-9]+\s*$/.test(index)) numeric = Number(index);
    else numeric = NaN;
    if (!isFinite(numeric)) return current;
    var value = Math.floor(numeric);
    if (value < 0) value = 0;
    var key = lessonId + '-' + taskId;
    if (state.positions[key] !== value || state.recent[lessonId] !== taskId) {
      state.recent[lessonId] = taskId;
      state.positions[key] = value;
      persist();
    }
    return value;
  }

  /* ---------- 收藏 ---------- */

  function star(key) {
    sync();
    if (!isStarKey(key)) return false;
    var at = state.stars.indexOf(key);
    if (at === -1) {
      state.stars.push(key);
      persist();
      return true;
    }
    state.stars.splice(at, 1);
    persist();
    return false;
  }

  function stars() {
    return state.stars.slice();
  }

  /* ---------- 词句学习与复习 ---------- */

  // 首次学习：今天到期、stage=0、排到队尾。重复学习只记录学习日，不改计划。
  function learn(key) {
    sync();
    if (!isItemKey(key)) return false;
    var day = today();
    var added = false;
    if (!Object.prototype.hasOwnProperty.call(state.items, key)) {
      state.seq += 1;
      state.items[key] = { due: day, stage: 0, seq: state.seq };
      added = true;
    }
    if (recordDay(day) || added) persist();
    return added;
  }

  // good=true：按 1/3/7/14/30 天安排下次复习；否则重置间隔并排到队尾、今天到期。
  function rate(key, good) {
    sync();
    if (!isItemKey(key) || !Object.prototype.hasOwnProperty.call(state.items, key)) return null;
    var item = state.items[key];
    var day = today();
    state.reviews += 1;
    if (good) {
      var step = Math.min(item.stage, INTERVALS.length - 1);
      item.due = addDays(day, INTERVALS[step]) || day;
      item.stage = Math.min(item.stage + 1, INTERVALS.length);
    } else {
      state.seq += 1;
      item.seq = state.seq;
      item.due = day;
      item.stage = 0;
    }
    recordDay(day);
    persist();
    return item.due;
  }

 // 今天及之前到期的词句，按队列顺序返回。
 function due() {
    var day = today();
    var keys = [];
    for (var key in state.items) {
      if (Object.prototype.hasOwnProperty.call(state.items, key) && state.items[key].due <= day) keys.push(key);
    }
    keys.sort(function (a, b) {
      var diff = state.items[a].seq - state.items[b].seq;
      if (diff !== 0) return diff;
      return a < b ? -1 : a > b ? 1 : 0;
    });
   return keys;
 }

  // 当天已通过单词卡首次引入的新词数；非今天或 day 为空时返回 0，不写存储。
  function newCardCount() {
    return state.cardNew.day === today() ? state.cardNew.count : 0;
  }

  // 单词卡评分：新词首次经卡片引入才计 cardNew；已有词只更新排期与累计次数。
  // 非法 key / grade 返回 null 且不同步、不改状态、不写存储。
  // again：重置 stage 0、今天到期、seq++；hard：stage=max(0,stage-2)；
  // good：intervalDays 按旧 stage 取 1/3/7/14/30，stage=min(oldStage+1,5)。
  function reviewCard(key, grade) {
    if (!isItemKey(key)) return null;
    if (grade !== 'again' && grade !== 'hard' && grade !== 'good') return null;
    sync();
    var day = today();
    var item;
    var isNew = false;
    if (!Object.prototype.hasOwnProperty.call(state.items, key)) {
      state.seq += 1;
      item = { due: day, stage: 0, seq: state.seq };
      state.items[key] = item;
      isNew = true;
      if (state.cardNew.day !== day) {
        state.cardNew.day = day;
        state.cardNew.count = 1;
      } else {
        state.cardNew.count += 1;
      }
    } else {
      item = state.items[key];
    }
    var oldStage = item.stage;
    var intervalDays;
    state.reviews += 1;
    if (grade === 'again') {
      state.seq += 1;
      item.seq = state.seq;
      item.due = day;
      item.stage = 0;
      intervalDays = 0;
    } else if (grade === 'hard') {
      var hardStage = Math.max(0, oldStage - 2);
      intervalDays = INTERVALS[Math.min(hardStage, INTERVALS.length - 1)];
      item.stage = hardStage;
      item.due = addDays(day, intervalDays) || day;
    } else {
      intervalDays = INTERVALS[Math.min(oldStage, INTERVALS.length - 1)];
      item.stage = Math.min(oldStage + 1, INTERVALS.length);
      item.due = addDays(day, intervalDays) || day;
    }
    recordDay(day);
    persist();
    return { due: item.due, stage: item.stage, intervalDays: intervalDays, isNew: isNew };
  }

 /* ---------- 公仔装扮 ---------- */

  // 无参数或非对象：返回当前状态副本；合法字段逐项更新并落盘，非法值忽略。
  function look(input) {
    if (isPlainObject(input)) {
      sync();
      var changed = false;
      if (Object.prototype.hasOwnProperty.call(input, 'outfit') && validOutfit(input.outfit) && state.look.outfit !== input.outfit) {
        state.look.outfit = input.outfit;
        changed = true;
      }
      if (Object.prototype.hasOwnProperty.call(input, 'pose') && validPose(input.pose) && state.look.pose !== input.pose) {
        state.look.pose = input.pose;
        changed = true;
      }
      if (changed) persist();
    }
    return { outfit: state.look.outfit, pose: state.look.pose };
  }

  /* ---------- 统计 ---------- */

  // 从今天往前数；今天还没学时，连续记录保留到昨天为止（当天结束前不归零）。
  function computeStreak(day) {
    var studied = {};
    for (var i = 0; i < state.days.length; i++) studied[state.days[i]] = true;
    var current = day;
    if (!studied[current]) current = addDays(day, -1);
    var count = 0;
    while (current && studied[current]) {
      count += 1;
      current = addDays(current, -1);
    }
    return count;
  }

  function stats() {
    var day = today();
    return {
      streak: computeStreak(day),
      days: state.days.slice(),
      learned: Object.keys(state.items).length,
      reviews: state.reviews,
      persistent: persistent
    };
  }

  /* ---------- 备份与恢复 ---------- */

  // 只接受真正由对象字面量 / JSON 解析产生的普通对象；Date、Map、数组、类实例等一律拒绝。
  function isPlainRecord(value) {
    if (!isPlainObject(value)) return false;
    if (Object.prototype.toString.call(value) !== '[object Object]') return false;
    var proto = Object.getPrototypeOf(value);
    return proto === null || Object.getPrototypeOf(proto) === null;
  }

 // 导出完整学习状态的全新深拷贝（经 JSON 往返），只含备份信封与学习状态，不含环境信息。
 // 先按现有同步规则采纳其他标签页已落盘的最新状态；存储不可用时以本页内存状态导出。
 function exportBackup() {
   sync();
   return {
     format: BACKUP_FORMAT,
     version: BACKUP_VERSION,
     exportedAt: new Date().toISOString(),
     state: JSON.parse(JSON.stringify(state))
   };
 }

 // 导入备份：接受对象或 JSON 字符串。任何异常输入都不抛错、不改当前状态、不写存储。
 // 成功时用既有 sanitize 清理后整包替换并落盘；不调用 recordDay，不补记今天为学习日。
 function importBackup(value) {
   try {
     var data = value;
     if (typeof data === 'string') {
        // 记事本等编辑器保存的 UTF-8 文件可能在开头带 BOM；仅对字符串输入去除。
        var jsonText = data.charCodeAt(0) === 0xFEFF ? data.slice(1) : data;
       try {
          data = JSON.parse(jsonText);
       } catch (parseError) {
         return { ok: false, error: '备份内容不是合法的 JSON' };
       }
     }
     if (!isPlainRecord(data)) return { ok: false, error: '备份数据必须是对象' };
     if (data.format !== BACKUP_FORMAT) return { ok: false, error: '备份格式不正确' };
     if (data.version !== BACKUP_VERSION) return { ok: false, error: '备份版本不受支持' };
     if (!isPlainRecord(data.state)) return { ok: false, error: '备份缺少学习状态' };
     // sanitize 返回全新对象，不保留入参引用；先算再替换，清理中途异常时原状态不受影响。
     var restored = sanitize(data.state);
      // 仅在输入已通过验证且当前持久化可用时，替换前采纳其他标签页已落盘的最新状态；
      // 随后仍按整包替换语义用备份覆盖，invalid 输入不会走到这里。
      if (persistent) sync();
     state = restored;
     var saved = persist();
     return { ok: true, persistent: saved };
   } catch (error) {
     return { ok: false, error: '备份数据无法读取' };
   }
 }

  /* ---------- 启动与导出 ---------- */

  state = readState();
  persist(); // 写入清理后的状态：既是可写性探测，也会顺手修复损坏的数据

  root.Study = {
    today: today,
    lesson: lesson,
    choose: choose,
    done: done,
    finish: finish,
    position: position,
    save: save,
    star: star,
    stars: stars,
   learn: learn,
   rate: rate,
    newCardCount: newCardCount,
    reviewCard: reviewCard,
   due: due,
    look: look,
    scheduled: scheduled,
    recent: recent,
    sync: sync,
    stats: stats,
    exportBackup: exportBackup,
    importBackup: importBackup
  };
})(typeof window !== 'undefined' ? window : this);
