/* 果冻消消乐 · 音效与背景音乐（Web Audio 实时合成，不打包音频文件；环境不支持时自动静音） */
(function (global) {
  'use strict';

  var ctx = null;
  var master = null;
  var musicBus = null;
  var sfxEnabled = true;
  var musicEnabled = true;
  var musicTimer = null;
  var musicStep = 0;
  var lastAt = {};
  var secondStart = 0;
  var secondCount = 0;

  var LIMITS = { click: 0.05, swap: 0.06, match: 0.04, combo: 0.08, invalid: 0.2, finish: 0.6, shuffle: 0.3, special: 0.12, ice: 0.08, win: 0.8, lose: 0.8, star: 0.12, level: 0.3 };

  /* 五声音阶，避免半音带来的紧张感 */
  var SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  var PATTERN = [0, 2, 4, 3, 1, 4, 5, 3, 2, 4, 1, 2, 0, 3, 4, 2];
  var BASS = [130.81, 174.61, 196.0, 146.83];

  function unlock() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (typeof AC !== 'function') return false;
      try {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.5;
        master.connect(ctx.destination);
        musicBus = ctx.createGain();
        musicBus.gain.value = 0.5;
        musicBus.connect(master);
      } catch (err) {
        ctx = null;
        master = null;
        musicBus = null;
        return false;
      }
    }
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      try { ctx.resume(); } catch (err) { /* 忽略 */ }
    }
    return true;
  }

  function tone(freq, dur, type, vol, slideTo, delay, bus) {
    if (!ctx || !master) return;
    var target = bus || master;
    var t0 = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(target);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function seq(notes, dur, type, vol, gap) {
    for (var i = 0; i < notes.length; i++) tone(notes[i], dur, type, vol, 0, i * gap);
  }

  var bank = {
    click: function () { tone(660, 0.05, 'sine', 0.1, 880); },
    swap: function () { tone(520, 0.08, 'sine', 0.09, 720); },
    match: function () { tone(784, 0.12, 'triangle', 0.11, 1046); },
    combo: function () { seq([784, 1046, 1318], 0.12, 'triangle', 0.1, 0.055); },
    invalid: function () { tone(220, 0.14, 'square', 0.05, 160); },
    finish: function () { seq([523, 659, 784, 1046], 0.2, 'sine', 0.12, 0.1); },
    shuffle: function () { tone(392, 0.25, 'sine', 0.08, 620); },
    special: function () { seq([1046, 1318, 1568], 0.14, 'triangle', 0.11, 0.05); },
    ice: function () { seq([1568, 2093], 0.08, 'square', 0.04, 0.04); },
    star: function () { tone(1318, 0.16, 'triangle', 0.1, 1760); },
    level: function () { seq([523, 659, 784], 0.12, 'sine', 0.09, 0.08); },
    win: function () { seq([523, 659, 784, 1046, 1318], 0.22, 'triangle', 0.12, 0.11); },
    lose: function () { seq([440, 392, 330], 0.26, 'sine', 0.1, 0.16); }
  };

  function play(name) {
    if (!sfxEnabled || !ctx) return;
    var fn = bank[name];
    if (!fn) return;
    var now = Date.now();
    var limit = LIMITS[name] || 0.05;
    if (lastAt[name] && now - lastAt[name] < limit * 1000) return;
    if (now - secondStart > 1000) {
      secondStart = now;
      secondCount = 0;
    }
    if (secondCount >= 18) return;
    secondCount++;
    lastAt[name] = now;
    try { fn(); } catch (err) { /* 忽略 */ }
  }

  /* ---------- 背景音乐：轻五指琶音，循环播放 ---------- */

  function musicTick() {
    if (!musicEnabled || !ctx || !musicBus) return;
    var note = SCALE[PATTERN[musicStep % PATTERN.length]];
    tone(note, 0.85, 'triangle', 0.045, 0, 0, musicBus);
    if (musicStep % 8 === 0) {
      var bass = BASS[(musicStep / 8) % BASS.length];
      tone(bass, 1.6, 'sine', 0.06, 0, 0, musicBus);
    }
    if (musicStep % 16 === 8) {
      tone(note * 2, 0.5, 'sine', 0.02, 0, 0.22, musicBus);
    }
    musicStep++;
  }

  function startMusic() {
    if (!unlock() || musicTimer) return;
    musicEnabled = true;
    musicTick();
    musicTimer = setInterval(musicTick, 420);
  }

  function stopMusicTimer() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function setMusicEnabled(on) {
    musicEnabled = !!on;
    if (!musicEnabled) {
      stopMusicTimer();
      return;
    }
    /* 未解锁音频时不主动创建 AudioContext，等用户首次点击后再起拍 */
    if (ctx) startMusic();
  }

  function isMusicEnabled() { return musicEnabled; }

  /* 页面进入后台时暂停节拍，回到前台继续 */
  function setPageVisible(visible) {
    if (!visible) {
      stopMusicTimer();
    } else if (musicEnabled && ctx) {
      startMusic();
    }
  }

  global.MatchSfx = {
    unlock: unlock,
    play: play,
    startMusic: startMusic,
    setMusicEnabled: setMusicEnabled,
    isMusicEnabled: isMusicEnabled,
    setPageVisible: setPageVisible,
    setEnabled: function (value) { sfxEnabled = !!value; },
    isEnabled: function () { return sfxEnabled; },
    available: function () { return !!ctx; }
  };
})(window);
