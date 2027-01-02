/* Owen英语私厨 · 单词背诵卡领域模型（原生普通脚本，非 ES 模块）
 * 暴露 window.FLASHCARDS = { NEW_LIMIT, entries, plan, practice, answer, advance }。
 * 纯数据与队列逻辑：entries / plan / practice / advance 不写任何状态或存储；
 * answer 只转调 Study.reviewCard(key, grade)，由 store.js 负责同步、计数与落盘。
 *
 * 约定：
 *  - 词库键与 store.js 一致：`课号-w词序号`，只展开每课 words（不含 phrases）。
 *  - track：课号出现在 daily 数组 id 集合中为 daily，其余为 business。
 *  - plan：到期词取 Study.due() 中属于词库的词键，保留原有顺序且不过滤 track；
 *    新词只从所选 track 中 Study.scheduled(key)===null 的词里取，优先当前课在所属
 *    track 中的位置，依次向后再从头绕回；上限受 limit 与 Study.newCardCount() 约束。
 *  - advance：只处理队首。queue 非数组返回 []；grade 非法、队列为空或 queue[0] !== key
 *    时返回入参副本不做修改；again 把队首移到新队尾，hard/good 移除队首。
 *    任何情况下都不改动入参数组。
 */
(function (root) {
  'use strict';

  var NEW_LIMIT = 10;

  function toPositiveId(value) {
    if (typeof value === 'number') return Number.isInteger(value) && value > 0 ? value : null;
    if (typeof value === 'string' && /^[1-9][0-9]*$/.test(value)) return parseInt(value, 10);
    return null;
  }

  // daily 数组通常直接是课号集合；也容忍 [{ id: 13 }, ...] 形式。
  function dailyIds(daily) {
    var ids = [];
    if (!Array.isArray(daily)) return ids;
    for (var i = 0; i < daily.length; i++) {
      var item = daily[i];
      var id = toPositiveId(item && typeof item === 'object' ? item.id : item);
      if (id !== null && ids.indexOf(id) === -1) ids.push(id);
    }
    return ids;
  }

  function normalizeTrack(value) {
    return value === 'business' || value === 'daily' ? value : null;
  }

  function normalizeLimit(value) {
    if (typeof value === 'number' && Number.isInteger(value) && value >= 0) return value;
    return NEW_LIMIT;
  }

  // 展开课程词库：每课只取 words[i] 四元组，不包含 phrases。
  // 重复课程数据按课程 id 与词 key 双重去重：同一课程 id 只取首次出现，同一 key 只保留首条。
  function entries(courses, daily) {
    var out = [];
    if (!Array.isArray(courses)) return out;
    var ids = dailyIds(daily);
    var seenCourses = Object.create(null);
    var seenKeys = Object.create(null);
    for (var c = 0; c < courses.length; c++) {
      var course = courses[c];
      if (!course || typeof course !== 'object') continue;
      var id = toPositiveId(course.id);
      if (id === null) continue;
      if (seenCourses[id]) continue;
      seenCourses[id] = true;
      var track = ids.indexOf(id) !== -1 ? 'daily' : 'business';
      var title = course.title == null ? '' : course.title;
      var words = Array.isArray(course.words) ? course.words : [];
      for (var i = 0; i < words.length; i++) {
        var word = words[i];
        if (!Array.isArray(word)) continue;
        var key = id + '-w' + i;
        if (seenKeys[key]) continue;
        seenKeys[key] = true;
        out.push({
          key: key,
          en: word[0] == null ? '' : word[0],
          zh: word[1] == null ? '' : word[1],
          example: word[2] == null ? '' : word[2],
          translation: word[3] == null ? '' : word[3],
          courseId: id,
          courseTitle: title,
          track: track
        });
      }
    }
    return out;
  }

  // 生成今日卡计划；只读取 Study，不改任何状态。
  function plan(Study, courses, daily, options) {
    var opts = options && typeof options === 'object' ? options : {};
    var track = normalizeTrack(opts.track);
    var limit = normalizeLimit(opts.limit);
    var list = entries(courses, daily);
    var byKey = Object.create(null);
    var i;
    for (i = 0; i < list.length; i++) byKey[list[i].key] = list[i];

    // 到期词：词库中的键，保留 Study.due() 顺序，全部 track。
    var rawDue = Study.due();
    var due = [];
    if (Array.isArray(rawDue)) {
      for (i = 0; i < rawDue.length; i++) {
        if (Object.prototype.hasOwnProperty.call(byKey, rawDue[i])) due.push(rawDue[i]);
      }
    }

    // 新词只取所选 track；优先当前课在 track 中的词序位置，再向后绕回。
    var pool = [];
    for (i = 0; i < list.length; i++) {
      if (track === null || list[i].track === track) pool.push(list[i]);
    }
    var start = 0;
    var currentId = toPositiveId(opts.currentCourseId);
    if (currentId !== null) {
      for (i = 0; i < pool.length; i++) {
        if (pool[i].courseId === currentId) { start = i; break; }
      }
    }
    var used = Number(Study.newCardCount());
    if (!isFinite(used) || used < 0) used = 0;
    // 非整数已用额度向下取整剩余额度，避免多取新词；newUsed 仍如实报告已用数。
    var newRemaining = Math.max(0, Math.floor(limit - used));
    var fresh = [];
    for (i = 0; i < pool.length && fresh.length < newRemaining; i++) {
      var entry = pool[(start + i) % pool.length];
      if (Study.scheduled(entry.key) === null) fresh.push(entry.key);
    }

    var keys = due.concat(fresh);
    return {
      keys: keys,
      due: due,
      fresh: fresh,
      total: keys.length,
      newUsed: used,
      newLimit: limit,
      newRemaining: newRemaining,
      track: track
    };
  }

  // 自由练习：可选 track 过滤后 Fisher-Yates 洗牌，返回全部词键；不写状态。
  function practice(courses, daily, options) {
    var opts = options && typeof options === 'object' ? options : {};
    var track = normalizeTrack(opts.track);
    var rng = typeof opts.rng === 'function' ? opts.rng : Math.random;
    var list = entries(courses, daily);
    var keys = [];
    var i;
    for (i = 0; i < list.length; i++) {
      if (track === null || list[i].track === track) keys.push(list[i].key);
    }
    for (i = keys.length - 1; i > 0; i--) {
      var value = Number(rng());
      if (!isFinite(value) || value <= 0) value = 0;
      else if (value >= 1) value = 0.9999999999999999;
      var j = Math.floor(value * (i + 1));
      if (j > i) j = i;
      if (j < 0) j = 0;
      var tmp = keys[i];
      keys[i] = keys[j];
      keys[j] = tmp;
    }
    return keys;
  }

  // 正式评分：直接转调 Study.reviewCard 并把返回值原样交回。
  function answer(Study, key, grade) {
    return Study.reviewCard(key, grade);
  }

  // 推进队列：只处理当前队首，返回全新数组；任何异常输入都安全返回副本/空数组。
  function advance(queue, key, grade) {
    if (!Array.isArray(queue)) return [];
    var next = queue.slice();
    if (grade !== 'again' && grade !== 'hard' && grade !== 'good') return next;
    if (next.length === 0 || next[0] !== key) return next;
    next.shift();
    if (grade === 'again') next.push(key);
    return next;
  }

  root.FLASHCARDS = {
    NEW_LIMIT: NEW_LIMIT,
    entries: entries,
    plan: plan,
    practice: practice,
    answer: answer,
    advance: advance
  };
})(typeof window !== 'undefined' ? window : this);
