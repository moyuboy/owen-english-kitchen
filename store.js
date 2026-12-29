(function (root) {
'use strict';
var STORAGE_KEY = 'Owen英语私厨.study.v1';
var GROUPS = ['business', 'daily'];
var TASK_MIN = 0;
var TASK_MAX = 2;
var INTERVALS = [1, 3, 7, 14, 30];
var ITEM_KEY_RE = /^([1-9][0-9]*)-([wp])([0-9]+)$/;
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
return isFinite(value) && Math.floor(value) === value ? value : null;
}
if (typeof value === 'string') {
var text = value.replace(/^\s+|\s+$/g, '');
if (/^[0-9]+$/.test(text)) return parseInt(text, 10);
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
function buildGroups() {
var business = uniqueSorted(collectIds(root.FOOD).concat(collectIds(root.SALES)));
if (!business.length) business = rangeIds(1, 12);
var daily = uniqueSorted(collectIds(root.DAILY));
if (!daily.length) daily = rangeIds(13, 18);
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
look: freshLook()  // 公仔装扮与姿势
};
}
function taskIndexOf(list, task) {
return list ? list.indexOf(task) : -1;
}
function isLessonCompleteIn(s, id) {
var list = s.done[String(id)];
return taskIndexOf(list, 0) !== -1 && taskIndexOf(list, 1) !== -1 && taskIndexOf(list, 2) !== -1;
}
function sanitize(raw) {
var s = freshState();
var i, key, value, list, group;
var topLesson = toLessonId(raw.lesson);
var rawGroup = raw.group === 'business' || raw.group === 'daily' ? raw.group : null;
if (rawGroup === null && topLesson !== null) rawGroup = lessonGroupOf(topLesson);
if (rawGroup === null) rawGroup = 'business';
s.group = rawGroup;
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
s.done[String(doneId)] = list;
}
}
}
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
var task = toTaskId(raw.recent[id]);
if (toLessonId(id) !== null && task !== null) s.recent[id] = task;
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
return s;
}
/* ---------- 持久化 ---------- */
var lastSnapshot = null;
function sync() {
if (!persistent) return false;
try {
var raw = root.localStorage.getItem(STORAGE_KEY);
if (raw === lastSnapshot) return false;
var updated = raw === null ? {} : JSON.parse(raw);
if (!isPlainObject(updated)) return false;
state = sanitize(updated);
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
var raw = storage.getItem(STORAGE_KEY) ?? storage.getItem('tianpuleshi.study.v1');
if (typeof raw === 'string' && raw !== '') parsed = JSON.parse(raw);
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
function persist() {
persistent = false;
try {
var storage = root.localStorage;
if (!storage || typeof storage.setItem !== 'function' || typeof storage.getItem !== 'function') {
return false;
}
var data = JSON.stringify(state);
storage.setItem(STORAGE_KEY, data);
if (storage.getItem(STORAGE_KEY) !== data) return false;
lastSnapshot = data;
persistent = true;
return true;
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
if (!finishedOn || finishedOn >= day) return false;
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
function lesson(groupArg) {
sync();
var group = groupArg === 'business' || groupArg === 'daily' ? groupArg : state.group;
if (advanceGroup(group)) persist();
return state.lessons[group];
}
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
/* ---------- 公仔装扮 ---------- */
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
function isPlainRecord(value) {
if (!isPlainObject(value)) return false;
if (Object.prototype.toString.call(value) !== '[object Object]') return false;
var proto = Object.getPrototypeOf(value);
return proto === null || Object.getPrototypeOf(proto) === null;
}
function exportBackup() {
sync();
return {
format: BACKUP_FORMAT,
version: BACKUP_VERSION,
exportedAt: new Date().toISOString(),
state: JSON.parse(JSON.stringify(state))
};
}
function importBackup(value) {
try {
var data = value;
if (typeof data === 'string') {
try {
data = JSON.parse(data);
} catch (parseError) {
return { ok: false, error: '备份内容不是合法的 JSON' };
}
}
if (!isPlainRecord(data)) return { ok: false, error: '备份数据必须是对象' };
if (data.format !== BACKUP_FORMAT) return { ok: false, error: '备份格式不正确' };
if (data.version !== BACKUP_VERSION) return { ok: false, error: '备份版本不受支持' };
if (!isPlainRecord(data.state)) return { ok: false, error: '备份缺少学习状态' };
var restored = sanitize(data.state);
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
