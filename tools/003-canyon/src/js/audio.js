/* 峡谷对决 · 音效（用 Web Audio 实时合成，不打包音频文件；环境不支持时自动静音） */
(function (global) {
  'use strict';

  var ctx = null;
  var master = null;
  var enabled = true;
  var lastAt = {};
  var frameStart = 0;
  var frameCount = 0;
  var LIMITS = {
    click: 0.05, shoot: 0.08, slash: 0.08, hit: 0.05, skill: 0.1, dash: 0.1,
    kill: 0.2, death: 0.2, tower: 0.2, levelup: 0.2, win: 0.5, lose: 0.5
  };

  function unlock() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (typeof AC !== 'function') return false;
      try {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.45;
        master.connect(ctx.destination);
      } catch (err) {
        ctx = null;
        master = null;
        return false;
      }
    }
    if (ctx && ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      try { ctx.resume(); } catch (err) { /* 忽略 */ }
    }
    return true;
  }

  function tone(freq, dur, type, vol, slideTo, delay) {
    if (!ctx || !master) return;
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
    gain.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function seq(notes, dur, type, vol, gap) {
    for (var i = 0; i < notes.length; i++) tone(notes[i], dur, type, vol, 0, i * gap);
  }

  var bank = {
    click: function () { tone(660, 0.06, 'sine', 0.12, 880); },
    shoot: function () { tone(900, 0.07, 'triangle', 0.06, 1400); },
    slash: function () { tone(520, 0.09, 'sawtooth', 0.05, 260); },
    hit: function () { tone(240, 0.06, 'square', 0.04, 180); },
    skill: function () { tone(440, 0.28, 'sine', 0.16, 880); tone(660, 0.28, 'triangle', 0.08, 1320, 0.03); },
    dash: function () { tone(300, 0.16, 'sine', 0.1, 900); },
    kill: function () { seq([523, 659, 784, 1046], 0.12, 'triangle', 0.14, 0.07); },
    death: function () { tone(320, 0.5, 'sawtooth', 0.09, 110); },
    tower: function () { tone(90, 0.6, 'sine', 0.35, 40); tone(180, 0.3, 'square', 0.07, 60); },
    levelup: function () { seq([392, 523, 659, 784], 0.12, 'sine', 0.12, 0.06); },
    win: function () { seq([523, 659, 784, 1046, 1318], 0.22, 'triangle', 0.14, 0.12); },
    lose: function () { seq([392, 330, 262, 196], 0.26, 'sine', 0.12, 0.14); }
  };

  function play(name) {
    if (!enabled || !ctx || !master) return;
    var fn = bank[name];
    if (!fn) return;
    var now = Date.now();
    var limit = LIMITS[name] || 0.05;
    if (lastAt[name] && now - lastAt[name] < limit * 1000) return;
    if (now - frameStart > 1000) {
      frameStart = now;
      frameCount = 0;
    }
    if (frameCount >= 16) return;
    frameCount++;
    lastAt[name] = now;
    try { fn(); } catch (err) { /* 忽略 */ }
  }

  global.CanyonSfx = {
    unlock: unlock,
    play: play,
    setEnabled: function (value) { enabled = !!value; },
    isEnabled: function () { return enabled; },
    available: function () { return !!ctx; }
  };
})(window);
