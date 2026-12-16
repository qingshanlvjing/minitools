/* 疾风环道 · 音效：全部用 Web Audio 实时合成，不打包音频文件；环境不支持时自动静音 */
(function (global) {
  'use strict';

  var ctx = null, master = null, nodes = null, noiseBuf = null, enabled = true;
  var last = {};

  function build() {
    var n = {}, t = ctx;
    function osc(type) { var o = t.createOscillator(); o.type = type; o.start(); return o; }
    function gain(v) { var g = t.createGain(); g.gain.value = v; return g; }
    function filter(type, f, q) { var b = t.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q || 1; return b; }

    /* 玩家引擎：三个振荡器 + 低通，音高随转速变化 */
    n.engGain = gain(0);
    n.engFilter = filter('lowpass', 500, 1.4);
    n.o1 = osc('sawtooth'); n.o2 = osc('square'); n.o3 = osc('sawtooth');
    var g1 = gain(0.5), g2 = gain(0.34), g3 = gain(0.16);
    n.o1.connect(g1); n.o2.connect(g2); n.o3.connect(g3);
    g1.connect(n.engFilter); g2.connect(n.engFilter); g3.connect(n.engFilter);
    n.engFilter.connect(n.engGain); n.engGain.connect(master);

    /* 最近的对手引擎 */
    n.othGain = gain(0);
    n.othFilter = filter('lowpass', 420, 1);
    n.p1 = osc('sawtooth'); n.p2 = osc('square');
    var h1 = gain(0.5), h2 = gain(0.3);
    n.p1.connect(h1); n.p2.connect(h2);
    h1.connect(n.othFilter); h2.connect(n.othFilter);
    n.othFilter.connect(n.othGain); n.othGain.connect(master);

    /* 噪声源：胎噪、风噪、氮气 */
    var len = Math.floor(t.sampleRate * 2);
    noiseBuf = t.createBuffer(1, len, t.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    n.noise = t.createBufferSource();
    n.noise.buffer = noiseBuf;
    n.noise.loop = true;
    n.sqFilter = filter('bandpass', 1150, 5); n.sqGain = gain(0);
    n.windFilter = filter('lowpass', 420, 0.7); n.windGain = gain(0);
    n.nitroFilter = filter('bandpass', 2300, 0.8); n.nitroGain = gain(0);
    n.noise.connect(n.sqFilter); n.sqFilter.connect(n.sqGain); n.sqGain.connect(master);
    n.noise.connect(n.windFilter); n.windFilter.connect(n.windGain); n.windGain.connect(master);
    n.noise.connect(n.nitroFilter); n.nitroFilter.connect(n.nitroGain); n.nitroGain.connect(master);
    n.noise.start();
    return n;
  }

  function unlock() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (typeof AC !== 'function') return false;
      try {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = enabled ? 0.5 : 0;
        master.connect(ctx.destination);
        nodes = build();
      } catch (err) {
        ctx = null; master = null; nodes = null;
        return false;
      }
    }
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      try { ctx.resume(); } catch (err2) { /* 忽略 */ }
    }
    return true;
  }

  function set(param, value, tc) {
    try { param.setTargetAtTime(value, ctx.currentTime, tc || 0.04); } catch (err) { /* 忽略 */ }
  }

  function setEngine(rpm, throttle, on) {
    if (!nodes) return;
    var f = rpm / 30;
    set(nodes.o1.frequency, f, 0.03);
    set(nodes.o2.frequency, f * 0.5, 0.03);
    set(nodes.o3.frequency, f * 1.5, 0.03);
    set(nodes.engFilter.frequency, 260 + rpm * 0.22 + throttle * 900, 0.05);
    set(nodes.engGain.gain, on ? (0.06 + throttle * 0.1 + rpm / 8000 * 0.05) : 0, 0.06);
  }

  function setOther(rpm, dist, on) {
    if (!nodes) return;
    var f = rpm / 30 * 1.08;
    set(nodes.p1.frequency, f, 0.05);
    set(nodes.p2.frequency, f * 0.5, 0.05);
    set(nodes.othGain.gain, on ? Math.max(0, Math.min(0.1, 0.9 / (1 + dist / 6))) : 0, 0.08);
  }

  function setSqueal(amount) { if (nodes) set(nodes.sqGain.gain, Math.max(0, Math.min(1, amount)) * 0.11, 0.05); }
  function setWind(speed) {
    if (!nodes) return;
    set(nodes.windGain.gain, Math.max(0, Math.min(0.09, speed / 80 * 0.09)), 0.1);
    set(nodes.windFilter.frequency, 300 + speed * 12, 0.1);
  }
  function setNitro(on) { if (nodes) set(nodes.nitroGain.gain, on ? 0.1 : 0, 0.08); }

  function silence() {
    if (!nodes) return;
    set(nodes.engGain.gain, 0, 0.05); set(nodes.othGain.gain, 0, 0.05);
    set(nodes.sqGain.gain, 0, 0.05); set(nodes.windGain.gain, 0, 0.05); set(nodes.nitroGain.gain, 0, 0.05);
  }

  function tone(freq, dur, type, vol, slideTo, delay) {
    if (!ctx || !master) return;
    var t0 = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(master);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }

  function burst(dur, vol, freq, delay) {
    if (!ctx || !master || !noiseBuf) return;
    var t0 = ctx.currentTime + (delay || 0);
    var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noiseBuf;
    f.type = 'lowpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t0, Math.random()); src.stop(t0 + dur + 0.02);
  }

  var bank = {
    click: function () { tone(660, 0.06, 'sine', 0.12, 880); },
    beep: function () { tone(440, 0.2, 'square', 0.1); },
    go: function () { tone(880, 0.6, 'square', 0.13); tone(1320, 0.6, 'sine', 0.06); },
    hit: function (k) { burst(0.22, 0.2 + 0.25 * k, 900 + 900 * k); tone(110, 0.16, 'sine', 0.25 * k + 0.05, 50); },
    bump: function (k) { burst(0.12, 0.12 + 0.15 * k, 1400); tone(160, 0.09, 'triangle', 0.12 * k + 0.03, 90); },
    shift: function () { tone(150, 0.05, 'square', 0.04, 110); },
    lap: function () { tone(784, 0.14, 'triangle', 0.12); tone(1175, 0.22, 'triangle', 0.12, 0, 0.11); },
    finish: function () { var n = [523, 659, 784, 1046, 1318]; for (var i = 0; i < n.length; i++) tone(n[i], 0.24, 'triangle', 0.13, 0, i * 0.12); },
    wrong: function () { tone(220, 0.25, 'sawtooth', 0.08, 180); },
    nitro: function () { burst(0.35, 0.14, 3200); tone(300, 0.3, 'sawtooth', 0.05, 900); }
  };

  function play(name, k) {
    if (!enabled || !ctx || !master) return;
    var fn = bank[name];
    if (!fn) return;
    var now = Date.now(), gap = name === 'hit' ? 180 : (name === 'bump' ? 160 : 60);
    if (last[name] && now - last[name] < gap) return;
    last[name] = now;
    try { fn(k || 0); } catch (err) { /* 忽略 */ }
  }

  global.RaceSfx = {
    unlock: unlock,
    setEngine: setEngine,
    setOther: setOther,
    setSqueal: setSqueal,
    setWind: setWind,
    setNitro: setNitro,
    silence: silence,
    play: play,
    setEnabled: function (v) {
      enabled = !!v;
      if (master) set(master.gain, enabled ? 0.5 : 0, 0.02);
    },
    isEnabled: function () { return enabled; },
    available: function () { return !!ctx; },
    suspend: function () { if (ctx && ctx.state === 'running' && ctx.suspend) { try { ctx.suspend(); } catch (err) { /* 忽略 */ } } },
    resume: function () { if (ctx && ctx.state === 'suspended' && ctx.resume) { try { ctx.resume(); } catch (err2) { /* 忽略 */ } } }
  };
})(window);
