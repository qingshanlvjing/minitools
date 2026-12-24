/* 圣诞贺卡 · 音效与背景音乐（Web Audio 实时合成，不打包音频文件；环境不支持时自动静音）。
   旋律为原创的八音盒小曲：C 大调十六小节，A 段八小节 + B 段八小节，循环播放。 */
(function (global) {
  'use strict';

  var ctx = null;
  var master = null;
  var musicBus = null;
  var musicEnabled = true;
  var started = false;
  var timer = null;
  var nextTime = 0;
  var step = 0;
  var lastAt = {};

  var STEP = 0.215;       /* 一个八分音符的秒数，约 140 拍/分 */
  var LOOKAHEAD = 0.4;    /* 提前排程的时间窗，避免定时器抖动 */
  var TICK = 90;

  var LIMITS = { tap: 0.05, add: 0.06, remove: 0.08, chime: 0.4 };

  function midi(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  /* [MIDI 音高, 占用步数]；0 表示休止 */
  var MELODY = [
    /* A 段 */
    [76, 1], [79, 1], [84, 1], [79, 1], [76, 1], [79, 1], [81, 1], [79, 1],
    [76, 1], [81, 1], [84, 1], [81, 1], [76, 1], [81, 1], [83, 1], [81, 1],
    [77, 1], [81, 1], [84, 1], [81, 1], [77, 1], [81, 1], [86, 1], [84, 1],
    [74, 1], [79, 1], [83, 1], [79, 1], [74, 1], [79, 1], [81, 1], [83, 1],
    [84, 1], [79, 1], [76, 1], [79, 1], [84, 1], [86, 1], [88, 1], [86, 1],
    [84, 1], [81, 1], [76, 1], [81, 1], [84, 1], [83, 1], [81, 1], [76, 1],
    [77, 1], [81, 1], [84, 1], [81, 1], [79, 1], [83, 1], [86, 1], [83, 1],
    [84, 1], [88, 1], [91, 1], [88, 1], [84, 3], [0, 1],
    /* B 段 */
    [81, 1], [84, 1], [89, 1], [84, 1], [81, 1], [84, 1], [86, 1], [84, 1],
    [79, 1], [84, 1], [88, 1], [84, 1], [79, 1], [84, 1], [86, 1], [88, 1],
    [83, 1], [86, 1], [91, 1], [86, 1], [83, 1], [86, 1], [88, 1], [86, 1],
    [84, 1], [88, 1], [93, 1], [88, 1], [84, 1], [83, 1], [81, 1], [79, 1],
    [81, 1], [84, 1], [89, 1], [88, 1], [86, 1], [84, 1], [81, 1], [77, 1],
    [79, 1], [84, 1], [88, 1], [86, 1], [84, 1], [83, 1], [79, 1], [76, 1],
    [74, 1], [79, 1], [83, 1], [81, 1], [79, 1], [81, 1], [83, 1], [86, 1],
    [84, 1], [88, 1], [91, 1], [88, 1], [84, 4]
  ];

  /* 每小节 8 步的根音（MIDI），0 表示不配低音 */
  var BASS = [48, 45, 41, 43, 48, 45, 41, 48, 41, 48, 43, 45, 41, 48, 43, 48];

  /* 展开成逐步事件表：n 旋律音高，b 低音音高，l 本步占用的步数 */
  var SEQ = [];
  (function build() {
    var i, pos = 0;
    for (i = 0; i < MELODY.length; i++) {
      SEQ.push({
        n: MELODY[i][0],
        l: MELODY[i][1],
        b: pos % 8 === 0 ? BASS[Math.floor(pos / 8)] : (pos % 8 === 4 ? BASS[Math.floor(pos / 8)] + 7 : 0)
      });
      pos += MELODY[i][1];
    }
  })();

  function unlock() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (typeof AC !== 'function') return false;
      try {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.6;
        master.connect(ctx.destination);
        musicBus = ctx.createGain();
        musicBus.gain.value = 1;
        musicBus.connect(master);
      } catch (err) {
        ctx = null;
        master = null;
        musicBus = null;
        return false;
      }
    }
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      try { ctx.resume(); } catch (err2) { /* 忽略 */ }
    }
    return true;
  }

  /* 八音盒音色：基音快速起振后指数衰减，叠加两个短促的泛音 */
  function box(freq, t, vel, dur) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    var o2 = ctx.createOscillator();
    var g2 = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(vel * 0.28, t + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(musicBus);
    o.start(t);
    o.stop(t + dur + 0.05);

    o2.type = 'sine';
    o2.frequency.setValueAtTime(freq * 3, t);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(vel * 0.16, t + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o2.connect(g2);
    g2.connect(musicBus);
    o2.start(t);
    o2.stop(t + 0.2);
  }

  function bass(freq, t, vel, dur) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(musicBus);
    o.start(t);
    o.stop(t + dur + 0.05);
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
    tap: function () { tone(880, 0.05, 'sine', 0.07, 1100); },
    add: function () { seq([1046, 1318], 0.1, 'triangle', 0.09, 0.05); },
    remove: function () { tone(520, 0.12, 'sine', 0.08, 330); },
    chime: function () { seq([1046, 1318, 1568, 2093], 0.22, 'sine', 0.1, 0.09); }
  };

  function play(name) {
    if (!ctx || !master) return;
    var fn = bank[name];
    if (!fn) return;
    var now = Date.now();
    var limit = LIMITS[name] || 0.05;
    if (lastAt[name] && now - lastAt[name] < limit * 1000) return;
    lastAt[name] = now;
    try { fn(); } catch (err) { /* 忽略 */ }
  }

  /* ---------- 背景音乐 ---------- */

  function schedule() {
    if (!ctx || !musicEnabled) return;
    var guard = 0;
    while (nextTime < ctx.currentTime + LOOKAHEAD && guard < 16) {
      var ev = SEQ[step];
      if (ev.n > 0) box(midi(ev.n), nextTime, 0.15, Math.max(0.9, ev.l * STEP * 2.4));
      if (ev.b > 0) bass(midi(ev.b), nextTime, ev.b < 50 ? 0.13 : 0.08, STEP * 3.4);
      nextTime += ev.l * STEP;
      step = (step + 1) % SEQ.length;
      guard++;
    }
  }

  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startMusic() {
    if (!unlock()) return false;
    started = true;
    if (timer) return true;
    nextTime = ctx.currentTime + 0.08;
    step = 0;
    schedule();
    timer = setInterval(schedule, TICK);
    return true;
  }

  function setMusicEnabled(on) {
    musicEnabled = !!on;
    if (!ctx) return;
    try {
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setTargetAtTime(musicEnabled ? 1 : 0, ctx.currentTime, 0.04);
    } catch (err) { /* 忽略 */ }
    if (!musicEnabled) {
      stopTimer();
    } else {
      startMusic();
    }
  }

  function isMusicEnabled() { return musicEnabled; }
  function isStarted() { return started; }

  /* 页面进入后台时停拍，回到前台继续 */
  function setPageVisible(visible) {
    if (!ctx) return;
    if (!visible) {
      stopTimer();
      if (typeof ctx.suspend === 'function') {
        try { ctx.suspend(); } catch (err) { /* 忽略 */ }
      }
    } else {
      if (typeof ctx.resume === 'function') {
        try { ctx.resume(); } catch (err2) { /* 忽略 */ }
      }
      if (musicEnabled) startMusic();
    }
  }

  global.CardAudio = {
    unlock: unlock,
    play: play,
    startMusic: startMusic,
    setMusicEnabled: setMusicEnabled,
    isMusicEnabled: isMusicEnabled,
    isStarted: isStarted,
    setPageVisible: setPageVisible,
    available: function () { return !!ctx; }
  };
})(window);
