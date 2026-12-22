var Online = class {
  constructor() {
  }
  get enabled() {
    return false;
  }
  get mode() {
    return false;
  }
  get session() {
    return void 0;
  }
  get dialog() {
    return { open: false };
  }
  boot() {
  }
  back() {
    return false;
  }
  menu() {
  }
  submit() {
  }
};
var __sgStore = (function() {
  var mem = new Map();
  return {
    getItem(k) {
      return mem.has(k) ? mem.get(k) : null;
    },
    setItem(k, v) {
      mem.set(k, String(v));
    },
    removeItem(k) {
      mem.delete(k);
    }
  };
})();
const __vite__mapDeps = (i2, m2 = __vite__mapDeps, d2 = m2.f || (m2.f = ["./select-BbWM0qqh.js", "./formation-BJ2HbTJH.js", "./math-BeznQeaw.js", "./select-DW32hrnA.css", "./game-D4p1ukqj.js", "./world-nTRmKwOz.js", "./rolldown-runtime-P3Pd_6ND.js", "./portrait-BIrRc5Aw.js", "./three-BwUlB-bb.js", "./models-Dr93gRH9.js", "./game-71j0XDET.css"])) => i2.map((i3) => d2[i3]);
var t = void 0, n = false, r;
function i() {
}
function a() {
}
function o() {
}
function s() {
}
function c() {
}
function l(e2) {
  return e2 < 1e6 ? Math.max(1, Math.ceil(e2 / 1e3)) + ` KB` : (e2 / 1e6).toFixed(1) + ` MB`;
}
function u() {
  return ``;
}
function d() {
  return () => {
  };
}
var f = class {
  gain;
  index = 0;
  scheduled = false;
  generation = 0;
  due = 0;
  timer = 0;
  nodes = /* @__PURE__ */ new Set();
  loading;
  update(e2, t2) {
    let n2 = t2.muted ? 0 : 0.5 * t2.music * t2.master;
    !e2 || !n2 ? this.stop(0.05) : (this.gain || (this.gain = e2.createGain(), this.gain.gain.value = 0, this.gain.connect(e2.destination)), this.gain.gain.setTargetAtTime(n2, e2.currentTime, 0.044), this.scheduled || (this.scheduled = true, this.advance(e2, this.generation)));
  }
  async advance(e2, t2, n2 = 0) {
    if (t2 === this.generation) {
      if (this.due - e2.currentTime > 3.25) this.timer = window.setTimeout(() => this.advance(e2, t2), Math.min(6400, (this.due - e2.currentTime - 3) * 1e3));
      else {
        this.loading = new AbortController();
        try {
          let n3 = [`1b23d0c8f254be1b`, `68656ff6a47066a7`, `15455cfaf082e762`, `0e93f7d87fce7ba3`, `587cb661d844ad27`, `1eb3891be08d7c8e`, `44bf8c20c11d3e85`, `f9fcaa30f1e18cfe`, `d8d0eca13bbf2573`, `062b23620a1dc28c`][this.index], r2 = `./art/score/` + this.index + `.mp3` + (n3 ? `?sg=` + n3 : ``), i2 = { ok: false, status: 404 };
          if (!i2.ok) throw Error(String(i2.status));
          let a2 = await e2.decodeAudioData(await i2.arrayBuffer());
          if (this.generation !== t2) return;
          let o2 = this.due < e2.currentTime + 0.035, s2 = Math.max(e2.currentTime + 0.035, this.due), c2 = e2.createGain(), l2 = e2.createBufferSource();
          l2.buffer = a2, c2.gain.setValueAtTime(0, s2), c2.gain.linearRampToValueAtTime(1, s2 + (o2 ? 0.86 : 0.086)), c2.gain.setValueAtTime(1, s2 + 9), c2.gain.linearRampToValueAtTime(0, s2 + 9.086), l2.connect(c2).connect(this.gain), l2.onended = () => {
            l2.disconnect(), c2.disconnect(), this.nodes.delete(l2);
          }, this.nodes.add(l2), l2.start(s2), this.index = (this.index + 1) % 10, this.due = s2 + 9, this.timer = window.setTimeout(() => this.advance(e2, t2), 5650);
        } catch {
          if (t2 !== this.generation) return;
          if (n2 < 2) {
            this.timer = window.setTimeout(() => this.advance(e2, t2, n2 + 1), n2 === 0 ? 300 : 850);
            return;
          }
          this.scheduled = false, this.due = 0;
        }
      }
    }
  }
  stop(e2 = 0.44) {
    if (!this.gain) return;
    ++this.generation, this.scheduled = false, clearTimeout(this.timer), this.loading?.abort();
    let t2 = this.gain, n2 = t2.context.currentTime;
    t2.gain.setTargetAtTime(0, n2, e2 * 0.22);
    for (let t3 of this.nodes) t3.stop(n2 + e2);
    this.nodes.clear(), window.setTimeout(() => t2.disconnect(), e2 * 1e3 + 75), this.gain = void 0, this.due = this.index = 0;
  }
}, p = { button: [0, 0.29], pilot: [0.29, 0.5], move: [0.79, 0.43], open: [1.22, 0.94] }, m = class {
  audio;
  fetching = false;
  bus;
  last;
  async warm(e2) {
    if (!(this.audio || this.fetching)) {
      this.fetching = true;
      try {
        let t2 = { ok: false };
        t2.ok && (this.audio = await e2.decodeAudioData(await t2.arrayBuffer()));
      } catch {
      } finally {
        this.fetching = false;
      }
    }
  }
  volume(e2) {
    this.bus && this.bus.gain.setTargetAtTime(e2.muted ? 0 : e2.master * e2.sfx, this.bus.context.currentTime, 8e-3);
  }
  play(e2, t2, n2) {
    this.bus || (this.bus = e2.createGain(), this.bus.gain.value = t2.master * t2.sfx, this.bus.connect(e2.destination)), this.volume(t2);
    let r2 = e2.currentTime;
    this.last?.gain.setTargetAtTime(0, r2, 0.011);
    let i2 = this.last = e2.createGain();
    if (i2.connect(this.bus), this.audio) {
      let [t3, a3] = p[n2], o3 = e2.createBufferSource();
      o3.buffer = this.audio, o3.connect(i2), i2.gain.value = 0.47, o3.onended = () => {
        o3.disconnect(), i2.disconnect();
      }, o3.start(r2, t3, a3);
      return;
    }
    let a2 = n2 === `open`, o2 = a2 ? [329.63, 493.88, 659.26, 987.77] : [659.26, 987.77];
    for (let [t3, n3] of o2.entries()) {
      let s2 = e2.createOscillator(), c2 = e2.createGain();
      s2.frequency.value = n3;
      let l2 = r2 + t3 * (a2 ? 0.076 : 0.023), u2 = a2 ? 0.54 : 0.21;
      c2.gain.setValueAtTime(1e-4, l2), c2.gain.exponentialRampToValueAtTime((a2 ? 0.045 : 0.027) / (1 + t3 * 0.62), l2 + 8e-3), c2.gain.exponentialRampToValueAtTime(1e-4, l2 + u2), s2.connect(c2).connect(i2), s2.onended = () => {
        s2.disconnect(), c2.disconnect(), t3 === o2.length - 1 && i2.disconnect();
      }, s2.start(l2), s2.stop(l2 + u2 + 0.01);
    }
  }
}, h = { full: `M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5`, shrink: `M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5`, gear: `M9 4l.9-2h4.2l.8 2.3 2.5 1.3 2.6-.2 2 3.5-1.6 2v2.4l1.5 1.8-2 3.5-2.4-.2-2.4 1.3-.9 2.3H10l-.9-2.3-2.5-1.3-2.4.2-2-3.5 1.4-2v-2.3l-1.4-2 2-3.4 2.5.2Z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0`, sound: `M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14`, muted: `M3 9h4l5-4v14l-5-4H3z M16 9l6 6 M22 9l-6 6`, book: `M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14M6 8l3 .5 M15 8.5l3-.5`, back: `M21 12H3m8-8-8 8 8 8`, close: `M5 5l14 14M5 19 19 5`, next: `m8 5 7 7-7 7`, prev: `m16 5-7 7 7 7`, arrow: `M3 12h17M14 5l7 7-7 7`, chevron: `m6 9 6 6 6-6`, video: `M2 4h20v13H2z M8 21h8 M12 17v4`, aim: `M12 2v5 M12 17v5 M2 12h5 M17 12h5 M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M12 11v2`, sun: `M12 2v2 M12 20v2 M2 12h2 M20 12h2 M17 17l2 2 M5 5l2 2 M5 19l2-2 M17 7l2-2 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0`, star: `m12 1 2 8 8 3-8 3-2 8-2-8-8-3 8-3z`, check: `m4 12 6 6 10-12`, info: `M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.5`, turn: `M5 7Q2 8 2 11c0 7 20 7 20 0q0-3-4-4 M5 12l-1-5-4 2 m10 10 3-3-3-3`, reset: `M5 8a8 8 0 1 1-1 7M5 3v5h5`, play: `M6 4l13 8-13 8z`, pause: `M9 4v16M15 4v16` }, g = (e2) => `<svg class="sky-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${h[e2]}"/></svg>`, _ = (e2, t2, n2) => `<button class="sky-orb" type="button" data-action="${e2}" title="${t2}" aria-label="${t2}">${g(n2)}</button>`, v = `<svg class="sky-sigil" viewBox="0 0 324 112" fill="none" aria-hidden="true">
<defs>
<linearGradient id="skyOre" x2=".1" y2="1"><stop stop-color="#ffefcb"/><stop offset=".26" stop-color="#d89137"/><stop offset=".62" stop-color="#fff0bf"/><stop offset="1" stop-color="#935323"/></linearGradient>
<linearGradient id="skyStar" x2="0" y2="1"><stop stop-color="#fcfded"/><stop offset="1" stop-color="#60e2f5"/></linearGradient>
</defs>
<g stroke="url(#skyOre)">
<circle cx="162" cy="57" r="38" stroke-width=".8"/><circle cx="162" cy="57" r="32" stroke-width="1.5" stroke-dasharray="72 18 11 21 57 9 3 19"/>
<path d="M40 57h64l8-3 5 3-5 3-8-3M284 57h-64l-8-3-5 3 5 3 8-3M122 90C85 84 66 65 67 45M202 90c37-6 56-25 55-45"/>
<path d="M111 87Q49 82 25 49q16 28 86 38M213 87q62-5 86-38-16 28-86 38" fill="url(#skyOre)"/>
<path d="M91 89l5-2 5 4-6 1zM233 89l-5-2-5 4 6 1zM7 55l14 2-14 2-5-2zM317 55l-14 2 14 2 5-2z" fill="#f7d494"/>
<path d="M162 2c7 48 6 46 51 55-43 5-43 7-51 52-7-43-8-47-51-52 42-8 45-8 51-55z" fill="url(#skyOre)" stroke-width="1.1"/>
<path d="m162 14-2 41-38 2 37 3 3 40 2-40 38-3-38-2z" stroke="none" fill="#fff7d9"/>
<path d="m162 35 12 22-12 24-12-24z" fill="#104155" stroke-width="2"/>
<path d="m162 41 7 16-7 16-7-16z" fill="url(#skyStar)"/>
<path d="m132 27 15 8-6 3-1 6z M192 27l-15 8 6 3 1 6z M132 87l15-8-6-3-1-6z M192 87l-15-8 6-3 1-6z" fill="url(#skyOre)"/>
</g></svg>`, y = `<svg class="sky-transit" viewBox="0 0 90 74" aria-hidden="true" focusable="false" fill="none">
  <defs>
    <linearGradient id="starmetal" x1=".35" y1="0" x2=".65" y2="1">
      <stop stop-color="#fff7df"/><stop offset=".2" stop-color="#ffce89"/><stop offset=".44" stop-color="#b96b4c"/>
      <stop offset=".7" stop-color="#ffdf9d"/><stop offset=".93" stop-color="#995039"/><stop offset="1" stop-color="#ffc594"/>
    </linearGradient>
    <radialGradient id="eclipse" fx=".31" fy=".8">
      <stop stop-color="#70fbea"/><stop offset=".36" stop-color="#117484"/><stop offset=".83" stop-color="#14263d"/><stop offset="1" stop-color="#240f27"/>
    </radialGradient>
  </defs>
  <circle cx="38" cy="37" r="31" fill="#121626" stroke="#080b1a" stroke-width="3"/>
  <circle cx="38" cy="37" r="31" stroke="url(#starmetal)" stroke-width="1.4"/>
  <circle cx="38" cy="37" r="28" stroke="#ffd8a0" opacity=".75" stroke-dasharray="1 4.33"/>
  <circle cx="38" cy="37" r="24" fill="url(#eclipse)" stroke="url(#starmetal)" stroke-width="2"/>
  <path fill="#201a36" d="M18 30A21 21 0 0 1 59 36A24 24 0 0 0 18 30"/>
  <g stroke="url(#starmetal)" stroke-linecap="round">
    <path d="M5 28A34 34 0 0 1 28 5M13 60A34 34 0 0 0 64 59M58 9A34 34 0 0 1 71 26" stroke-width="1.5"/>
    <path d="M63 22Q90 17 66 33C46 46 3 61 3 52Q2 49 12 43" stroke-width="1.3"/>
  </g>
  <g class="sky-transit-star">
    <path fill="#a8fff2" d="M38 11Q40 34 62 37Q40 40 38 63Q36 40 14 37Q36 34 38 11"/>
    <path fill="#fffdeb" d="M38 19L41 34L55 37L41 40L38 55L35 40L21 37L35 34Z"/>
  </g>
  <circle r="2.6" cx="63" cy="35" fill="#fff9d6"/>
  <path stroke="#ffd995" stroke-width="1.3" d="M36 5l2-4 2 4-2 4zM36 69l2 4 2-4-2-4z"/>
</svg>`, b = (e2, t2) => `<button type="button" class="sky-gem" data-${t2} data-action="${t2}">${y}<span>${e2}</span></button>`;
function x(e2) {
  let t2 = false;
  return `<div class="sky-tools">${_(`mute`, e2 ? `Turn sound on` : `Mute sound`, e2 ? `muted` : `sound`)}${t2 ? _(`full`, `Full screen`, `full`) : ``}${_(`settings`, `Settings`, `gear`)}</div>`;
}
function ee(e2) {
  let t2 = ``;
  for (let n2 = 1; n2 <= e2; n2++) t2 += `<i style="left:${n2 * 63.33 % 100}%;top:${(n2 * 37 + Math.sin(n2) * 5) % 100}%;--d:${n2 % 6 == 0 ? 3 : 1.5}px;--time:${5 + n2 % 6}s;--offset:-${n2 * 17.34 % 8}s"></i>`;
  return `<div class="sky-stars" aria-hidden="true">${t2}</div>`;
}
function te(e2, t2) {
  return `<div class="sky-home"><div class="sky-skyline"></div>${ee(29)}
    ${x(e2)}
    <div class="sky-title ${t2 ? `held` : ``}">
      <h1><picture><img class="sky-logo" width="1112" height="371" fetchpriority="high" src="./art/start/logo-648.webp" srcset="./art/start/logo-648.webp 648w, ./art/start/logo-1112.webp 1112w" sizes="(max-aspect-ratio:10/11) 87vw, 41vw" alt="Starglade"></picture></h1>
      <p class="sky-sub"><b>${(t2 ? document.documentElement.dataset.level : J?.theme) === "jackpot" ? "Jackpot City" : (t2 ? document.documentElement.dataset.level : J?.theme) === "palma" ? "Hotel Palma" : "Aster Reach"}</b><i></i>5v5</p>
      <div class="sky-play">${b(t2 ? `Resume` : `Play`, t2 ? `resume` : `start`)}</div>
      ${t2 ? `<button type="button" data-start data-action="start" class="sky-quiet">${g(`star`)} New match</button>` : ``}
      <div class="net-options">${online.enabled ? `<button type="button" data-action="online" class="sky-quiet net-play"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 6 0 0114 0v1M15 5a3.2 3.2 0 010 6M17 13a5 5 0 015 6"/></svg>Play online</button>` : ""}<button type="button" data-action="help" class="sky-quiet">${g(`book`)} How to play</button></div>
    </div>
  </div>`;
}
var S = `starglade.zenith.squad.1`, C = `starglade.zenith.options1`, w = `starglade.zenith.display.1`, T = [`master`, `music`, `sfx`, `ambience`, `voice`], E = /* @__PURE__ */ new Map();
function D(e2) {
  if (E.has(e2)) return E.get(e2);
  try {
    return __sgStore.getItem(e2);
  } catch {
    return null;
  }
}
function ne(e2) {
  try {
    let t2 = JSON.parse(D(e2) ?? `null`);
    if (t2 && typeof t2 == `object` && !Array.isArray(t2)) return t2;
  } catch {
  }
  return {};
}
function O(e2, t2) {
  try {
    return __sgStore.setItem(e2, t2), E.delete(e2), true;
  } catch {
    return E.set(e2, t2), false;
  }
}
var re = () => ne(S);
function ie() {
  return typeof window < `u` && (matchMedia(`(pointer:coarse)`).matches || navigator.maxTouchPoints > 0 && Math.min(innerWidth, innerHeight) < 680);
}
function k() {
  return false;
}
function ae() {
  let e2 = typeof matchMedia == `function` && matchMedia(`(prefers-reduced-motion: reduce)`).matches;
  return { master: 0.8, music: 0.75, sfx: 1, ambience: 1, voice: 0.91, hero: false, quality: `auto`, muted: false, cap: 60, shadow: true, bloom: true, reduced: e2, shake: !e2, numbers: true, compact: false, fps: false, saving: k() };
}
function A(e2) {
  let t2 = ae(), n2 = ne(w), r2 = e2 ? { ...e2.sound.settings, quality: e2.lens.quality, hero: e2.sound.hero } : ne(C);
  for (let e3 of T) {
    let n3 = r2[e3];
    typeof n3 == `number` && Number.isFinite(n3) && (t2[e3] = Math.max(0, Math.min(n3, 1)));
  }
  [`auto`, `performance`, `cinematic`].includes(r2.quality ?? ``) && (t2.quality = r2.quality);
  for (let e3 of [`muted`, `hero`]) typeof r2[e3] == `boolean` && (t2[e3] = r2[e3]);
  let i2 = n2.cap;
  i2 === 30 || i2 === 60 || i2 === 120 ? t2.cap = i2 : (i2 === `30` || i2 === `60` || i2 === `120`) && (t2.cap = Number(i2));
  for (let e3 of [`shadow`, `bloom`, `reduced`, `shake`, `fps`, `saving`]) typeof n2[e3] == `boolean` && (t2[e3] = n2[e3]);
  return t2.numbers = D(`zenith.hud.combatText`) !== `off`, t2.compact = D(`zenith.hud.compact`) === `on`, t2;
}
function oe(e2, t2) {
  let { master: n2, music: r2, sfx: i2, ambience: a2, voice: o2, hero: s2, quality: c2, muted: l2, ...u2 } = e2, d2 = { master: n2, music: r2, sfx: i2, ambience: a2, voice: o2, muted: l2 }, f2 = D(`zenith.hud.combatText`) !== `off` !== e2.numbers || D(`zenith.hud.compact`) === `on` !== e2.compact;
  O(w, JSON.stringify(u2)), O(C, JSON.stringify({ ...d2, hero: s2, quality: c2 })), O(`zenith.hud.combatText`, e2.numbers ? `on` : `off`), O(`zenith.hud.compact`, e2.compact ? `on` : `off`), document.documentElement.classList.toggle(`zen-still`, e2.reduced), t2 && (t2.sound.hero = s2, Object.assign(t2.sound.settings, d2), t2.sound.apply(), t2.display(e2), f2 && window.dispatchEvent(new Event(`zenith-prefs`)));
}
var se = { controls: `auto`, aimAssist: true, target: `nearest`, stick: `floating`, size: `regular` }, ce = `zenith.hud.touch.1`, le = /* @__PURE__ */ new Set(), j;
function ue(e2) {
  return { controls: e2?.controls === `touch` || e2?.controls === `mouse` ? e2.controls : `auto`, target: e2?.target === `weakest` ? `weakest` : `nearest`, stick: e2?.stick === `fixed` ? `fixed` : `floating`, size: e2?.size === `large` || e2?.size === `compact` ? e2.size : `regular`, aimAssist: e2?.aimAssist !== false };
}
function M() {
  if (!j) try {
    j = ue(JSON.parse(__sgStore.getItem(ce) ?? `{}`));
  } catch {
    j = { ...se };
  }
  return { ...j };
}
function de(e2) {
  j = ue({ ...M(), ...e2 });
  try {
    __sgStore.setItem(ce, JSON.stringify(j));
  } catch {
  }
  for (let e3 of le) e3({ ...j });
  return { ...j };
}
function fe(e2, t2) {
  le.add(e2), t2.addEventListener(`abort`, () => le.delete(e2), { once: true });
}
function pe(e2 = M()) {
  return e2.controls === `auto` ? typeof window < `u` && (window.matchMedia(`(pointer:coarse)`).matches || navigator.maxTouchPoints > 0 && window.matchMedia(`(hover:none)`).matches) : e2.controls === `touch`;
}
var me = [[`picture`, `Graphics`, `video`], [`touch`, `Controls`, `aim`], [`mix`, `Audio`, `sound`], [`play`, `Guide`, `book`]], he = { master: `Master volume`, music: `Music`, voice: `Announcer`, sfx: `Sound effects`, ambience: `Ambience` }, ge = [[`Move and attack`, `Drag the left stick to move. Hold the large attack button on the right. The two small buttons beside it target minions or buildings.`], [`Aim a skill`, `Tap to cast at a nearby target. Drag to aim, then release. Slide onto the red cross to cancel. Tap a gold plus to improve a skill.`], [`Focus a rival`, `Tap a rival\u2019s portrait to keep targeting them. Tap again to release. Tap the ground or the map to travel.`], [`Look around`, `Drag the map to scout. Release to return. Pinch the battlefield to zoom. You can rotate your phone at any time.`], [`Shop at base`, `Tap Return and hold still. Tap your gold at the dock or while waiting to respawn to buy gear.`]], _e = [[`Move and attack`, `Right-click the ground to move or an opponent to attack. Press S to stop. Left-click to inspect a unit.`], [`Aim a skill`, `Hold Q, W, E or R and release to cast. Right-click to cancel. Upgrade skills with the plus or hold Ctrl while pressing a skill key.`], [`Look around`, `Roll the wheel to zoom. Hold Space to recenter, press Y to toggle follow and use the arrow keys to pan. Press G to place a vision beacon.`], [`Shop at base`, `Press B and hold still to return. At the dock or while waiting to respawn, press P to open the shop.`], [`Manage the match`, `Hold Tab for the scoreboard. Press Escape to pause, view the roster or change settings.`]];
function N(e2, t2, n2 = ``, r2 = ``) {
  return `<div class="sky-row ${r2}"><div class="sky-desc"><b>${e2}</b>${n2 ? `<p>${n2}</p>` : ``}</div>${t2}</div>`;
}
function ve(e2, t2, n2, r2) {
  let i2 = document.createElement(`dialog`);
  i2.className = `sky-dialog`, i2.setAttribute(`aria-labelledby`, `option-title`);
  let a2 = e2 ? `play` : `picture`, o2 = M(), s2 = A(t2), c2 = pe(o2) ? `touch` : `keys`, l2 = (e3, t3, n3) => `<button type="button" id="tab-${e3}" data-page="${e3}" role="tab" aria-controls="sky-sheet">${g(n3)}<span>${t3}</span></button>`;
  i2.innerHTML = `<div class="sky-paper">
    <header class="sky-cap"><h2 id="option-title">Settings</h2>${_(`close`, `Close settings`, `close`)}</header>
    <div class="sky-tabs" role="tablist" aria-label="Settings">${me.map(([e3, t3, n3]) => l2(e3, t3, n3)).join(``)}</div>
    <div class="sky-pane"><section id="sky-sheet" role="tabpanel" tabindex="0"></section>
      <button id="sky-more" type="button" aria-label="Scroll down" aria-controls="sky-sheet" hidden>${g(`chevron`)}</button>
    </div>
    <footer><button type="button" class="sky-quiet" data-action="reset">${g(`reset`)}<span>Restore defaults</span></button>
      <button type="button" class="sky-apply" data-action="close">Done ${g(`check`)}</button></footer>
  </div>`;
  let f2 = i2.querySelector(`#sky-sheet`), p2 = i2.querySelector(`#sky-more`), m2 = () => {
    p2.hidden = f2.scrollHeight <= f2.offsetHeight + f2.scrollTop + 2, f2.classList.toggle(`more-above`, f2.scrollTop > 4), f2.classList.toggle(`more-below`, !p2.hidden);
  }, h2 = new ResizeObserver(m2);
  h2.observe(f2), f2.addEventListener(`scroll`, m2, { passive: true }), p2.addEventListener(`click`, () => {
    let e3 = Math.max(56, f2.offsetHeight - 66);
    f2.scrollBy({ top: e3, behavior: s2.reduced ? `instant` : `smooth` });
  });
  let v2 = i2.querySelector(`[data-action=reset]`), y2 = Array.from(i2.querySelectorAll(`[data-page]`)), b2 = (e3, t3, n3, r3 = ``) => {
    let i3 = e3 === `guide` ? c2 : { ...o2, ...s2 }[e3];
    return N(t3, `<div class="sky-choice" role="group" aria-label="${t3}">${Object.entries(n3).map(([t4, n4]) => `<button type="button" data-field="${e3}" data-value="${t4}" aria-pressed="${t4 === String(i3)}">${n4}</button>`).join(``)}</div>`, r3, `sky-stack`);
  }, x2 = (e3, t3, n3 = ``) => N(t3, `<button type="button" class="sky-toggle" data-field="${e3}" role="switch" aria-checked="${{ ...s2, ...o2 }[e3]}" aria-label="${t3}"><span></span></button>`, n3), ee2 = (e3) => {
    let t3 = Math.round(100 * s2[e3]);
    return N(he[e3], `<div class="sky-slider"><input type="range" min="0" max="100" step="1" value="${t3}" data-bus="${e3}" aria-label="${he[e3]}" style="--v:${t3}%"><output>${t3}%</output></div>`, ``, `sky-bus`);
  };
  function te2() {
    return a2 === `picture` ? [b2(`quality`, `Visual quality`, { auto: `Auto`, performance: `Fast`, cinematic: `High` }, { auto: `Adjusts resolution to keep movement smooth.`, performance: `Lighter rendering for smaller devices.`, cinematic: `Sharper detail and higher resolution. Uses more power.` }[s2.quality]), b2(`cap`, `Frame limit`, { 30: `30`, 60: `60`, 120: `120` }, `Frames per second, up to your display\u2019s refresh rate.`), x2(`shadow`, `Dynamic shadows`), x2(`bloom`, `Light bloom`), x2(`shake`, `Camera shake`), x2(`reduced`, `Reduce motion`, `Calmer menus and Pilot previews.`), x2(`saving`, `Data saver`, `Skip preloading and new high-detail gallery downloads.`), x2(`fps`, `Show frame rate`), u()].join(``) : a2 === `touch` ? [b2(`controls`, `Input`, { auto: `Auto`, touch: `Touch`, mouse: `Mouse` }, `Auto chooses controls to match your device.`), b2(`stick`, `Movement stick`, { floating: `Floating`, fixed: `Fixed` }, `A floating stick follows your first touch.`), b2(`size`, `Touch buttons`, { compact: `Small`, regular: `Regular`, large: `Large` }), b2(`target`, `Target priority`, { nearest: `Nearest`, weakest: `Low health` }, `Tap an enemy portrait to override automatic targeting.`), x2(`aimAssist`, `Aim assist`, `Help touch skills find nearby opponents.`), x2(`numbers`, `Combat numbers`), x2(`compact`, `Compact interface`)].join(``) : a2 === `mix` ? [x2(`muted`, `Mute all audio`), ...T.map(ee2)].join(``) : `<div class="sky-guide">
      <div class="sky-goal">${g(`star`)}<div><h3>Break the enemy core</h3><p>Lead your minions down one of three lanes. Destroy the pylons in order, break the relay and finish the core. Four allied Pilots and five rivals are controlled by the game.</p></div></div>
      ${b2(`guide`, `Show controls for`, { touch: `Touch`, keys: `Mouse and keys` })}
      <ol>${(c2 === `touch` ? ge : _e).map(([e3, t3]) => `<li><b>${e3}</b><p>${t3}</p></li>`).join(``)}</ol></div>`;
  }
  let S2 = null, C2;
  function w2(e3 = false) {
    let t3 = f2.scrollTop;
    i2.querySelector(`h2`).textContent = a2 === `play` ? `How to play` : `Settings`;
    for (let e4 of y2) e4.setAttribute(`aria-selected`, String(a2 === e4.dataset.page)), e4.tabIndex = a2 === e4.dataset.page ? 0 : -1;
    f2.setAttribute(`aria-labelledby`, `tab-` + a2), f2.innerHTML = te2(), a2 === `picture` && (S2 ? f2.querySelector(`.sky-files`)?.replaceWith(S2) : (S2 = f2.querySelector(`.sky-files`), C2 = d(f2))), f2.scrollTop = e3 ? t3 : 0, m2(), v2.hidden = a2 === `play`, v2.querySelector(`span`).textContent = `Restore defaults`, v2.removeAttribute(`data-check`);
  }
  let E2 = () => {
    oe(s2, t2), n2();
  };
  i2.addEventListener(`input`, (e3) => {
    let t3 = e3.target, n3 = t3.dataset.bus;
    if (!T.includes(n3)) return;
    let r3 = Number(t3.value);
    t3.style.setProperty(`--v`, r3 + `%`), t3.nextElementSibling.textContent = r3 + `%`, s2[n3] = r3 / 100, E2();
  }), i2.addEventListener(`click`, (e3) => {
    if (e3.target === i2) {
      let t4 = i2.getBoundingClientRect();
      (e3.clientX < t4.left || e3.clientX > t4.right || e3.clientY < t4.top || e3.clientY > t4.bottom) && i2.close();
      return;
    }
    let t3 = e3.target.closest(`button`);
    if (!t3) return;
    if (t3.dataset.action === `close`) {
      i2.close();
      return;
    }
    if (t3.dataset.action === `reset`) {
      if (!v2.dataset.check) {
        v2.dataset.check = `1`, v2.querySelector(`span`).textContent = `Reset this tab?`;
        return;
      }
      let e4 = ae();
      if (a2 === `mix`) {
        for (let t4 of T) s2[t4] = e4[t4];
        s2.muted = e4.muted, s2.hero = e4.hero;
      }
      if (a2 === `picture`) {
        Object.assign(s2, { quality: e4.quality, cap: e4.cap });
        for (let t4 of [`shadow`, `bloom`, `shake`, `reduced`, `fps`, `saving`]) s2[t4] = e4[t4];
      }
      a2 === `touch` && (o2 = de({ ...se }), s2.numbers = e4.numbers, s2.compact = e4.compact), E2(), w2();
      return;
    }
    if (t3.dataset.page) {
      a2 = t3.dataset.page, w2();
      return;
    }
    let n3 = t3.dataset.field;
    if (!n3) return;
    let r3 = t3.dataset.value;
    if (n3 === `guide`) c2 = r3;
    else {
      let e4 = r3 === void 0 ? !{ ...s2, ...o2 }[n3] : n3 === `cap` ? Number(r3) : r3;
      n3 in o2 ? o2 = de({ [n3]: e4 }) : Object.assign(s2, { [n3]: e4 }), E2();
    }
    w2(true);
    let l3 = `[data-field="${n3}"]${r3 === void 0 ? `` : `[data-value="${r3}"]`}`;
    f2.querySelector(l3)?.focus({ preventScroll: true });
  }), i2.addEventListener(`keydown`, (e3) => {
    let t3 = y2.indexOf(e3.target);
    if (t3 < 0 || ![`ArrowLeft`, `ArrowRight`, `Home`, `End`].includes(e3.key)) return;
    e3.preventDefault();
    let n3 = e3.key === `Home` ? 0 : e3.key === `End` ? y2.length - 1 : (t3 + y2.length + (e3.key === `ArrowLeft` ? -1 : 1)) % y2.length;
    y2[n3].click(), y2[n3].focus();
  }), i2.addEventListener(`close`, () => {
    C2?.(), h2.disconnect(), i2.remove(), r2();
  }, { once: true }), w2(), document.body.appendChild(i2), i2.showModal(), m2();
}
var F = (e2) => e2(), I = (e2) => document.getElementById(e2), we = I(`launch`), L = I(`welcome`), R = I(`frame`), z = I(`sky-picture`);
new URLSearchParams(location.search);
var B, V, H = false, U = false, W = false, G = 0, K = false, q, J = re(), Te = /* @__PURE__ */ new WeakSet(), Y, Ee = new f(), X = new m();
function De() {
  !U && !H && Ee.update(Y, A(V));
}
function Z() {
  let e2 = A(V);
  if (!e2.muted && e2.master) try {
    Y ??= new AudioContext({ latencyHint: `interactive` }), Y.state !== `running` && Y.resume().catch(() => {
    }), U ? V?.sound.unlock(Y) : (e2.sfx && !H && X.warm(Y), De());
  } catch {
  }
}
function Oe(e2 = `button`) {
  let t2 = A(V);
  !t2.muted && t2.master && t2.sfx && !U && (Z(), Y && Y.state !== `closed` && X.play(Y, t2, e2));
}
function Q() {
  let e2 = A(V);
  X.volume(e2), B?.update(e2);
  let t2 = L.querySelector(`.sky-tools`);
  t2 && (t2.outerHTML = x(e2.muted));
}
function ke() {
  G++, B &&= (J = B.selection(), B.destroy(), void 0);
}
function $() {
  if (online.back()) return;
  ke(), U && V && (Te.has(V.sim) || (J = { id: V.pick, theme: document.documentElement.dataset.level, difficulty: V.difficulty, lane: V.lane, role: V.role }, Te.add(V.sim)), V.setPaused(true), V.inspect(null), V.freeze(true), V.controls.releaseAll(), V.sound.lobby(true), U = false, Z()), we.hidden = false, z.hidden = false, R.hidden = true, L.innerHTML = te(A(V).muted, !!V?.loaded && !V.sim.winner), document.documentElement.dataset.screen = `title`;
}
function Ae() {
  q && (q.close(), q.remove(), q = void 0, B?.pause(false));
}
function je() {
  if (q || W || !V) return;
  B?.pause(true);
  let e2 = q = document.createElement(`dialog`);
  e2.className = `sky-dialog sky-recovery`, e2.setAttribute(`role`, `alertdialog`), e2.setAttribute(`aria-labelledby`, `recovery-title`), e2.setAttribute(`aria-describedby`, `recovery-note`), e2.innerHTML = `${v}<h2 id="recovery-title">Restoring graphics</h2>
    <p id="recovery-note">${V.sim.winner ? `The arena will return when graphics are ready.` : `${online.session ? "The match continues while graphics recover." : "Your match is paused. You can wait here or return to the title and resume later."}`}</p>${b(`Back to title`, `home`)}`;
  let t2 = () => {
    Ae(), $(), L.querySelector(`.sky-gem`)?.focus({ preventScroll: true });
  };
  e2.addEventListener(`cancel`, (e3) => {
    e3.preventDefault(), t2();
  }), e2.querySelector(`button`).onclick = t2, document.body.append(e2), e2.showModal();
}
function Me() {
  V && U && (V.setPaused(true), V.freeze(true), V.controls.releaseAll(), V.sound.lobby(true), je());
}
async function Ne() {
  if (H || U || B) return;
  let e2 = ++G, { Select: t2 } = await F(async () => {
    let { Select: e3 } = await import("./select-BbWM0qqh.js");
    return { Select: e3 };
  });
  if (G !== e2) return;
  let n2 = A(V);
  z.hidden = true, B = new t2(L, J, n2, !V), document.documentElement.dataset.screen = `pick`, V || n2.saving || k() || setTimeout(() => {
    G !== e2 || A(V).saving || Promise.all([F(() => import("./game-D4p1ukqj.js")), F(() => import("./world-nTRmKwOz.js").then((e3) => e3.n))]).catch(() => {
    });
  }, 700);
}
function Pe(e2 = false) {
  W || H || (W = true, B?.pause(true), ve(e2, V, () => {
    Q(), De(), U && (Z(), V?.display(A(V)));
  }, () => {
    W = false, B?.pause(false), Q(), K && U && je();
  }));
}
function Fe() {
  z.hidden = false, L.innerHTML = `<div class="sky-wait" role="status"><div>${v}<h2>${document.documentElement.dataset.level === "jackpot" ? "Jackpot City" : document.documentElement.dataset.level === "palma" ? "Hotel Palma" : "Aster Reach"}</h2>
    <div class="sky-rail" role="progressbar" aria-label="Preparing match" aria-valuemin="0" aria-valuemax="100"><i></i></div>
    <p><span>Calling your squad</span><b>1%</b></p></div></div>`;
  let e2 = L.querySelector(`.sky-rail`), t2 = L.querySelector(`.sky-wait p span`), n2 = L.querySelector(`.sky-wait p b`), r2 = 1;
  return (i2, a2) => {
    r2 = Math.max(r2, Math.round(100 * i2)), e2.style.setProperty(`--progress`, r2 + `%`), e2.setAttribute(`aria-valuenow`, String(r2)), a2 && (t2.textContent = a2), n2.textContent = r2 + `%`;
  };
}
function Ie(e2) {
  console.error(e2);
  let t2 = I(`oops`);
  t2.hidden = false, t2.innerHTML = `<p>${String(e2).toLowerCase().includes(`webgl`) ? `Starglade needs WebGL 2. Turn on graphics acceleration or try another browser.` : navigator.onLine ? `Part of the arena didn\u2019t load. Check your connection and try again.` : `The arena hasn\u2019t finished downloading on this device. Reconnect and try again.`}</p><a href="">Try again</a>`, t2.querySelector(`a`).onclick = (e3) => {
    e3.preventDefault(), location.reload();
  };
}
async function Le(e2) {
  if (H || U) return;
  if (K) {
    je();
    return;
  }
  H = true, Ee.stop(), ke(), e2 === `play` && (document.documentElement.dataset.level = J.theme === "jackpot" ? "jackpot" : J.theme === "palma" ? "palma" : "aster", O(S, JSON.stringify(J))), e2 !== `test` && Z();
  let t2 = A(V);
  if (V) R.hidden = false, V.resize(), V.network = online.session, e2 === `play` ? V.startMatch(J.id, J.difficulty, void 0, false, J.lane, J.role) : V.setPaused(false), V.freeze(false);
  else {
    document.documentElement.dataset.screen = `loading`;
    let n2 = Fe(), [{ Game: r2 }, i2] = await Promise.all([F(() => import("./game-D4p1ukqj.js")), F(() => import("./world-nTRmKwOz.js").then((e3) => e3.n).then((e3) => e3.loadWorld()))]), a2 = I(`arena`);
    R.hidden = false, n2(0.05, `Finding the lanes`), V = new r2(i2, a2, I(`deck`), e2 === `test` ? void 0 : { ...J, network: online.session }, Y), a2.addEventListener(`webglcontextlost`, (e3) => {
      e3.preventDefault(), K = true, Me();
    }), a2.addEventListener(`webglcontextrestored`, () => {
      K = false, V && U && (V.freeze(false), V.sound.lobby(false)), Ae();
    }), V.display(t2), await V.init(false, n2);
  }
  we.hidden = true, z.hidden = true, L.replaceChildren(), U = true, H = false, V.sound.lobby(false), e2 !== `test` && V.sound.unlock(Y), I(`arena`).focus({ preventScroll: true }), document.hidden && V.sim.begun && V.setPaused(true), document.documentElement.dataset.loaded = `true`, document.documentElement.dataset.screen = `match`, K && Me(), c();
}
function Re(e2) {
  let t2 = e2.target.closest(`button`);
  if (!t2 || t2.disabled || H) return;
  let n2 = t2.dataset.action;
  switch (n2 !== `mute` && Oe(n2 === `launch` || n2 === `start` || n2 === `resume` ? `open` : t2.dataset.pilot ? `pilot` : t2.dataset.move ? `move` : `button`), n2) {
    case `online`:
      online.menu();
      break;
    case `start`:
      Ne().catch(Ie);
      break;
    case `home`:
      $();
      break;
    case `settings`:
      Pe();
      break;
    case `help`:
      Pe(true);
      break;
    case `launch`:
      if (online.mode) {
        online.submit(B.selection());
        break;
      }
      Le(`play`).catch(Ie);
      break;
    case `resume`:
      Le(`resume`).catch(Ie);
      break;
    case `mute`: {
      let e3 = A(V);
      e3.muted = !e3.muted, oe(e3, V), Q(), Oe(), De();
      break;
    }
    case `full`:
      break;
  }
}
const online = new Online({
  async pick(pref) {
    J = { ...J, ...pref };
    await Ne();
    return B;
  },
  async start(choice) {
    ke();
    J = choice;
    await Le("play");
    return V;
  },
  sound: Z,
  home() {
    $();
  },
  failure: Ie
});
L.addEventListener(`click`, Re), L.addEventListener(`pointerdown`, (e2) => {
  !H && !e2.target.closest(`[data-action="mute"],[data-action="launch"],[data-action="resume"]`) && Z();
}), window.addEventListener(`zenith-home`, (e2) => {
  e2.preventDefault(), !H && !W && $();
}), window.addEventListener(`zenith-options`, (e2) => {
  e2.preventDefault(), Pe();
}), document.addEventListener(`visibilitychange`, () => {
  document.hidden ? Y?.suspend().catch(() => {
  }) : Y && Z();
}), window.addEventListener(`keydown`, (e2) => {
  if (online.dialog.open) return;
  (!U || W || q) && (e2.stopImmediatePropagation(), W || q || H || e2.defaultPrevented || (e2.key === `Escape` && B ? $() : (B && B.key(e2), e2.key !== `Enter` || e2.repeat || e2.target !== document.body && e2.target !== document.documentElement || (e2.preventDefault(), L.querySelector(`.sky-gem`)?.click()))));
}), window.addEventListener(`keyup`, (e2) => {
  (!U || W || q) && e2.stopImmediatePropagation();
}), document.documentElement.classList.toggle(`zen-still`, A().reduced), $(), s();
online.boot();
window.__sgGetGame = () => V;
export { _, C as a, D as c, k as d, O as f, g, b as h, pe as i, re as l, ee as m, M as n, S as o, x as p, fe as r, ie as s, F as t, A as u };
