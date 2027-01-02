/* Owen英语私厨 — 语音朗读
 * 原生普通脚本，使用浏览器 Web Speech API。
 * speak() 在调用栈内同步执行 synth.speak()，满足 iOS Safari 的点击手势要求。
 */
(function (window) {
  'use strict';

  var ERROR_UNSUPPORTED = '当前浏览器不支持语音朗读，请更换浏览器或使用系统朗读功能。';
  var ERROR_EMPTY = '没有可朗读的英文内容。';
  var ERROR_NO_ENGLISH = '当前设备没有可用的英语语音，请在系统设置中添加英语语音后重试。';
  var ERROR_SILENT = '未能播放语音，请检查设备音量和英语语音设置后重试。';
  var ERROR_THROWN = '语音播放启动失败，请稍后重试或更换浏览器。';
  var START_GUARD_MS = 4500;

  var runId = 0;
  var active = false;
  var activeUtterance = null;
  var currentText = '';
  var watchdog = null;

  function getSynth() {
    try {
      return window.speechSynthesis || null;
    } catch (err) {
      return null;
    }
  }

  function getUtteranceCtor() {
    try {
      return typeof window.SpeechSynthesisUtterance === 'function'
        ? window.SpeechSynthesisUtterance
        : null;
    } catch (err) {
      return null;
    }
  }

  function isEnglishVoice(voice) {
    if (!voice) return false;
    var lang = String(voice.lang || voice.language || '');
    return /^en(?:[-_]|$)/i.test(lang);
  }

  function getVoices() {
    var synth = getSynth();
    if (!synth || typeof synth.getVoices !== 'function') return [];
    try {
      var voices = synth.getVoices();
      return voices && typeof voices.length === 'number'
        ? Array.prototype.slice.call(voices)
        : [];
    } catch (err) {
      return [];
    }
  }

  /* 优先本地英语语音；没有本地英语语音时才退回在线英语语音。 */
  function pickVoice(voices) {
    var firstLocal = null;
    var firstAny = null;
    for (var i = 0; i < voices.length; i += 1) {
      var voice = voices[i];
      if (!isEnglishVoice(voice)) continue;
      if (!firstAny) firstAny = voice;
      if (voice.localService && !firstLocal) firstLocal = voice;
    }
    return firstLocal || firstAny;
  }

  /* 派发 voicechange CustomEvent，detail.text 为正在播放的英文，detail.error 为中文错误。 */
  function emitVoice(text, error) {
    var detail = { text: text || '', error: error || '' };
    var event = null;
    try {
      if (typeof window.CustomEvent === 'function') {
        event = new window.CustomEvent('voicechange', { detail: detail });
      }
    } catch (err) {
      event = null;
    }
    // CustomEvent 缺失或构造器抛错时继续尝试 document.createEvent 降级。
    if (!event) {
      try {
        if (window.document && typeof window.document.createEvent === 'function') {
          event = window.document.createEvent('CustomEvent');
          event.initCustomEvent('voicechange', false, false, detail);
        }
      } catch (err) {
        event = null;
      }
    }
    if (!event) return;
    try {
      window.dispatchEvent(event);
    } catch (err) {}
  }

  function setTimer(callback, ms) {
    if (typeof window.setTimeout === 'function') return window.setTimeout(callback, ms);
    return setTimeout(callback, ms);
  }

  function clearTimer(id) {
    if (id === null || typeof id === 'undefined') return;
    if (typeof window.clearTimeout === 'function') window.clearTimeout(id);
    else clearTimeout(id);
  }

  function clearWatchdog() {
    clearTimer(watchdog);
    watchdog = null;
  }

  function resetState() {
    clearWatchdog();
    active = false;
    activeUtterance = null;
    currentText = '';
  }

  function cancelEngine() {
    var synth = getSynth();
    if (!synth || typeof synth.cancel !== 'function') return;
    try {
      synth.cancel();
    } catch (err) {}
  }

  /* 只有当前这一轮朗读能结束自己；旧语音的 end/error 事件会被忽略。 */
  function settle(token, errorText) {
    if (token !== runId) return;
    runId += 1;
    resetState();
    emitVoice('', errorText || '');
  }

  function errorMessageFor(code) {
    switch (code) {
      case 'not-allowed':
        return '浏览器未允许播放语音，请再次点击朗读按钮重试。';
      case 'language-unavailable':
      case 'voice-unavailable':
        return '当前设备缺少可用的英语语音，请在系统设置中添加英语语音后重试。';
      case 'network':
        return '在线语音需要网络连接，请改用离线英语语音后重试。';
      case 'audio-hardware':
        return '未能访问音频设备，请检查音量、耳机或系统声音设置后重试。';
      case 'synthesis-failed':
        return '语音播放失败，请稍后重试或更换浏览器。';
      default:
        return ERROR_SILENT;
    }
  }

  function available() {
    var synth = getSynth();
    return !!(synth && typeof synth.speak === 'function' && getUtteranceCtor());
  }

  /* 只有设备里确实存在本地英语语音时才为 true（对应离线可用）。 */
  function offline() {
    var voices = getVoices();
    for (var i = 0; i < voices.length; i += 1) {
      if (voices[i] && voices[i].localService && isEnglishVoice(voices[i])) return true;
    }
    return false;
  }

  function stop() {
    runId += 1;
    resetState();
    cancelEngine();
    emitVoice('', '');
    return true;
  }

  function speak(text, slow) {
    var content = text === null || typeof text === 'undefined'
      ? ''
      : String(text).replace(/\s+/g, ' ').trim();
    if (!content) {
      // 早退路径也必须先让当前轮失效并取消旧朗读，之后才派发错误状态，避免旧 utterance 的 onend 覆盖错误。
      runId += 1;
      resetState();
      cancelEngine();
      emitVoice('', ERROR_EMPTY);
      return false;
    }

    var synth = getSynth();
    var Utterance = getUtteranceCtor();
    if (!synth || typeof synth.speak !== 'function' || !Utterance) {
      runId += 1;
      resetState();
      cancelEngine();
      emitVoice('', ERROR_UNSUPPORTED);
      return false;
    }

    runId += 1;
    var token = runId;
    resetState();
    cancelEngine();

    var voices = getVoices();
    var voice = pickVoice(voices);
    if (voices.length > 0 && !voice) {
      // 此前已完成 runId 递增、resetState 与 cancelEngine，旧朗读已失效并取消。
      runId += 1;
      emitVoice('', ERROR_NO_ENGLISH);
      return false;
    }

    var utterance = new Utterance(content);
    utterance.lang = voice && voice.lang ? voice.lang : 'en-US';
    if (voice) utterance.voice = voice;
    utterance.rate = slow ? 0.75 : 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    active = true;
    activeUtterance = utterance;
    currentText = content;

    utterance.onstart = function () {
      if (token !== runId) return;
      clearWatchdog();
    };
    utterance.onboundary = function () {
      if (token !== runId) return;
      clearWatchdog();
    };
    utterance.onend = function () {
      settle(token, '');
    };
    utterance.onerror = function (event) {
      if (token !== runId) return;
      var code = event && event.error ? String(event.error) : '';
      if (code === 'canceled' || code === 'interrupted') {
        settle(token, '');
        return;
      }
      settle(token, errorMessageFor(code));
    };

    /* 个别设备接受 speak 却从未启动，定时兜底避免界面一直停留在朗读状态。 */
    watchdog = setTimer(function () {
      watchdog = null;
      if (token !== runId || !active) return;
      var currentSynth = getSynth();
      if (currentSynth && (currentSynth.speaking || currentSynth.pending)) return;
      settle(token, ERROR_SILENT);
    }, START_GUARD_MS);

    emitVoice(content, '');
    try {
      synth.speak(utterance);
    } catch (err) {
      settle(token, ERROR_THROWN);
      return false;
    }
    return true;
  }

  window.Voice = {
    available: available,
    speak: speak,
    stop: stop,
    offline: offline
  };
})(window);
