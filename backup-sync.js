/* backup-sync.js — Owen英语私厨 GitHub 单人备份纯判定模块
 * 纯函数模块：不访问网络、存储或页面，不修改入参。
 * 备份信封只含 format/version/exportedAt/state；同步基线、远端 SHA 与恢复回执由页面另行保存。
 * 浏览器挂到 window.BACKUP_SYNC；Node 下同时支持 CommonJS module.exports。
 */
(function (root) {
  'use strict';

  var FORMAT = 'owen-study-backup';
  var VERSION = 1;
  var DAY_MS = 86400000;
  var STATE_KEYS = [
    'lesson', 'group', 'lessons', 'manualOn', 'days', 'done', 'completedOn',
    'recent', 'positions', 'stars', 'items', 'seq', 'reviews', 'look', 'cardNew'
  ];
  var ISO_RE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|z|[+-]\d{2}:?\d{2})?)?$/;

  /* ---------- 基础工具 ---------- */

  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  // 只接受普通对象（含 Object.create(null) 与 JSON.parse 结果），拒绝数组、日期、Map 等。
  function isPlainObject(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    if (Object.prototype.toString.call(value) !== '[object Object]') return false;
    var proto = Object.getPrototypeOf(value);
    return proto === null || Object.getPrototypeOf(proto) === null;
  }

  function setOwn(object, key, value) {
    if (key === '__proto__') {
      Object.defineProperty(object, key, {
        value: value, enumerable: true, writable: true, configurable: true
      });
    } else {
      object[key] = value;
    }
  }

  // JSON 安全深拷贝：数组保持原有顺序，对象所有层级按字典序排序键。
  function cloneValue(value) {
    if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
    if (typeof value === 'number') return isFinite(value) ? value : null;
    if (Array.isArray(value)) {
      var list = [];
      for (var i = 0; i < value.length; i++) list.push(cloneValue(value[i]));
      return list;
    }
    if (isPlainObject(value)) {
      var out = {};
      var keys = Object.keys(value).sort();
      for (var j = 0; j < keys.length; j++) {
        var key = keys[j];
        setOwn(out, key, cloneValue(value[key]));
      }
      return out;
    }
    return null;
  }

  function looksLikeState(value) {
    if (!isPlainObject(value)) return false;
    for (var i = 0; i < STATE_KEYS.length; i++) {
      if (hasOwn(value, STATE_KEYS[i])) return true;
    }
    return false;
  }

  // 允许传入 state 或带 state 的备份信封；真正的 state 不含 state 键，不会被误拆。
  function extractState(value) {
    if (isPlainObject(value) && isPlainObject(value.state) && !looksLikeState(value)) {
      return value.state;
    }
    return value;
  }

  function numberOr(value, fallback) {
    return typeof value === 'number' && isFinite(value) ? value : fallback;
  }

  function stringOr(value, fallback) {
    return typeof value === 'string' ? value : fallback;
  }

  // 合法的 ISO 8601 字符串（允许仅日期），否则返回空串。
  function normalizeIso(value) {
    if (typeof value !== 'string') return '';
    var text = value.replace(/^\s+|\s+$/g, '');
    if (!text) return '';
    var m = ISO_RE.exec(text);
    if (!m) return '';
    var year = Number(m[1]);
    var month = Number(m[2]);
    var day = Number(m[3]);
    if (month < 1 || month > 12) return '';
    var maxDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    if (day < 1 || day > maxDay) return '';
    if (m[4] !== undefined) {
      if (Number(m[4]) > 23 || Number(m[5]) > 59) return '';
      if (m[6] !== undefined && Number(m[6]) > 59) return '';
      var zone = m[8];
      if (zone && zone !== 'Z' && zone !== 'z') {
        var digits = zone.slice(1).replace(':', '');
        if (Number(digits.slice(0, 2)) > 23 || Number(digits.slice(2, 4)) > 59) return '';
      }
    }
    return isFinite(Date.parse(text)) ? text : '';
  }

  /* ---------- 规范化与指纹 ---------- */

  // 规范化深拷贝：只保留已知 15 个字段，缺失或类型不符时回退到安全默认值。
  function canonicalState(state) {
    var raw = isPlainObject(state) ? state : {};
    var lessonsRaw = isPlainObject(raw.lessons) ? raw.lessons : {};
    var manualRaw = isPlainObject(raw.manualOn) ? raw.manualOn : {};
    var lookRaw = isPlainObject(raw.look) ? raw.look : {};
    var cardRaw = isPlainObject(raw.cardNew) ? raw.cardNew : {};

    var out = {
      lesson: numberOr(raw.lesson, 1),
      group: raw.group === 'daily' ? 'daily' : 'business',
      lessons: {
        business: numberOr(lessonsRaw.business, 1),
        daily: numberOr(lessonsRaw.daily, 13)
      },
      manualOn: {
        business: stringOr(manualRaw.business, ''),
        daily: stringOr(manualRaw.daily, '')
      },
      days: Array.isArray(raw.days) ? cloneValue(raw.days) : [],
      done: isPlainObject(raw.done) ? cloneValue(raw.done) : {},
      completedOn: isPlainObject(raw.completedOn) ? cloneValue(raw.completedOn) : {},
      recent: isPlainObject(raw.recent) ? cloneValue(raw.recent) : {},
      positions: isPlainObject(raw.positions) ? cloneValue(raw.positions) : {},
      stars: Array.isArray(raw.stars) ? cloneValue(raw.stars) : [],
      items: isPlainObject(raw.items) ? cloneValue(raw.items) : {},
      seq: numberOr(raw.seq, 0),
      reviews: numberOr(raw.reviews, 0),
      look: {
        outfit: numberOr(lookRaw.outfit, 0),
        pose: numberOr(lookRaw.pose, 1)
      },
      cardNew: {
        day: stringOr(cardRaw.day, ''),
        count: numberOr(cardRaw.count, 0)
      }
    };
    return cloneValue(out);
  }

  // 稳定指纹：规范化状态的 JSON 文本（所有对象键按字典序排序，不含信封 exportedAt）。
  function fingerprint(stateOrEnvelope) {
    return JSON.stringify(canonicalState(extractState(stateOrEnvelope)));
  }

  /* ---------- 摘要 ---------- */

  function summarizeState(state) {
    var raw = isPlainObject(state) ? state : {};
    var items = isPlainObject(raw.items) ? raw.items : {};
    var done = isPlainObject(raw.done) ? raw.done : {};
    var doneKeys = Object.keys(done);
    var doneTasks = 0;
    var completedLessons = 0;
    for (var i = 0; i < doneKeys.length; i++) {
      var list = done[doneKeys[i]];
      if (!Array.isArray(list)) continue;
      doneTasks += list.length;
      if (list.indexOf(0) !== -1 && list.indexOf(1) !== -1 && list.indexOf(2) !== -1) {
        completedLessons += 1;
      }
    }
    var reviews = Number(raw.reviews);
    if (!isFinite(reviews)) reviews = 0;
    var stars = Array.isArray(raw.stars) ? raw.stars : [];
    var days = Array.isArray(raw.days) ? raw.days : [];
    return {
      learned: Object.keys(items).length,
      doneTasks: doneTasks,
      completedLessons: completedLessons,
      reviews: reviews,
      stars: stars.length,
      studyDays: days.length,
      lastDay: days.length ? days[days.length - 1] : ''
    };
  }

  /* ---------- 信封解析 ---------- */

  function parseEnvelope(input) {
    try {
      return parseEnvelopeInner(input);
    } catch (error) {
      return { ok: false, error: '备份内容无法读取，可能不是有效的 JSON 或不是本应用的学习记录备份。' };
    }
  }

  function parseEnvelopeInner(input) {
    var data = input;
    if (typeof data === 'string') {
      var text = data;
      if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
      try {
        data = JSON.parse(text);
      } catch (error) {
        return { ok: false, error: '备份内容不是有效的 JSON，请检查文件是否完整。' };
      }
    }
    if (!isPlainObject(data)) {
      return { ok: false, error: '备份内容不是本应用的学习记录备份（应为普通对象）。' };
    }
    if (data.format !== FORMAT) {
      return { ok: false, error: '备份内容不是本应用的学习记录备份（format 不匹配）。' };
    }
    if (data.version !== VERSION) {
      return { ok: false, error: '备份内容不是本应用的学习记录备份（version 不受支持）。' };
    }
    if (!isPlainObject(data.state)) {
      return { ok: false, error: '备份不是本应用的学习记录备份（缺少有效的 state）。' };
    }
    var exportedAt = normalizeIso(data.exportedAt);
    var state = cloneValue(data.state);
    return {
      ok: true,
      envelope: {
        format: FORMAT,
        version: VERSION,
        exportedAt: exportedAt,
        state: state
      },
      fingerprint: fingerprint(state),
      summary: summarizeState(state)
    };
  }

  /* ---------- 新旧比较 ---------- */

  function resolveExportedAt(explicit, source) {
    if (explicit !== undefined) return normalizeIso(explicit);
    if (isPlainObject(source) && !looksLikeState(source)) return normalizeIso(source.exportedAt);
    return '';
  }

  function compareStates(localState, remoteState, opts) {
    var options = isPlainObject(opts) ? opts : {};
    var localRaw = extractState(localState);
    var remoteRaw = extractState(remoteState);
    var summaryLocal = summarizeState(localRaw);
    var summaryRemote = summarizeState(remoteRaw);
    var equal = fingerprint(localRaw) === fingerprint(remoteRaw);
    var localExportedAt = resolveExportedAt(options.localExportedAt, localState);
    var remoteExportedAt = resolveExportedAt(options.remoteExportedAt, remoteState);
    var localMs = localExportedAt ? Date.parse(localExportedAt) : NaN;
    var remoteMs = remoteExportedAt ? Date.parse(remoteExportedAt) : NaN;
    var bothTimes = isFinite(localMs) && isFinite(remoteMs);
    var timeDiffMinutes = bothTimes ? Math.round((remoteMs - localMs) / 6000) / 10 : null;
    var newer;
    var reasons;

    if (equal) {
      newer = 'same';
      reasons = ['本地与云端的学习记录内容完全一致，无需同步。'];
    } else if (options.localIsBaseline === true) {
      // 本地内容与上次备份基线一致而云端不同：本地没有新改动，不应让本地旧状态覆盖云端。
      newer = 'remote';
      reasons = [
        '本地自上次备份后未改动，而云端备份与本地内容不同。',
        '本地内容与上次备份一致，建议以云端备份为准。'
      ];
    } else if (bothTimes && Math.abs(remoteMs - localMs) >= 60000) {
      if (remoteMs > localMs) {
        newer = 'remote';
        reasons = ['云端备份导出时间比本地记录晚约 ' + Math.abs(timeDiffMinutes) + ' 分钟，云端较新。'];
      } else {
        newer = 'local';
        reasons = ['本地记录时间比云端备份晚约 ' + Math.abs(timeDiffMinutes) + ' 分钟，本地较新。'];
      }
    } else {
      newer = 'unknown';
      if (bothTimes) {
        reasons = ['本地与云端内容不同，但双方导出时间相差不足 1 分钟，无法判断哪份更新（也可能双方均有修改），请手动确认。'];
      } else if (localExportedAt || remoteExportedAt) {
        reasons = ['本地与云端内容不同，但仅有一侧有有效的导出时间，无法判断哪份更新（也可能双方均有修改），请手动确认。'];
      } else {
        reasons = ['本地与云端内容不同，且缺少有效的导出时间，无法判断哪份更新（也可能双方均有修改），请手动确认。'];
      }
    }

    return {
      equal: equal,
      newer: newer,
      summaryLocal: summaryLocal,
      summaryRemote: summaryRemote,
      localExportedAt: localExportedAt,
      remoteExportedAt: remoteExportedAt,
      timeDiffMinutes: timeDiffMinutes,
      reasons: reasons
    };
  }

  /* ---------- 连接方向判定 ---------- */

  function hasLearningData(state) {
    if (!isPlainObject(state)) return false;
    var raw = state;
    var s = canonicalState(raw);
    if (s.lesson !== 1) return true;
    if (Object.keys(s.items).length > 0) return true;
    if (s.days.length > 0) return true;
    if (s.stars.length > 0) return true;
    if (Object.keys(s.positions).length > 0) return true;
    if (Number(s.reviews) > 0) return true;
    if (s.manualOn.business !== '' || s.manualOn.daily !== '') return true;
    if (s.look.outfit !== 0 || s.look.pose !== 1) return true;
    var doneKeys = Object.keys(s.done);
    for (var i = 0; i < doneKeys.length; i++) {
      var list = s.done[doneKeys[i]];
      if (Array.isArray(list) && list.length > 0) return true;
    }
    return false;
  }

  function summarizeRemote(remoteInfo) {
    if (!remoteInfo) return null;
    if (isPlainObject(remoteInfo.summary)) return cloneValue(remoteInfo.summary);
    if (remoteInfo.state !== undefined && remoteInfo.state !== null) {
      return summarizeState(remoteInfo.state);
    }
    return summarizeState({});
  }

  function classifyConnection(localState, remoteInfo, localHasData) {
    var localRaw = extractState(localState);
    var summaryLocal = summarizeState(localRaw);
    var hasRemote = !!remoteInfo;
    var hasLocal = typeof localHasData === 'boolean' ? localHasData : hasLearningData(localRaw);
    var summaryRemote = hasRemote ? summarizeRemote(remoteInfo) : null;
    var result = {
      direction: 'empty-remote',
      localHasData: hasLocal,
      remoteHasData: hasRemote,
      needsChoice: false,
      safeDefault: 'upload',
      summaryLocal: summaryLocal,
      summaryRemote: summaryRemote
    };

    if (!hasRemote) {
      // 远端没有备份文件：首次上传是唯一安全动作。
      return result;
    }
    if (!hasLocal) {
      // 本地没有学习数据而远端有备份：只能建议恢复，绝不能默认上传空状态覆盖云端。
      result.direction = 'local-empty-remote-has-data';
      result.needsChoice = false;
      result.safeDefault = 'restore';
      return result;
    }

    var remoteFp = '';
    if (typeof remoteInfo.fingerprint === 'string' && remoteInfo.fingerprint) {
      remoteFp = remoteInfo.fingerprint;
    } else if (remoteInfo.state !== undefined && remoteInfo.state !== null) {
      remoteFp = fingerprint(remoteInfo.state);
    }
    if (remoteFp && remoteFp === fingerprint(localRaw)) {
      result.direction = 'identical';
      result.needsChoice = false;
      result.safeDefault = 'none';
    } else {
      // 双方都有数据且内容不同：必须由用户显式选择方向，不提供默认覆盖。
      result.direction = 'both-have-data';
      result.needsChoice = true;
      result.safeDefault = 'none';
    }
    return result;
  }

  /* ---------- 令牌到期 ---------- */

  function decodeBase64Url(part) {
    try {
      var input = String(part).replace(/-/g, '+').replace(/_/g, '/');
      if (input.length % 4 === 1) return null;
      while (input.length % 4 !== 0) input += '=';
      if (typeof Buffer !== 'undefined' && typeof Buffer.from === 'function') {
        return Buffer.from(input, 'base64').toString('utf8');
      }
      if (typeof atob === 'function') {
        var binary = atob(input);
        if (typeof TextDecoder !== 'undefined') {
          var bytes = new Uint8Array(binary.length);
          for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          return new TextDecoder('utf-8').decode(bytes);
        }
        if (typeof decodeURIComponent === 'function' && typeof escape === 'function') {
          try {
            return decodeURIComponent(escape(binary));
          } catch (decodeError) {
            return binary;
          }
        }
        return binary;
      }
    } catch (error) {
      return null;
    }
    return null;
  }

  function unknownToken() {
    return { known: false, expMs: null, daysLeft: null, state: 'unknown' };
  }

  // 只读取 JWT payload 的 exp 做本地提示；不验证签名、不抛错、不回传令牌内容。
  function checkTokenExpiry(token) {
    try {
      if (typeof token !== 'string') return unknownToken();
      var parts = token.split('.');
      if (parts.length !== 3 || !parts[0] || !parts[1]) return unknownToken();
      var payloadText = decodeBase64Url(parts[1]);
      if (payloadText === null) return unknownToken();
      var payload = JSON.parse(payloadText);
      if (!isPlainObject(payload)) return unknownToken();
      var exp = payload.exp;
      if (typeof exp !== 'number' || !isFinite(exp)) return unknownToken();
      var expMs = exp * 1000;
      if (!isFinite(expMs)) return unknownToken();
      var now = Date.now();
      var daysLeft = Math.floor((expMs - now) / DAY_MS);
      var state;
      if (expMs <= now) state = 'expired';
      else if (daysLeft <= 7) state = 'soon';
      else state = 'ok';
      return { known: true, expMs: expMs, daysLeft: daysLeft, state: state };
    } catch (error) {
      return unknownToken();
    }
  }

  var api = {
    canonicalState: canonicalState,
    fingerprint: fingerprint,
    summarizeState: summarizeState,
    parseEnvelope: parseEnvelope,
    compareStates: compareStates,
    classifyConnection: classifyConnection,
    checkTokenExpiry: checkTokenExpiry
  };

  root.BACKUP_SYNC = api;
  if (typeof module !== 'undefined' && module && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
