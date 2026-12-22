import { t as e } from "./rolldown-runtime-P3Pd_6ND.js";
import { $ as t, B as n, C as r, Ct as i, E as a, L as o, Q as s, R as c, T as l, V as u, W as d, Z as f, _ as p, _t as m, a as h, b as g, c as _, ct as v, d as y, dt as b, f as x, ft as S, i as C, l as w, lt as T, mt as E, n as D, o as O, pt as ee, q as te, st as k, t as A, tt as ne, u as re, ut as ie, vt as ae, wt as j, y as M, z as oe } from "./three-BwUlB-bb.js";
import { o as se, r as N, t as P } from "./math-BeznQeaw.js";
import { o as ce } from "./formation-BJ2HbTJH.js";
import { n as le } from "./models-patched.js";
import { s as ue } from "./index-BUc-f9XV.js";
var de = (e2, t2, n2) => (1 - n2) * e2 + n2 * t2, fe = (e2, t2, n2) => Math.min(Math.max(e2, t2), n2), F = { death: 1.6, blinkD: 0.12, hasteF: 0.42, recall: 6, celebrate: 2.8, defeat: 2.8 }, I = { sola: { ...F, attack: 0.55, Q: 0.34, W: 0.4, E: 0.384, R: 2.55, contact: { attack: 0.26, Q: 0.2, W: 0.24, E: 0.304, R: 1 }, beamEnd: 2.2 }, vesk: { ...F, attack: 0.6, Q: 0.5, W: 0.42, E: 0.63, R: 1.15, contact: { attack: 0.3, Q: 0.3, W: 0, E: 0.45, R: 0.8 } }, kiri: { ...F, attack: 0.46, Q: 0.28, W: 0.48, E: 0.265, R: 0.61, contact: { attack: 0.21, Q: 0.11, W: 0, E: 0.217, R: 0.48 } }, orro: { ...F, attack: 0.46, Q: 0.384, W: 0.38, E: 0.395, R: 0.885, contact: { attack: 0.21, Q: 0.204, W: 0.22, E: 0.36, R: 0.64 } }, vela: { ...F, attack: 0.46, Q: 0.313, W: 0.335, E: 0.344, R: 1.526, contact: { attack: 0.21, Q: 0.148, W: 0.21, E: 0.322, R: 0.56 }, beamEnd: 1.33 }, pip: { ...F, attack: 0.46, Q: 0.35, W: 0.37, E: 0.432, R: 0.68, contact: { attack: 0.21, Q: 0.19, W: 0.2, E: 0.34, R: 0.47 } }, rook: { ...F, attack: 0.43, Q: 0.63, W: 0.4, E: 0.36, R: 1.42, contact: { attack: 0.2, Q: 0.42, W: 0.22, E: 0.29, R: 1.08 }, beamEnd: 1.29 }, ossa: { ...F, attack: 0.69, Q: 0.68, W: 0.54, E: 0.485, R: 1.1, contact: { attack: 0.34, Q: 0.39, W: 0, E: 0.36, R: 0.76 } }, luma: { ...F, attack: 0.46, Q: 0.39, W: 0.48, E: 0.62, R: 1.05, contact: { attack: 0.23, Q: 0.19, W: 0.26, E: 0.36, R: 0.71 } }, nix: { ...F, attack: 0.376, Q: 0.38, W: 0.42, E: 0.414, R: 0.82, contact: { attack: 0.156, Q: 0.17, W: 0, E: 0.32, R: 0.44 }, beamEnd: 0.75 } };
function pe(e2) {
  return /^[qwer]$/.test(e2) ? e2.toUpperCase() : e2.startsWith(`cast`) || e2.startsWith(`dash`) ? e2.charAt(4).toUpperCase() : e2 === `A` ? `attack` : e2 === `B` ? `recall` : e2 === `D` ? `blinkD` : e2 === `F` ? `hasteF` : e2;
}
function me(e2, t2, n2) {
  let r2 = t2.cast, i2 = I[e2], a2 = r2.key === `A` ? `attack` : r2.key, o2 = i2.contact[a2], s2 = Math.max(0, r2.total - n2);
  if (r2.wu > 0 && s2 <= r2.wu) return s2 * o2 / r2.wu;
  let c2 = s2 - r2.wu, l2 = r2.key === `A` ? void 0 : t2.def.skills[r2.key].effect;
  return l2?.kind === `beam` && `beamEnd` in i2 ? c2 <= l2.duration ? de(o2, i2.beamEnd, c2 / l2.duration) : de(i2.beamEnd, i2[a2], fe((c2 - l2.duration) / Math.max(l2.end, 1e-6), 0, 1)) : de(o2, i2[a2], fe(c2 / Math.max(r2.rec, 1e-6), 0, 1));
}
var he = [`calm`, `watch`, `focus`, `call`, `grit`, `wince`, `startled`, `tired`, `proud`, `rest`, `loss`, `half`, `blink`], ge = { calm: [0, 0, 0, 0.9, 0.21], watch: [0, 2, 0, 1.04, 0.13], focus: [1, 1, 1, 0.46, 0.4], call: [6, 1, 3, 1.18, 0.39], grit: [1, 4, 2, 0.51, 0.47], wince: [5, 4, 2, 0.15, 0.33], startled: [4, 3, 4, 1.62, 0.012], tired: [2, 5, 5, 0.51, -0.1], proud: [7, 6, 6, 0.75, -0.26], rest: [3, 0, 0, 0.06, 0.05], loss: [2, 5, 7, 0.34, -0.25], half: [2, 0, 0, 0.4, 0.12], blink: [3, 0, 0, 0.048, 0.08] };
function _e(e2, t2, n2, r2, i2, a2, o2 = false) {
  if (n2 === `death`) return r2 < 0.142 ? `wince` : `rest`;
  if (n2 === `celebrate` || a2 === `victory`) return `proud`;
  if (n2 === `defeat` || a2 === `defeat`) return `loss`;
  if (n2 === `stunned`) return `startled`;
  if (a2 === `hurt`) return `wince`;
  if (n2 === `attack` || n2 === `Q` || n2 === `W` || n2 === `E` || n2 === `R`) {
    let i3 = I[e2], a3 = i3.contact[n2] || i3[n2] * 0.135;
    return r2 < a3 * 0.66 || r2 > i3[n2] - 0.045 ? `focus` : n2 === `R` ? r2 < a3 + 0.316 ? `call` : `grit` : n2 === `W` ? t2 === 8 || t2 === 4 ? `watch` : `grit` : n2 === `E` ? t2 === 8 ? `focus` : `grit` : n2 === `Q` ? [1, 3, 5, 7, 9].includes(t2) ? `call` : `grit` : r2 < a3 + 0.132 ? `grit` : `focus`;
  }
  if (n2 === `recall`) return r2 < 0.32 ? `watch` : `rest`;
  if (n2 === `blinkD` || n2 === `hasteF` || a2 === `aim`) return `focus`;
  if (a2 === `proud`) return `proud`;
  if (o2) return `tired`;
  if (n2 === `run` || n2 === `carryRun`) return `watch`;
  let s2 = 3.158 + t2 * 17 % 7 * 0.159, c2 = (i2 + t2 * 0.629) % s2;
  if (c2 > s2 - 0.168) return c2 > s2 - 0.048 || c2 < s2 - 0.13 ? `half` : `blink`;
  if (n2 === `pose`) {
    let e3 = i2 % 8.78;
    if (e3 > 0.29 && e3 < 1.13) return [1, 4, 6, 7, 8, 9].includes(t2) ? `focus` : `watch`;
    if (e3 > 2.23 && e3 < 3.65) return `proud`;
    if (e3 > 5.31 && e3 < 6.11) return `watch`;
  }
  return `calm`;
}
var ve = 40.5 * Math.PI / 180, L = Math.sin(ve), ye = Math.cos(ve), be = { sola: 62, vesk: 72, kiri: 60, orro: 74, vela: 65, pip: 54, rook: 66, ossa: 80, luma: 61, nix: 64, melee: 29, caster: 32, siege: 36, guardian: 47, core: 169, pylon: 132, relay: 69, fountain: 0 };
function xe(e2) {
  return e2.kind === `champion` ? be[e2.champId] : `neutral` in e2 && e2.neutral ? e2.r > 27 ? 103 : 50 : be[e2.kind];
}
var Se = class {
  camera;
  battle = new f(31, 1, 6, 9400);
  distance = 1600;
  cx = 470;
  cy = 3370;
  width = 1440;
  height = 900;
  zoom = 563;
  zoomTarget = 563;
  nx = 0;
  nz = 0;
  effects = true;
  impulses = [];
  clock = 0;
  locked = true;
  handheld = false;
  touchFocus = { x: 0, y: 0 };
  touchSpan = 1;
  castFrame;
  peek = false;
  tracking = false;
  constructor(e2) {
    this.camera = e2;
  }
  frame(e2 = this.handheld && this.locked && !this.peek ? this.touchSpan : 1) {
    let t2 = this.width / this.height, n2 = this.zoom * e2 * (this.handheld ? Math.max(0.85, t2 * 0.91) : Math.max(1.34, t2));
    return { viewW: n2, viewH: n2 * this.height / this.width / L };
  }
  get scale() {
    return this.width / this.frame().viewW;
  }
  project(e2, t2, n2 = 0) {
    let r2 = t2 - this.cy - this.nz, i2 = this.scale * this.distance / Math.max(1, this.distance - r2 * ye - n2 * L);
    return { x: this.width * 0.5 + (e2 - this.cx - this.nx) * i2, y: this.height * 0.5 + (r2 * L - n2 * ye) * i2 };
  }
  cssToWorld(e2, t2) {
    let n2 = (t2 - this.height * 0.5) / this.scale, r2 = n2 / (L + n2 * ye / this.distance), i2 = (e2 - this.width * 0.5) * (1 - r2 * ye / this.distance) / this.scale;
    return { x: this.cx + this.nx + i2, y: this.cy + this.nz + r2 };
  }
  worldToCss(e2, t2, n2 = 0) {
    return this.project(e2, t2, n2);
  }
  zoomBy(e2) {
    this.zoomTarget = P(this.zoomTarget * 1.15 ** e2, 246, 1020);
  }
  pan(e2, t2) {
    this.locked || this.peek || (this.cx += e2, this.cy += t2 / L, this.clamp());
  }
  resize(e2, t2) {
    this.width = e2, this.height = t2;
  }
  clamp() {
    let { viewW: e2, viewH: t2 } = this.frame(), n2 = Math.min(255, e2 * 0.235), r2 = Math.min(224, t2 * 0.2);
    this.cx = P(this.cx, n2, 3840 - n2), this.cy = P(this.cy, r2, 3840 - r2);
  }
  clearMotion() {
    this.impulses.length = 0, this.nx = this.nz = 0;
  }
  kick(e2, t2, n2 = this.cx, r2 = this.cy) {
    if (!this.effects || !Number.isFinite(e2) || e2 <= 0 || !Number.isFinite(t2) || t2 <= 0) return;
    let i2 = this.cx - n2, a2 = (this.cy - r2) * L, o2 = Math.hypot(i2, a2), s2 = o2 / this.zoom, c2 = Math.min(8, e2) / (1 + s2 * s2 * 2.4), l2 = o2 > 20 ? i2 / o2 : 0.32, u2 = o2 > 20 ? a2 / o2 : 0.947, d2 = this.impulses.at(-1);
    if (d2?.age === 0) {
      if (d2.amount >= c2) return;
      this.impulses.pop();
    }
    this.impulses.length >= 4 && this.impulses.shift(), this.impulses.push({ x: l2, y: u2, amount: c2, age: 0, length: P(t2, 0.12, 0.42) });
  }
  motion(e2) {
    if (!this.effects || !this.impulses.length) {
      this.clearMotion();
      return;
    }
    let t2 = 0, n2 = 0, r2 = 0;
    for (let i3 of this.impulses) {
      i3.age += e2;
      let a3 = i3.age / i3.length;
      if (a3 >= 1) continue;
      let o2 = P(a3 / 0.146, 0, 1), s2 = o2 * o2 * (3 - 2 * o2) * (1 - a3) ** 2 * i3.amount * 0.49, c2 = Math.cos((a3 - 0.154) * Math.PI * 3.35) * s2, l2 = Math.sin(a3 * Math.PI * 4.16) * s2 * 0.163;
      t2 += c2 * i3.x - l2 * i3.y, n2 += c2 * i3.y + l2 * i3.x, this.impulses[r2++] = i3;
    }
    this.impulses.length = r2;
    let i2 = Math.max(1e-6, Math.hypot(t2, n2)), a2 = Math.min(this.zoom * 54e-4, 3.16) * Math.tanh(i2 / 3.16) / i2;
    this.nx = t2 * a2, this.nz = n2 * a2 / L;
  }
  aim(e2, t2, n2, r2) {
    let i2 = n2 > 0 ? 1 - Math.exp(-r2 * n2) : 1;
    this.handheld && this.locked && !this.peek && (e2 += this.touchFocus.x, t2 += this.touchFocus.y, this.castFrame && (e2 = N(e2, this.castFrame.x, this.castFrame.weight), t2 = N(t2, this.castFrame.y, this.castFrame.weight))), this.cx = N(this.cx, e2, i2), this.cy = N(this.cy, t2, i2);
  }
  tick(e2) {
    this.zoom = N(this.zoom, this.zoomTarget, 1 - Math.exp(-e2 * 12)), this.clock += e2, this.motion(e2), this.apply();
  }
  apply() {
    let e2 = this.camera, { viewW: t2, viewH: n2 } = this.frame();
    e2.left = -t2 * 0.5, e2.right = -e2.left, e2.top = n2 * L * 0.5, e2.bottom = -e2.top, e2.updateProjectionMatrix();
    let r2 = this.cx + this.nx, i2 = this.cy + this.nz;
    e2.position.set(r2, 1700 * L, i2 + 1700 * ye), e2.lookAt(r2, 0, i2), e2.updateMatrixWorld();
    let a2 = this.battle;
    a2.aspect = this.width / this.height, this.distance = e2.top / Math.tan(a2.fov * Math.PI / 360), a2.near = this.distance * 0.1, a2.far = Math.max(9400, this.distance * 1.7), a2.position.set(r2, this.distance * L, i2 + this.distance * ye), a2.lookAt(r2, 0, i2), a2.updateProjectionMatrix(), a2.updateMatrixWorld();
  }
};
function Ce(e2) {
  let t2 = e2.impulses;
  if (!t2) return;
  let n2 = 0;
  for (let e3 of t2) ++e3.age < e3.duration + 14 && (t2[n2++] = e3);
  t2.length = n2, n2 || (e2.impulses = void 0);
}
function we(e2, t2, n2, r2) {
  let i2 = t2 - e2.x, a2 = n2 - e2.y;
  i2 * i2 + a2 * a2 < 1 || (e2.impulses ??= []).push({ dx: i2, dy: a2, age: 0, duration: r2 === `pull` ? 6 : 7, mode: r2 });
}
function Te(e2, t2) {
  let n2 = Math.max(0, Math.min(1, (e2.age + t2) / e2.duration));
  return e2.mode === `pull` ? n2 * n2 * (3 - 2 * n2) : n2 * (1.6 - n2 * (0.2 + 0.4 * n2));
}
var R = /* @__PURE__ */ new WeakMap();
function Ee(e2, t2) {
  let n2 = e2.dash;
  if (!n2) return;
  let r2 = e2.def.skills[n2.key].effect;
  if (r2.kind !== `dash` || !r2.toPoint || R.get(e2)?.dash === n2) return;
  let i2 = e2.champId === `vesk` || e2.champId === `ossa`, a2 = Math.min(i2 ? 25 : 21, 0.142 * Math.hypot(n2.toX - n2.fromX, n2.toY - n2.fromY));
  if (a2 < 1) return;
  let o2 = t2.tick;
  for (let e3 = n2.t; e3 < n2.dur && o2 < t2.tick + 60; e3 += t2.dt) o2++;
  R.set(e2, { sim: t2, dash: n2, end: o2, stride: a2, sample: t2.tick - 1, prevX: 0, prevY: 0, x: 0, y: 0 });
}
function De(e2, t2) {
  let { sim: n2, dash: r2 } = t2, i2 = n2.tick - t2.sample;
  if (t2.sample = n2.tick, t2.prevX = t2.x, t2.prevY = t2.y, e2.dash !== r2) {
    (e2.dead || e2.cast || e2.impulses || e2.stunT > 0 || e2.moving || n2.tick < t2.end) && (t2.cancel ??= n2.tick);
    return;
  }
  if (r2.t < 0.28 * r2.dur) return;
  let a2 = 0, o2 = 0, s2 = 0;
  if (n2.visibleTo(n2.playerTeam, e2)) for (let i3 of n2.champions) {
    if (e2.team === i3.team || !n2.visibleTo(n2.playerTeam, i3) || i3.dead || i3.dash) continue;
    let c3 = r2.toX - i3.x, l2 = r2.toY - i3.y, u2 = Math.hypot(c3, l2), d2 = c3 * r2.dx + l2 * r2.dy, f2 = t2.stride * (1 - se(2, 23, u2)) * (1 - se(0.25, 6, d2));
    if (f2 <= a2) continue;
    a2 = f2;
    let p2 = u2 > 1e-5 ? c3 / u2 : e2.id < i3.id ? -1 : 1, m2 = u2 > 1e-5 ? l2 / u2 : 0, h2 = -r2.dy * p2 + r2.dx * m2, g2 = Math.atan2(-r2.dy, -r2.dx) - Math.sign(h2 || 1) * 1.32 * se(0.12, 0.94, r2.dx * p2 + r2.dy * m2);
    o2 = Math.cos(g2) * f2, s2 = Math.sin(g2) * f2;
  }
  let c2 = 1 - Math.exp(-0.518 * i2);
  t2.x = N(t2.x, o2, c2), t2.y = N(t2.y, s2, c2);
}
function Oe(e2, t2) {
  let n2 = N(e2.prevX, e2.x, t2), r2 = N(e2.prevY, e2.y, t2);
  if (e2.impulses) for (let i3 of e2.impulses) {
    if (i3.age >= i3.duration) continue;
    let e3 = Te(i3, t2) - (i3.age === 0 ? t2 : 1);
    n2 += i3.dx * e3, r2 += i3.dy * e3;
  }
  let i2 = R.get(e2);
  if (!i2) return { x: n2, y: r2 };
  let { sim: a2, dash: o2 } = i2, s2 = a2.tick - i2.end - 1 + t2;
  if (a2.tick - i2.end > 12 || a2.tick < i2.sample || e2.dash && e2.dash !== o2) return R.delete(e2), { x: n2, y: r2 };
  a2.tick !== i2.sample && De(e2, i2);
  let c2 = N(i2.prevX, i2.x, t2), l2 = N(i2.prevY, i2.y, t2), u2 = Math.hypot(c2, l2);
  if (u2 < 0.01) return { x: n2, y: r2 };
  let d2 = Math.min(0.172, 0.393 * o2.dur), f2 = se(-d2, 0, s2 * a2.dt), p2 = 1 - se(3.25, 10.75, s2), m2 = i2.cancel === void 0 ? 1 : 1 - se(0.63, 5.54, a2.tick - i2.cancel + t2), h2 = s2 < 0 ? t2 * ((e2.x - o2.toX) * c2 + (e2.y - o2.toY) * l2) : (n2 - o2.toX) * c2 + (r2 - o2.toY) * l2, g2 = (e2.dash ? 1 : Math.max(0, 1 - Math.max(0, h2) / (u2 * u2))) * f2 * p2 * m2;
  return { x: n2 + c2 * g2, y: r2 + l2 * g2 };
}
var ke = { sola: [100, 0.55, 0.308], vesk: [108, 0.66, 0.335], kiri: [104, 0.65, 0.312], orro: [145, 0.714, 0.267], vela: [106, 0.512, 0.304], pip: [70, 0.401, 0.36], rook: [108, 0.65, 0.314], ossa: [104, 0.78, 0.345], luma: [96, 0.612, 0.314], nix: [112, 0.517, 0.321] }, Ae = (e2, t2) => Math.max(0, e2.runDist - e2.movedDist * (1 - t2)), je = (e2, t2) => Math.floor(Ae(e2, t2) * 2 / ke[e2.champId][0]), Me = /* @__PURE__ */ new WeakMap();
function Ne(e2, t2, n2, r2, i2) {
  let a2 = Ae(e2, t2), o2 = ke[e2.champId][0], s2 = Me.get(e2);
  s2 || (s2 = { distance: a2, phase: a2 / o2 }, Me.set(e2, s2));
  let c2 = a2 - s2.distance;
  return r2 || c2 < 0 || c2 > o2 * 0.6 ? s2.phase = a2 / o2 : s2.phase += c2 / (o2 * (n2 + (1 - n2) * i2)), s2.distance = a2, s2.phase;
}
function Pe(e2, t2) {
  return (t2 % 2 ? -1 : 1) * (Me.has(e2) ? 1 : -1);
}
function Fe(e2, t2) {
  let n2 = Me.get(e2);
  return n2 && Math.abs(Ae(e2, t2) - n2.distance) < 1e-4 ? Math.floor(n2.phase * 2) : je(e2, t2);
}
function Ie(e2, t2, n2, r2) {
  if (e2.champId !== `nix` || e2.dead || e2.cast || e2.dash || e2.stunT > 0 || e2.landT > 0 || e2.recallT >= 0) return r2.leap = void 0, false;
  let i2 = e2.def.skills.W.effect, a2 = I[e2.champId].W, o2 = i2.kind === `shield` && e2.shieldT > 0 ? Math.max(0, i2.sec - e2.shieldT - (1 - t2) / 60) : 1 / 0, s2 = n2 < r2.time - 0.01 || n2 - r2.time > 0.17 || r2.time === -1 / 0;
  if (s2 && (r2.leap = void 0), o2 < a2 && (o2 < 0.11 || s2) && (r2.leap = n2 - o2), r2.leap === void 0) return false;
  let c2 = (n2 - r2.leap) / a2;
  return c2 >= 0.918 ? (r2.leap = void 0, false) : c2 > 0.094;
}
function Le(e2, t2, n2, r2) {
  let i2 = Fe(t2, n2), a2 = e2.get(t2.id);
  a2 || (a2 = { beat: i2, air: false, moving: false, time: -1 / 0 }, e2.set(t2.id, a2));
  let o2 = Ie(t2, n2, r2, a2), s2 = t2.moving && t2.movedDist > 0 && !t2.dash && t2.airborneT <= 0, c2 = a2.air && r2 - a2.time <= 0.17 && r2 >= a2.time, l2 = !t2.dead && !o2 && !t2.dash && t2.champId !== `orro` && (c2 || s2 && (!a2.moving || i2 !== a2.beat));
  return a2.beat = i2, a2.air = o2, a2.moving = s2, a2.time = r2, l2;
}
var Re = /* @__PURE__ */ new WeakMap(), ze = (e2) => Math.max(0, Math.min(1, e2)), Be = (e2, t2, n2) => e2 + (t2 - e2) * n2;
function Ve(e2, t2) {
  let n2 = e2.impulses;
  if (!n2?.length || e2.dead || e2.dash) return;
  let r2 = n2[n2.length - 1], i2 = r2.age + t2;
  return [r2.dx, r2.dy, ze(i2 / r2.duration), ze((i2 - r2.duration) / 14), +(r2.mode === `push`)];
}
function He(e2, t2, n2, r2, i2) {
  let a2 = e2.champId, o2 = I[a2];
  n2 = ze(n2);
  let s2 = (1 - n2) / 60, c2 = e2.shieldT > 0 ? e2.def.skills.W.effect : void 0, l2 = c2?.kind === `shield` ? c2.sec - e2.shieldT : 1 / 0, u2 = pe(e2.anim), d2 = Math.max(0, t2 - e2.animStartTick / 60);
  if (e2.dead) u2 = `death`, d2 = Math.max(0, t2 - e2.deathTick / 60);
  else if (e2.stunT > 0 && !e2.dash) u2 = `stunned`;
  else if (e2.recallT >= 0) u2 = `recall`, d2 = Math.max(0, e2.recallT - s2);
  else if (e2.dash) {
    let t3 = e2.dash.key || `E`;
    Re.set(e2, t3), u2 = t3, d2 = o2.contact[t3] * ze((e2.dash.t - s2) / e2.dash.dur);
  } else if (e2.cast) u2 = e2.cast.key === `A` ? `attack` : e2.cast.key, d2 = me(a2, e2, s2);
  else if (e2.landT > 0) {
    let t3 = Re.get(e2) ?? (u2 === `R` ? `R` : `E`), n3 = e2.def.skills[t3].effect, r3 = o2.contact[t3], i3 = o2[t3], a3 = n3.kind === `dash` ? n3.landSec : i3 - r3;
    u2 = t3, d2 = Be(i3, r3, ze((e2.landT + s2) / Math.max(a3, 1e-6)));
  } else if (e2.moving) {
    u2 = `run`;
    let [t3, r3, i3] = ke[a2];
    d2 = (Ae(e2, n2) / t3 + i3) * r3;
  } else u2 === `blinkD` ? d2 = o2.blinkD - e2.blinkAnimT : u2 === `hasteF` && (d2 = o2.hasteF - e2.hasteAnimT);
  let f2 = Number.isFinite(l2) ? Math.max(0, l2 - s2) : void 0, p2 = e2.dash ? 0 : ze(e2.airborneT / 0.88), m2 = 196 * p2 * (1 - p2), h2 = 0, g2 = 0, _2 = i2 ? i2.owner : e2.lastHurtTick === e2.hurtByTick ? e2.hurtBy : void 0;
  if (r2 && _2 !== void 0 && r2.tick - e2.lastHurtTick < 20) {
    let t3 = r2.get(_2);
    if (t3 && r2.visibleTo(r2.playerTeam, t3)) {
      let n3 = t3.x - e2.x, r3 = t3.y - e2.y, i3 = Math.hypot(n3, r3);
      i3 > 1e-3 && (h2 = n3 / i3, g2 = r3 / i3);
    }
  }
  r2 && Ee(e2, r2);
  let v2 = Oe(e2, n2), y2 = u2 === `E` && (a2 === `vesk` || a2 === `ossa`) && !e2.impulses ? ze(Math.hypot(v2.x - Be(e2.prevX, e2.x, n2), v2.y - Be(e2.prevY, e2.y, n2)) / 14.6) : void 0;
  return { id: e2.id, champId: a2, time: t2, action: u2, seconds: d2, h: m2, ...v2, landing: y2, facing: e2.facing, impulse: Ve(e2, n2), speed: e2.moving ? Math.min(1.8, e2.movedDist * 60 / e2.def.base.speed) : 0, hurt: e2.lastHurtTick, hitX: h2, hitZ: g2, charged: e2.empowerT > 0 || e2.shield > 0, guard: f2 };
}
var z = Math.PI, B = 2 * z, Ue = 2301490, V = 15116368, We = 16774102, H = (e2, t2 = 0, n2 = 0, i2 = 0) => {
  let a2 = new r();
  return e2 && e2.add(a2), a2.position.set(t2, n2, i2), a2;
}, Ge = ((e2, t2) => new d({ vertexColors: true, shininess: e2, specular: t2 }))(7, 1316389), Ke = /* @__PURE__ */ new Map();
function qe(e2) {
  if (typeof e2 != `number`) return e2;
  let t2 = Ke.get(e2);
  return t2 || (t2 = Ge.clone(), t2.color.setHex(e2), Ke.set(e2, t2)), t2;
}
function Je(e2, t2, n2, r2 = false) {
  let i2 = document.createElement(`canvas`);
  i2.width = e2, i2.height = t2, n2(i2.getContext(`2d`));
  let a2 = new _(i2);
  return a2.colorSpace = k, a2.anisotropy = 4, r2 && (a2.magFilter = te), a2;
}
var Ye = /* @__PURE__ */ new Map();
function Xe(e2, t2) {
  let n2 = Ye.get(e2);
  return n2 || (n2 = t2(), Ye.set(e2, n2)), n2;
}
function Ze(e2, t2, r2, i2 = 0, a2 = 0, o2 = 0, s2 = 1, c2 = 1, l2 = 1) {
  let u2 = new n(t2, qe(r2));
  return u2.position.set(i2, a2, o2), u2.scale.set(s2, c2, l2), e2.add(u2), u2;
}
function U(e2, t2, n2, r2, i2, a2, o2, s2, c2 = 0) {
  return Ze(e2, Xe(`b` + c2, () => c2 ? new le(1, 1, 1, 1, c2) : new C()), t2, n2, r2, i2, a2, o2, s2);
}
function W(e2, t2, n2, r2, i2, o2, s2 = o2, c2 = o2, l2 = 12) {
  return Ze(e2, Xe(`s` + l2, () => l2 <= 2 ? new a(1, l2) : new E(1, l2, Math.max(5, Math.round(l2 * 0.65)))), t2, n2, r2, i2, o2, s2, c2);
}
function Qe(e2, t2, n2, r2, i2, a2, o2, s2, c2 = 12) {
  let l2 = a2 / Math.max(1e-3, o2);
  return Ze(e2, Xe(`c` + c2 + `,` + l2.toFixed(3), () => new x(l2, 1, 1, c2)), t2, n2, r2, i2, o2, s2, o2);
}
function $e(e2, t2, n2, r2, i2, a2, o2, s2 = 16, c2 = B) {
  return Ze(e2, Xe(`o` + [o2 / a2, s2, c2].join(), () => new m(1, o2 / a2, 6, s2, c2)), t2, n2, r2, i2, a2, a2, a2);
}
function et(e2, t2, n2, r2, i2, a2, o2, s2 = 16) {
  let c2 = $e(e2, t2, n2, r2, i2, a2, o2, s2);
  return c2.rotation.x = z / 2, c2;
}
function tt(e2, t2, n2, r2, a2, o2 = a2, s2 = 7) {
  let c2 = new i(r2[0] - n2[0], r2[1] - n2[1], r2[2] - n2[2]), l2 = Qe(e2, t2, (n2[0] + r2[0]) / 2, (n2[1] + r2[1]) / 2, (n2[2] + r2[2]) / 2, o2, a2, c2.length(), s2);
  return l2.quaternion.setFromUnitVectors(new i(0, 1, 0), c2.normalize()), l2;
}
function G(e2, t2, n2, r2, a2 = 12) {
  let o2 = new w(n2.map((e3) => new i(...e3)));
  return Ze(e2, new ae(o2, a2, r2, 6), t2);
}
var nt = new u({ color: 2365745, side: 1 });
nt.onBeforeCompile = (e2) => {
  e2.vertexShader = e2.vertexShader.replace(`#include <begin_vertex>`, `vec3 transformed = position + normal * .009;`);
};
function rt(e2, t2, r2) {
  let a2 = [];
  e2.updateMatrixWorld(true);
  let s2 = 0, l2 = 0;
  e2.traverse((e3) => {
    e3 instanceof n && (e3.material.map ? (e3.material.vertexColors = false, e3.geometry.setAttribute(`alloy`, new h(new Float32Array(e3.geometry.attributes.position.count), 1)), e3.castShadow = true, e3.receiveShadow = true) : (a2.push(e3), s2 += e3.geometry.attributes.position.count, l2 += e3.geometry.index?.count ?? e3.geometry.attributes.position.count));
  });
  let u2 = t2.map((e3) => {
    let t3 = new D();
    return e3.add(t3), t3;
  }), d2 = new i(), f2 = new c(), p2 = new Float32Array(s2), m2 = new Float32Array(s2 * 3), g2 = new Float32Array(s2 * 3), _2 = new Float32Array(s2 * 3), v2 = new Uint16Array(s2 * 4), x2 = new Float32Array(s2 * 4), C2 = s2 > 65535 ? new Uint32Array(l2) : new Uint16Array(l2), w2 = 0, T2 = 0, E2 = e2.matrixWorld.clone().invert(), te2 = new oe(), k2 = new y();
  for (let e3 of a2) {
    let n2 = e3.parent;
    for (; !t2.includes(n2); ) n2 = n2.parent;
    let i2 = t2.indexOf(n2), a3 = e3.geometry, s3 = a3.attributes;
    te2.multiplyMatrices(E2, e3.matrixWorld), f2.getNormalMatrix(te2);
    let c2 = e3.material.color, l3 = c2.getHex(), u3 = l3 === 15116368 || l3 === 16639404 ? 1 : l3 === 9037036 ? 2 : 0;
    for (let e4 = 0; e4 < (a3.index?.count ?? s3.position.count); e4++) C2[T2++] = w2 + (a3.index ? a3.index.getX(e4) : e4);
    for (let e4 = 0; e4 < s3.position.count; e4++, w2++) {
      d2.fromBufferAttribute(s3.position, e4).applyMatrix4(te2).toArray(m2, w2 * 3);
      let t3 = d2.y - r2, n3 = (1 - 0.33 * Math.exp(-((t3 - 0.74) ** 2) * 59)) * (1 - 0.24 * Math.exp(-((t3 + 0.08) ** 2) * 28)), a4 = 0.812 + 0.263 * o.smoothstep(d2.y, 0, r2 + 1.711);
      k2.copy(c2).multiplyScalar(n3 * a4), k2.b += 0.021 * (1 - n3 * a4), k2.toArray(_2, 3 * w2), d2.fromBufferAttribute(s3.normal, e4).applyNormalMatrix(f2).toArray(g2, w2 * 3), v2[4 * w2] = i2, x2[4 * w2] = 1, p2[w2] = u3;
    }
    e3.removeFromParent();
  }
  let A2 = new O();
  for (let [e3, t3] of Object.entries({ position: m2, normal: g2, color: _2 })) A2.setAttribute(e3, new h(t3, 3));
  A2.setAttribute(`alloy`, new h(p2, 1)), A2.setAttribute(`skinIndex`, new h(v2, 4)), A2.setAttribute(`skinWeight`, new h(x2, 4)), A2.setIndex(new h(C2, 1));
  let ne2 = new b(u2), re2 = new S(A2, Ge), ie2 = new S(A2, nt);
  re2.castShadow = re2.receiveShadow = true, e2.add(re2, ie2), e2.updateMatrixWorld(true), re2.bind(ne2), ie2.bind(ne2, re2.bindMatrix);
  for (let e3 of [re2, ie2]) e3.boundingSphere = new ee(new i(0, r2 + 0.48, 0), 4.72);
  return { body: re2, edge: ie2, skeleton: ne2 };
}
var K = 16639404, it = 1578794, at = 9037036, q = [-1, 1], ot = /* @__PURE__ */ new WeakSet();
function st(e2, t2 = false) {
  return ot.has(e2) || (ot.add(e2), e2.customProgramCacheKey = () => t2 ? `portrait-3` : `enamel-3`, e2.onBeforeCompile = (e3) => {
    e3.vertexShader = `attribute float alloy;varying float vAlloy;
` + e3.vertexShader.replace(`#include <begin_vertex>`, `#include <begin_vertex>
vAlloy=alloy;`), e3.fragmentShader = `varying float vAlloy;
` + e3.fragmentShader.replace(`#include <opaque_fragment>`, `
    vec3 nC=normal;
    vec3 eyeC=normalize(vViewPosition);
    float diffuseC=dot(nC,normalize(vec3(-.463,.813,.52)));
    float AA=clamp(fwidth(diffuseC)*.52,.012,.155);
    float volt=smoothstep(.083-AA,.083+AA,diffuseC);
    float top=smoothstep(.64-AA,.64+AA,diffuseC);
    float side=smoothstep(-.55-AA,-.55+AA,diffuseC);
    float rimC=clamp(dot(eyeC,nC),.0,1.);
    vec3 pigment=diffuseColor.rgb;
    vec3 c=mix(vec3(.198,.195,.379),vec3(.495,.473,.675),side);
    c=mix(c,vec3(.949,.853,.857),volt);
    c=mix(c,vec3(1.327,1.214,1.151),top*.92);
    vec3 inked=pigment*c;
    vec3 source=mix(inked,outgoingLight,.139);
    vec3 vr=reflect(-eyeC,nC);
    float trim=smoothstep(.32,.36,vr.x*.49+vr.y)*.62+smoothstep(.79,.85,vr.y);
    float grazing=1.-smoothstep(.093,.149,rimC);
    float brightRim=(1.-smoothstep(.23,.29,rimC))*smoothstep(.01,.44,nC.x+.9*nC.y);
    float metal=step(.7,vAlloy);
    source+=vec3(.94,.626,.267)*trim*metal*.481;
    source+=vec3(.08,.37,.52)*step(1.7,vAlloy);
    // A cooler bank of reflected sky separates dark cloth from lane shadows.
    float bounce=(1.-smoothstep(.136,.4,rimC))*smoothstep(.03,.68,-nC.x+.45*nC.y);
    source+=vec3(.096,.237,.326)*bounce*(1.-brightRim);
    source+=vec3(.49,.359,.264)*brightRim*.59;
    source=mix(source,source*.157+vec3(.016,.011,.031),grazing*(1.-brightRim*.7));
    outgoingLight=${t2 ? `mix(source,pigment*vec3(1.03,.965,.981),.64)` : `source`};
    #include <opaque_fragment>`);
  }), e2;
}
function ct(e2) {
  e2.traverse((e3) => {
    e3 instanceof n && e3.material instanceof d && st(e3.material, !!e3.material.map);
  });
}
function J(e2, t2, n2, r2 = 16) {
  let i2 = [], a2 = [], o2 = [];
  for (let e3 = 0; e3 < n2.length; e3++) {
    let [t3, s3, c2, l2 = 0, u2 = 0] = n2[e3];
    for (let d2 = 0; d2 <= r2; d2++) {
      let f2 = (d2 / r2 - 0.5) * B;
      i2.push(l2 + s3 * Math.sin(f2), t3, u2 + c2 * Math.cos(f2)), a2.push(d2 / r2, e3 / (n2.length - 1));
      let p2 = e3 * (r2 + 1) + d2;
      e3 && d2 && o2.push(p2 - r2 - 2, p2 - r2 - 1, p2, p2 - r2 - 2, p2, p2 - 1);
    }
  }
  let s2 = new O();
  return s2.setAttribute(`position`, new g(i2, 3)), s2.setAttribute(`uv`, new g(a2, 2)), s2.setIndex(o2), s2.computeVertexNormals(), Ze(e2, s2, t2);
}
function Y(e2, t2, n2, r2, a2 = 0.55, o2 = 0, s2 = true) {
  let c2 = n2.map((e3) => new i(...e3)), l2 = new w(c2), u2 = [], d2 = [], f2 = new i(), p2 = new i(), m2 = new i(), h2 = new i(), _2 = new i(Math.cos(o2), 0, -Math.sin(o2));
  for (let e3 = 0; e3 <= 8; e3++) {
    let t3 = e3 / 8;
    l2.getPoint(t3, f2), l2.getTangent(t3, p2), m2.copy(_2).addScaledVector(p2, -_2.dot(p2)).normalize(), m2.length() < 1e-3 && m2.set(0, 1, 0), h2.crossVectors(p2, m2).normalize();
    let n3 = r2 * (s2 ? e3 === 8 ? 3e-3 : Math.sin(Math.PI * (0.192 + 0.808 * t3)) ** 0.716 : 1);
    for (let t4 = 0; t4 < 7; t4++) {
      let r3 = t4 * B / 7, i2 = Math.cos(r3) * n3, o3 = Math.sin(r3) * n3 * a2;
      if (u2.push(f2.x + i2 * m2.x + o3 * h2.x, f2.y + i2 * m2.y + o3 * h2.y, f2.z + i2 * m2.z + o3 * h2.z), e3) {
        let n4 = e3 * 7 + t4, r4 = e3 * 7 + (t4 + 1) % 7;
        d2.push(n4 - 7, r4 - 7, r4, n4 - 7, r4, n4);
      }
    }
  }
  let v2 = new O();
  return v2.setAttribute(`position`, new g(u2, 3)), v2.setIndex(d2), v2.computeVertexNormals(), Ze(e2, v2, t2);
}
function X(e2, t2, n2, r2, i2, a2) {
  let o2 = W(e2, V, n2, r2, i2, a2, a2 * 1.3, a2 * 0.581, 0);
  o2.rotation.z = 0.096, W(e2, t2, n2, r2, i2 + a2 * 0.332, a2 * 0.763, a2 * 1.021, a2 * 0.573, 0);
}
var Z = (e2, t2) => new y(e2).multiplyScalar(t2).getHex(), lt = (e2) => `#` + e2.toString(16).padStart(6, `0`), ut = `#211524`, dt = 2048, ft = 720;
function pt(e2) {
  function t2(t3, n3, r3) {
    e2.strokeStyle = n3, e2.lineWidth = r3, e2.lineJoin = e2.lineCap = `round`, e2.stroke(new Path2D(t3));
  }
  function n2(t3, n3) {
    e2.fillStyle = n3, e2.fill(new Path2D(t3));
  }
  function r2(t3, n3, r3, i2, a2) {
    e2.beginPath(), e2.ellipse(t3, n3, r3, i2, 0, 0, 2 * z), e2.fillStyle = a2, e2.fill();
  }
  return { draw: t2, shape: n2, oval: r2 };
}
function mt(e2, t2) {
  let n2 = e2.face;
  return Je(1536 * t2, 640 * t2, (r2) => {
    r2.scale(t2, t2);
    let { draw: i2, shape: a2, oval: o2 } = pt(r2), s2 = r2.createLinearGradient(0, 0, 0, 640);
    for (let [t3, n3] of [[0, 0.49], [0.275, 0.68], [0.348, 0.83], [0.352, 0.982], [0.697, 1.069], [0.916, 0.905], [1, 0.6]]) s2.addColorStop(t3, lt(Z(e2.skin, n3)));
    r2.fillStyle = s2, r2.fillRect(0, 0, 1536, 640), r2.translate(768, 16);
    for (let t3 of q) {
      if (r2.save(), r2.scale(t3, 1), r2.translate(111, 334), n2 !== 7 && n2 !== 9) {
        let e3 = r2.createRadialGradient(22, 49, 0, 22, 49, 77);
        e3.addColorStop(0, `#cf514338`), e3.addColorStop(1, `#c7423300`), o2(22, 49, 84, 59, e3);
      }
      (n2 === 7 || n2 === 1) && (i2(`M 48 40 Q54 36 71 32`, `#3f2022`, 3), i2(`M 45 52 Q56 42 74 39`, lt(Z(e2.skin, 0.49)), 4)), n2 === 9 && a2(`M51 44 L154 19 L87 52 L143 44 L79 70`, lt(e2.hair)), r2.restore();
    }
    if ((n2 === 1 || n2 === 7) && i2(`M139 212L114 292 M94 378L80 434`, `#6d2828`, 5), n2 === 5 || n2 === 2) for (let e3 = 0; e3 < 11; e3++) o2((e3 % 2 ? 1 : -1) * (55 + e3 * 47 % 118), 407 + Math.sin(e3 * 3.745) * 11, 3.28, 3.18, `#8843259c`);
    (n2 === 4 || n2 === 8) && (a2(`M0 201 L10 227 L0 249 L-10 227`, n2 === 8 ? `#a42148` : `#af793f`), o2(-96, 405, 3.5, 3.4, `#351923`)), n2 === 9 ? a2(`M-23 397 Q-12 390 23 397 L0 413Z`, `#191325`) : (a2(`M3 377 L-8 398 L9 399`, lt(Z(e2.skin, 0.561))), i2(`M-2 392 L1 386`, lt(Z(e2.skin, 1.3)), 4.2));
  });
}
function ht(e2, t2) {
  let n2 = e2.face, r2 = n2 === 7 || n2 === 1, i2 = r2 || n2 === 6 || n2 === 9 || n2 === 8, a2 = n2 === 7 ? `#ffe7cf` : n2 === 2 ? `#855937` : n2 === 1 ? `#512127` : lt(Z(e2.hair, 0.56)), o2 = n2 === 7 || n2 === 1 || n2 === 6 ? `#250e18` : `#401d26`;
  return Je(dt * t2, ft * t2, (s2) => {
    s2.scale(t2, t2);
    let { draw: c2, shape: l2, oval: u2 } = pt(s2);
    function d2(e3, t3, n3) {
      s2.save(), s2.translate(128 + 256 * e3, t3), n3(), s2.restore();
    }
    [[-6, -56, -47, 58, 13], [9, -28, -41, 37, 17], [6, -6, -5, 41, 13], [0, 0, 0, 0, 0], [-8, -74, -46, 65, 10], [0, 0, 0, 0, 0], [4, -55, -58, 55, 18], [-4, -41, -39, 36, 15]].forEach(([t3, a3, u3, f3, p3], m2) => d2(m2, 100, () => {
      if (m2 === 3 || m2 === 5) {
        let t4 = m2 === 5;
        c2(t4 ? `M-69 9 Q-19 -6 62 -42 M-60 10 Q2 9 69 14` : `M-64 3 Q-3 42 71 -12`, ut, t4 ? 12 : 11), c2(t4 ? `M-24 21 Q17 25 40 33` : `M-51 -9 Q-18 4 26 -5`, lt(Z(e2.skin, 0.48)), 3.4), i2 || l2(t4 ? `M33 9 L87 9 L47 20Z` : `M36 2 L86 -19 L57 10Z`, ut);
        return;
      }
      let d3 = `M-66 ${t3} Q-24 ${a3} 70 ${u3}`, h2 = d3 + ` C72 ${f3 * 0.48} 52 ${f3} -3 ${f3} Q-57 ${f3} -66 ${t3}Z`, g2 = s2.createLinearGradient(0, u3, 0, f3);
      g2.addColorStop(0, `#988399`), g2.addColorStop(0.39, `#fbebe0`), g2.addColorStop(0.72, `#fffdf6`), l2(h2, g2), c2(`M-30 ${f3 - 4} Q-10 ${f3 + 3} 21 ${f3 - 3}`, o2, 3.3), c2(`M-47 ${t3 - 29} Q-12 ${a3 - 21} 50 ${u3 - 17}`, lt(Z(e2.skin, 0.5)), 3.4), l2(d3 + ` L${76 + p3} ${u3 - p3} L70 ${u3 + 12} Q-12 ${a3 + 4} -66 ${t3 + 7}Z`, ut), c2(d3, ut, r2 ? 9 : 10), i2 && n2 !== 8 || l2(`M55 ${u3} L99 ${u3 - 4} L63 ${u3 + 18}Z`, ut);
    })), [`M-79 20 Q-26 -7 38 -19 L73 -13 C9 -14 -36 20 -79 20`, `M-83 31 Q-56 24 27 -22 L70 -20 Q-1 -6 -58 36Z`, `M-78 8 Q-11 -28 41 -15 L74 -4 Q11 -17 -78 18`, `M-75 11 Q-13 -43 50 -23 L81 -4 Q12 -31 -60 20Z`, `M-81 26 L-62 30 L26 -25 L73 -19 C12 -12 -38 43 -73 41Z`, `M-76 -25 Q-58 -5 36 3 L78 23 Q-72 7 -76 -25`, `M-79 12 Q-21 -22 40 -15 L72 -2 Q23 -13 -71 23Z`].forEach((t3, i3) => d2(i3, 280, () => {
      l2(t3, a2), c2(t3, a2, r2 ? 9 : n2 === 6 ? 6 : 3), (i3 === 4 || i3 === 1) && c2(`M-83 34 L-74 44`, lt(Z(e2.skin, 0.41)), 4), r2 && c2(`M-38 10 l10 -4`, i3 === 5 ? a2 : lt(Z(e2.skin, 0.88)), 3);
    }));
    function f2(e3, t3, n3) {
      l2(e3, `#5d1b30`), s2.save(), s2.clip(new Path2D(e3)), l2(t3, `#fff6dc`), l2(n3, `#ed8376`), s2.restore(), c2(e3, o2, 5.35);
    }
    let p2 = n2 === 5 || n2 === 2 ? `M-36 -4 Q3 18 45 -13` : `M-36 4 Q2 -5 36 4`;
    d2(0, 440, () => c2(p2, o2, 6)), d2(1, 440, () => c2(`M-45 8 Q-18 -6 17 -4 L43 -1`, o2, 7)), d2(2, 440, () => {
      let e3 = `M-54 9 Q-44 -19 -5 -19 Q37 -20 53 -5 L56 14 Q23 4 -1 9 L-39 18 Q-55 22 -54 9Z`;
      l2(e3, `#fff4dc`), c2(`M-44 1 Q-30 -1 -24 0 M37 -2 L50 -2`, `#c79688`, 3), c2(e3, o2, 5);
    }), d2(3, 440, () => f2(`M-52 14 Q-47 -35 -12 -39 C25 -46 49 -21 52 5 L53 25 Q35 20 14 31 Q-10 40 -47 27 Q-55 26 -52 14Z`, `M-58 -49 L55 -50 L54 -11 Q9 -24 -58 -6Z`, `M-52 48 Q-3 -15 47 37 L21 52Z`)), d2(4, 440, () => f2(`M-27 10 Q-29 -21 -3 -25 Q23 -28 28 7 Q24 22 1 19 Q-23 22 -27 10Z`, `M-25 -24 L30 -35 L30 -21 L-26 -17Z`, `M-28 21 Q-4 -2 24 17 L20 34Z`)), d2(5, 440, () => f2(`M-39 7 Q-18 -16 15 -9 Q30 -9 38 3 Q1 11 -39 7Z`, `M-31 -17 L31 -18 L33 -8 L-28 -5Z`, `M-19 11 L21 11 L11 4Z`)), d2(6, 440, () => {
      n2 === 5 || n2 === 2 ? f2(`M-47 -7 Q-2 3 54 -16 Q24 26 -11 20 Q-30 20 -47 -7Z`, `M-56 -20 L60 -25 L48 -2 Q0 10 -50 0Z`, `M-24 26 Q1 3 30 22Z`) : c2(`M-46 -3 Q-7 18 34 -2 L55 -16`, o2, 6.4);
    }), d2(7, 440, () => c2(`M-32 9 Q-4 -11 29 4 L42 12`, o2, 6)), d2(0, 620, () => {
      let t3 = s2.createLinearGradient(0, -50, 0, 55);
      t3.addColorStop(0, ut), t3.addColorStop(0.5, lt(e2.iris)), t3.addColorStop(0.938, lt(Z(e2.iris, 2.2))), u2(0, 0, 44, 63, ut), u2(0, 0, 38, 59, t3);
      for (let e3 = 0; e3 < 11; e3++) {
        let t4 = (0.145 + 0.071 * e3) * z;
        c2(`M${Math.cos(t4) * 27} ${Math.sin(t4) * 34} l${Math.cos(t4) * 6} ${Math.sin(t4) * 12}`, `#fff1b929`, 2.6);
      }
      u2(0, -4, n2 === 9 ? 7 : 19, 38, ut), c2(`M-29 22 Q-13 50 21 35`, `#fff4c790`, 5), u2(-17, -17, 9.5, 10.1, `#ffffed`), u2(17, 21, 4.2, 4.4, `#fff9c5`);
    });
  });
}
var gt = `
uniform sampler2D uFeatures;
uniform vec4 uParts;
uniform vec4 uLook;
vec4 plate(vec2 xy,float col,float row,float r){
 vec2 corner=vec2(116.,r);
 vec2 uv=vec2(128.+256.*col,row)+clamp(xy,-corner,corner);
 vec4 pix=texture2D(uFeatures,vec2(uv.x/2048.,1.-uv.y/720.));
 pix.a*=step(abs(xy.x),corner.x)*step(abs(xy.y),corner.y);
 return pix;
}
`, _t = `
 #include <map_fragment>
 vec2 uvFace=vec2((vMapUv.x-.5)*1536.,(1.-vMapUv.y)*640.-16.);
 float sideEye=sign(uvFace.x);
 vec2 eyePos=vec2(abs(uvFace.x)-111.,(uvFace.y-334.)/uLook.w);
 vec4 eyeInk=plate(eyePos,uParts.x,100.,91.);
 vec2 gaze=vec2(sideEye*(eyePos.x+7.),eyePos.y+6.)-uLook.xy;
 vec4 pupil=plate(gaze/uParts.w,0.,620.,84.);
 float white=smoothstep(.045,.215,dot(eyeInk.rgb,vec3(.3,.61,.09)));
 eyeInk.rgb=mix(eyeInk.rgb,pupil.rgb,white*pupil.a);
 vec2 browPos=vec2(eyePos.x,uvFace.y-250.-uLook.z);
 if(uParts.y==6.||uParts.y==2.)browPos.y-=sideEye*11.;
 vec4 browInk=plate(browPos,uParts.y,280.,67.);
 vec4 mouthInk=plate(uvFace-vec2(0.,455.),uParts.z,440.,68.);
 diffuseColor.rgb=mix(diffuseColor.rgb,eyeInk.rgb,eyeInk.a);
 diffuseColor.rgb=mix(diffuseColor.rgb,browInk.rgb,browInk.a);
 diffuseColor.rgb=mix(diffuseColor.rgb,mouthInk.rgb,mouthInk.a);
`;
function vt(e2, t2) {
  const design = ce[e2.id]?.atlas;
  if (design) e2 = { ...e2, face: [4, 2, 1, 8, 0, 5, 6, 9, 7][(design.idx * 7 + Math.floor(design.idx / 13)) % 9] };
  if (e2.id === "nera" || ce[e2.id]?.atlas && e2.face === 3) e2 = { ...e2, face: 4 };
  let n2 = e2.face, r2 = t2 ? 0.5 : 1, i2 = n2 === 3 ? Je(1, 1, () => {
  }) : mt(e2, r2), a2 = n2 === 3 ? void 0 : ht(e2, r2), o2 = st(new d({ map: i2, specular: 525833 }), true), s2 = new j(), c2 = new j();
  if (a2) {
    let e3 = o2.onBeforeCompile;
    o2.customProgramCacheKey = () => `starglade-features-1`, o2.onBeforeCompile = (t3, n3) => {
      e3.call(o2, t3, n3), t3.uniforms.uFeatures = { value: a2 }, t3.uniforms.uParts = { value: s2 }, t3.uniforms.uLook = { value: c2 }, t3.fragmentShader = gt + t3.fragmentShader.replace(`#include <map_fragment>`, _t);
    };
  }
  let l2 = [1, 0.78, 1.012, 1, 1.025, 1.038, 0.812, 0.78, 0.867, 0.81][n2];
  if (e2.id === "quin" || e2.id === "eira") l2 = 1.04;
  return { material: o2, pose(e3, t3, r3, i3) {
    let [a3, o3, u2] = ge[e3];
    s2.set(a3, o3, u2, e3 === `startled` ? 0.632 : e3 === `call` ? 0.872 : 1), c2.set(t3, r3, (n2 === 2 ? 6 : n2 === 4 ? 3 : 0) + i3, l2);
  }, dispose() {
    i2.dispose(), a2?.dispose(), o2.dispose();
  } };
}
function yt(e2, t2, n2, hotel = false) {
  let r2 = H(e2), i2 = H(e2), a2 = t2.face, o2 = t2.hair, s2 = t2.light, c2 = vt(t2, n2), l2 = [], u2 = [], d2 = H(e2);
  d2.scale.x = a2 === 7 ? 1.08 : a2 === 1 ? 1.07 : 1;
  let f2 = a2 === 7 ? 1.08 : a2 === 1 ? 1.07 : 0.999;
  r2.scale.x = f2;
  let p2 = J(r2, c2.material, [[-0.451, 0.025, 0.06, 0, 0.195], [-0.402, 0.178, 0.246, 0, 0.146], [-0.34, 0.288, 0.339, 0, 0.094], [-0.262, 0.384, 0.402, 0, 0.052], [-0.176, 0.433, 0.454, 0, 0.016], [-0.081, 0.461, 0.481], [0.027, 0.471, 0.486], [0.128, 0.477, 0.481], [0.229, 0.452, 0.442], [0.326, 0.391, 0.392], [0.392, 0.318, 0.315], [0.458, 0.171, 0.189], [0.481, 6e-3, 0.024]], n2 ? 22 : 44), m2 = H(e2);
  if (t2.id) secondHead(m2, p2, i2, l2, hotel === 2 ? { ...t2, coat: cityCloth[t2.id][0], trim: cityCloth[t2.id][2], scarf: cityCloth[t2.id][3] } : hotel ? palmaHead(t2) : t2, n2, hotel);
  else {
    m2.scale.x = f2, W(m2, o2, 0, 0.101, -0.131, 0.512, 0.519, 0.458, n2 ? 16 : 26), W(m2, o2, 0, 0.339, -0.042, 0.509, 0.312, 0.493, n2 ? 16 : 26);
    let h2 = (e3, t3, r3, i3 = false, a3 = o2, c3 = 0, l3 = 0.47) => {
      if (Y(e3, a3, t3, r3, l3, c3), !n2 && i3) {
        let n3 = t3.map(([e4, n4, i4], a4) => [e4 - r3 * 0.165, n4 + 7e-3, i4 + l3 * r3 * (a4 === t3.length - 1 ? 0.108 : 0.946)]);
        Y(e3, s2, n3, r3 * 0.132, 0.58, c3);
      }
    };
    for (let e3 of q) W(m2, t2.skin, 0.455 * e3, -0.109, 0.031, 0.106, 0.141, 0.088, 10), (a2 === 2 || a2 === 4) && Y(m2, t2.skin, [[e3 * 0.423, -0.124, 0], [e3 * 0.562, -0.036, -0.024], [e3 * 0.701, 0.106, -0.113]], 0.11, 0.62, 0.37), (a2 === 2 || a2 === 6 || a2 === 4 || a2 === 8) && X(m2, t2.accent, 0.492 * e3, -0.258, 0.067, 0.051);
    if (a2 === 3) {
      for (let t3 of q) {
        let n3 = H(e2, t3 * 0.222, -0.071, 0.438);
        l2.push(n3), n3.rotation.set(-0.04, t3 * 0.534, t3 * 0.227), W(n3, Ue, 0, 0, 0, 0.218, 0.085, 0.043), W(n3, at, 0, 2e-3, 0.031, 0.169, 0.052, 0.039), W(n3, 15269887, -t3 * 0.013, 0, 0.062, 0.047, 0.046, 0.021);
        for (let n4 = 0; n4 < 4; n4++) {
          let r3 = n4 * 0.118, i3 = t3 * (0.16 + 0.076 * n4);
          Y(e2, n4 === 1 ? V : We, [[i3, 0.493, 0.154], [i3 + t3 * 0.051, 0.276 - r3 * 0.516, 0.416 - n4 * 0.031], [i3 - t3 * 0.083, 0.031 - r3 * 0.964, 0.512 - n4 * 0.039]], 0.16 - n4 * 0.011, 0.48);
        }
        Y(e2, We, [[t3 * 0.472, 0.072, 0.124], [t3 * 0.413, -0.217, 0.319], [t3 * 0.096, -0.506, 0.324]], 0.199, 0.59), Y(e2, V, [[t3 * 0.436, 0.083, 0.188], [t3 * 0.342, -0.226, 0.466], [t3 * 0.077, -0.524, 0.386]], 0.046, 0.559);
        for (let e3 = 0; e3 < 3; e3++) {
          let n4 = t3 * (0.11 + 0.084 * e3);
          h2(m2, [[n4, 0.363, -0.11], [n4, 0.684 + 0.06 * e3, -0.27], [n4 + t3 * 0.247, 0.937 - 0.117 * e3, -0.52]], 0.135, true);
        }
      }
      X(e2, 3039421, 0, 0.227, 0.501, 0.108), Y(e2, V, [[0, 0.089, 0.502], [0, -0.23, 0.546], [0, -0.545, 0.352]], 0.155, 0.847), r2.visible = false;
    } else {
      let r3 = function(e4, t3, n3) {
        return e4 + (t3 - e4) * n3;
      };
      for (let e4 of q) {
        let t3 = H(m2);
        t3.scale.x = 1;
        let r4 = [0.359, 0.071, 0.207, 0, 0.597, 0.311, 0.093, 0.14, 0.393, 0.286][a2], s3 = e4 === 1 ? 0.029 : -4e-3;
        h2(t3, [[e4 * 0.186, 0.526, 0.166], [e4 * 0.394, 0.294, 0.289], [e4 * (0.437 + s3), -0.01, 0.247], [e4 * (0.395 + s3), -r4, 0.244]], 0.122, true, o2, e4 * 0.433, 0.827);
        for (let r5 = 0; r5 < (n2 ? 3 : 5); r5++) {
          let s4 = r5 * (n2 ? 0.8 : 0.526), c3 = Math.cos(s4) * e4, l3 = -Math.sin(s4), u3 = [0.21, 0.091, 0.336, 0.22, 0.766, 0.402, 0.23, 0.164, 0.121, 0.414][a2] * (0.77 + 0.34 * Math.sin(15 * r5 + a2 + e4));
          h2(a2 === 4 ? i2 : t3, [[c3 * 0.34, 0.326, l3 * 0.328 - 0.135], [c3 * 0.459, 0.019, l3 * 0.429 - 0.114], [c3 * 0.432, -0.154, l3 * 0.36 - 0.184], [c3 * (0.463 + 0.073 * Math.cos(r5)), -0.191 - u3, l3 * 0.467 - 0.247 - u3 * 0.41]], 0.175, r5 % 2 == 0, r5 % 3 == 1 ? Z(o2, 1.16) : o2, e4 * s4, 0.765);
        }
      }
      let e3 = (e4, t3, n3, i3, a3, o3, s3) => {
        let c3 = Math.abs(e4 / 0.464), l3 = 0.65 - 0.157 * c3 * c3, u3 = 0.489 - 0.177 * c3 * c3, d3 = Math.max(t3 + 0.134, l3 - 0.195), f3 = [[i3 * 0.57, 0.523 - 0.088 * c3, -0.185], [i3, l3, 0.031], [r3(i3, e4, 0.53), d3 + 0.068, 0.338 - c3 * 0.066], [e4, r3(d3, t3, 0.36), u3], [n3, t3, u3 + 0.043]];
        h2(m2, f3, a3, s3, o3, -e4 * 0.811, 0.716);
      };
      if (a2 === 1 || a2 === 7) {
        for (let e4 = -3; e4 <= 3; e4++) {
          let t3 = e4 / 3, n3 = Math.abs(t3), r4 = a2 === 1 ? 0.9 - 0.34 * n3 : 0.748 - 0.188 * n3, i3 = t3 * 0.416;
          h2(m2, [[i3, 0.194 + 0.091 * (1 - n3), 0.418 - 0.195 * n3], [i3, 0.464, 0.258 - 0.098 * n3], [i3 * 0.82, r4 - 0.131, -0.036], [i3 * 1.29, r4, -0.378], [i3 * 1.43, r4 - 0.07, -0.704]], 0.152, e4 % 2 == 0, e4 % 2 ? Z(o2, 1.142) : o2, -t3 * 0.48, 0.82), a2 === 1 && h2(m2, [[i3, 0.363, 0.186], [i3 * 0.9, r4 - 0.094, 0.031], [i3 * 1.58, r4 + 0.107, -0.222]], 0.099, false, e4 % 2 ? o2 : s2, -t3 * 0.471, 0.86);
        }
        a2 === 7 && e3(0.286, 0.176, 0.354, 0.016, 0.123, s2, true);
      } else if (a2 === 0) {
        e3(-0.421, -0.22, -0.424, -0.117, 0.147, o2, true), e3(-0.325, 0.185, -0.427, -0.043, 0.158, Z(o2, 1.24), true), e3(-0.162, 0.099, -0.05, -0.19, 0.151, o2, false), e3(0.404, -0.295, 0.412, 0.155, 0.129, o2, true), e3(0.304, 0.025, 0.393, 0.052, 0.156, Z(o2, 1.42), false), e3(0.171, 0.154, 0.319, -0.023, 0.163, o2, true), e3(0.034, 0.023, 6e-3, 0.103, 0.119, Z(o2, 1.4), true);
        for (let e4 of q) h2(m2, [[0.061 * e4, 0.544, -0.102], [0.047 * e4, 0.748, 0.022], [0.196 * e4, 0.807, 0.152]], 0.045, false, o2, 0, 0.542);
      } else if (a2 === 6) {
        for (let e4 = 0; e4 < 6; e4++) {
          let t3 = (e4 - 2.5) * 0.143, n3 = 0.266 + 0.242 * Math.sin(e4 * 0.602);
          h2(m2, [[t3 * 0.816, 0.349, -0.251], [t3 * 0.88, 0.533 + 0.164 * Math.sin(e4 * 0.74), -0.047], [t3 - 0.056, n3 + 0.227, 0.277], [t3 - 0.171, n3, 0.387 - t3 * t3], [t3 - 0.25, n3 - 0.11, 0.251]], 0.153, e4 % 2 == 0, o2, -0.345, 0.781);
        }
        for (let e4 of q) for (let t3 = 0; t3 < 3; t3++) h2(m2, [[e4 * 0.351, 0.046 * t3, 0.211], [e4 * 0.544, 0.064 + 0.119 * t3, -0.074], [e4 * 0.463, 0.171 * t3, -0.52]], 0.119, t3 === 1, t3 === 2 ? s2 : o2, e4 * 0.791);
      } else if (a2 === 5) for (let t3 = -3; t3 <= 3; t3++) {
        let n3 = t3 * 0.125;
        e3(n3, 0.179 - 0.053 * Math.cos(t3 * 2.95), n3 + 0.036 * t3, n3 * 0.41, 0.128, t3 % 2 ? o2 : Z(o2, 1.245), t3 % 2 == 0);
      }
      else if (a2 === 9) for (let t3 = -3; t3 <= 3; t3++) {
        let n3 = t3 * 0.132;
        e3(n3, 0.112 + 0.085 * Math.sin(t3 * 2.57) - 0.021 * Math.abs(t3), n3 - 0.089, n3 * 0.89 + 0.106, 0.13, t3 === 0 ? s2 : o2, t3 % 2 == 0), h2(m2, [[n3 * 0.448, 0.511, -0.16], [n3, 0.691, -0.206], [n3 * 1.284, 0.763 - 0.142 * Math.abs(t3), -0.566]], 0.176, false, o2, -n3 * 0.7, 0.618);
      }
      else {
        let t3 = a2 === 2 ? 0.249 : a2 === 8 ? -0.202 : -0.068;
        for (let n3 = -3; n3 <= 3; n3++) {
          let r4 = n3 * 0.132, i3 = r4 < t3 ? -1 : 1;
          e3(r4, (a2 === 4 ? 0.245 : a2 === 2 ? 0.227 : 0.235) - 0.18 * Math.abs(n3 / 3) ** 2 + 0.064 * Math.sin(n3 * 3.761), r4 + 0.103 * i3, r4 * 0.538 + t3, 0.133, n3 % 3 ? o2 : Z(o2, 1.125), n3 % 2 == 0);
        }
        a2 === 8 && e3(0.321, -0.136, 0.361, -0.181, 0.142, Z(o2, 1.17), true);
      }
      if (a2 === 0 || a2 === 8) {
        let e4 = a2 === 8 ? 0.58 : 0.713;
        if (W(m2, o2, 0.014, e4, -0.346, 0.231, 0.222, 0.256), et(m2, V, 0, e4 + 0.078, -0.373, 0.216, 0.023), a2 === 0) {
          for (let e5 = -2; e5 <= 2; e5++) h2(i2, [[0, 0.666, -0.312], [-0.153 + 0.066 * e5, 0.817, -0.533], [-0.444 + 0.12 * e5, 0.506, -0.743], [-0.556 + 0.118 * e5, -0.115, -0.863], [-0.913 + 0.114 * e5, -0.402 + e5 * 0.073, -0.902]], 0.169, e5 % 2 == 0, o2, -0.459 * e5, 0.682);
          for (let e5 of q) G(m2, t2.coat, [[0.01, 0.727, -0.35], [0.239 * e5, 0.872, -0.262], [0.341 * e5, 0.713, -0.362], [0.023, 0.674, -0.331]], 0.064), h2(i2, [[0, 0.723, -0.35], [e5 * 0.484, 0.581, -0.489], [e5 * 0.679, 0.163, -0.639], [e5 * 0.798, 0.137, -0.679]], 0.079, false, t2.coat);
        } else {
          for (let e5 = 0; e5 < 5; e5++) W(m2, e5 % 2 ? 12067653 : 15167891, -0.379 + 0.118 * Math.cos(e5 * 1.257), 0.292 + 0.113 * Math.sin(e5 * 1.257), 0.37, 0.089, 0.108, 0.078, 1);
          W(m2, V, -0.379, 0.294, 0.448, 0.059, 0.062, 0.057);
          for (let e5 of q) g2(m2, e5);
        }
      }
      if (a2 === 7 || a2 === 1) {
        for (let e4 = -3; e4 <= 3; e4++) {
          let t3 = e4 * 0.108, n3 = 1 - Math.abs(e4) * 0.207, r4 = a2 === 7 ? 0.349 : 0.011, i3 = Math.max(0, 1 - Math.abs(e4) * 0.58);
          h2(d2, [[t3, -0.238 - 0.086 * i3, 0.42 - 0.015 * e4 * e4 - 0.031 * i3], [t3, -0.366, 0.389 - 0.018 * e4 * e4], [t3 * 0.68, -0.427 - n3 * r4, 0.344]], 0.105, e4 % 2 == 0, o2, e4 * 0.14, 0.853);
        }
        if (a2 === 7) for (let e4 of q) h2(m2, [[e4 * 0.063, -0.201, 0.472], [e4 * 0.167, -0.221, 0.469], [e4 * 0.315, -0.342, 0.367]], 0.064, true, s2);
        if (a2 === 1) fitGoggles(m2, n2, hotel);
      }
      if (a2 === 9) {
        for (let e4 of q) {
          let t3 = H(m2, 0.313 * e4, 0.423, -0.135);
          t3.rotation.z = -e4 * 0.321, u2.push(t3), J(t3, o2, [[0, 0.242, 0.184], [0.22, 0.147, 0.108], [0.473, 0.012, 7e-3]], 9), Y(t3, 12745087, [[0, 0.054, 0.164], [0, 0.192, 0.127], [0, 0.386, 0.064]], 0.12, 0.32), Y(m2, o2, [[e4 * 0.378, -7e-3, 0.197], [e4 * 0.46, -0.149, 0.164], [e4 * 0.332, -0.418, 0.389]], 0.137, 0.84);
        }
        J(m2, 1841707, [[-0.489, 0.252, 0.263, 0, 0.105], [-0.349, 0.409, 0.438], [-0.173, 0.458, 0.496]], 18);
      }
      if (a2 === 4 && !hotel) {
        for (let e5 of q) G(m2, V, [[0, 0.201, 0.53], [0.196 * e5, 0.316, 0.501], [0.356 * e5, 0.405, 0.329], [0.45 * e5, 0.42, 0.175]], 0.018), h2(m2, [[0.319 * e5, 0.318, 0.34], [0.39 * e5, 0.53, 0.287], [0.571 * e5, 0.743, 0.094]], 0.08, false, K, e5 * 0.34);
        X(m2, 9865469, 0, 0.237, 0.53, 0.075);
        let e4 = $e(m2, V, -0.191, 0.42, -0.445, 0.546, 0.04, 36, z * 1.57);
        e4.rotation.z = 0.876, X(m2, at, 0.418, 0.297, 0.357, 0.076);
        for (let e5 = 0; e5 < 4; e5++) W(m2, K, 0.443 - e5 * 0.035, 0.184 - e5 * 0.071, 0.334, 0.028, 0.028, 0.028, 8);
      }
      if (a2 === 5) for (let e4 of q) {
        let t3 = H(m2, e4 * 0.224, 0.523, 0.397);
        t3.rotation.y = e4 * 0.321, $e(t3, V, 0, 0, 0, 0.177, 0.038), W(t3, 2508633, 0, 0, 0, 0.168, 0.169, 0.084), U(t3, at, -0.043, 0.019, 0.084, 0.032, 0.237, 0.012).rotation.z = -0.61;
      }
      if (a2 === 6 && ($e(m2, K, 0.219, -0.048, 0.469, 0.165, 0.016).rotation.y = 0.352, G(m2, V, [[0.38, -0.043, 0.412], [0.51, -0.282, 0.319], [0.426, -0.355, 0.112], [0.462, -0.083, 0.06]], 0.01, 11)), a2 === 2) for (let e4 = 0; e4 < 3; e4++) {
        let t3 = 0.931 - 0.18 * e4;
        h2(m2, [[0.382, 0.282, 0.259], [0.622, 0.476, 0.047], [0.81 + e4 * 0.054, t3, -0.066]], 0.101, false, e4 % 2 ? 3442806 : K, 0.305);
      }
    }
  }
  function g2(e3, t3) {
    G(e3, V, [[0, 0.428, -0.263], [t3 * 0.36, 0.528, -0.149], [t3 * 0.619, 0.583, -0.21]], 0.015, 4);
  }
  function _2(e3, t3, n3) {
    let [, , r3, i3, o3] = ge[e3], s3 = e3 === `calm` || e3 === `watch`, f3 = (t3 + a2 * 0.217) % 5.2, p3 = s3 && f3 > 1.36 && f3 < 2.04 ? Math.min(1, (f3 - 1.36) * 8, (2.04 - f3) * 10) : 0, m3 = (a2 % 2 ? 1 : -1) * p3, h2 = n3 * 11 + m3 * 14, g3 = e3 === `loss` ? 11 : e3 === `call` ? -4 : s3 ? Math.sin(t3 * 1.5 + a2) * 2 : 0;
    c2.pose(e3, h2, g3, e3 === `startled` ? -14 : s3 ? 4 * Math.sin(t3 * 2 + a2) - p3 * 5 : 0), d2.position.y = r3 === 3 ? -0.048 : r3 === 2 || r3 === 4 ? -0.023 : 0, l2.forEach((t4, n4) => {
      let r4 = n4 ? 1 : -1;
      t4.rotation.z = r4 * o3, t4.scale.set(e3 === `startled` ? 0.76 : 1, i3, 1), t4.position.y = -0.071 - g3 * 13e-4, t4.position.x = r4 * 0.222 + h2 * 76e-5;
    }), u2.forEach((n4, r4) => {
      let i4 = r4 ? 1 : -1, a3 = e3 === `wince` || e3 === `loss` || e3 === `tired`;
      n4.rotation.z = -i4 * (a3 ? 0.938 : e3 === `startled` ? 0.088 : e3 === `focus` ? 0.548 : 0.321) + 0.169 * m3, n4.rotation.x = a3 ? -0.49 : e3 === `proud` ? 0.26 : 0.031 * Math.sin(3 * t3 + r4);
    });
  }
  return { surface: p2, flow: i2, emote: _2, animated: [...u2, ...l2, ...a2 === 1 || a2 === 7 ? [d2] : []], dispose: c2.dispose };
}
var bt = { sola: { skin: 16761490, hair: 2431786, light: 5716026, iris: 9589549, coat: 12003113, trim: 16770739, scarf: 1661301, leather: 5319975, accent: 16750140, width: 1, leg: 0.976, skirt: 0.44, face: 0 }, vesk: { skin: 10705217, hair: 9841696, light: 16345387, iris: 16756533, coat: 3421512, trim: 9646632, scarf: 5710380, leather: 3613752, accent: 16335387, width: 1.32, leg: 0.96, skirt: 0.19, face: 1 }, kiri: { skin: 12484702, hair: 14992523, light: 16771519, iris: 3638648, coat: 1470316, trim: 16245431, scarf: 15307315, leather: 6566968, accent: 6418123, width: 0.958, leg: 1.067, skirt: 0.13, face: 2 }, orro: { skin: 15262155, hair: 1384008, light: 3296388, iris: 8972539, coat: 15263183, trim: 2438262, scarf: 2700119, leather: 2237756, accent: 3566570, width: 1.19, leg: 1.036, skirt: 0.39, face: 3 }, vela: { skin: 16765866, hair: 12037580, light: 16773103, iris: 7692441, coat: 4339077, trim: 11715058, scarf: 3285327, leather: 3546942, accent: 13144831, width: 0.972, leg: 1.04, skirt: 0.708, face: 4 }, pip: { skin: 15047529, hair: 9780514, light: 15167539, iris: 4361350, coat: 9979948, trim: 15051863, scarf: 2713457, leather: 4007978, accent: 16748853, width: 1.035, leg: 0.852, skirt: 0.144, face: 5 }, rook: { skin: 8276019, hair: 1513258, light: 3683408, iris: 13144405, coat: 2373226, trim: 15196611, scarf: 5849480, leather: 3219762, accent: 4250623, width: 1.017, leg: 1.135, skirt: 0.61, face: 6 }, ossa: { skin: 8732971, hair: 11115929, light: 16248544, iris: 12428138, coat: 1397591, trim: 2386280, scarf: 2438205, leather: 4533807, accent: 5359534, width: 1.441, leg: 0.986, skirt: 0.353, face: 7 }, luma: { skin: 15974297, hair: 2169139, light: 5453422, iris: 9192554, coat: 3549008, trim: 15109265, scarf: 11872344, leather: 1972276, accent: 16744612, width: 0.96, leg: 1.07, skirt: 0.24, face: 8 }, nix: { skin: 8815514, hair: 3355464, light: 5854842, iris: 10414839, coat: 2171958, trim: 7834556, scarf: 8071228, leather: 2630196, accent: 10324479, width: 1.123, leg: 1.018, skirt: 0.103, face: 9 } };
function xt(e2, t2) {
  let { face: n2, leather: r2, accent: i2 } = t2, a2 = n2 === 2 ? Z(r2, 1.65) : V, o2 = n2 === 1 ? 10963507 : a2, s2 = n2 === 1 ? 0.071 : 0.059, c2 = Z(r2, 0.54);
  W(e2, c2, -0.034, 0, -0.093, 0.109, s2 * 2.08, 0.087, 10), U(e2, r2, -0.082, 0, -0.027, 0.105, s2 * 3.98, 0.193, 0.39), U(e2, o2, -0.126, 0, -0.025, 0.042, s2 * 3.44, 0.158, 0.29), W(e2, i2, -0.15, 0.018, -0.026, 0.018, 0.049, 0.045, 0);
  for (let t3 = 0; t3 < 4; t3++) {
    let n3 = (1.5 - t3) * s2, i3 = s2 * (t3 === 3 ? 0.459 : 0.497), l2 = 0.041 + i3, u2 = H(e2, 0, n3, 0);
    u2.rotation.z = (t3 - 1.5) * -0.024, G(u2, c2, [[-l2, 0, -0.024], [-l2, 0, 0.012], [-0.055, 0, 0.052], [-0.02, 0, l2], [0.035, 0, l2], [l2, 0, 0.035], [l2, 0, -0.023]], i3 * 1.074, 12);
    let d2 = t3 === 3 ? o2 : a2;
    G(u2, d2, [[-0.097, 0, 0.018], [-0.075, 0, 0.066], [-0.039, 0, l2 + 0.014], [0.018, 0, l2 + 0.015]], i3 * 0.962, 6), W(u2, d2, 0.017, 0, l2 + 0.014, i3 * 0.95, i3 * 0.943, i3 * 0.969, 7), G(u2, r2, [[0.03, 0, l2 + 7e-3], [l2 + 5e-3, 0, 0.051], [l2 + 5e-3, 0, -0.02]], i3, 5), W(u2, r2, l2 + 5e-3, 0, -0.021, i3, i3, i3, 7);
  }
  G(e2, r2, [[9e-3, s2, -0.104], [0.079, 1.19 * s2, -0.066], [0.112, s2, 0.011], [0.086, 0.49 * s2, 0.071]], s2 * 0.69, 8), W(e2, n2 === 2 ? a2 : We, 0.089, 0.52 * s2, 0.075, 0.039, 0.043, 0.057, 9).rotation.y = -0.62;
}
function St(e2, t2) {
  let { leather: n2, trim: r2, accent: i2 } = t2, a2 = Z(n2, 1.48);
  U(e2, n2, 0, 0, -0.018, 0.209, 0.115, 0.198, 0.437), U(e2, r2, 0, -0.043, -0.023, 0.185, 0.046, 0.152, 0.31);
  for (let t3 = 0; t3 < 4; t3++) {
    let n3 = 0.048 * (t3 - 1.5), r3 = [0.153, 0.183, 0.194, 0.171][t3], i3 = 0.083 - 0.012 * t3;
    G(e2, a2, [[n3, 0, 0.015], [n3 * 1.19, 3e-3, r3 * 0.52], [n3 * 1.38, 0.027, r3 * 0.907], [n3 * 1.41, i3, r3]], 0.024, 7), W(e2, a2, n3 * 1.41, i3, r3, 0.024, 0.025, 0.024, 7), (t3 === 1 || t3 === 3) && (Qe(e2, V, n3 * 1.407, i3 - 0.019, r3 - 4e-3, 0.027, 0.027, 0.015, 8).rotation.x = 0.35);
  }
  G(e2, a2, [[0.039, 0, -0.067], [0.107, 0.029, -0.027], [0.132, 0.061, 0.026], [0.137, 0.093, 0.057]], 0.033, 6), W(e2, a2, 0.137, 0.093, 0.057, 0.032, 0.034, 0.033, 7), W(e2, i2, 0, 0.053, 0.011, 0.042, 9e-3, 0.042, 9);
}
function Ct(e2, t2, n2) {
  let r2 = t2.face, i2 = r2 === 1 || r2 === 3 || r2 === 7, a2 = r2 === 4 || r2 === 6, o2 = t2.width, { coat: s2, trim: c2, leather: l2, accent: u2, scarf: d2 } = t2, f2 = r2 <= 2, p2 = [4, 5, 6, 8].includes(r2), m2 = H(e2);
  m2.scale.set(o2, 1, Math.sqrt(o2));
  let h2 = H(m2, 0, 0.104, -0.213), g2 = H(m2, 0, 0.776, -0.19), _2 = H(m2), v2 = [], y2 = [], b2 = H(m2), x2 = -t2.skirt;
  J(m2, s2, [[-0.128, 0.341, 0.257], [0.06, 0.282, 0.233], [0.371, 0.266, 0.246], [0.611, 0.344, 0.282], [0.729, 0.345, 0.211], [0.804, 0.132, 0.145], [0.806, 0.03, 0.07]]), J(m2, it, [[0.663, 0.308, 0.171], [0.737, 0.309, 0.235], [0.854, 0.178, 0.15], [0.94, 0.144, 0.14]]);
  for (let e3 of q) {
    let i3 = H(h2), o3 = a2 ? 0.244 : 0.169, l3 = t2.skirt * (e3 === 1 ? 0.98 : 1.14), u3 = -l3 - 0.109, d3 = e3 * (a2 ? 0.225 : r2 === 0 ? 0.303 : 0.275), f3 = r2 === 0 && e3 === 1 ? c2 : s2;
    J(i3, f3, [[u3, 0.015, 0.05, d3, -0.203], [u3 + 0.073, o3 * 0.75, 0.144, d3, -0.18], [-l3 * 0.53, o3, 0.146, d3 * 0.926, -0.087], [0, 0.145, 0.126, d3 * 0.747, 0.062]]), J(i3, V, [[u3 + 0.069, o3 * 0.765, 0.15, d3, -0.18], [u3 + 0.109, o3 * 0.849, 0.16, d3, -0.16]]);
    let p3 = H(_2);
    v2.push(p3), p3.rotation.z = -e3 * 0.174;
    let g3 = a2 || r2 === 0 || r2 === 7, y3 = e3 * (g3 ? 0.332 : 0.259);
    if (r2 !== 4 && (J(p3, f3, [[x2 - 0.027, 9e-3, 0.019, y3, 0.281], [x2 + 0.051, g3 ? 0.17 : 0.098, 0.056, y3 * 0.92, 0.269], [-0.062, g3 ? 0.175 : 0.124, 0.078, 0.211 * e3, 0.209], [0.139, 0.141, 0.073, 0.129 * e3, 0.114]]), g3 && Y(p3, f3, [[0.19 * e3, 0.058, 0.099], [0.316 * e3, -0.199, 0.045], [0.54 * e3, x2 - 0.063, -0.113]], 0.181, 0.716, -e3 * 0.962), G(p3, V, [[e3 * 0.079, 0.118, 0.201], [e3 * 0.146, -0.043, 0.301], [y3 * 0.934, x2 + 0.043, 0.321]], 0.012, 6), X(p3, K, y3 * 0.961, x2 + 0.104, 0.324, 0.039)), Y(m2, r2 === 0 && e3 === 1 ? We : c2, [[e3 * 0.241, 0.774, 0.129], [e3 * 0.158, 0.644, 0.25], [e3 * 0.03, 0.291, 0.262]], 0.081, 0.327, 0.1), G(m2, V, [[0.24 * e3, 0.731, 0.164], [e3 * 0.112, 0.527, 0.293], [e3 * 0.026, 0.286, 0.259]], 0.013, 6), !n2) for (let t3 = 0; t3 < 4; t3++) W(m2, V, e3 * (0.145 - t3 * 0.012), 0.553 - t3 * 0.078, 0.246, 0.021, 0.021, 0.018, 8);
  }
  if (J(m2, l2, [[0.061, 0.327, 0.27], [0.174, 0.329, 0.271]]), J(m2, V, [[0.056, 0.328, 0.272], [0.071, 0.328, 0.272]]), U(m2, V, 0, 0.111, 0.279, 0.196, 0.147, 0.045, 0.129), U(m2, Ue, 0, 0.111, 0.305, 0.127, 0.073, 0.025), U(m2, K, 0, 0.109, 0.321, 0.059, 0.025, 0.011), i2) {
    J(m2, s2, [[0.179, 0.279, 0.243], [0.418, 0.363, 0.273], [0.604, 0.377, 0.286], [0.757, 0.236, 0.133]], 10);
    for (let e3 of q) {
      let t3 = H(m2, e3 * 0.18, 0.563, 0.189);
      t3.rotation.z = 0.2 * e3, W(t3, c2, 0, 0, 0, 0.23, 0.189, 0.128, 1), G(t3, V, [[-0.21, -8e-3, 0.039], [0, -0.131, 0.11], [0.209, -0.068, 0.044]], 0.022, 8);
    }
    X(m2, u2, 0, 0.524, 0.349, 0.116);
  } else {
    let e3 = tt(m2, l2, [-0.248, 0.188, 0.166], [0.261, 0.807, 0.174], 0.046, 0.061);
    e3.position.z = 0.278, X(m2, u2, 0.091, 0.604, 0.331, 0.061);
  }
  for (let [e3, t3] of [0.724, 0.786, 0.839].entries()) {
    let n3 = W(m2, e3 === 0 ? Z(d2, 0.688) : d2, 0, t3, 0, 0.368 - e3 * 0.026, 0.117, 0.321 - e3 * 0.017, 14);
    n3.rotation.z = e3 === 2 ? 0.033 : S2(r2);
  }
  function S2(e3) {
    return e3 % 2 ? 0.137 : -0.123;
  }
  if (X(m2, K, -0.221, 0.756, 0.225, 0.05), [0, 2, 5, 8, 9].includes(r2) && (Y(g2, d2, [[0.19, 0, -0.026], [0.445, 0.062, -0.208], [0.737, -0.068, -0.497], [0.904, -0.324, -0.673], [1.038, -0.32, -0.741]], 0.138, 0.319, -0.491), Y(g2, Z(d2, 1.222), [[0.19, -0.014, -0.036], [0.422, 0.084, -0.246], [0.522, -0.16, -0.524], [0.557, -0.282, -0.832]], 0.111, 0.333, -0.26)), r2 === 0 || r2 === 5 || r2 === 6 || r2 === 8) {
    let e3 = H(b2, 0.273, 7e-3, 0.18);
    e3.rotation.set(-0.094, 0.32, 0.037), U(e3, l2, 0.075, 0, 0, 0.239, 0.255, 0.15, 0.09), U(e3, Z(l2, 1.47), 0.073, 0.067, 0.056, 0.238, 0.109, 0.103, 0.181), U(e3, V, 0.077, 7e-3, 0.12, 0.057, 0.065, 0.027);
  }
  if (r2 === 2 || r2 === 5) {
    U(b2, l2, 0, 0.403, -0.349, 0.68, 0.686, 0.369, 0.117);
    for (let e4 of q) U(b2, V, e4 * 0.216, 0.408, -0.352, 0.06, 0.681, 0.383);
    let e3 = Qe(b2, c2, 0, 0.726, -0.401, 0.099, 0.101, 0.836);
    e3.rotation.z = z / 2;
  }
  if (r2 === 3 && !t2.id) for (let e3 of q) {
    let t3 = H(b2, e3 * 0.276, 0.636, -0.354);
    y2.push(t3);
    for (let n3 = 0; n3 < 6; n3++) {
      let r3 = e3 * (1.045 - 0.128 * n3), i3 = 0.384 - n3 * 0.188;
      Y(t3, n3 % 2 ? We : c2, [[0, 0, 0], [r3 * 0.572, i3 + 0.056, -0.105], [r3, i3, -0.411]], 0.143, 0.57, -0.31 * e3), tt(t3, V, [0.151 * e3, 0.041, -0.069], [r3 * 0.904, i3, -0.321], 0.027, 9e-3);
    }
    X(t3, at, 0.223 * e3, 0.139, -0.052, 0.102);
  }
  if ((r2 === 4 || r2 === 6 || r2 === 7) && (J(h2, s2, [[x2 - 0.038, 0.34, 0.142, 0, -0.271], [x2 + 0.195, 0.476, 0.145, 0, -0.215], [0.307, 0.368, 0.128, 0, -0.087], [0.677, 0.328, 0.096, 0, 8e-3]]), J(h2, V, [[x2 - 0.022, 0.361, 0.148, 0, -0.27], [x2 + 0.013, 0.394, 0.156, 0, -0.252]]), X(h2, u2, 0, 0.171, -0.271, 0.118)), r2 === 8) for (let e3 of q) {
    let t3 = U(b2, d2, 0.2 * e3, 0.23, -0.322, 0.381, 0.24, 0.118, 0.281);
    t3.rotation.z = e3 * 0.379;
  }
  if (r2 === 0) {
    for (let e3 of q) {
      let t3 = H(h2);
      Y(t3, s2, [[0.261 * e3, 0.339, 0.038], [0.347 * e3, -0.137, -0.127], [0.486 * e3, -0.439, -0.394], [0.724 * e3, -0.774, -0.518]], 0.235, 0.481, e3 * 0.664), G(t3, V, [[0.369 * e3, -0.218, -0.096], [0.498 * e3, -0.472, -0.27], [0.721 * e3, -0.765, -0.511]], 0.024, 7);
    }
    for (let e3 = -2; e3 <= 2; e3++) tt(m2, V, [0.141, 0.619, 0.317], [0.198 + e3 * 0.057, 0.527 - 0.034 * Math.cos(e3), 0.314], 0.015, 7e-3);
    X(m2, at, 0.148, 0.651, 0.317, 0.082);
  } else if (r2 === 1) {
    J(_2, l2, [[-0.449, 0.276, 0.053, 0, 0.336], [-0.288, 0.292, 0.058, 0, 0.31], [0.098, 0.199, 0.073, 0, 0.238]], 8);
    for (let e3 of q) G(_2, V, [[0.146 * e3, 0.051, 0.283], [0.25 * e3, -0.314, 0.342], [0, -0.429, 0.401]], 0.022, 7), Y(_2, u2, [[0.038 * e3, -0.363, 0.414], [0.122 * e3, -0.223, 0.389], [0.084 * e3, -0.065, 0.343]], 0.052, 0.36);
  } else if (r2 === 2) {
    for (let e3 = 0; e3 < 3; e3++) Y(m2, e3 === 1 ? d2 : c2, [[0.177, 0.752, 0.154], [0.347 + e3 * 0.077, 0.698, 0.052], [0.517 + 0.095 * e3, 0.749 + e3 * 0.126, -0.063]], 0.112, 0.72, -0.512);
    Y(_2, d2, [[0.187, 0.112, 0.234], [0.104, -0.066, 0.344], [-0.071, -0.299, 0.342]], 0.144, 0.516);
  } else if (r2 === 4) {
    J(_2, s2, [[x2 - 0.044, 0.543, 0.487], [x2 + 0.119, 0.542, 0.492], [-0.34, 0.51, 0.485], [-0.186, 0.461, 0.41], [0.031, 0.311, 0.183]], 20), J(_2, K, [[x2 - 0.046, 0.551, 0.496], [x2 + 9e-3, 0.553, 0.505]], 20), J(_2, c2, [[x2 + 0.055, 0.551, 0.502], [x2 + 0.084, 0.552, 0.503]], 20);
    for (let e3 = 0; e3 < 11; e3++) {
      let t3 = H(_2);
      const angle = (e3 - 5) * 0.571, side = Math.sin(angle) ** 2;
      t3.rotation.y = angle;
      Y(t3, c2, [[0, -0.141, 0.384 + 0.048 * side], [0, -0.401, 0.491 + 0.034 * side], [0, -0.61, 0.51 + 0.052 * side]], 0.102, 0.239);
      X(t3, V, 0, -0.433, 0.51 + 0.039 * side, 0.036);
    }
    for (let e3 of q) G(m2, V, [[e3 * 0.272, 0.748, 0.242], [e3 * 0.142, 0.569, 0.321], [0, 0.508, 0.368]], 0.012);
    X(m2, at, 0, 0.506, 0.364, 0.077);
  } else if (r2 === 5) {
    J(m2, c2, [[-0.2, 0.339, 0.263], [0.036, 0.334, 0.273], [0.409, 0.28, 0.254], [0.475, 0.262, 0.257]], 13), U(m2, l2, 0, 0.301, 0.286, 0.298, 0.196, 0.08, 0.16);
    for (let e3 of q) tt(m2, l2, [e3 * 0.227, 0.723, 0.321], [e3 * 0.136, 0.372, 0.31], 0.039, 0.062), W(m2, V, e3 * 0.141, 0.401, 0.383, 0.039), Qe(b2, c2, e3 * 0.39, 0.426, -0.326, 0.123, 0.117, 0.661, 10);
  } else if (r2 === 6) {
    Y(b2, s2, [[-0.27, 0.724, 0], [-0.564, 0.508, 0.086], [-0.585, -0.03, 0.033], [-0.621, -0.581, -0.239]], 0.301, 0.607, -0.942);
    for (let e3 of q) G(m2, K, [[0.261 * e3, 0.679, 0.242], [0, 0.412, 0.364], [-0.269 * e3, 0.506, 0.223]], 0.013), Y(m2, c2, [[e3 * 0.329, 0.546, 0.057], [e3 * 0.379, 0.73, 0.048], [e3 * 0.435, 0.975, -0.095]], 0.093, 0.72);
    for (let e3 = 0; e3 < 3; e3++) U(m2, V, -0.178, 0.482 - e3 * 0.063, 0.28, 0.092, 0.028, 0.025);
    X(m2, at, 0, 0.405, 0.352, 0.068);
  } else if (r2 === 7) for (let e3 = -2; e3 <= 2; e3++) {
    let t3 = H(_2);
    t3.rotation.y = e3 * 0.623;
    let n3 = 0.521 - 0.061 * Math.abs(e3);
    J(t3, c2, [[-n3, 0.078, 0.036, 0, 0.362], [-n3 + 0.084, 0.144, 0.043, 0, 0.389], [-0.063, 0.126, 0.066, 0, 0.305], [0.016, 0.088, 0.057, 0, 0.213]], 8), G(t3, K, [[-0.125, -n3 + 0.132, 0.413], [0, -n3 + 0.063, 0.436], [0.125, -n3 + 0.132, 0.413]], 0.016), X(t3, u2, 0, -n3 + 0.237, 0.391, 0.053);
  }
  else if (r2 === 8) {
    J(m2, d2, [[0.029, 0.349, 0.285], [0.221, 0.319, 0.273]]), G(m2, K, [[-0.314, 0.115, 0.154], [0, 0.16, 0.286], [0.304, 0.137, 0.169]], 0.018);
    for (let e3 = 0; e3 < 5; e3++) W(m2, e3 % 2 ? c2 : d2, 0.076 * e3 - 0.208, 0.109 + 0.023 * Math.sin(e3), 0.306, 0.04);
    for (let e3 = 0; e3 < 3; e3++) Y(g2, e3 % 2 ? d2 : c2, [[0.198, -0.089, -0.264], [0.505, -0.383, -0.596], [0.872 + 0.139 * e3, -0.549 - e3 * 0.06, -0.681], [1.135 + e3 * 0.06, -0.438 - e3 * 0.162, -0.592]], 0.084, 0.248, -0.683);
  }
  if (r2 === 9) {
    for (let e3 of q) Y(m2, d2, [[e3 * 0.275, 0.709, 0.204], [e3 * 0.375, 0.571, 0.143], [e3 * 0.398, 0.312, 0.181]], 0.147, 0.491, -e3 * 0.367), G(m2, c2, [[0.232 * e3, 0.433, 0.188], [0.085 * e3, 0.283, 0.301], [0, 0.255, 0.274]], 0.016);
    if (t2.id === "ibis") ribbonPlumes(h2, t2);
    else G(h2, t2.hair, [[0, 0, -9e-3], [0.31, -0.276, -0.514], [0.582, -0.291, -0.827], [0.81, 0.066, -0.912], [0.892, 0.411, -0.881]], 0.084), Y(h2, c2, [[0.899, 0.22, -0.881], [0.896, 0.423, -0.883], [0.768, 0.712, -0.813]], 0.143, 0.881);
  }
  let C2 = H(e2.parent, 0, t2.leg), w2 = q.map((d3) => {
    let m3 = t2.leg * 0.5, h3 = H(C2, 0.171 * o2 * d3, 6e-3, 0), g3 = H(h3, 0, -m3, 0), _3 = H(g3, 0, -m3 + 0.159, 0), v3 = i2 ? 0.182 : 0.167;
    if (J(h3, a2 ? c2 : r2 === 5 ? 7623485 : Ue, [[-m3 - 0.092, 1e-3, 1e-3], [-m3 - 0.071, 0.138, 0.129], [-0.321, 0.161, 0.153], [-0.191, 0.176, 0.161], [-0.058, 0.158, 0.152], [0.058, 0.105, 0.128]], 10), J(g3, l2, [[-m3 + 0.144, 0.106, 0.113], [-m3 + 0.241, 0.139, 0.145], [-0.1, 0.149, 0.153], [0.044, v3, 0.184], [0.119, 0.153, 0.161], [0.152, 0.115, 0.123], [0.166, 0.066, 0.071], [0.17, 1e-3, 1e-3]], 12), J(g3, i2 ? s2 : c2, [[0.012, v3, 0.179], [0.014, v3 + 0.019, 0.206], [0.079, v3 + 0.013, 0.196], [0.108, v3, 0.181], [0.121, 0.146, 0.154]], 12), et(g3, V, 0, 0.018, 0, v3 + 9e-3, 0.019, 13), X(g3, i2 ? u2 : c2, 0, r2 === 5 ? -0.01 : -0.038, r2 === 5 ? 0.155 : 0.168, r2 === 5 ? 0.063 : 0.076), et(g3, Z(l2, 1.791), 0, -m3 + 0.224, 0, 0.144, 0.029, 12), J(_3, it, [[-0.154, 1e-3, 1e-3, 0, 0.084], [-0.154, 0.168, 0.259, 0, 0.084], [-0.082, 0.184, 0.282, 0, 0.096]], 12), J(_3, i2 ? s2 : l2, [[-0.089, 0.181, 0.275, 0, 0.092], [-0.023, 0.183, 0.262, 0, 0.094], [0.051, 0.164, 0.201, 0, 0.047], [0.154, 0.125, 0.142], [0.207, 0.101, 0.111], [0.209, 1e-3, 1e-3]], 12), tt(_3, V, [-0.134, 9e-3, 0.216], [0.134, 9e-3, 0.216], 0.025), U(_3, i2 ? K : V, 0, -0.04, 0.351, 0.135, 0.064, 0.042, 0.156), (r2 === 5 || r2 === 8 || r2 === 1) && J(h3, r2 === 5 ? c2 : Ue, [[-m3 + 0.018, 0.141, 0.144], [-m3 + 0.127, 0.218, 0.21], [-0.15, 0.194, 0.199], [0, 0.117, 0.134]], 12), r2 === 2 || r2 === 8 || r2 === 9) for (let e3 = 0; e3 < 3; e3++) et(g3, r2 === 2 ? We : r2 === 8 ? c2 : 5589091, 0, -0.046 - e3 * 0.069, 0, 0.142, 0.028, 12).rotation.z = 0.23 * d3 * (e3 % 2 ? 1 : -1);
    r2 === 1 || r2 === 7 ? (J(g3, s2, [[-m3 + 0.171, 0.135, 0.132], [-m3 + 0.251, 0.174, 0.17], [-0.127, 0.19, 0.191], [0.027, 0.218, 0.237], [0.08, 0.18, 0.184]], 8), X(g3, u2, 0, -9e-3, 0.217, 0.08), _3.scale.set(1.176, 1.07, 1.126)) : (a2 || r2 === 8) && _3.scale.set(0.878, 0.95, 0.928);
    let y3 = H(e2, d3 * (r2 === 1 ? 0.422 : i2 ? 0.392 : r2 === 0 ? 0.404 : 0.38) * o2, r2 === 1 ? 0.644 : r2 === 0 ? 0.665 : 0.682, 0), b3 = H(y3, 0, -0.361, 0.032), x3 = H(b3, 0, -0.31, 0.056), S3 = i2 ? 0.178 : 0.14;
    J(y3, s2, [[-0.416, 1e-3, 1e-3], [-0.412, 0.112, 0.111], [-0.229, S3, 0.159], [-0.104, S3 * 0.93, S3], [0.012, 0.148, 0.155], [0.097, 0.082, 0.096]], 12);
    let w3 = H(y3, 0, 0.054, 0);
    w3.rotation.z = -0.215 * d3;
    let T3 = i2 ? 0.285 : r2 === 2 ? 0.145 : 0.188;
    if (J(w3, i2 ? c2 : s2, [[-0.169, 0.086, 0.096], [-0.167, T3, 0.203], [-0.066, T3 * 0.962, 0.207], [0.033, T3 * 0.798, 0.164], [0.107, 0.088, 0.09], [0.111, 9e-3, 8e-3]], 10), J(w3, V, [[-0.172, T3 + 6e-3, 0.211], [-0.14, T3 + 4e-3, 0.215]], 10), (i2 || !n2) && X(w3, u2, 0.035 * d3, -0.068, 0.2, 0.062), r2 === 7) for (let e3 = 0; e3 < 5; e3++) W(w3, e3 % 2 ? We : 12692897, 0.151 * d3, 0.021 - e3 * 0.051, (e3 - 2) * 0.071, 0.128, 0.111, 0.119, 1);
    if (r2 === 1) for (let e3 = 0; e3 < 3; e3++) {
      let t3 = H(w3, 0.131 * d3, 0.032 - e3 * 0.084, 0.03);
      Y(t3, 3416889, [[0, 0, 0], [d3 * 0.16, 0.084, 0.034], [d3 * (0.243 + e3 * 0.054), 0.232 - 0.041 * e3, 0.021]], 0.123, 0.891), Y(t3, u2, [[0.021 * d3, 0, 0.085], [d3 * 0.167, 0.086, 0.143], [d3 * (0.249 + e3 * 0.047), 0.224 - 0.055 * e3, 0.071]], 0.041, 0.477);
    }
    else if (r2 === 3 || r2 === 7) for (let e3 = 0; e3 < 3; e3++) Y(w3, e3 === 1 ? K : s2, [[0, 0.097, 0], [0.188 * d3, 0.026, 0.113 - e3 * 0.11], [d3 * 0.404, 0.082 - e3 * 0.039, 0.217 - e3 * 0.196]], 0.134, 0.814, d3 * 0.762);
    else if (r2 === 0 && d3 === 1) J(w3, We, [[-0.213, 0.091, 0.106], [-0.211, 0.237, 0.26], [-0.089, 0.22, 0.231], [0.072, 0.127, 0.158], [0.129, 0.061, 0.063]], 10), X(w3, u2, 0, -0.073, 0.233, 0.073);
    else if (r2 === 5) W(y3, c2, 0, -0.134, 0.016, 0.207, 0.211, 0.182);
    else if (r2 === 8) for (let e3 = 0; e3 < 3; e3++) et(y3, Z(c2, 0.7), 0, -0.177 - e3 * 0.061, 0.018, 0.148, 0.019, 12);
    let E3 = a2 ? 0.222 : i2 ? 0.213 : 0.148;
    if (J(b3, a2 ? s2 : i2 ? c2 : l2, [[-0.31, 1e-3, 1e-3, 0, 0.043], [-0.308, E3, E3, 0, 0.043], [-0.237, E3 + 0.011, E3 + 6e-3, 0, 0.026], [-0.098, E3 * 0.851, E3 * 0.874], [0.057, 0.112, 0.121]], 10), et(b3, V, 0, -0.264, 0.036, E3, 0.021, 10), et(b3, i2 ? V : c2, 0, -0.047, 4e-3, E3 * 0.861, 0.016, 10), r2 === 4 && Y(b3, s2, [[0, -0.069, -0.051], [d3 * 0.16, -0.289, -0.013], [d3 * 0.218, -0.549, -0.174]], 0.181, 0.82), r2 === 9) for (let e3 = -1; e3 <= 1; e3++) Y(x3, c2, [[e3 * 0.071, -0.074, 0.059], [e3 * 0.082, -0.149, 0.233], [e3 * 0.079, -0.233, 0.354]], 0.038, 0.763);
    if (d3 === -1 && (f2 || p2)) return W(x3, l2, 0, 0, 0, i2 ? 0.129 : 0.095, i2 ? 0.134 : 0.101, 0.112, 10), { thigh: h3, shin: g3, foot: _3, shoulder: y3, elbow: b3, palm: x3 };
    let D3 = i2 ? 0.183 : 0.137;
    U(x3, i2 ? l2 : Ue, 0, -0.044, 0.019, 1.72 * D3, 1.76 * D3, 1.75 * D3, 0.266);
    for (let e3 = 0; e3 < 4; e3++) {
      let t3 = (e3 - 1.5) * D3 * 0.406;
      U(x3, i2 || r2 === 0 ? V : l2, t3, -0.075, D3 * 0.752, 0.391 * D3, 0.171, 0.105, 0.173);
    }
    return W(x3, i2 ? K : l2, -d3 * D3 * 0.714, -0.014, D3 * 0.728, 0.058, 0.087, 0.064, 9), { thigh: h3, shin: g3, foot: _3, shoulder: y3, elbow: b3, palm: x3 };
  }), T2 = H(w2[0].palm, f2 ? 0.016 : p2 ? 0 : -0.032, f2 || p2 ? 0 : -0.034, f2 ? r2 === 1 ? 0.26 : 0.201 : p2 ? 0.168 : 0.121), E2 = H(T2), D2 = H(T2), O2 = (e3, t3, n3) => {
    for (let r3 = 0; r3 < t3; r3++) {
      let i3 = H(e3);
      i3.rotation.z = r3 * B / t3, Y(i3, r3 % 2 ? K : u2, [[0, n3 * 0.417, 0], [0.029, n3 * 0.782, 0], [0, n3 * 1.301, 0]], 0.071, 0.365);
    }
  };
  if (f2) {
    xt(T2, t2);
    let e3 = r2 === 0 ? 1.297 : r2 === 1 ? 0.642 : 0.76, n3 = H(T2);
    tt(n3, Ue, [0, -0.54, 0], [0, e3, 0], 0.043, 0.043, 10);
    for (let e4 of q) {
      let t3 = r2 === 1 ? 0.173 : 0.153;
      Qe(n3, V, 0, e4 * t3, 0, 0.055, 0.055, 0.029, 10), et(n3, V, 0, e4 * (t3 + 0.047), 0, 0.045, 8e-3, 10);
    }
    if (r2 === 0) {
      J(n3, V, [[e3 - 0.46, 0.049, 0.051], [e3 - 0.228, 0.077, 0.081], [e3, 0.029, 9e-3]], 8), $e(n3, K, 0, e3, 0, 0.166, 0.036), X(n3, at, 0, e3, 0, 0.104);
      for (let t3 of q) Y(n3, V, [[0, e3 - 0.141, 0], [t3 * 0.173, e3 + 0.026, 0], [t3 * 0.087, e3 + 0.368, 0]], 0.094, 0.529);
      Y(n3, We, [[0, e3 + 0.081, 0], [0, e3 + 0.232, 0], [0, e3 + 0.623, 0]], 0.074, 0.849), E2.position.set(0, e3 + 0.623, 0);
    } else if (t2.id === "tor") {
      passBell(n3, e3);
      E2.position.set(0, e3, 0);
    } else if (r2 === 1) {
      U(n3, it, 0, e3, 0, 0.81, 0.528, 0.504, 0.091);
      for (let t3 of q) U(n3, l2, 0.301 * t3, e3, 0, 0.243, 0.579, 0.612, 0.077), U(n3, V, 0.216 * t3, e3, 0, 0.055, 0.61, 0.639, 0.118);
      X(n3, u2, 0, e3, 0.312, 0.177), E2.position.set(0, e3, 0);
    } else O2(D2, 5, 0.274), $e(D2, V, 0, 0, 0, 0.24, 0.022), D2.position.y = e3, E2.position.copy(D2.position);
  } else if (p2) St(T2, t2), D2.position.set(r2 === 4 ? -0.12 : -0.062, 0.448, 0.119), $e(D2, V, 0, 0, 0, 0.223, 0.018, 20, r2 === 4 ? z * 1.54 : B), r2 === 4 && $e(D2, K, 0, 0, 0, 0.273, 0.017, 20, z * 0.96), (r2 === 6 || r2 === 8) && O2(D2, r2 === 6 ? 4 : 5, 0.237), X(D2, u2, 0, 0, 0, 0.134), E2.position.copy(D2.position);
  else if (r2 === 7) for (let e3 of q) {
    let t3 = H(w2[e3 < 0 ? 0 : 1].elbow, e3 * 0.189, -0.178, 0);
    t3.rotation.y = z * 0.5 * e3;
    for (let e4 of [0.421, 0.343, 0.16]) $e(t3, e4 > 0.37 ? V : K, 0, 0, 0.083, e4, 0.034, 16);
    Qe(t3, s2, 0, 0, 0, 0.408, 0.408, 0.152, 14).rotation.x = z / 2, X(t3, at, 0, 0, 0.118, 0.144), e3 === -1 && (t3.add(E2), E2.position.set(0, 0, 0.166));
  }
  else r2 === 9 ? E2.position.set(0.032, -0.199, 0.233) : E2.position.set(0.032, -0.042, 0.067);
  return { tail: h2, neck: g2, limbs: w2, held: f2, cast: p2, wand: T2, tip: E2, emitter: D2, pack: b2, panels: v2, front: _2, stance: C2, wings: y2 };
}
var wt = (e2) => e2 === `attack` || e2 === `Q` || e2 === `W` || e2 === `E` || e2 === `R`, Tt = { sola: { attack: [[[-29, -4, -7, 9, -8], [-32, 14, 18], [29, 14, 11], 19, 7], [[44, 16, 7, 16, 17], [69, -9, -31], [-50, 18, -8], 83, -8], 0.46, 0.12], Q: [[[-34, 2, -12, 13, -7], [-43, 29, 24], [46, -7, 33], 10, 23], [[53, 10, 12, 8, 14], [62, 5, -26], [-31, 33, 5], 67, -16], 0.54, 0.17], W: [[[24, 5, -4, 10, 3], [13, 29, 14], [18, -11, 51], 24, 22], [[-33, -6, -14, 4, -4], [11, 43, 16], [88, 16, 4], -15, 34], 0.39, 0.32], E: [[[-19, 18, -6, 21, 0], [-44, 11, 13], [31, -4, 33], 46, 25], [[23, 25, 16, 18, 16], [42, 1, -16], [-72, 22, -8], 66, 7], 0.26, 0.19], R: [[[-48, -10, -13, 16, -13], [-32, 27, 27], [78, 22, 10], -22, 35], [[41, 8, 7, 23, 11], [73, -2, -41], [46, -19, 13], 78, -14], 0.67, 0.24] }, vesk: { attack: [[[-39, -6, -9, 12, -11], [-14, 36, 30], [22, 3, 31], -3, 24], [[61, 19, 16, 22, 17], [43, 11, -23], [-41, 22, -8], 58, -6], 0.59, 0.2], Q: [[[-20, -9, -5, 6, -5], [58, 39, 24], [1, 7, 21], -13, 27], [[27, 26, 9, 26, 17], [27, 8, -16], [-15, 35, -9], 91, 5], 0.61, 0.22], W: [[[-14, 11, 5, 17, -5], [24, 16, 24], [15, 19, 18], -1, 16], [[-32, 6, -12, 23, -3], [14, 23, 11], [65, -6, 48], 5, 14], 0.32, 0.48], E: [[[-37, -7, -15, 12, -5], [47, 48, 14], [39, 31, 3], -13, 32], [[33, 21, 17, 29, 11], [22, 17, -22], [0, 41, -11], 75, 9], 0.49, 0.23], R: [[[-27, -14, -13, 7, -13], [106, 45, 17], [61, 15, 26], -33, 14], [[33, 32, 9, 31, 20], [29, 8, -24], [-29, 36, 9], 112, 2], 0.73, 0.36] }, kiri: { attack: [[[-25, 7, -11, 12, -4], [-16, 8, 24], [34, 24, 24], 42, 23], [[53, 10, 12, 8, 12], [55, 12, -27], [-47, 34, 9], 46, -12], 0.39, 0.08], Q: [[[13, 3, -22, 6, -3], [11, 49, 9], [4, -6, 38], 58, 31], [[69, 4, 22, 12, 9], [68, -12, -36], [-29, 49, -7], 47, -31], 0.27, 0.05], W: [[[-21, 3, -9, 11, -7], [1, 21, 28], [18, 4, 13], 19, 14], [[12, -11, 15, 4, 0], [48, 42, -28], [16, 64, -18], -11, 36], 0.18, 0.43], E: [[[27, 23, 27, 17, 4], [38, 26, -13], [-42, 55, 1], 57, 21], [[-31, 12, -15, 16, 6], [-26, 26, 18], [53, 19, -6], 19, 36], 0.48, 0.15], R: [[[-32, -13, -29, 4, -5], [105, 23, 8], [31, 62, -12], -29, 4], [[61, 27, 22, 26, 15], [19, 22, -23], [-26, 45, 4], 99, -16], 0.61, 0.18] }, orro: { attack: [[[-17, -7, -6, 1, -4], [20, -8, 48], [7, 15, 17]], [[38, 13, 7, 4, 13], [92, 6, -20], [-38, 19, 5]], 0.5, 0.16], Q: [[[-30, -3, 8, 4, -7], [5, 47, 18], [42, 8, 22]], [[19, 14, -3, 7, 6], [69, 49, -17], [52, 46, -31]], 0.43, 0.26], W: [[[31, -5, 7, 0, -1], [93, 9, 23], [-4, 34, 11]], [[-21, 9, -12, 15, 3], [-8, 28, -12], [89, 9, -9]], 0.59, 0.24], E: [[[-24, 33, -28, 7, 5], [-56, 35, -11], [63, 21, -24]], [[19, 2, 24, 4, 7], [66, 47, -19], [-5, 53, 5]], 0.63, 0.12], R: [[[4, 17, 0, 20, -6], [38, -18, 66], [62, -22, 57]], [[0, -14, 0, 0, 2], [74, 61, -19], [77, 60, -35]], 0.69, 0.31] }, vela: { attack: [[[18, -7, -6, 4, -4], [-16, 31, 14], [17, -13, 45], -19, 36], [[-36, 7, 14, 6, 10], [47, 12, -42], [-9, 20, -8], 53, -21], 0.4, 0.22], Q: [[[-46, -4, -16, 7, -7], [-53, 43, 22], [24, 24, 15], 7, 39], [[44, 8, 25, 10, 6], [61, -6, -43], [8, 53, -4], 61, -18], 0.46, 0.09], W: [[[21, 6, 13, 9, -4], [1, 21, 28], [35, 35, 19], 19, 18], [[-49, -9, -14, 3, 2], [25, 45, 4], [72, -6, -21], -9, 53], 0.54, 0.22], E: [[[-17, 11, -16, 12, 0], [-22, 29, 14], [37, 9, 35], 19, 24], [[41, 12, 13, 17, 9], [25, 33, -34], [-31, 54, -12], 37, 34], 0.53, 0.08], R: [[[-56, -11, -28, 4, -7], [57, 31, -8], [-27, 51, -6], -35, 11], [[20, -4, 8, 5, 1], [51, 6, -36], [56, 22, -18], 45, -8], 0.67, 0.21] }, pip: { attack: [[[-17, 13, 7, 12, -4], [8, 16, 16], [5, -7, 16], 21, 11], [[24, -11, -8, 9, 4], [63, -4, -23], [9, 3, 32], 46, -8], 0.62, 0.11], Q: [[[-31, 9, -19, 14, -9], [-22, 15, 33], [53, 18, -4], 26, 11], [[17, -13, 19, 4, 7], [99, 5, -13], [-21, 27, 6], 16, 1], 0.42, 0.09], W: [[[15, 5, 11, 5, 0], [21, 24, 22], [0, -4, 28], 2, 33], [[-19, 28, -7, 28, 11], [7, 7, -12], [18, 12, -14], 81, -19], 0.57, 0.29], E: [[[-13, 20, -9, 23, 5], [37, -5, 21], [6, 6, 42], 44, 5], [[18, 17, 8, 19, 11], [-21, 38, 4], [67, 29, -16], 56, 39], 0.47, 0.23], R: [[[-43, 10, -9, 23, -4], [46, 31, 22], [37, -4, 12], 15, 24], [[36, -15, 13, 16, -7], [88, 15, -9], [27, 15, 36], 17, -7], 0.57, 0.26] }, rook: { attack: [[[-32, -2, -4, 8, -6], [-21, 15, 27], [47, -7, 12], 4, 9], [[29, 2, 8, 4, 7], [44, 1, -37], [7, -12, 18], 68, -18], 0.61, 0.15], Q: [[[-61, 3, -8, 11, -8], [-38, 16, 11], [83, 9, -25], 44, 19], [[48, 7, 5, 12, 12], [71, 6, -54], [-31, 18, 17], 66, -11], 0.67, 0.24], W: [[[17, 11, 4, 14, 2], [9, 18, 14], [26, 4, 33], 21, 11], [[-21, -9, -12, 0, -4], [87, 19, -24], [4, 3, 32], -36, 6], 0.46, 0.24], E: [[[18, 5, 18, 9, 0], [-23, 38, 11], [76, 2, -19], 11, 22], [[-36, 9, -17, 14, 1], [31, 19, -33], [-17, 37, 11], 51, -9], 0.58, 0.09], R: [[[-53, 2, 5, 11, -6], [-34, 12, 34], [78, -1, -28], 39, -5], [[28, 12, -7, 23, 3], [54, -1, -41], [52, -6, -16], 69, -20], 0.78, 0.31] }, ossa: { attack: [[[-34, -7, -9, 15, -9], [-9, 25, 18], [28, -4, 44]], [[58, 11, 15, 14, 14], [65, 4, -21], [-23, 18, 16]], 0.54, 0.19], Q: [[[17, -11, 6, 4, -7], [89, 26, 0], [48, 36, 3]], [[-22, 24, -11, 29, 16], [29, 8, -26], [11, 19, -22]], 0.58, 0.17], W: [[[0, 2, 0, 6, -6], [-11, 33, 15], [-6, 31, 17]], [[0, 12, 0, 27, -4], [55, -17, 46], [57, -17, 45]], 0.26, 0.54], E: [[[-47, 25, -22, 21, 7], [-37, 27, 3], [57, -11, 38]], [[-62, 11, 9, 25, 16], [11, 26, 25], [79, -17, -23]], 0.55, 0.31], R: [[[2, -13, 0, 9, -5], [101, 47, 8], [98, 45, 9]], [[3, 27, 0, 34, 7], [21, 5, -27], [20, 6, -29]], 0.7, 0.32] }, luma: { attack: [[[-12, 1, 8, 8, -3], [14, -4, 39], [42, -6, 12], 14, -9], [[51, 13, -9, 9, 9], [74, 3, -17], [-38, 15, 18], 34, 2], 0.51, 0.17], Q: [[[-45, 12, -16, 17, -7], [-34, 25, 37], [33, 6, 31], 21, 22], [[67, 22, 18, 17, 17], [65, 11, -11], [-66, 23, -17], 56, -15], 0.5, 0.08], W: [[[22, 18, 7, 16, 4], [22, -7, 33], [33, -6, 41], 27, -9], [[-13, -11, -12, 6, -3], [64, 36, -7], [76, 18, -5], -18, 29], 0.56, 0.32], E: [[[52, 9, -14, 11, 7], [48, -5, 24], [22, 26, 37], 37, -21], [[-42, 12, 21, 18, -8], [2, 48, -15], [20, 49, -17], 22, 34], 0.66, 0.18], R: [[[-48, 13, 16, 19, -5], [16, -5, 35], [20, -8, 44], 19, -6], [[9, -14, -6, 6, 1], [87, 36, -1], [74, 32, 12], -22, 23], 0.63, 0.21] }, nix: { attack: [[[-31, 11, 6, 14, -7], [1, 26, 32], [41, -5, 14]], [[63, 17, 24, 16, 16], [78, 5, -23], [-51, 26, 1]], 0.36, 0.08], Q: [[[0, 5, 2, 13, -5], [35, 58, 7], [37, 56, 8]], [[14, 24, -8, 22, 15], [69, -17, -23], [88, -18, -25]], 0.37, 0.12], W: [[[-49, 14, 9, 24, -4], [56, 6, 18], [36, 11, 29]], [[39, 12, -15, 13, 1], [17, 47, -9], [8, 51, -14]], 0.22, 0.44], E: [[[22, 32, -15, 17, 7], [-61, 25, 2], [-43, 39, 8]], [[-17, 31, 12, 26, 16], [56, 1, -28], [71, -4, -33]], 0.49, 0.19], R: [[[-63, 9, -14, 14, -3], [-25, 36, 37], [71, -4, 11]], [[53, 25, 21, 23, 15], [76, 14, -24], [-11, 32, -17]], 0.62, 0.11] } }, Et = Math.PI / 180, Dt = Math.PI * 2;
function Ot(e2) {
  return e2 <= 0 ? 0 : e2 >= 1 ? 1 : e2 * e2 * (3 - 2 * e2);
}
var kt = class {
  turn = 0;
  bow = 0;
  bank = 0;
  lower = 0;
  forward = 0;
  tilt = 0;
  twist = 0;
  raise = [0, 0];
  open = [0, 0];
  bend = [0, 0];
  coil = 0;
  hit = 0;
  follow = 0;
  amount = 0;
  wave = 0;
  clear() {
    this.turn = this.bow = this.bank = this.lower = this.forward = this.tilt = this.twist = 0, this.coil = this.hit = this.follow = this.amount = this.wave = 0, this.raise.fill(0), this.open.fill(0), this.bend.fill(0);
  }
  sample(e2, t2, n2, r2 = false) {
    let i2 = I[e2], a2 = i2[t2], [o2, s2, c2, l2] = Tt[e2][t2], u2 = i2.contact[t2] || a2 * (e2 === `nix` ? 0.56 : 0.228), d2 = t2 === `R` && `beamEnd` in i2 ? i2.beamEnd : u2, f2 = n2 / u2, p2 = (n2 - d2) / (a2 - d2), m2 = Ot(f2 / c2), h2 = Math.sin(Math.PI * Ot(Math.max(0, p2) / (0.55 + 0.3 * l2))), g2 = Ot((f2 - c2 * 0.71) / (1 - c2 * 0.71)), _2 = Ot((f2 - c2) / (1 - c2)), v2 = Ot((f2 - c2 * 0.89 - 0.11) / ((1 - c2) * 0.89)), y2 = 1 - Ot((p2 - l2) / (1 - l2)), b2 = 1 - Ot((p2 - l2 * 0.46) / (1 - l2 * 0.46)), x2 = m2 * (1 - g2) * b2, S2 = g2 * b2, C2 = m2 * (1 - _2) * y2, w2 = _2 * y2, T2 = m2 * (1 - v2) * y2, E2 = v2 * y2, D2 = Math.max(0, Math.min(1, (n2 - u2) / Math.max(1e-3, d2 - u2)));
    this.coil = C2, this.hit = w2, this.follow = h2, this.amount = C2 + w2, this.wave = D2, this.turn = (o2[0][0] * x2 + s2[0][0] * (S2 + 0.145 * h2)) * Et, this.bow = (o2[0][1] * x2 + s2[0][1] * S2) * Et, this.bank = (o2[0][2] * x2 + s2[0][2] * (S2 + 0.24 * h2)) * Et, this.lower = (o2[0][3] * x2 + s2[0][3] * S2) * 0.01, this.forward = (o2[0][4] * x2 + s2[0][4] * (S2 + 0.08 * h2)) * 0.01, this.tilt = ((o2[3] ?? 0) * T2 + (s2[3] ?? 0) * (E2 + 0.18 * h2)) * Et, this.twist = ((o2[4] ?? 0) * T2 + (s2[4] ?? 0) * E2) * Et;
    for (let e3 = 0; e3 < 2; e3++) {
      let t3 = e3 ? 2 : 1, n3 = e3 ? S2 : w2, r3 = e3 ? x2 : C2;
      this.raise[e3] = (o2[t3][0] * r3 + s2[t3][0] * n3) * Et, this.open[e3] = (o2[t3][1] * r3 + s2[t3][1] * n3) * Et, this.bend[e3] = (o2[t3][2] * r3 + s2[t3][2] * n3) * Et;
    }
    if (t2 === `attack` && r2) {
      let t3 = e2 === `nix` || e2 === `kiri` || e2 === `sola` ? 1 : -1;
      this.turn += t3 * (C2 * 0.38 - w2 * 0.29), this.bank -= 0.23 * w2, this.raise[0] += t3 * (0.293 * C2 - 0.202 * w2), this.raise[1] += 0.29 * w2, this.open[0] += 0.17 * C2 + 0.08 * w2, this.tilt += 0.16 * C2 - 0.153 * w2, this.lower += 0.068 * w2;
    }
    if (t2 === `R`) {
      if (e2 === `sola`) {
        let e3 = Math.sin(D2 * 6 * Math.PI) ** 2 * w2;
        this.forward -= 0.047 * e3, this.bow -= 0.048 * e3, this.bend[0] += 0.106 * e3, this.raise[1] -= 0.131 * e3;
      } else if (e2 === `vela`) {
        let e3 = Math.sin(D2 * Dt) * w2;
        this.raise[0] += 0.62 * e3, this.raise[1] -= 0.74 * e3, this.turn += 0.351 * e3, this.twist += 0.58 * e3, this.open[0] += 0.235 * (1 - Math.cos(D2 * Dt)) * w2;
      } else if (e2 === `nix`) {
        let e3 = Math.sin(D2 * Dt * 1.5) ** 2 * w2;
        this.turn -= 1.686 * e3, this.bank -= 0.632 * e3, this.raise[0] -= 1.54 * e3, this.raise[1] += 1.762 * e3, this.open[0] += 0.405 * e3, this.open[1] -= 0.537 * e3;
      } else if (e2 === `rook`) {
        let e3 = Math.sin(Math.PI * D2) * w2;
        this.bow -= 0.239 * e3, this.forward -= 0.097 * e3, this.tilt -= 0.157 * e3;
      } else if (e2 === `pip`) {
        let e3 = Math.sin(Math.PI * 3 * Ot((n2 / u2 - 0.81) / 0.52)) ** 2;
        this.bow -= 0.148 * e3, this.bend[0] += 0.248 * e3, this.lower += 0.049 * e3;
      } else if (e2 === `ossa`) {
        let e3 = Math.sin(Dt * f2) * x2;
        this.raise[1] -= 0.62 * e3, this.raise[0] += 0.57 * e3, this.turn += 0.415 * e3;
      } else e2 === `vesk` && (this.lower += 0.071 * h2, this.bow += 0.086 * h2);
    } else if (e2 === `sola` && t2 === `W`) {
      let e3 = Math.sin(Dt * n2 / a2) * this.amount;
      this.twist += 0.62 * e3, this.raise[0] -= 0.44 * e3;
    } else e2 === `luma` && t2 === `E` ? (this.raise[0] -= 0.41 * h2, this.raise[1] += 0.49 * h2) : e2 === `kiri` && t2 === `Q` && (this.open[0] += 0.487 * h2, this.twist -= 0.47 * h2);
  }
}, At = { sola: { walk: [0.347, 0.114, 0.42, 0.044, 0.052, 0.107, 0.061, 0.035, 0.127, 0.042, 0.112, 0.413, 0.13, 0.13], run: [0.464, 0.407, 0.94, 0.037, 0.069, 0.215, 0.156, 0.246, 0.258, 0.085, 0.273, 0.823, 0.17, 0.05], stroll: [0.035, 0.048, 0.086, 0.032, 0.059, 0.188, 0.07, 0.026, -0.086], sprint: [-0.244, 0.183, 0.272, 0.033, 0.065, 0.65, 0.84, 0.308, -0.206], seconds: 1.07, step: 0.309 }, vesk: { walk: [0.364, 0.164, 0.49, 0.141, 0.102, 0.168, 0.085, 0.061, 0.153, 0.096, 0.133, 0.257, -0.26, 0.29], run: [0.436, 0.326, 0.76, 0.123, 0.102, 0.234, 0.122, 0.218, 0.184, 0.111, 0.202, 0.501, -0.19, 0.24], stroll: [0.095, 0.142, 0.114, -0.049, 0.125, 0.179, 0.015, 0.11, 0.018], sprint: [0.22, 0.205, 0.135, 0.151, 0.148, 0.413, 0.282, 0.226, 0.014], seconds: 1.28, step: 0.364 }, kiri: { walk: [0.342, 0.205, 0.59, 0.038, 0.069, 0.125, 0.104, 0.027, 0.174, 0.085, 0.226, 0.472, 0.31, 0.32], run: [0.494, 0.506, 1.09, 0.043, 0.095, 0.23, 0.219, 0.166, 0.263, 0.136, 0.477, 0.802, 0.28, 0.27], stroll: [0.186, 0.035, 0.118, -0.08, 0.241, 0.066, 0.126, 0.19, 0.08], sprint: [0.046, 0.269, 0.391, -0.168, 0.416, 0.357, 0.511, 0.391, 0.156], seconds: 0.926, step: 0.292 }, orro: { walk: [0.138, 0.086, 0.27, 0.084, 0.037, 0.018, 0.026, 0.012, 0.06, 0.035, 0.109, 0.157, 0.15, 0.05], run: [0.177, 0.125, 0.46, 0.054, 0.082, 0.039, 0.086, 0.466, 0.077, 0.137, 0.096, 0.158, 0.54, 0.12], stroll: [-0.075, 0.253, 0.158, 0.184, 0.28, 0.068, 0, 0, -0.102], sprint: [-0.538, 0.447, -0.147, 0.79, 0.194, 0.092, 0, 0, -0.315], seconds: 1.241, step: 0.383 }, vela: { walk: [0.291, 0.098, 0.322, 0.025, 0.05, 0.082, 0.039, -0.039, 0.121, 0.033, 0.037, 0.264, 0.39, 0.069], run: [0.373, 0.253, 0.57, 0.03, 0.047, 0.143, 0.064, 0.113, 0.148, 0.049, 0.091, 0.348, 0.513, 0.079], stroll: [0.052, 0.127, 0.045, -0.126, 0.171, 0.033, 0.13, -0.086, -0.11], sprint: [0.118, 0.267, 0.049, -0.467, 0.454, -0.124, 0.258, -0.105, -0.259], seconds: 1.27, step: 0.241 }, pip: { walk: [0.355, 0.23, 0.626, 0.087, 0.069, 0.143, 0.107, 0.102, 0.181, 0.117, 0.287, 0.472, 0.01, 0.21], run: [0.457, 0.479, 1.11, 0.075, 0.077, 0.222, 0.174, 0.341, 0.267, 0.159, 0.45, 0.81, 0.032, 0.197], stroll: [0.061, 0.019, 0.233, 0.2, 0.013, 0.303, 0.099, 0.044, 0.124], sprint: [0.177, 0.098, 0.214, 0.031, 0.061, 0.561, 0.375, 0.123, 0.113], seconds: 0.826, step: 0.368 }, rook: { walk: [0.374, 0.113, 0.427, 0.055, 0.045, 0.103, 0.047, 9e-3, 0.117, 0.045, 0.089, 0.357, 0.199, 0.042], run: [0.456, 0.314, 0.769, 0.048, 0.062, 0.193, 0.113, 0.151, 0.156, 0.068, 0.163, 0.669, 0.314, 0.082], stroll: [-0.074, 0.093, 5e-3, -0.076, 0.122, 0.095, 0.01, 5e-3, -0.091], sprint: [-0.329, 0.123, 0.357, 0.097, 0.145, 0.563, 0.392, -0.087, -0.316], seconds: 1.145, step: 0.33 }, ossa: { walk: [0.36, 0.116, 0.344, 0.152, 0.127, 0.185, 0.072, 0.042, 0.162, 0.088, 0.207, 0.175, -0.162, 0.035], run: [0.451, 0.289, 0.727, 0.145, 0.138, 0.263, 0.147, 0.212, 0.227, 0.139, 0.317, 0.328, -0.214, 0.063], stroll: [0.121, 0.095, 0.141, 0.121, 0.038, 0.093, 0, 0, -0.095], sprint: [0.352, 0.152, 0.381, 0.595, 0.068, 0.117, 0, 0, -0.123], seconds: 1.396, step: 0.406 }, luma: { walk: [0.33, 0.172, 0.585, 0.036, 0.059, 0.182, 0.052, 0.153, 0.133, 0.045, 0.103, 0.33, 0.25, 0.108], run: [0.493, 0.344, 0.978, 0.037, 0.039, 0.272, 0.073, 0.423, 0.114, 0.052, 0.202, 0.241, 0.347, 0.06], stroll: [0.038, 7e-3, 0.246, -0.184, 0.041, 0.189, 0.213, 0.103, 0.13], sprint: [-0.643, 0.134, -0.163, -0.921, 0.209, -0.137, 0.772, 0.154, 0.234], seconds: 1.019, step: 0.305 }, nix: { walk: [0.369, 0.154, 0.49, 0.067, 0.091, 0.226, 0.034, 0.218, 0.225, 0.081, 0.385, 0.472, 0.303, 0.184], run: [0.527, 0.497, 1.12, 0.076, 0.115, 0.309, 0.176, 0.532, 0.318, 0.158, 0.937, 0.974, 0.14, 0.112], stroll: [0.113, 0.012, 0.249, 0.196, 0.129, 0.175, 0, 0, -0.184], sprint: [0.26, 0.1, 0.398, 0.194, 0.085, 0.311, 0, 0, -0.171], seconds: 1.12, step: 0.325 } };
function jt(e2, t2, n2, r2) {
  return Ne(e2, t2, n2, r2, At[e2.champId].step);
}
var { sin: Mt, cos: Nt, sqrt: Pt, atan2: Ft } = Math, { lerp: It, clamp: Lt, euclideanModulo: Rt } = o, zt = () => ({ x: 0, y: 0, z: 0, pitch: 0, roll: 0, turn: 0 }), Bt = class {
  feet = [zt(), zt()];
  axis = new ne();
  angles = new M();
  plant = 0;
  lift = 0;
  center = 0;
  wave = 0;
  contact(e2, t2, n2) {
    this.plant = 2 * n2 / t2, this.center = e2 * B - this.plant * z, this.lift = 0.5 - 0.5 * Nt(2 * this.center), this.wave = Mt(this.center);
  }
  targets(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2, d2, f2, p2, m2, h2) {
    let g2 = t2.face === 3 && !t2.id, _2 = t2.leg - 0.161;
    u2 = Math.max(u2, t2.leg * 0.75 + (t2.face === 1 || t2.face === 7 ? 0.084 : t2.face === 5 ? 0.039 : 0) + c2 * (t2.face === 9 ? 0.1 : t2.face === 5 ? 0.067 : 0.036));
    for (let t3 = 0; t3 < 2; t3++) {
      let v2 = 2 * t3 - 1, y2 = this.feet[t3], b2 = e2[t3].foot.scale, x2 = Rt(n2 + t3 * 0.5, 1), S2 = Lt((x2 - this.plant) / (1 - this.plant), 0, 1), C2 = S2 * (1 - S2), w2 = r2 * (1 - this.plant) * C2 * (1 - 2 * S2) * Math.exp(-6.8 * C2), T2 = x2 < this.plant ? i2 - r2 * x2 : i2 * (2 * S2 * S2 * (3 - 2 * S2) - 1) - w2, E2 = Mt(z * S2) ** 2, D2 = Mt(B * S2), O2 = o2 * E2 * (1.15 - 1.39 * S2), ee2 = a2 * E2 * (1.19 - 0.45 * S2), te2 = It(0.067 + 0.042 * h2, s2 + 0.028 * E2, c2), k2 = Lt(p2, 0, 1);
      if (y2.x = v2 * te2 - d2, y2.z = It(-v2 * (0.111 + m2), T2, c2) - f2 + v2 * k2 * 0.203, y2.pitch = O2 * c2 + 0.345 * k2, y2.roll = -v2 * 0.033 * E2 * c2, y2.turn = v2 * (0.122 + 0.065 * h2 - 0.081 * c2), y2.y = 0.154 * b2.y + ee2 * c2 + (t3 ? 0.115 : 0.272) * k2, g2) {
        let e3 = Mt(B * n2 + t3 * z);
        y2.z = It(-v2 * 0.153, -0.146 - 0.24 * l2 + e3 * 0.112, c2), y2.y += 0.087 + 0.118 * l2 * c2 + (t3 ? 0.049 : 0.012) + 0.034 * e3 * c2, y2.pitch = 0.231 + (0.21 + 0.429 * l2 + 0.12 * e3) * c2;
      } else {
        let e3 = Math.max(0.17 * b2.z * -Mt(y2.pitch), 0.344 * b2.z * Mt(y2.pitch));
        y2.y = Math.max(y2.y, 0.154 * b2.y * Nt(y2.pitch) + e3 + 0.159 * Math.abs(y2.roll)), y2.z = Lt(y2.z, -_2 * 0.854, _2 * 0.854);
      }
      y2.turn += v2 * 0.084 * D2 * c2;
      let A2 = y2.y + Pt(Math.max(0.02, _2 * _2 - y2.x * y2.x - y2.z * y2.z)) - 6e-3;
      u2 = Math.min(u2, A2);
    }
    for (let n3 = 0; n3 < 2; n3++) {
      if (!g2) limitFold(t2.leg, this.feet[n3], u2, e2[n3].foot.scale);
      rollFoot(this.feet[n3], e2[n3].foot.scale, u2, t2.leg * 0.5, t2.leg * 0.5 - 0.159);
    }
    return u2;
  }
  solve(e2, t2, n2, r2) {
    let i2 = t2.leg * 0.5, a2 = i2 - 0.159;
    for (let t3 = 0; t3 < 2; t3++) {
      let { thigh: o2, shin: s2, foot: c2 } = e2[t3], l2 = this.feet[t3], u2 = Math.max(0.142, n2 + 6e-3 - l2.y), d2 = Math.hypot(u2, l2.x), f2 = Math.acos(Lt((d2 * d2 + l2.z * l2.z - i2 * i2 - a2 * a2) / (2 * i2 * a2), -0.984, 0.999)), p2 = -Ft(l2.z, d2) - Ft(a2 * Mt(f2), i2 + a2 * Nt(f2));
      o2.rotation.set(p2, 0, Ft(l2.x, u2), `ZXY`), s2.rotation.x = f2, c2.quaternion.copy(o2.quaternion).multiply(s2.quaternion).invert().multiply(this.axis.setFromEuler(this.angles.set(l2.pitch, l2.turn, l2.roll, `YXZ`))), r2[t3].rotation.x = -Math.max(0, -p2) * 0.526;
    }
  }
}, { sin: Q, cos: Vt } = Math, { clamp: Ht, lerp: Ut, smoothstep: $ } = o, Wt = (e2) => Math.atan2(Q(e2), Vt(e2)), Gt = class {
  id;
  match;
  release;
  root = H();
  rig = H(this.root);
  hips = H(this.rig);
  crown = H(this.hips, 0, 1.324, 0.024);
  outfit;
  skull;
  sockets;
  costume;
  bones = [];
  previous = [];
  history = [];
  tangent = [];
  lead = new ne();
  rootVelocity = new i();
  lastRoot = new i();
  gesture = new kt();
  balance = new Bt();
  previousDt = 0;
  previewClock = 0;
  pace = 1;
  blendSpan = 0.1;
  combo = false;
  attackTick = -1 / 0;
  offset = new i();
  disposed = false;
  carrying = false;
  yaw = 0;
  lean = 0;
  time = -1 / 0;
  action = ``;
  blend = 0;
  phase = 0;
  run = 0;
  strafe = 0;
  expression = `calm`;
  hurtTick = -1 / 0;
  achievement = -1 / 0;
  kills = 0;
  level = 0;
  recoil = 0;
  constructor(e2, t2, n2, hotel = false) {
    this.hotel = hotel;
    this.id = e2, this.match = t2, this.release = n2;
    let r2 = bt[e2];
    this.hips.position.y = r2.leg, this.rig.scale.setScalar(be[e2] / (r2.leg + 1.922)), this.outfit = hotel ? palmaSuit(this, r2, e2, t2) : Ct(this.hips, r2, t2), this.skull = yt(this.crown, r2, t2, hotel);
    if (hotel === 2) cityDetails(this, r2, e2);
    else if (hotel) palmaDetails(this, r2, e2, t2);
    else if (r2.id) secondOutfit(this, r2);
    let { limbs: [i2, a2], wand: o2, tip: s2 } = this.outfit, c2 = H(this.hips, 0, 0.512, 0.134);
    this.sockets = { hand: o2, rightHand: o2, offhand: a2.palm, leftPalm: a2.palm, leftHand: a2.palm, elbow: i2.elbow, chest: c2, core: c2, base: this.root, head: this.crown, tip: s2, eyes: H(this.crown, 0, -0.018, 0.442), pommel: H(o2, 0, r2.face < 3 ? -0.54 : -0.092, 0), footL: a2.foot, leftFoot: a2.foot, footR: i2.foot, rightFoot: i2.foot, heel: i2.foot, LeftToeBase: H(a2.foot, 0, -0.154, 0.343), RightToeBase: H(i2.foot, 0, -0.154, 0.343) }, this.bones = [this.hips, this.outfit.stance, this.crown, this.skull.flow, this.outfit.tail, this.outfit.neck, this.outfit.front, ...this.outfit.panels, this.outfit.pack, ...this.outfit.wings, ...this.outfit.limbs.flatMap((e3) => Object.values(e3))], this.costume = rt(this.rig, [...this.bones, o2, this.outfit.emitter, ...this.skull.animated], r2.leg), this.ground = makeGroundTest(this), this.costume.edge.visible = !t2, ct(this.rig), this.previous = this.bones.map(() => new ne()), this.history = this.bones.map(() => new ne()), this.tangent = this.bones.map(() => new ne()), this.show(`pose`, 0);
  }
  socket(e2) {
    return (this.sockets[e2] ?? this.root).getWorldPosition(new i());
  }
  carry(e2) {
    this.carrying = e2;
  }
  detail(e2) {
    this.costume.edge.visible = e2 === true, this.costume.body.castShadow = e2 !== false, this.skull.surface.castShadow = e2 !== false;
  }
  show(e2, t2) {
    this.dropTick = -1;
    this.fallSide = this.rearHit = this.carryX = this.carryZ = 0;
    this.time = -1 / 0, this.run = this.lean = this.recoil = this.strafe = this.phase = this.previousDt = 0, this.previewClock = t2, this.pace = 1, this.combo = false, this.attackTick = -1 / 0, this.pose(pe(e2), t2, t2, 0, true);
  }
  preview(e2, t2, n2) {
    e2 === `attack` && this.action !== `attack` && (this.combo = this.previewClock - this.attackTick < 1.65 && !this.combo, this.attackTick = this.previewClock), this.previewClock += n2, this.pose(pe(e2), t2, this.previewClock, n2, false);
  }
  update(e2, t2, n2, r2, i2) {
    let a2 = He(e2, t2, r2), o2 = t2 < this.time || t2 - this.time > 0.25 || !e2.dead && this.action === "death";
    rememberMotion(this, e2, a2, n2, o2);
    this.time = t2, this.root.position.set(a2.x, a2.h, a2.y);
    let s2 = Wt(z / 2 - a2.facing - this.yaw), c2 = I[this.id], l2 = wt(a2.action) ? c2.contact[a2.action] * 0.77 - a2.seconds : 1 / 0, u2 = Ut(8, 21, $(Math.abs(s2), 0.18, 1.41)), d2 = Math.max(n2 * u2, Math.abs(s2) * (l2 <= 0 ? 1 : n2 / (n2 + l2))), f2 = Ht(s2, -d2, d2);
    this.yaw = Wt(this.yaw + (o2 ? s2 : f2)), this.root.rotation.y = this.yaw, this.lean = o2 ? 0 : Ht(this.lean * Math.exp(-n2 * 8) - f2, -1, 1), o2 ? this.recoil = 0 : a2.hurt > this.hurtTick ? this.recoil = 1 : this.recoil *= Math.exp(-n2 * 12), this.hurtTick = a2.hurt, o2 ? this.achievement = -1 / 0 : (e2.kills > this.kills || e2.level > this.level) && (this.achievement = t2), this.kills = e2.kills, this.level = e2.level;
    let p2 = i2 === `victory` || i2 === `defeat` ? i2 : t2 - a2.hurt / 60 < 0.186 ? `hurt` : i2 ?? (t2 - this.achievement < 0.865 ? `proud` : void 0), m2 = a2.guard !== void 0 && c2.contact.W === 0 && a2.guard < c2.W && !e2.dead && !e2.cast && !e2.dash && !e2.stunT, h2 = e2.moving && e2.movedDist > 0 && (!m2 || this.id !== `nix`) && !e2.dash && !e2.dead, g2 = h2 ? $(a2.speed, 0.56, 0.94) : this.pace;
    this.pace = o2 ? g2 : Ut(this.pace, g2, 1 - Math.exp(-n2 * 16)), h2 && (this.phase = jt(e2, r2, this.pace, o2)), a2.action === `attack` && this.attackTick !== e2.animStartTick && (this.combo = !o2 && e2.animStartTick - this.attackTick < 167 && !this.combo, this.attackTick = e2.animStartTick), this.pose(m2 ? `W` : a2.action, m2 ? a2.guard : a2.seconds, t2, n2, o2, a2.speed, p2, e2.hp < 0.257 * e2.stats.hpMax, h2);
  }
  begin(e2, t2) {
    if (t2) this.blend = 0;
    else if (e2 !== this.action) {
      let t3 = e2 === "death" ? 0.076 : wt(e2) ? Math.min(0.092, (I[this.id].contact[e2] || 0.103) * 0.42) : e2 === `stunned` ? 0.069 : e2 === `run` || e2 === `walk` ? 0.123 : 0.156;
      this.blend = this.blendSpan = t3;
      let n2 = this.previousDt ? Math.min(3, 0.043 / this.previousDt) : 0;
      this.rootVelocity.copy(this.hips.position).sub(this.lastRoot).multiplyScalar(n2).clampLength(0, 0.128), this.offset.copy(this.hips.position);
      for (let e3 = 0; e3 < this.bones.length; e3++) {
        let t4 = this.bones[e3].quaternion, r2 = this.tangent[e3].copy(this.history[e3]).invert().multiply(t4);
        r2.w < 0 && r2.set(-r2.x, -r2.y, -r2.z, -r2.w);
        let i2 = Math.min(n2, 0.295 / Math.max(1e-4, 2 * Math.acos(Ht(r2.w, -1, 1))));
        r2.copy(this.lead.identity().slerp(r2, i2)), this.previous[e3].copy(t4);
      }
    }
    this.action = e2, this.lastRoot.copy(this.hips.position);
    for (let e3 = 0; e3 < this.bones.length; e3++) this.history[e3].copy(this.bones[e3].quaternion);
  }
  finish(e2) {
    if (this.previousDt = e2, this.blend <= 0) return;
    this.blend = Math.max(0, this.blend - e2);
    let t2 = 1 - this.blend / this.blendSpan, n2 = 1 - $(t2, 0, 1), r2 = 1 - Math.exp(-t2 * this.blendSpan / 0.043);
    for (let e3 = 0; e3 < this.bones.length; e3++) this.lead.identity().slerp(this.tangent[e3], r2).premultiply(this.previous[e3]), this.bones[e3].quaternion.slerp(this.lead, n2);
    this.hips.position.lerp(this.offset, n2).addScaledVector(this.rootVelocity, n2 * r2);
  }
  pose(e2, t2, n2, r2, i2, a2 = 1, o2, s2 = false, c2) {
    let { id: l2, hips: u2, crown: d2, skull: f2, balance: p2, gesture: m2 } = this, { limbs: h2, tail: g2, neck: _2, emitter: v2, pack: y2, panels: b2, front: x2, stance: S2, wings: C2 } = this.outfit, w2 = bt[l2], T2 = w2.face, E2 = At[l2], D2 = I[l2], O2 = T2 === 1 || T2 === 7, ee2 = T2 === 4 || T2 === 6, te2 = T2 === 3 && l2 === "orro", k2 = T2 === 8 || T2 === 9;
    this.begin(e2, i2);
    let [A2, ne2, re2] = ke[l2], ie2 = c2 ?? (e2 === `run` || e2 === `carryRun` || e2 === `walk`);
    c2 === void 0 && ie2 && (this.pace = e2 === `walk` ? 0 : 1, this.phase = e2 === `walk` ? t2 / E2.seconds : t2 / ne2 - re2);
    let ae2 = this.pace;
    this.run = i2 ? +ie2 : Ut(this.run, +ie2, 1 - Math.exp(-r2 * (ie2 ? 31 : 26)));
    let j2 = this.run, M2 = (e3) => Ut(E2.walk[e3], E2.run[e3], ae2), oe2 = (e3) => Ut(E2.stroll[e3], E2.sprint[e3], ae2) * j2, se2 = A2 / this.rig.scale.x * Ut(E2.step, 1, ae2), N2 = w2.leg * M2(0);
    p2.contact(this.phase, se2, N2);
    let P2 = p2.wave * j2, le2 = Vt(p2.center) * j2, ue2 = M2(13) * le2, de2 = p2.lift * j2 * (1 + ue2), fe2 = Vt(p2.center * 2 + 0.59) * j2, F2 = Ht(a2 - 1, 0, 0.7) * j2, pe2 = Q(n2 * (O2 ? 2.19 : 2.93) + T2 * 2.1), me2 = n2 * 1.93 + T2 * 0.9, he2 = e2 === `death` ? $(t2, 0, 0.67) : 0, ge2 = e2 === `defeat` ? $(t2, 0, 1.1) : 0, ve2 = e2 === `celebrate` ? $(t2, 0.1, 0.64) : 0, L2 = e2 === `recall` ? $(t2, 0, 0.64) : 0, ye2 = +(e2 === `stunned`), be2 = this.carrying || e2.startsWith(`carry`) ? 1 : 0;
    this.strafe = i2 ? be2 : Ut(this.strafe, be2, 1 - Math.exp(-r2 * 17));
    let xe2 = 0, Se2 = 0, Ce2 = 0, we2 = 0;
    if (wt(e2)) {
      m2.sample(l2, e2, t2, this.combo);
      let n3 = D2.contact[e2], r3 = e2 === `attack` ? void 0 : ce[l2].skills[e2].effect, i3 = Ht(t2 / D2[e2], 0, 1);
      if (r3?.kind === `dash`) {
        let i4 = Ht(t2 / n3, 0, 1);
        we2 = 4 * i4 * (1 - i4), xe2 = we2 * r3.arc / this.rig.scale.x, (T2 === 9 || T2 === 6) && (Se2 = (T2 === 6 ? -1 : 1) * B * $(i4, 0.014, 1)), (T2 === 5 || T2 === 4) && (Ce2 = (T2 === 4 ? -1 : 1) * B * $(i4, 0.035, 0.953)), T2 === 2 && e2 === `R` && (Se2 = -B * $(i4, 0.065, 0.921)), (T2 === 0 || T2 === 7) && (we2 *= 0.27);
      } else e2 === `W` && T2 === 9 ? (Se2 = B * $(i3, 0.07, 0.93), xe2 = 0.733 * Q(z * i3), we2 = Q(z * i3)) : e2 === `R` && (O2 && (xe2 = (T2 === 1 ? 0.842 : 0.374) * Q(z * $(t2, 0.073, n3))), ee2 && (xe2 = (T2 === 4 ? 0.439 : 0.129) * (m2.hit + 0.73 * m2.coil)), T2 === 8 && (Se2 = B * $(t2, 0, n3), xe2 = 0.38 * Q(z * $(t2, 0, n3))), we2 = Math.min(1, xe2));
    } else m2.clear();
    let Te2 = m2.coil + (e2 === `hasteF` ? Q(z * Ht(t2 / D2.hasteF, 0, 1)) : 0), R2 = m2.hit + (e2 === `blinkD` ? Q(z * Ht(t2 / D2.blinkD, 0, 1)) : 0), Ee2 = e2 === `W` ? R2 : 0, De2 = Q(4.8 * n2 + 0.35 + j2 * 1.3), Oe2 = te2 ? 0.169 + 0.074 * De2 + j2 * (0.08 + 0.125 * ae2) : 0, Ae2 = -M2(9) * le2 + m2.bank - 0.156 * this.lean + 0.123 * ye2 * Vt(n2 * 5.83), je2 = (k2 ? 0.094 : 0.026) + M2(7) * j2 + 0.101 * F2 + 0.042 * fe2 + m2.bow + 0.177 * ge2 - 0.144 * this.recoil, Me2 = [-0.331, -0.177, -0.379, 0.031, 0.385, -0.198, -0.257, 0.235, -0.389, 0.237][T2] + oe2(8) - M2(8) * le2 + m2.turn, Ne2 = Ut(k2 ? 0.095 : 0.043, M2(5), j2) + m2.lower + 0.225 * ge2 + 0.026 * F2, Pe2 = Oe2 + xe2 + 0.173 * L2, Fe2 = w2.leg - Ne2 + 0.012 * pe2 + M2(6) * de2, Ie2 = 0.014 * pe2 * (1 - j2) - M2(4) * le2 - 0.087 * this.lean - 0.067 * m2.bank, Le2 = m2.forward - 0.066 * this.recoil, Re2 = e2 === `attack` ? 0.106 * m2.amount : e2 === `R` ? 0.127 * m2.amount : 0.054 * m2.amount, ze2 = p2.targets(h2, w2, this.phase, se2, N2, M2(1) * w2.leg, M2(2), M2(3), j2, ae2, Fe2, Ie2, Le2, we2, Re2, m2.amount), Be2 = T2 === 4 ? 0.677 : 0.59;
    u2.position.set(Ie2, ze2 + Pe2 + Be2 * (1 - Vt(Ce2)), Le2 - Be2 * Q(Ce2)), u2.rotation.set(je2 + Ce2, Se2 + Me2, Ae2 + 0.127 * he2, `YXZ`), d2.rotation.set((this.match ? -0.187 : 0) - 0.765 * je2 - 0.024 * pe2 + 0.054 * Te2 + 0.263 * ge2 - 0.127 * ve2 - 0.058 * R2 + 0.024 * fe2, -0.789 * Me2 + 0.074 * Q(me2) + this.lean * 0.31, -Ae2 * 0.658 + Q(me2 * 0.5) * 0.042 + 0.16 * ye2), this.expression = _e(l2, T2, e2, t2, n2, o2, s2), f2.emote(this.expression, n2, this.lean), this.expression === `wince` && (d2.rotation.x -= 0.09), this.expression === `proud` && (d2.rotation.z += 0.05);
    let Ve2 = Q(p2.center * 2 - 0.88) * j2;
    if (f2.flow.rotation.set(0.079 * pe2 + (0.147 + 0.219 * ae2) * j2 + 0.217 * we2 + 0.187 * R2 + 0.101 * Ve2, 0.139 * Q(me2) + 0.23 * this.lean - 0.41 * m2.turn + 0.146 * P2, Ae2 * 0.46), g2.rotation.set((0.194 + 0.315 * ae2) * j2 + 0.078 * Ve2 + 0.064 * pe2 + 0.219 * we2 + 0.138 * R2 + (T2 === 0 ? 0.145 : 0), (T2 === 9 ? 0.513 : 0.185) * P2 - 0.27 * m2.turn + 0.223 * this.lean, 0.046 * Q(me2) - 0.17 * le2), _2.rotation.set((0.118 + 0.205 * ae2) * j2 + 0.158 * Ve2 + 0.161 * pe2 + 0.23 * R2, 0.271 * P2 + 0.217 * this.lean - 0.318 * m2.turn, -0.161 * le2 + 0.078 * Q(me2)), te2) {
      y2.rotation.x = 0.159 * De2 + 0.24 * Te2 - 0.288 * R2;
      for (let t3 = 0; t3 < 2; t3++) {
        let r3 = t3 * 2 - 1, i3 = C2[t3], a3 = e2 === `Q` ? 0.56 : e2 === `R` ? 0.89 : 0.371, o3 = De2 * (0.247 + 0.182 * j2) + a3 * R2 - 0.43 * Te2 + 0.217 * we2;
        i3.rotation.y = r3 * (0.286 + Vt(n2 * 4.8) * 0.178 + 0.42 * j2 - 0.32 * R2 + 0.24 * Te2), i3.rotation.z = r3 * o3 + 0.27 * this.lean + 0.16 * m2.bank;
      }
    } else (T2 === 5 || T2 === 2) && y2.rotation.set(0.062 * fe2 + 0.08 * Te2 - 0.071 * m2.follow, 0.049 * P2, -Ae2 * 0.36);
    x2.rotation.x = -0.049 * pe2 - (T2 === 4 ? 0.383 : 0.095) * j2 - 0.127 * we2, p2.solve(h2, w2, ze2, b2);
    for (let e3 = 0; e3 < 2; e3++) {
      let { shoulder: t3, elbow: n3, palm: r3 } = h2[e3], i3 = e3 * 2 - 1, a3 = !e3, o3 = a3 ? ve2 : Math.max(L2, this.strafe), s3 = i3 * (Vt(p2.center + M2(12) + 0.14 * ue2) * j2) * M2(e3 + 10) * (1 + 0.171 * F2 + 0.075 * ue2), c3 = (a3 ? [0.039, 0.016, 0.021, 0.179, -0.276, 0.178, -0.098, 0.01, 0.249, 0.341][T2] : [0.085, 0.233, -0.123, 0.162, -0.291, -0.213, 0.323, 0.077, 0.249, -0.306][T2]) - (m2.raise[e3] + oe2(e3 * 3) + s3) - o3 * 1.934, l3 = (a3 ? [0.53, 0.507, 0.527, 0.37, 0.551, 0.428, 0.332, 0.569, 0.491, 0.318][T2] : [0.311, 0.353, 0.391, 0.455, 0.503, 0.137, 0.26, 0.483, 0.392, 0.491][T2]) + 0.043 * pe2 + oe2(e3 * 3 + 1) + 0.061 * P2 * i3 + m2.open[e3] + 0.149 * o3, u3 = a3 && this.outfit.held, d3 = a3 && this.outfit.cast, f3 = d3 ? 0.31 + 0.163 * Ee2 + 0.237 * we2 : u3 ? (T2 === 1 ? 0.29 + 0.271 * Ee2 + 0.344 * we2 : 0.123 + 0.211 * Ee2) + 0.077 * R2 : 0;
      if (o3 > 0 && !a3) {
        c3 = Ut(c3, -1.78 - 0.12 * s3, o3);
        l3 = Ut(l3, 0.83 + 0.07 * s3, o3);
      }
      if (!a3) l3 = Math.max(l3, T2 === 6 ? 0.53 : T2 === 5 ? 0.518 : T2 === 9 ? 0.66 : 0.31);
      if (T2 === 1 && a3) {
        c3 -= 0.24 * $(je2 + 0.47 * Math.max(0, Ae2 - 0.13), 0.31, 0.63);
        l3 = Math.min(l3, 1.27);
      }
      if (!a3 && (T2 === 0 || T2 === 5)) {
        c3 = Math.max(c3, -1.89);
        l3 += 0.104 * $(-c3, 0.8, 1.65);
      }
      if (a3 && T2 === 6) l3 += 0.114 * o3;
      const reach = a3 ? 0 : (T2 === 9 ? 0.47 : 0.32) * $(-c3, 0.54, 1.14);
      t3.rotation.set(c3, -0.147 * i3 + 0.106 * R2 - f3 + 0.27 * i3 * o3 + reach, i3 * l3, `YXZ`);
      let g3 = a3 ? [0.743, 0.583, 0.896, 0.436, 1.024, 0.454, 1.144, 0.576, 0.438, 0.639][T2] : [0.302, 0.481, 0.518, 0.71, 0.309, 1.325, 0.759, 0.629, 0.361, 0.78][T2];
      if (n3.rotation.x = -Ht(g3 + oe2(e3 * 3 + 2) + m2.bend[e3] + 0.048 * pe2 + 0.234 * s3 - 0.109 * i3 * P2, 0.074, 1.972), T2 === 9 && !a3 && (n3.rotation.x = Math.max(n3.rotation.x, -0.98)), !a3 && o3 && (n3.rotation.x = Ut(n3.rotation.x, -0.65, o3)), r3.rotation.set(-0.094 - 0.139 * R2 - 0.129 * s3, 0.081 * i3 * P2, -0.039 * i3 - 0.115 * i3 * m2.bank), u3 || d3) {
        let e4 = c3 + n3.rotation.x + r3.rotation.x, t4 = (T2 === 0 ? 0.127 : T2 === 1 ? 0.203 : T2 === 2 ? 0.364 : -0.201) + oe2(6) + m2.tilt - 0.259 * ve2 - 0.104 * s3, i4 = (u3 ? T2 === 0 ? 0.622 : T2 === 2 ? 0.819 : 0.651 : 0.413) + oe2(7) + m2.twist, a4 = Ht(t4 - e4, u3 ? 0.68 : 0.31, u3 ? 2.34 : 2.41);
        r3.rotation.set(r3.rotation.x + a4, 0.071 * Q(me2) + 0.057 * P2, i4, `XYZ`);
      }
    }
    v2.rotation.z = (ee2 ? 0.67 : 1.74) * n2 + R2 * 2.235, S2.rotation.set(Ce2, Se2, 0, `YXZ`), e2 === "death" && settleFall(this, t2, w2), this.finish(r2), S2.position.copy(u2.position), fitCloth(this, w2), this.ground(e2 === "death" ? t2 : -1);
  }
  dispose() {
    this.disposed || (this.disposed = true, this.costume.skeleton.dispose(), this.costume.body.geometry.dispose(), this.skull.surface.geometry.dispose(), this.skull.dispose(), this.root.removeFromParent(), this.release(this));
  }
};
function makeGroundTest(actor) {
  const { body, skeleton } = actor.costume;
  const { position, skinIndex } = body.geometry.attributes;
  const spans = [];
  for (let start = 0, end; start < position.count; start = end) {
    const index = skinIndex.getX(start);
    end = start + 1;
    while (end < position.count && skinIndex.getX(end) === index) end++;
    const low = new i(Infinity, Infinity, Infinity);
    const high = new i(-Infinity, -Infinity, -Infinity);
    const point = new i();
    for (let j2 = start; j2 < end; j2++) {
      point.fromBufferAttribute(position, j2);
      low.min(point);
      high.max(point);
    }
    spans.push({
      pivot: skeleton.bones[index].parent,
      start: start * 3,
      end: end * 3,
      low,
      high,
      bind: skeleton.boneInverses[index].clone().multiply(body.bindMatrix)
    });
  }
  const transforms = /* @__PURE__ */ new Map([[actor.rig, new oe()]]);
  const nodes = [];
  function local(pivot) {
    if (!transforms.has(pivot)) {
      const parent = local(pivot.parent);
      const matrix = new oe();
      transforms.set(pivot, matrix);
      nodes.push({ pivot, parent, matrix });
    }
    return transforms.get(pivot);
  }
  for (const span of spans) span.pose = local(span.pivot);
  const skin = new oe();
  const vertices = position.array;
  return (deadTime) => {
    for (const { pivot, parent, matrix } of nodes) {
      pivot.updateMatrix();
      matrix.multiplyMatrices(parent, pivot.matrix);
    }
    let floor = deadTime > 0 ? Infinity : 0;
    for (const { start, end, low, high, pose, bind } of spans) {
      const m2 = skin.multiplyMatrices(pose, bind).elements;
      const x2 = m2[1], y2 = m2[5], z2 = m2[9], h2 = m2[13];
      const bound = h2 + x2 * (x2 > 0 ? low.x : high.x) + y2 * (y2 > 0 ? low.y : high.y) + z2 * (z2 > 0 ? low.z : high.z);
      if (bound >= floor - 1e-6) continue;
      for (let j2 = start; j2 < end; j2 += 3) {
        floor = Math.min(floor, h2 + x2 * vertices[j2] + y2 * vertices[j2 + 1] + z2 * vertices[j2 + 2]);
      }
    }
    if (floor > 0) floor *= Math.min(1, deadTime / (actor.id === "orro" ? 0.29 : 0.13));
    actor.rig.position.y = -floor * actor.rig.scale.y;
  };
}
function limitFold(leg, target, base, boot) {
  const upper = leg * 0.5, lower = upper - 0.159;
  const limit = upper * upper + lower * lower + 2 * upper * lower * Math.cos(2.04);
  const minDrop = Math.sqrt(Math.max(0.02, limit - target.z * target.z - target.x * target.x));
  const sole = 0.154 * boot.y;
  const maxLift = Math.max(0, base + 6e-3 - minDrop - sole);
  const lift = target.y - sole;
  if (lift > maxLift && lift > 0) {
    target.pitch *= maxLift / lift;
    target.roll *= maxLift / lift;
    target.y = sole + maxLift;
  }
}
const fallStyles = {
  sola: [0.64, 0.32, 0.22, 1],
  vesk: [0.59, -0.18, 0.12, -1],
  kiri: [0.62, 0.43, 0.33, 1],
  orro: [0.79, -0.21, 0.16, -1],
  vela: [0.73, 0.21, 0.18, 1],
  pip: [0.55, -0.31, 0.19, 1],
  rook: [0.71, -0.34, 0.22, -1],
  ossa: [0.6, 0.15, 0.15, 1],
  luma: [0.72, 0.21, 0.19, -1],
  nix: [0.61, -0.37, 0.31, -1],
  tor: [0.57, 0.18, 0.13, 1],
  brin: [0.58, -0.24, 0.18, -1],
  senn: [0.7, -0.18, 0.18, -1],
  eira: [0.68, 0.32, 0.27, 1],
  tarn: [0.63, -0.39, 0.29, -1],
  ibis: [0.69, 0.36, 0.28, 1],
  fen: [0.57, 0.25, 0.19, -1],
  quin: [0.66, -0.35, 0.32, 1],
  muir: [0.64, -0.17, 0.14, -1],
  rue: [0.67, -0.27, 0.23, 1]
};
const supports = {
  // Back, hips, right and left arm angles in the two costumes.
  sola: [
    [1.4, 1.06, 1.02, 1.59],
    [1.26, 1.34, 1, 1.11]
  ],
  vesk: [
    [1.4, 1.21, 0.93, 1.05],
    [1.31, 1.37, 0.83, 1.01]
  ],
  kiri: [
    [1.2, 1.23, 0.88, 1.59],
    [1.2, 1.26, 1.21, 1.46]
  ],
  orro: [
    [1.63, 1.07, 1.1, 1.18],
    [1.58, 1.2, 1.11, 1.21]
  ],
  vela: [
    [1.56, 1.08, 1.2, 1.3],
    [1.39, 1.4, 0.84, 0.94]
  ],
  pip: [
    [1.2, 1.1, 1.59, 1.59],
    [1.2, 1.13, 1.4, 1.46]
  ],
  rook: [
    [1.42, 1.15, 1.48, 1.59],
    [1.27, 1.41, 0.86, 1.12]
  ],
  ossa: [
    [1.53, 0.89, 1.49, 1.59],
    [1.63, 0.64, 1.59, 1.59]
  ],
  luma: [
    [1.32, 1.28, 1.26, 1.05],
    [1.27, 1.41, 0.89, 1]
  ],
  nix: [
    [1.27, 1.04, 1.59, 1.59],
    [1.37, 0.87, 1.59, 1.59]
  ],
  tor: [
    [1.54, 1.21, 0.92, 0.94],
    [1.47, 1.36, 0.83, 0.9]
  ],
  brin: [
    [1.7, 0.76, 1.33, 1.45],
    [1.6, 1.03, 1.25, 1.39]
  ],
  senn: [
    [1.62, 0.96, 1.52, 1.59],
    [1.62, 0.99, 1.45, 1.59]
  ],
  eira: [
    [1.62, 1.08, 1.2, 1.31],
    [1.47, 1.41, 0.83, 0.9]
  ],
  tarn: [
    [1.63, 1.02, 1.1, 1.39],
    [1.63, 1.04, 1.3, 1.51]
  ],
  ibis: [
    [1.38, 1.1, 1.59, 1.59],
    [1.26, 1.3, 1.35, 1.52]
  ],
  fen: [
    [1.63, 0.85, 1.55, 1.39],
    [1.47, 1.35, 0.82, 0.9]
  ],
  quin: [
    [1.62, 1.06, 1.37, 1.53],
    [1.62, 1.09, 1.37, 1.59]
  ],
  muir: [
    [1.84, 0.41, 1.39, 1.58],
    [1.84, 0.29, 1.59, 1.59]
  ],
  rue: [
    [1.52, 1.24, 0.95, 1],
    [1.47, 1.39, 0.8, 0.94]
  ]
};
const falls = /* @__PURE__ */ new WeakMap();
export function registerFall(unit, source) {
  const style = fallStyles[unit.champId];
  if (!style) return 0.65;
  const lateral = source ? Math.sin(unit.facing - Math.atan2(source.y - unit.y, source.x - unit.x)) : 0;
  const rear = source ? Math.max(0, -Math.cos(unit.facing - Math.atan2(source.y - unit.y, source.x - unit.x))) : 0;
  falls.set(unit, {
    tick: unit.deathTick,
    rear,
    side: Math.abs(lateral) > 0.23 ? -Math.sign(lateral) : Math.sign(style[1])
  });
  return style[0];
}
function rememberMotion(actor, unit, pose, dt2, cut) {
  if (!unit.dead) {
    actor.fallSide = actor.rearHit = actor.dropFrom = actor.carryX = actor.carryZ = 0;
    actor.dropTick = -1;
    actor.stepX = cut ? 0 : pose.x - actor.root.position.x;
    actor.stepZ = cut ? 0 : pose.y - actor.root.position.z;
    actor.stepTime = dt2;
    return;
  }
  const sample = falls.get(unit);
  actor.fallSide = sample?.tick === unit.deathTick ? sample.side : 0;
  actor.rearHit = sample?.tick === unit.deathTick ? sample.rear : 0;
  if (actor.dropTick !== unit.deathTick) {
    actor.dropTick = unit.deathTick;
    actor.dropFrom = cut ? 0 : Math.max(0, actor.root.position.y);
    const x2 = actor.stepX || 0, z2 = actor.stepZ || 0, step = actor.stepTime;
    const delta = Math.hypot(x2, z2);
    actor.carryX = actor.carryZ = 0;
    if (!cut && step > 0 && delta < Math.max(14, 420 * step)) {
      const gain = Math.min(0.3, 0.115 * delta / (step * actor.rig.scale.x));
      const theta = Math.atan2(x2, z2) - actor.yaw;
      actor.carryX = gain * Math.sin(theta);
      actor.carryZ = gain * Math.cos(theta);
    }
  }
  if (actor.dropFrom > 0) {
    const u2 = Math.min(1, pose.seconds / (fallContact(actor.id) * 0.95));
    pose.h += actor.dropFrom * (1 - u2 * u2);
  }
}
function settleFall(actor, t2, style) {
  const { limbs, stance, wings, tail, neck, pack, emitter } = actor.outfit;
  const { hips, crown } = actor;
  const f2 = style.face, [contact, twist, reach, lead] = fallStyles[actor.id];
  const side = actor.fallSide || Math.sign(twist);
  const heavy = style.width > 1.15, hover = actor.id === "orro";
  const x2 = t2 / contact, age = t2 - contact;
  const agile = f2 === 2 || f2 === 6 || f2 === 9;
  const caster = f2 === 4 || f2 === 8;
  const shell = actor.id === "muir";
  const s2 = (v2, a2, b2) => {
    const k2 = Math.min(1, Math.max(0, (v2 - a2) / (b2 - a2)));
    return k2 * k2 * (3 - 2 * k2);
  };
  const ease = (a2, b2) => s2(x2, a2, b2);
  const blend = ease(0, 0.24);
  const mix = (a2, b2) => a2 + (b2 - a2) * blend;
  const hit = ease(0, 0.17) * (1 - ease(0.17, 0.42));
  const buckle = ease(0.13, 0.61) * (1 - ease(0.61, 1.09));
  const drift = ease(0.11, 1.09);
  const fall = Math.max(0, Math.min(1, (x2 - 0.36) / 0.64));
  const down = fall * fall * (1.48 - 0.48 * fall);
  const bounce = age > 0 && age < 0.17 ? Math.sin(Math.PI * age / 0.17) * (1 - age / 0.17) : 0;
  const flex = s2(age, 0, 0.115) * (1 - s2(age, 0.115, 0.3));
  const relax = s2(age, 0.06, 0.38);
  const brace = ease(0.18, 0.64) * (1 - ease(0.64, 1.03));
  const rear = actor.rearHit || 0;
  const skid = 1 - (1 - Math.min(1, x2 / 1.12)) ** 2;
  const stagger = ease(0.14, 0.47) * (1 - ease(0.47, 0.94));
  const sweepTurn = agile ? side * 0.57 * ease(0.2, 0.77) * (1 - 0.47 * ease(0.77, 1.21)) : 0;
  const turn = side * Math.abs(twist) * (1.18 * drift - 0.47 * relax);
  const travel = (heavy ? 0.54 : 0.68) * style.leg;
  const [lie, rest, right, left] = supports[actor.id][Number(!!actor.hotel)];
  const yaw = turn + 0.13 * side * hit + sweepTurn + side * 0.38 * rear * stagger + side * (caster ? 0.22 : 0.09) * stagger;
  const pitch = 0.02 + rear * (0.43 * hit + 0.17 * stagger) - (caster ? 0.38 : 0.25) * hit + (heavy ? 0.43 : caster ? -0.08 : 0.15) * buckle - (lie + 0.04) * down + 0.083 * bounce + 0.02 * relax;
  hips.rotation.set(
    mix(hips.rotation.x, pitch),
    mix(hips.rotation.y, yaw),
    mix(hips.rotation.z, -side * (0.15 * hit + 0.29 * brace + 0.053 * down - 0.024 * relax)),
    "YXZ"
  );
  hips.position.set(
    mix(
      hips.position.x,
      side * (reach * (drift + (agile ? 0.86 : 0) * stagger) + 0.26 * rear * drift) + (actor.carryX || 0) * skid
    ),
    mix(hips.position.y, style.leg - 0.052 - 0.305 * buckle - (style.leg - 0.38) * down),
    mix(
      hips.position.z,
      (actor.carryZ || 0) * skid + rear * (0.92 * skid + 0.43 * down) - 0.091 * hit - (agile ? 0.13 * stagger : 0) - travel * (0.58 * ease(0.14, 0.7) + 0.42 * ease(0.58, 1.12))
    )
  );
  stance.rotation.set(
    mix(stance.rotation.x, -0.09 * buckle - rest * down + 0.045 * flex),
    mix(stance.rotation.y, 0.64 * turn + 0.62 * sweepTurn),
    mix(stance.rotation.z, -0.066 * side * buckle),
    "YXZ"
  );
  const lag = ease(0.19, 0.34) * (1 - ease(0.4, 0.7));
  crown.rotation.set(
    mix(crown.rotation.x, -0.07 + 0.25 * hit - 0.22 * lag + 0.29 * brace + 0.31 * down - 0.14 * flex),
    mix(crown.rotation.y, side * (-0.21 * hit + 0.14 * brace - 0.25 * down - 0.09 * relax)),
    mix(crown.rotation.z, side * (0.13 * hit - 0.16 * brace - 0.12 * down + 0.055 * flex))
  );
  const drag = ease(0.44, 1.11);
  tail.rotation.set(
    mix(tail.rotation.x, 0.21 * hit - (f2 === 9 ? 0.18 : 0.48) * drag),
    mix(
      tail.rotation.y,
      actor.id === "tarn" ? -1.42 * ease(0.25, 0.82) : f2 === 9 ? -1.54 * drag : side * (0.27 * brace + 0.06 * drag)
    ),
    mix(tail.rotation.z, 0.13 * turn)
  );
  neck.rotation.set(
    mix(neck.rotation.x, 0.14 * hit - 0.25 * drag),
    mix(neck.rotation.y, -0.59 * drag),
    mix(neck.rotation.z, 0.08 * turn)
  );
  actor.skull.flow.rotation.set(
    mix(actor.skull.flow.rotation.x, 0.16 * lag - (f2 === 0 ? 0.18 : f2 === 4 ? 1.07 : 0.63) * drag + 0.09 * flex),
    mix(actor.skull.flow.rotation.y, -0.24 * turn),
    mix(actor.skull.flow.rotation.z, 0.08 * turn)
  );
  if (f2 === 0) actor.skull.flow.rotation.set(0.09 * drag, side * 1.42 * drag, side * 0.36 * drag, "YXZ");
  pack.rotation.x = mix(pack.rotation.x, 0.08 * brace + (hover ? 0.04 : shell ? 0.2 : 0) * down);
  pack.rotation.y = mix(pack.rotation.y, 0);
  pack.rotation.z = mix(pack.rotation.z, 0);
  emitter.rotation.z = 1.42 * (Math.min(t2, contact) + 0.16 * relax);
  for (let j2 = 0; j2 < 2; j2++) {
    const k2 = j2 * 2 - 1, close = k2 === side, bent = k2 === lead;
    const { thigh, shin, foot, shoulder, elbow, palm } = limbs[j2];
    const bend = ease(close ? 0.14 : 0.22, close ? 0.6 : 0.7) * (1 - ease(0.64, 1.03));
    const fold = (shell ? 0.17 : bent ? 0.81 : 0.35) * down + (close ? 1.45 : 1.17) * bend + 0.12 * hit + 0.19 * flex;
    const kick = (!bent ? 0.26 : 0.11) * ease(0.64, 0.99) * (1 - s2(age, 0, 0.22));
    const thighPitch = -0.45 * fold - (heavy ? 0.62 : 0.48) * bend - kick - 0.11 * hit;
    thigh.rotation.set(
      mix(thigh.rotation.x, thighPitch),
      mix(thigh.rotation.y, 0),
      mix(thigh.rotation.z, k2 * (0.09 + 0.08 * drift + 0.106 * bend)),
      "ZXY"
    );
    shin.rotation.x = mix(shin.rotation.x, fold);
    foot.rotation.set(
      mix(foot.rotation.x, -0.04 - 0.25 * bend + (bent ? -0.08 : 0.21) * down + 0.19 * kick),
      mix(foot.rotation.y, k2 * (0.09 + 0.29 * ease(0.66, 1.19))),
      mix(foot.rotation.z, k2 * 0.065 * ease(0.6, 1.09))
    );
    const open = ease(close ? 0.19 : 0.28, close ? 0.74 : 0.92);
    const release = s2(age, close ? -0.08 : 5e-3, close ? 0.14 : caster ? 0.29 : 0.235);
    const sweep = open * (1 - release);
    shoulder.rotation.set(
      mix(
        shoulder.rotation.x,
        -0.03 - 0.21 * hit - (close ? 0.04 : caster && actor.id !== "senn" ? 0.67 : 0.25) * sweep + (j2 ? left : right) * ease(close ? 0.66 : 0.76, close ? 1 : 1.16)
      ),
      mix(shoulder.rotation.y, -0.15 * k2 + 0.08 * turn),
      mix(
        shoulder.rotation.z,
        k2 * ((j2 ? 0.46 : 0.54) + 0.21 * hit + (j2 ? 0.35 : 0.13) * open - (shell ? 0.41 : 0.19) * release + 0.15 * sweep)
      ),
      "YXZ"
    );
    elbow.rotation.x = mix(
      elbow.rotation.x,
      -(0.74 - 0.18 * j2) - 0.2 * hit + (actor.id === "senn" ? 0.36 : -0.09) * sweep + (j2 ? 0.39 : 0.49) * release
    );
    const grip = !j2 && (actor.outfit.held || actor.outfit.cast);
    palm.rotation.set(
      mix(palm.rotation.x, (grip ? 0.96 : -0.06) + 0.14 * sweep - (grip ? 0.65 : 0.1) * open),
      mix(palm.rotation.y, 0.1 * k2 * drift),
      mix(palm.rotation.z, grip ? actor.outfit.held ? 1.4 : 0.54 : -0.09 * k2)
    );
    if (wings[j2]) {
      wings[j2].rotation.y = mix(wings[j2].rotation.y, k2 * (0.49 + 0.35 * hit - 0.85 * drag));
      wings[j2].rotation.z = mix(wings[j2].rotation.z, k2 * (0.48 * brace + 0.13 * drag));
    }
  }
}
export function fallContact(id) {
  return fallStyles[id]?.[0] ?? 0.65;
}
function fitCloth(actor, style) {
  const { front, stance, limbs, panels } = actor.outfit;
  const right = Math.max(0, -limbs[0].thigh.rotation.x);
  const left = Math.max(0, -limbs[1].thigh.rotation.x);
  const lift = Math.max(right, left);
  front.quaternion.copy(actor.hips.quaternion).invert().multiply(stance.quaternion);
  const f2 = style.face;
  if (f2 === 4) {
    const folded = Math.max(0, Math.min(1, (0.71 - actor.hips.position.y) / 0.39));
    let trail = 0;
    for (const { thigh, shin } of limbs) {
      const back = 0.52 * Math.sin(thigh.rotation.x) + 0.361 * Math.sin(thigh.rotation.x + shin.rotation.x);
      trail = Math.max(trail, 0.71 * thigh.rotation.x, 1.21 * (back - 0.105));
    }
    front.rotateX(-0.29 * lift + 0.275 * trail - 0.16 * folded);
    front.scale.set(1 + 0.135 * lift + 0.071 * trail, Math.min(1, Math.max(0.768, (actor.hips.position.y - 0.042 - 0.19 * lift - 0.228 * trail) / 0.754)), 1 + 0.36 * lift + 0.891 * trail - 0.195 * folded);
  } else {
    const apron = f2 === 1 || f2 === 7;
    const angle = apron ? 0.7 * lift : f2 === 2 ? 0.53 * lift : 0;
    front.rotateX(-angle);
    for (let j2 = 0; j2 < 2; j2++) {
      const panel = panels[j2];
      const knee = j2 ? left : right;
      panel.rotation.x = angle - 0.93 * knee;
      panel.rotation.z = (j2 ? 1 : -1) * (0.04 + 0.11 * knee);
    }
  }
}
function rollFoot(target, boot, base, upper, lower) {
  const sole = 0.154 * boot.y, toe = 0.343 * boot.z;
  const { x: x2, y: y2, z: z2, pitch, turn, roll } = target;
  const initial = toe * Math.cos(pitch) - sole * Math.sin(pitch);
  const contact = Math.max(0, Math.min(1, 1 - (y2 - sole) / 0.23));
  const recovery = Math.min(1, 1 - contact + Math.abs(roll) * 132);
  const limit = boot.z > 1 ? 0.5 : 0.56;
  let tilt = pitch;
  for (let n2 = 0; n2 < 5; n2++) {
    const drop = Math.max(0.142, base + 6e-3 - target.y);
    const across = Math.hypot(drop, target.x);
    const d2 = across * across + target.z * target.z;
    const knee = Math.acos(Ht((d2 - upper * upper - lower * lower) / (2 * upper * lower), -0.984, 0.999));
    const angle = Math.atan2(upper * Math.sin(knee), lower + upper * Math.cos(knee)) - Math.atan2(target.z, across);
    const needed = Math.min(1.034 + 0.52 * recovery, Math.max(pitch, angle - limit));
    if (Math.abs(needed - tilt) < 1e-3) break;
    tilt += (needed - tilt) * 0.82;
    const c2 = Math.cos(tilt), s2 = Math.sin(tilt);
    const shift = contact * (initial - toe * c2 + sole * s2);
    target.x = x2 + Math.sin(turn) * shift;
    target.z = z2 + Math.cos(turn) * shift;
    target.y = Math.max(y2, Math.max(sole * c2 + toe * s2, 0.082 * boot.y * c2 + 0.378 * boot.z * s2) + 1.91 * Math.abs(roll));
    target.pitch = tilt;
  }
}
async function Kt(e2 = [`sola`, `vesk`], t2 = `full`) {
  let n2 = new Set(e2), r2 = /* @__PURE__ */ new Set(), i2 = false;
  return { async load(e3) {
    if (i2) throw Error(`Cast library has been disposed`);
    for (let t3 of e3) n2.add(t3);
  }, has: (e3) => n2.has(e3), unload(e3) {
    for (let t3 of r2) if (t3.id === e3) return false;
    return n2.delete(e3);
  }, create(e3, hotel = false) {
    if (i2) throw Error(`Cast library has been disposed`);
    if (!n2.has(e3)) throw Error(`Pilot has not been loaded: ` + e3);
    let a2 = new Gt(e3, t2 === `match`, (e4) => r2.delete(e4), hotel);
    return r2.add(a2), a2;
  }, dispose() {
    if (!i2) {
      i2 = true;
      for (let e3 of r2) e3.dispose();
      n2.clear();
    }
  } };
}
var qt = e({ Fitting: () => en }), Jt = { sola: [16763500, 8316415, -0.143], vesk: [16744768, 16309394, -0.35], kiri: [11394531, 14924436, -0.37], orro: [8834047, 16769439, -0.08], pip: [15776890, 11061693, -0.38], vela: [12235491, 10664427, -0.27], luma: [16762263, 9091551, -0.21], nix: [12035546, 9746667, -0.38], ossa: [11390638, 15778962, -0.27], rook: [9563647, 16764814, -0.29] }, Yt = `
varying vec2 uvx;
uniform vec3 hue;
uniform float u;
uniform float pulse;
uniform float wave;
uniform vec3 feet[4];
uniform vec3 track;
float foot(vec2 p, vec3 a, vec3 b){
 vec2 line=b.xy-a.xy;
 vec2 delta=p-a.xy;
 float d=clamp(dot(delta,line)/max(.00001,dot(line,line)),0.,1.);
 float high=clamp(mix(a.z,b.z,d),0.,.31);
 float r=length(delta-d*line);
 return exp(-r*r/(.0028+high*.052))*exp(-high*11.);
}
float band(float x,float y,float w){return 1.-smoothstep(.0,max(.002,fwidth(x))+w,abs(x-y));}
void main(){
 vec2 p=uvx*2.-1.;
 float r=length(p),a=atan(p.y,p.x);
 if(r>=1.)discard;
 float hatch=abs(sin(a*48.+.01*u)),index=abs(cos(a*8.+.015*u));
 float edge=band(r,.931,.002)+band(r,.855,.003)*.62+band(r,.632,.003)*.34;
 edge+=band(r,.89,.018)*band(hatch,.0,.12)*step(.3,index);
 float groove=band(r,.764,.05);
 float sun=smoothstep(.813,.98,cos(a*16.+u*.02));
 float arc=band(r,.729+.065*sun,.002)+band(r,.804-.061*sun,.002);
 float angle=sin(a-.31);
 float light=.35+.39*pow(abs(cos(2.*a+u*.022)),8.)+.26*angle;
 vec3 brass=mix(vec3(.17,.086,.04),vec3(1.3,.86,.41),light);
 vec3 lit=hue*(.96+.14*sin(a*3.+u))*(.72+1.1*pulse);
 float star=pow(max(.0,.5+.5*cos(a*8.)),11.);
 vec3 floorColor=mix(vec3(.033,.068,.104),vec3(.012,.029,.058),r);
 float sunlit=smoothstep(-.64,.86,p.y-p.x);
 floorColor+=vec3(.082,.089,.082)*sunlit*sunlit;
 float brushed=sin(a*16.)*.035+sin(278.*r)*.024;
 float inner=band(r,.669,.028);
 float key=band(r,.792+.01*cos(4.*a),.019)*band(hatch,.01,.2)*index;
 float bevel=max(0.,1.-smoothstep(.0,.067,abs(r-.922)));
 vec3 plate=mix(brass*vec3(.54,.42,.31),brass*(.68+.37*light)+.045,smoothstep(.894,.931,r));
 floorColor=mix(floorColor,plate*(.95+brushed),bevel*.76);
 floorColor+=vec3(.18,.31,.41)*light*inner;
 floorColor+=brass*(.91*edge+.46*arc+.16*band(r,.478,.003)+.19*band(r,.854,.009));
 floorColor+=lit*(.082*groove+.62*band(r,.820,.004)+.24*band(r,.560,.003)+.11*star*band(r,.561,.091)+.91*key);
 float drop=1.-smoothstep(.46,.87,r);
 floorColor+=lit*(.012+.046*pulse)*drop;
 floorColor+=lit*.46*band(r,.22+.66*wave,.031)*sin(wave*3.14159);
 vec2 path=vec2(dot(p,track.xy),dot(p,vec2(-track.y,track.x)));
 float tread=band(abs(path.y),.32,.022)*smoothstep(.03,.24,fract(1.8*path.x+abs(track.z)))*step(.28,fract(1.8*path.x+abs(track.z)));
 floorColor+=lit*tread*drop*.46*step(.0,track.z);
 float occlusion=max(foot(p,feet[0],feet[1]),foot(p,feet[2],feet[3]));
 float pool=exp(-4.7*dot(p,p));
 floorColor*=1.-.78*occlusion;
 floorColor*=1.-.39*pool;
 float alpha=1.-smoothstep(.95,.977,r);
 gl_FragColor=vec4(floorColor,alpha*.98);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`, Xt = { sola: { Q: 1.24, W: 1.26, R: 1.331 }, vesk: { Q: 1.32, E: 1.667, R: 1.543 }, kiri: { E: 1.26, R: 2.122 }, orro: { E: 1.836, R: 1.321 }, vela: { E: 1.74, R: 1.39 }, pip: { E: 1.55 }, rook: { E: 1.427, R: 1.374 }, ossa: { R: 1.393 }, luma: { R: 1.239 }, nix: { W: 1.408, E: 1.72 } }, Zt = o.smoothstep;
function Qt() {
  let e2 = new O(), t2 = [], r2 = new g(132, 3), i2 = new g(88, 2);
  for (let e3 = 0; e3 < 22; e3++) {
    let n2 = e3 * 2;
    i2.setY(n2 + 1, 1), e3 && t2.push(n2 - 2, n2 - 1, n2, n2, n2 - 1, n2 + 1);
  }
  e2.setAttribute(`position`, r2), e2.setAttribute(`uv`, i2), e2.setIndex(t2);
  let a2 = new n(e2, new T({ transparent: true, depthWrite: false, side: 2, forceSinglePass: true, blending: 2, uniforms: { hue: { value: new y() }, power: { value: 0 } }, vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 v;uniform vec3 hue;uniform float power;
     void main(){
       float life=1.-smoothstep(0.,.15,v.x);
       float edge=1.-smoothstep(0.,.092,abs(v.y-.78));
       float band=smoothstep(.0,.76,v.y)*(1.-smoothstep(.78,1.,v.y));
       gl_FragColor=vec4(mix(hue,vec3(1.,.93,.78),edge*.57),life*power*(band*.42+edge*.57));
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }` }));
  return a2.frustumCulled = false, a2.visible = false, a2;
}
var $t = class {
  group = new r();
  frame = { width: 1, height: 1, left: 0, right: 1, top: 0, bottom: 1 };
  top = 0;
  left = 0;
  right = 0;
  ribbon = Qt();
  flare = new n(new s(1, 1), new T({ transparent: true, depthWrite: false, blending: 2, uniforms: { hue: { value: new y() }, power: { value: 0 }, size: { value: 0 } }, vertexShader: `varying vec2 v,clip;uniform float size;
     void main(){
       v=position.xy*2.;
       vec4 at=modelViewMatrix*vec4(0.,0.,0.,1.);
       // Bring the glint just in front of the surface along the view ray.
       // Advancing Z alone displaces it sideways at the edge of the frame.
       at.xyz*=1.+.12*size/at.z;
       at.xy+=size*position.xy;
       gl_Position=projectionMatrix*at;
       clip=gl_Position.xy/gl_Position.w;
     }`, fragmentShader: `varying vec2 v,clip;uniform vec3 hue;uniform float power;
     void main(){
       vec2 p=abs(v);
       float r=length(p);
       float core=exp(-r*13.);
       float halo=exp(-r*r*6.);
       float ray=exp(-min(p.x,p.y)*48.)*(1.-smoothstep(0.,1.,r));
       float edge=1.-smoothstep(.94,.999,max(abs(clip.x),abs(clip.y)));
       gl_FragColor=vec4(mix(hue,vec3(1.,.95,.81),core+.36*ray),edge*power*(.54*halo+.68*ray+core));
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }` }));
  floor = new n(new s(1, 1), new T({ uniforms: { track: { value: new i(0, 1, -1) }, u: { value: 0 }, hue: { value: new y(9363455) }, pulse: { value: 0 }, wave: { value: 0 }, feet: { value: Array.from({ length: 4 }, () => new i()) } }, vertexShader: `varying vec2 uvx; void main(){uvx=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: Yt, transparent: true, depthWrite: false }));
  shadow = new n(new re(0.476, 96), new ie({ opacity: 0.39, depthWrite: false }));
  constructor() {
    this.floor.rotation.x = this.shadow.rotation.x = -Math.PI * 0.5, this.floor.position.y = -0.2, this.shadow.position.y = -0.13, this.floor.renderOrder = -10, this.shadow.renderOrder = -9, this.shadow.receiveShadow = true, this.flare.visible = false, this.flare.frustumCulled = false, this.group.add(this.floor, this.shadow, this.ribbon, this.flare);
  }
  choose(e2, t2 = Jt[e2][0]) {
    this.top = this.left = this.right = 0, this.floor.scale.setScalar(be[e2] * 1.16), this.shadow.scale.copy(this.floor.scale), this.floor.material.uniforms.hue.value.setHex(Jt[e2][0]), this.ribbon.material.uniforms.hue.value.setHex(t2), this.flare.material.uniforms.hue.value.setHex(t2), this.resetTrail();
  }
  resetTrail() {
    this.ribbon.visible = this.flare.visible = false;
  }
  gesture(e2, t2, n2, r2, i2) {
    let a2 = this.flare.material.uniforms, o2 = e2.socket(`hand`), s2 = this.ribbon;
    this.flare.position.copy(t2).lerp(o2, 0.012), a2.power.value = i2, a2.size.value = n2 * (0.2 + 0.18 * i2);
    let c2 = s2.geometry.attributes.position, l2 = s2.geometry.attributes.uv;
    if (s2.visible) for (let e3 = c2.count - 1; e3 >= 2; e3--) c2.copyAt(e3, c2, e3 - 2), l2.setX(e3, l2.getX(e3 - 2) + r2);
    if (o2.lerp(t2, 0.68), c2.setXYZ(0, o2.x, o2.y, o2.z), c2.setXYZ(1, t2.x, t2.y, t2.z), !s2.visible) for (let e3 = 2; e3 < c2.count; e3++) c2.copyAt(e3, c2, e3 % 2), l2.setX(e3, 0);
    c2.needsUpdate = l2.needsUpdate = true, s2.material.uniforms.power.value = 0.46 + 0.38 * i2, s2.visible = this.flare.visible = true;
  }
  pose(e2, t2, n2, r2, i2, a2, s2, c2, l2 = -1) {
    let u2 = a2 ? s2 / I[n2][a2] : 0, d2 = a2 === `R` && n2 === `sola`;
    d2 && (t2.root.rotation.y -= 0.45 * Zt(u2, 0, 0.19) * (1 - Zt(u2, 0.86, 1.03)));
    let f2 = be[n2], p2 = t2.socket(`tip`), m2 = this.floor.material.uniforms;
    if (m2.u.value = r2, m2.pulse.value = c2, m2.track.value.set(Math.sin(t2.root.rotation.y), -Math.cos(t2.root.rotation.y), l2), m2.wave.value = 0, a2) {
      let e3 = s2 - I[n2].contact[a2], r3 = Math.exp(-e3 * e3 * 96), c3 = Zt(s2, 0, 0.062) * (1 - Zt(s2, I[n2][a2] - 0.035, I[n2][a2] + 0.1));
      m2.wave.value = o.clamp(e3 / 0.27, 0, 1), this.gesture(t2, p2, f2, i2, c3 * ((d2 ? 0.36 : 0.15) + 0.68 * r3));
    } else this.resetTrail();
    let h2 = 2 / this.floor.scale.x, g2 = 0;
    for (let e3 of [`footL`, `LeftToeBase`, `footR`, `RightToeBase`]) {
      let n3 = t2.socket(e3);
      m2.feet.value[g2++].set(n3.x * h2, -n3.z * h2, Math.max(0, n3.y / f2 - 0.051));
    }
    let { width: _2, height: v2, top: y2, bottom: b2, left: x2, right: S2 } = this.frame, C2 = bt[n2].id ? 1.244 : n2 === `vesk` || n2 === `orro` ? 1.188 : 1.127, w2 = Zt(u2, 0, d2 ? 0.17 : 0.18) * (1 - Zt(u2, d2 ? 0.31 : 0.74, d2 ? 0.49 : 1.1)), T2 = C2 + (a2 ? (Xt[n2]?.[a2] ?? C2 + 0.045) - C2 : 0) * w2;
    d2 && (T2 -= 0.082 * Zt(u2, 0.32, 0.52) * (1 - Zt(u2, 0.82, 1.01)));
    let E2 = (n2 === `orro` || n2 === `pip` ? 0.68 : 0.612) + (n2 === `pip` ? 0.17 : n2 === `vela` ? 0.1 : 0.057) * c2, D2 = E2, O2 = E2;
    if (n2 === `vesk`) {
      let e3 = Math.cos(t2.root.rotation.y);
      D2 += 0.13 * (1 + e3), O2 += 0.13 * (1 - e3);
    }
    d2 && (D2 += 0.31 * w2);
    let ee2 = 0.11, te2 = 3.38, k2 = 0.56, A2 = Math.sqrt(1.0121), ne2 = p2.z / f2, re2 = p2.y / f2 - k2, ie2 = 1 - (ne2 + re2 * ee2) / (te2 * A2 * A2), ae2 = p2.x / f2 / ie2, j2 = n2 === "tor" || n2 === `vesk` ? 0.205 : n2 === `luma` || n2 === `kiri` ? 0.14 : 0.081;
    const clearance = bt[n2].id ? 0.37 : 0.316;
    if (a2) for (let e3 of [`head`, `footL`, `footR`]) {
      let n3 = t2.socket(e3), r3 = n3.y / f2 - k2, i3 = n3.z / f2, a3 = 1 - (i3 + r3 * ee2) / (te2 * A2 * A2), o2 = e3 === `head` ? clearance : 0.134;
      T2 = Math.max(T2, k2 + (r3 - i3 * ee2 + o2) / (a3 * A2));
    }
    T2 = Math.max(T2, k2 + (re2 - ne2 * ee2) / (ie2 * A2) + (n2 === `vesk` ? 0.16 : 0.06)), D2 = Math.max(D2, -ae2 + j2), O2 = Math.max(O2, ae2 + j2);
    let M2 = 1 - Math.exp(-i2 * 9);
    this.left = Math.max(D2, o.lerp(this.left, D2, M2)), this.right = Math.max(O2, o.lerp(this.right, O2, M2)), this.top = Math.max(T2, o.lerp(this.top, T2, M2));
    let oe2 = 0.195, se2 = Math.min(Math.max(1, b2 - y2) / (this.top + oe2), Math.max(1, S2 - x2) / (this.left + this.right)), N2 = o.clamp(_2 * 0.5, x2 + this.left * se2, S2 - this.right * se2), P2 = (y2 + b2) * 0.5 + se2 * ((this.top - oe2) * 0.5 - k2);
    return e2.position.set(0, f2 * 0.9318, f2 * te2), e2.lookAt(0, f2 * k2, 0), e2.near = f2, e2.zoom = 2 * te2 * A2 * Math.tan(e2.fov * Math.PI / 360) * se2 / v2, e2.setViewOffset(_2, v2, _2 * 0.5 - N2, v2 * 0.5 - P2, _2, v2), e2.updateMatrixWorld(), p2;
  }
  dispose() {
    for (let e2 of [this.floor, this.shadow, this.ribbon, this.flare]) e2.geometry.dispose(), e2.material.dispose();
  }
}, en = class {
  canvas;
  reduce;
  render;
  scene = new v();
  camera = new f(29, 1, 1, 500);
  sun = new p(16770244, 2.6);
  edge = new p(9821439, 3.22);
  shine = new t(16770466, 390, 147, 1.55);
  face = new l(13098495, 10322315, 1.07);
  stage = new $t();
  actor;
  library;
  which;
  gait = `pose`;
  movingTime = 0;
  pending;
  key;
  time = 0;
  elapsed = 0;
  yaw = 0;
  turn = 0;
  pointer = -1;
  last = 0;
  generation = 0;
  playing = true;
  dead = false;
  raf = 0;
  prev = 0;
  focus = 0;
  resized = new ResizeObserver(() => this.resize());
  kills = new AbortController();
  limited = ue();
  constructor(e2, t2) {
    this.canvas = e2, this.reduce = t2;
    let n2 = this.render = new A({ canvas: e2, alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: `low-power` });
    n2.setClearColor(0, 0), n2.toneMapping = 4, n2.toneMappingExposure = 1.02, n2.shadowMap.enabled = true, n2.shadowMap.type = 1, this.sun.castShadow = true, this.sun.position.set(-99, 117, 103);
    let r2 = this.sun.shadow;
    r2.mapSize.setScalar(this.limited ? 512 : 1024), Object.assign(r2.camera, { left: -72, right: 72, top: 98, bottom: -38, near: 10, far: 280 }), r2.camera.updateProjectionMatrix(), r2.bias = -19e-5, r2.normalBias = 0.17, r2.radius = 2.4, this.edge.position.set(65, 78, -120), this.scene.add(this.sun, this.edge, this.face, this.shine, this.stage.group), this.resized.observe(e2), this.resize();
    let i2 = { signal: this.kills.signal };
    e2.addEventListener(`pointerdown`, (t3) => {
      this.pointer === -1 && (this.pointer = t3.pointerId, this.last = t3.clientX, e2.setPointerCapture(t3.pointerId), e2.classList.add(`turning`));
    }, i2), e2.addEventListener(`pointermove`, (e3) => {
      e3.pointerId === this.pointer && (this.turn += (e3.clientX - this.last) * 5 / Math.max(180, this.canvas.clientWidth), this.last = e3.clientX);
    }, i2), e2.addEventListener(`lostpointercapture`, () => {
      this.pointer = -1, e2.classList.remove(`turning`);
    }, i2), e2.addEventListener(`keydown`, (e3) => {
      (e3.key === `ArrowLeft` || e3.key === `ArrowRight`) && (this.turn += e3.key === `ArrowLeft` ? -0.4 : 0.4, e3.preventDefault(), e3.stopPropagation());
    }, i2), this.raf = requestAnimationFrame(this.frame);
  }
  setMotion(e2) {
    this.reduce = e2;
  }
  sleep(e2) {
    this.playing = !e2, this.prev = 0;
  }
  resize() {
    if (this.dead) return;
    let e2 = this.canvas.clientWidth, t2 = this.canvas.clientHeight;
    if (!e2 || !t2) return;
    let n2 = Math.min(Math.max(devicePixelRatio, this.limited ? 1 : 1.42), Math.sqrt((this.limited ? 82e4 : 1792e3) / (e2 * t2)), this.limited ? 2 : 1.88);
    this.render.setSize(Math.round(e2 * n2), Math.round(t2 * n2), false);
    let r2 = this.canvas.closest(`.pick-body`), i2 = this.canvas.getBoundingClientRect(), a2 = r2?.querySelector(`.pick-list`)?.getBoundingClientRect(), o2 = r2?.querySelector(`.pick-about`)?.getBoundingClientRect(), s2 = a2 && a2.bottom > i2.top + 2 ? Math.max(0, a2.right - i2.left + 6) : 0, c2 = o2 && o2.top < i2.bottom - 2 ? Math.min(e2, o2.left - i2.left - 5) : e2;
    Object.assign(this.stage.frame, { width: e2, height: t2, left: s2, right: c2, top: 0, bottom: t2 });
  }
  clear() {
    this.actor &&= (this.scene.remove(this.actor.root), this.actor.dispose(), void 0), this.library?.dispose(), this.library = void 0;
  }
  async choose(e2, hotel = false) {
    let t2 = ++this.generation;
    this.key = this.pending = void 0, this.canvas.parentElement?.classList.remove(`rendered`), this.clear(), this.which = e2;
    let n2 = await Kt([e2], `full`);
    if (this.dead || this.generation !== t2) {
      n2.dispose();
      return;
    }
    this.library = n2;
    let r2 = this.actor = n2.create(e2, hotel);
    r2.detail(true), r2.root.visible = true, this.scene.add(r2.root), this.elapsed = this.time = this.focus = 0, this.stage.choose(e2);
    let [i2, a2, o2] = Jt[e2];
    this.yaw = this.turn = o2, this.edge.color.setHex(a2), this.shine.color.setHex(i2), this.resize(), r2.show(`pose`, 0), this.pending && this.perform(this.pending), this.draw(0), this.canvas.parentElement?.classList.add(`rendered`);
  }
  motion(e2) {
    if (this.gait = e2, this.key = this.pending = void 0, this.elapsed = this.movingTime = 0, this.stage.resetTrail(), this.which && this.pointer === -1) {
      let t2 = Jt[this.which][2], n2 = e2 === `run` || e2 === `walk` ? -0.925 : e2 === `attack` ? -0.545 : t2;
      this.turn += Math.atan2(Math.sin(n2 - this.turn), Math.cos(n2 - this.turn));
    }
  }
  perform(e2) {
    this.actor ? (this.elapsed = 0, this.key = e2, this.stage.resetTrail()) : this.pending = e2;
  }
  frame = (e2) => {
    if (this.dead || (this.raf = requestAnimationFrame(this.frame), !this.playing || !this.actor || document.hidden)) return;
    let t2 = this.key || this.gait !== `pose` || this.pointer !== -1 || Math.abs(this.turn - this.yaw) > 4e-3 ? 16 : this.reduce ? 120 : 32;
    e2 - this.prev < t2 || (this.draw(Math.min(0.09, (e2 - this.prev) * 1e-3)), this.prev = e2);
  };
  draw(e2) {
    let t2 = this.which, n2 = this.actor;
    if (!t2 || !n2) return;
    this.elapsed += e2, this.reduce || (this.time += e2);
    let r2 = this.time, i2 = this.key, a2 = i2 ? I[t2][i2] : 0, o2 = this.elapsed * (i2 === `R` ? 0.84 : 0.61);
    i2 && o2 > a2 + 0.15 && (this.key = void 0), this.key || (this.movingTime += e2);
    let s2 = this.gait, c2 = s2 === `run` || s2 === `walk`, l2 = I[t2].attack, u2 = this.movingTime % (l2 + 0.32), d2 = this.key ?? (s2 === `attack` && u2 > l2 ? `pose` : s2);
    n2.preview(d2, this.key ? o2 : d2 === `attack` ? u2 : c2 ? this.movingTime : r2, e2);
    let f2 = c2 && !this.key ? this.movingTime * (s2 === `walk` ? 1.87 : ke[t2][0] / ke[t2][1] / be[t2] * 3.1) : -1;
    this.yaw += (this.turn - this.yaw) * (1 - Math.exp(-e2 * 27)), n2.root.rotation.y = this.yaw + 0.046 * Math.sin(r2 * 0.74);
    let p2 = this.camera;
    this.focus += (+!!this.key - this.focus) * (1 - Math.exp(-9 * e2)), this.shine.position.copy(this.stage.pose(p2, n2, t2, r2, e2, this.key, o2, this.focus, f2)), this.shine.intensity = (t2 === `luma` ? 0.62 : 1) * (235 + 570 * this.focus) * (1 + 0.06 * Math.sin(r2 * 4)), this.render.render(this.scene, p2);
  }
  dispose() {
    this.dead = true, this.generation++, cancelAnimationFrame(this.raf), this.resized.disconnect(), this.kills.abort(), this.clear(), this.sun.shadow.dispose(), this.stage.dispose(), this.render.dispose(), this.render.getContext().isContextLost() || this.render.forceContextLoss();
  }
};
export { xe as _, Pe as a, I as b, Ie as c, Oe as d, Te as f, Se as g, L as h, Le as i, Ce as l, be as m, qt as n, Fe as o, ye as p, Kt as r, Ae as s, $t as t, we as u, he as v, me as y };
{
  let fit = function(id, height, width, leg, colors, yaw) {
    const def = ce[id];
    if (!def) return;
    const base = def.family;
    const [skin, hair, light, iris, coat, trim, scarf, leather, accent] = colors.split(" ").map((hex) => parseInt(hex, 16));
    fallStyles[id] ??= fallStyles[base];
    supports[id] ??= supports[base];
    bt[id] = { ...bt[base], id, width, leg, skin, hair, light, iris, coat, trim, scarf, leather, accent };
    be[id] = height;
    ke[id] = [ke[base][0] * leg / bt[base].leg, ke[base][1], ke[base][2]];
    At[id] = At[base];
    Tt[id] = Tt[base];
    Jt[id] = [parseInt(def.light.slice(1), 16), trim, yaw];
    Xt[id] = Xt[base];
    const prior = I[base], timing = I[id] = { ...prior, contact: { ...prior.contact } };
    for (const [key, { windup, recovery, effect: fx }] of Object.entries(def.skills)) {
      if (fx.kind === "shield") continue;
      const contact = fx.kind === "dash" ? fx.air : windup;
      timing.contact[key] = contact;
      if (fx.kind === "beam") timing.beamEnd = contact + fx.duration;
      const follow = fx.kind === "beam" ? fx.duration + fx.end : Math.max(recovery, prior[key] - prior.contact[key] || 0);
      timing[key] = contact + follow;
    }
  };
  fit("tor", 74, 1.38, 0.93, "784437 ecd7ac fff2cf f2b441 354249 d5b475 ac4627 382329 ff9c35", -0.24);
  fit("brin", 70, 1.32, 0.94, "905039 213c48 6fb7be 85ffea 17666a e6b875 d86a2e 472b23 60feda", -0.29);
  fit("senn", 65, 0.98, 1.06, "b97050 242036 59385a b34327 a42e37 fff1c7 25364b 542935 ffaf68", -0.19);
  fit("eira", 67, 1, 1.1, "754331 e5eff7 fffff7 8beafe 426585 f0fbff 1b2650 232444 76eaff", -0.23);
  fit("tarn", 59, 1.025, 1.01, "f1ba8b 993c23 e97532 8b5018 254a39 e8c289 dd5a22 38232a 9ce460", -0.28);
  fit("ibis", 68, 1.045, 1.12, "71382e 162032 29354d fabe44 18434a e7c885 c04936 272037 f59e46", -0.28);
  fit("fen", 54, 1.08, 0.87, "9e5530 482336 813a26 9fd797 425f45 f7c676 f48d26 713c26 ffd345", -0.33);
  fit("quin", 65, 0.99, 1.15, "edac84 182836 305052 38e7c4 194649 a2e4d7 9b4858 261f38 6bffd7", -0.26);
  fit("muir", 75, 1.48, 0.94, "7fa070 346052 839550 f5c457 425633 c5b067 7d3425 462f28 c4da74", -0.29);
  fit("rue", 60, 1, 0.99, "efbaa0 7a382f bc5635 a3372a 354639 f5d6a1 af3627 472c25 ffa066", -0.23);
  fit("arlo", 73, 1.46, 0.9, "a96e48 36374a 63738a ffc345 2f425c f2b34d a23c28 3c2230 ffb038", -0.27);
  fit("nera", 76, 1.35, 0.97, "845246 d7edf4 fcf3d8 65cfea 37365c dcc0a0 4b8ca2 312441 99eaff", -0.27);
  fit("lyra", 66, 0.96, 1.1, "af644b 723c85 d783c6 c18dff 453075 f8cb8b 227579 371e35 ff93e7", -0.23);
  fit("elio", 65, 1.06, 1.04, "743929 bd3b2a ff9724 ffd170 702439 fdd47a 384668 382033 ff9431", -0.23);
  fit("kest", 57, 1, 0.94, "d49060 eed8b9 fff9eb 84bc39 326759 b9db76 f17c37 302632 a2ed6e", -0.26);
  fit("zuri", 66, 1.06, 1.1, "905044 322248 854887 fed65e 4b2a64 eeaf65 15768a 201834 cd81ed", -0.31);
  fit("coda", 55, 1.11, 0.91, "6b3930 2b182c 5b2f40 ffad32 a93237 f1bd68 2c7076 351e21 ff7043", -0.32);
  fit("wynn", 68, 0.98, 1.15, "dea47b 365981 73acc8 377cb2 1b4162 ede2be ae4b38 432c30 82e5ff", -0.25);
  fit("paz", 72, 1.54, 0.88, "f6dfbf 342637 574856 86bf65 294f42 ebbb63 b86a2a 372435 b9f571", -0.28);
  fit("mako", 65, 1.27, 0.89, "7cafc5 275f77 b3ccea e24699 21576e 727dee e43a50 203c35 6ecef7", -0.12);
  fit("della", 73, 1.31, 1.01, "673c35 914835 b3e7ea dd46e2 247a69 72baee e43aa6 203c27 6ef7dc", -0.08);
  fit("olan", 65, 0.96, 0.91, "b36b4b 49302e eae0b3 46e2b8 865d28 d7ee72 3acde4 3c2120 f7bc6e", -0.04);
  fit("cilla", 66, 0.96, 1.03, "c57ca6 772754 eab3c5 84e246 912b65 ee7872 3ae4d9 38203c f76ebc", 0);
  fit("corvin", 63, 1.06, 0.93, "f8bc89 9898e2 b3c0ea e24677 2f649d 8372ee e1e43a 203c3b 6eb0f7", 0.04);
  fit("veya", 61, 1.08, 1.05, "dc9262 205b4c b3dcea e246c8 32a9a9 72a2ee e48f3a 203c2d 6ef7f7", 0.08);
  fit("joelle", 54, 1.05, 0.95, "ffcf9b f0d8ab ead7b3 46e29e 6e4021 ecee72 e4e13a 3c2024 f7a56e", 0.12);
  fit("nomi", 70, 1.05, 1.07, "7cbcc5 276d77 b3d5ea e246b3 246e7a 7291ee 3a6ae4 203c30 6ee5f7", -0.12);
  fit("balto", 73, 1.52, 0.97, "da9754 775b27 eae4b3 46e2c5 866528 cdee72 bce43a 3c2320 f7c76e", -0.08);
  fit("ione", 62, 0.96, 1.09, "b36b4b 49302e c8b3ea e27546 392b91 cf72ee cde43a 202c3c 806ef7", -0.04);
  fit("fennel", 71, 1.27, 0.99, "efd1a0 773727 eaccb3 46e27f 9d452f eed772 3ac2e4 3c202a f7896e", 0);
  fit("maud", 66, 1.34, 0.89, "7caac5 275a77 b3c8ea e2468f 327da9 7274ee e4783a 203c37 6ec5f7", 0.04);
  fit("silvio", 58, 0.97, 1.01, "673c35 5b3d20 eaeab3 46e2d5 6e5b21 c0ee72 3ae43a 3c2620 f7d56e", 0.08);
  fit("yuki", 59, 0.96, 0.91, "b36b4b f0d8ab b3c0ea e24677 244e7a 8372ee bc3ae4 203c3b 6eb0f7", 0.12);
  fit("orin", 69, 1.09, 1.03, "efd1a0 774427 ead5b3 46e299 864a28 eeec72 7be43a 3c2025 f7a06e", -0.12);
  fit("tilda", 67, 1.1, 0.93, "f8bc89 914835 eab5b3 4ee246 912b41 eea472 3ae475 3c2035 f76e8b", -0.08);
  fit("bex", 60, 1.08, 1.05, "dc9262 49302e e5eab3 46e2e2 9d8b2f b6ee72 3aa0e4 3c2820 f7e06e", -0.04);
  fit("halden", 63, 1.08, 0.95, "ffcf9b 2b2037 b3d3ea e246ae 3295a9 728dee e43a67 203c31 6ee0f7", 0);
  fit("edda", 66, 1.3, 1.07, "8b4a35 ca98e2 ccb3ea e27f46 30216e d772ee 6de43a 202a3c 896ef7", 0.04);
  fit("juna", 55, 0.96, 0.97, "bb6740 772c27 eac5b3 46e26a 7a2a24 eec772 3a83e4 3c202d f7776e", 0.08);
  fit("russo", 77, 1.28, 1.09, "da9754 774b27 ead9b3 46e2a6 865228 e5ee72 3a42e4 3c2023 f7ac6e", 0.12);
  fit("alba", 72, 1.36, 0.99, "ffcf9b 3f1c45 bfeab3 4675e2 5b912b 72ee85 3ae44d 3c3b20 aef76e", -0.12);
  fit("indra", 64, 1, 0.89, "8b4a35 914835 b3b3ea e24653 2f4a9d a072ee 723ae4 20363c 6e90f7", -0.08);
  fit("harlow", 65, 0.99, 1.01, "673c35 49302e e9eab3 46e2d8 a98d32 beee72 a8e43a 3c2620 f7d76e", -0.04);
  fit("lark", 62, 1.11, 0.91, "b36b4b 2b2037 eacbb3 46e27c 6e2f21 eed572 3ac5e4 3c202a f7876e", 0);
  fit("rin", 60, 1.13, 1.03, "ab6b4e 772775 eab3da c3e246 7a2477 ee729d 3ae43f 2d203c f76ef3", 0.04);
  fit("peaches", 53, 1.11, 0.93, "f8bc89 5b2b20 ead8b3 46e2a4 865028 e7ee72 3a9ae4 3c2023 f7a96e", 0.08);
  fit("glen", 69, 0.96, 1.05, "dc9262 f0d8ab b3eacb 7c46e2 2b913e 72eed5 3a9ae4 2a3c20 6ef787", 0.12);
  fit("odo", 72, 1.33, 0.95, "c58c7c 773827 eacdb3 46e282 9d472f eed972 94e43a 3c2029 f78b6e", -0.12);
  fit("zinnia", 61, 0.96, 1.07, "8b4a35 914835 b3ead8 a146e2 32a964 72e9ee 3a72e4 243c20 6ef7a7", -0.08);
  fit("jettie", 70, 1.3, 0.97, "f8bc89 49302e ead8b3 46e2a1 6e4121 e9ee72 3ae4e1 3c2024 f7a76e", -0.04);
  fit("kara", 65, 1.39, 1.09, "dc9262 2b2037 b3ceea e2469e 24637a 7281ee e43a56 203c34 6ed3f7", 0);
  fit("kirra", 57, 1.03, 0.99, "ffcf9b e298ca eab3e5 e2e246 762886 ee72b6 a0e43a 28203c e06ef7", 0.04);
  fit("tobin", 71, 1.01, 0.89, "8b4a35 5b3220 eae0b3 46e2b8 91652b d7ee72 453ae4 3c2120 f7bc6e", 0.08);
  fit("kody", 68, 1.14, 1.01, "673c35 f0d8ab b3e4ea e246df 2f9d8d 72b4ee e4753a 203c28 6ef7e3", 0.12);
  fit("orla", 66, 1.16, 0.91, "9f7cc5 4e2777 dbb3ea e2ab46 6c32a9 ee72e1 3ce43a 20223c b06ef7", -0.12);
  fit("basil", 59, 0.96, 1.03, "f2ab73 914835 b6eab3 465be2 386e21 72ee99 3ae46a 383c20 97f76e", -0.08);
  fit("cato", 62, 0.96, 0.93, "f8bc89 49302e ead5b3 46e299 7a4424 eeec72 e4dc3a 3c2025 f7a06e", -0.04);
  fit("garth", 65, 1.36, 1.05, "dc9262 2b2037 ead1b3 46e28f 864428 eee372 e4d03a 3c2027 f7976e", 0);
  fit("neve", 54, 0.97, 0.95, "ffcf9b 98c5e2 b3e2ea e246d8 2b9187 72aeee e43a4b 203c2a 6ef7ea", 0.04);
  fit("dirk", 76, 1.33, 1.07, "c5997c 774727 ead7b3 46e29e 9d5b2f ecee72 3aa0e4 3c2024 f7a56e", 0.08);
  fit("enid", 71, 1.42, 0.97, "f8bc89 f0d8ab b3cbea e24697 3283a9 727bee e4703a 203c35 6eccf7", 0.12);
  fit("bijou", 63, 1.05, 1.09, "dc9262 1c4534 eab3cf a1e246 6e215b ee7283 e48f3a 33203c f76ed5", -0.12);
  fit("romi", 64, 1.04, 0.99, "ffcf9b 914835 eaccb3 46e27f 7a3524 eed772 97e43a 3c202a f7896e", -0.08);
  fit("kian", 61, 1.17, 0.89, "8b4a35 49302e b3e6ea df46e2 288674 72b8ee 453ae4 203c27 6ef7de", -0.04);
  fit("dax", 59, 0.96, 1.01, "673c35 2b2037 b3bcea e2466d 2b5691 8b72ee e4533a 203b3c 6ea7f7", 0);
  fit("yara", 65, 0.96, 0.91, "b36b4b 98cde2 b3e7ea dd46e2 2f9d87 72baee e43aa6 203c27 6ef7dc", 0.04);
  fit("anki", 68, 0.96, 1.03, "f2ab73 205b41 b3e6ea df46e2 32a993 72b8ee e43aa3 203c27 6ef7de", 0.08);
  fit("bora", 71, 1.38, 0.93, "c58f7c 773c27 eacfb3 46e289 6e3521 eedf72 3a61e4 3c2028 f7926e", 0.12);
  fit("meli", 60, 1, 1.05, "dc9262 45421c b3bcea e2466a 24477a 8d72ee d3e43a 203a3c 6ea5f7", -0.12);
  fit("hoban", 69, 1.36, 0.95, "b36b4b 914835 b7eab3 465de2 468628 72ee97 e43ac5 383c20 99f76e", -0.08);
  fit("dara", 64, 1.44, 1.07, "f2ab73 49302e ead0b3 46e28c 91482b eee172 e4cd3a 3c2027 f7956e", -0.04);
  fit("mira", 56, 1.08, 0.97, "f8bc89 2b2037 eab3b3 53e246 9d2f4a eea072 e4723a 3c2036 f76e90", 0);
  fit("tao", 70, 1.07, 1.09, "dc9262 e2c498 eac7b3 46e272 a94032 eecd72 e4b13a 3c202c f77e6e", 0.04);
  fit("rigel", 67, 0.96, 0.99, "ffcf9b 205b39 b3eae6 cb46e2 216e56 72c9ee e43a70 203c24 6ef7cc", 0.08);
  fit("nessa", 65, 0.97, 0.89, "9f7cc5 4e2777 dbb3ea e2ab46 4e247a ee72e1 92e43a 20223c b06ef7", 0.12);
  fit("koji", 58, 0.96, 1.01, "673c35 1c3c45 eabbb3 46e24e 862833 eeb072 3ae4d0 3c2032 f76e7e", -0.12);
  fit("blythe", 61, 0.96, 0.91, "b36b4b 914835 b3ceea e2469e 2b7691 7281ee 923ae4 203c34 6ed3f7", -0.08);
  fit("bram", 64, 1.41, 1.03, "efd1a0 275477 b3c5ea e24684 2f6d9d 7872ee ae3ae4 203c38 6ebcf7", -0.04);
  fit("mara", 66, 1.03, 0.93, "f8bc89 2b2037 eab3c3 7fe246 a93272 ee7d72 e4b43a 39203c f76eb7", 0);
  fit("tycho", 75, 1.38, 1.05, "673c35 a198e2 b3b9ea e24662 213c6e 9372ee e45e3a 20393c 6e9ef7", 0.04);
  fit("ursa", 70, 1.47, 0.95, "ab6b4e 272c77 bdb3ea e25546 242a7a b672ee e48f3a 20313c 6e77f7", 0.08);
  fit("sonnet", 62, 1.11, 1.07, "f2ab73 f0d8ab e0b3ea e2b846 5d2886 ee72d7 cde43a 21203c bc6ef7", 0.12);
  fit("niles", 63, 0.96, 0.97, "f8bc89 1d1c45 eae6b3 46e2cb 91712b c9ee72 593ae4 3c2420 f7cc6e", -0.12);
  fit("kit", 60, 0.98, 1.09, "7cc5b4 277765 b3e9ea d846e2 2f9d83 72beee e4673a 203c26 6ef7d7", -0.08);
  fit("rhoda", 58, 1, 0.99, "ffcf9b 49302e d8b3ea e2a446 6632a9 ee72e7 45e43a 20233c a96ef7", -0.04);
  fit("nico", 64, 0.97, 0.89, "8b4a35 2b2037 ead6b3 46e29c 6e3e21 eeee72 e4de3a 3c2025 f7a26e", 0);
  fit("mae", 67, 0.97, 1.01, "673c35 c7e298 e2eab3 46dae2 7a7024 b0ee72 94e43a 3c2920 f7e76e", 0.04);
  fit("castor", 70, 1.44, 0.91, "b36b4b 5b3520 eae2b3 46e2c0 866228 d1ee72 c2e43a 3c2220 f7c36e", 0.08);
  fit("elara", 59, 1.05, 1.03, "f2ab73 f0d8ab b3eae1 bb46e2 2b9167 72d5ee e43a81 203c21 6ef7be", 0.12);
  fit("marlo", 68, 1.41, 0.93, "8b4a35 1c2045 eae0b3 46e2b8 9d6d2f d7ee72 3a83e4 3c2120 f7bc6e", -0.12);
  fit("vera", 63, 1.5, 1.05, "673c35 914835 eab3b6 5be246 a93256 ee9972 3ae4b1 3c2038 f76e97", -0.08);
  fit("zoya", 68, 0.96, 0.95, "b36b4b 49302e eab3e4 dfe246 62216e ee72b4 e44b3a 28203c e36ef7", -0.04);
  fit("vale", 69, 0.96, 1.07, "f2ab73 2b2037 b9b3ea e24846 24317a ac72ee e43ad3 20333c 6e82f7", 0);
  fit("raff", 66, 1.01, 0.97, "efd1a0 775427 eae0b3 46e2b8 865d28 d7ee72 59e43a 3c2120 f7bc6e", 0.04);
  fit("sabine", 64, 1.02, 1.09, "dc9262 5b2028 eac7b3 46e272 91372b eecd72 3ae4ae 3c202c f77e6e", 0.08);
  fit("dune", 57, 1, 0.99, "ffcf9b f0d8ab ead8b3 46e2a1 9d5d2f e9ee72 3ae4e1 3c2024 f7a76e", 0.12);
  fit("selma", 60, 1, 0.89, "8b4a35 41451c b4b3ea e24650 324ea9 a272ee e4723a 20363c 6e8ef7", -0.12);
  fit("wilbur", 63, 1.46, 1.01, "efd1a0 772727 eac1b3 46e260 6e2121 eebe72 3a8fe4 3c202f f76e6e", -0.08);
  fit("flor", 65, 1.08, 0.91, "b36b4b 49302e b3ead1 8f46e2 247a3e 72eee3 e43a5c 273c20 6ef797", -0.04);
  fit("bjorn", 74, 1.44, 1.03, "da9754 275f77 b3ccea e24699 286986 727dee e4c23a 203c35 6ecef7", 0);
  fit("naima", 69, 1.28, 0.93, "8b4a35 98c0e2 b3deea e246cd 2b918e 72a6ee 3a86e4 203c2c 6ef7f3", 0.04);
  fit("fern", 61, 0.96, 1.05, "673c35 205b26 b3ead4 9746e2 2f9d55 72eee9 3ae4d9 263c20 6ef79e", 0.08);
  fit("faris", 62, 0.96, 0.95, "b36b4b f0d8ab eae9b3 46e2d2 a98932 c2ee72 aee43a 3c2520 f7d36e", 0.12);
  fit("fjord", 59, 1.03, 1.07, "c5917c 773e27 ead0b3 46e28c 6e3721 eee172 3ab4e4 3c2027 f7956e", -0.12);
  fit("yasmin", 70, 1.05, 0.97, "f8bc89 914835 eab3b9 62e246 7a2442 ee9372 3ae4a8 3c2039 f76e9e", -0.08);
  fit("mikko", 63, 1.03, 1.09, "dc9262 49302e b3ceea e2469e 286d86 7281ee e4673a 203c34 6ed3f7", -0.04);
  fit("dagny", 66, 1.02, 0.99, "ffcf9b 2b2037 bdb3ea e25546 2b3291 b672ee e43ac5 20313c 6e77f7", 0);
  fit("gunnar", 69, 1.49, 0.89, "8b4a35 e2e298 eaddb3 46e2b1 9d682f ddee72 61e43a 3c2021 f7b56e", 0.04);
  fit("anise", 58, 1.11, 1.01, "673c35 205b41 b3e6ea df46e2 32a993 72b8ee 453ae4 203c27 6ef7de", 0.08);
  fit("otis", 67, 1.27, 0.91, "dc9262 f0d8ab b3eac5 6a46e2 216e26 72eec7 a63ae4 2d3c20 6ef777", 0.12);
  fit("inga", 62, 1.31, 1.03, "7cbcc5 276d77 b3d5ea e246b3 246e7a 7291ee e43a6d 203c30 6ee5f7", -0.12);
  fit("ada", 67, 0.96, 0.93, "da9754 275f77 b3ccea e24699 286986 727dee e43a50 203c35 6ecef7", -0.08);
  fit("linn", 68, 0.96, 1.05, "673c35 49302e eab3c1 7ae246 912b5e ee8172 3ae4e4 3a203c f76eb3", -0.04);
  fit("ash", 65, 1.06, 0.95, "7cb2c5 276277 b3ceea e2469e 2f809d 7281ee e4bc3a 203c34 6ed3f7", 0);
  fit("ivy", 63, 1.08, 1.07, "f2ab73 98e2cd b3eace 8446e2 32a94e 72eedb e43a67 293c20 6ef78e", 0.04);
  fit("puck", 56, 1.05, 0.97, "da9754 774627 ead6b3 46e29c 6e3e21 eeee72 e4de3a 3c2025 f7a26e", 0.08);
  fit("leif", 59, 1.05, 1.09, "dc9262 f0d8ab b3e8ea da46e2 247a67 72bcee 3aa6e4 203c27 6ef7da", 0.12);
  fit("hazel", 75, 1.52, 0.99, "ffcf9b 1c2245 eadeb3 46e2b3 865a28 dbee72 d0e43a 3c2021 f7b76e", -0.12);
  fit("mallow", 64, 0.96, 0.89, "8b4a35 914835 e4b3ea e2c546 6e2b91 ee72cd 75e43a 23203c c76ef7", -0.08);
  fit("dorian", 73, 1.27, 1.01, "f8bc89 49302e b3b4ea e24655 2f4c9d 9d72ee e4b73a 20373c 6e92f7", -0.04);
  fit("elowen", 68, 1.34, 0.91, "dc9262 2b2037 c6eab3 4689e2 79a932 72ee74 7e3ae4 3c3820 c0f76e", 0);
  fit("otto", 60, 0.97, 1.03, "ffcf9b dae298 eae2b3 46e2c0 6e5021 d1ee72 50e43a 3c2220 f7c36e", 0.04);
  fit("keir", 61, 0.96, 0.93, "8b4a35 5b3720 eae4b3 46e2c5 7a5c24 cdee72 4be43a 3c2320 f7c76e", 0.08);
  fit("penn", 58, 1.09, 1.05, "673c35 f0d8ab e2b3ea e2be46 602886 ee72d3 e43a53 22203c c06ef7", 0.12);
  fit("eris", 69, 1.1, 0.95, "b36b4b 1c3b45 eabcb3 46e250 912b36 eeb272 3ae489 3c2032 f76e7b", -0.12);
  fit("dex", 62, 1.08, 1.07, "f2ab73 914835 b3dcea e246c8 2f9d9d 72a2ee e43a83 203c2d 6ef7f7", -0.08);
  fit("wren", 65, 1.08, 0.97, "bb6740 774327 ead4b3 46e297 a95c32 eee972 3ae4d6 3c2026 f79e6e", -0.04);
  fit("ludo", 68, 1.3, 1.09, "dc9262 2b2037 eae2b3 46e2c0 6e5021 d1ee72 4d3ae4 3c2220 f7c36e", 0);
  fit("page", 57, 0.96, 0.99, "ffcf9b e298c8 eab3e3 dde246 6e247a ee72b2 3ae478 29203c e56ef7", 0.04);
  fit("koa", 66, 1.28, 0.89, "efd1a0 27776a b3e5ea e246e2 288676 72b6ee e4723a 203c28 6ef7e0", 0.08);
  fit("beryl", 74, 1.36, 1.01, "f8bc89 f0d8ab eabcb3 46e253 912b34 eeb472 e48f3a 3c2032 f76e79", 0.12);
  fit("nerio", 66, 1, 0.91, "7cc57e 277729 b3eac3 6546e2 2f9d33 72eec2 3ae4a3 2e3c20 6ef772", -0.12);
  fit("sable", 67, 0.99, 1.03, "ffcf9b 914835 eab3c6 89e246 a93279 ee7472 e43a3c 38203c f76ec0", -0.08);
  fit("vico", 64, 1.11, 0.93, "efd1a0 274f77 b3c1ea e2467a 21476e 8172ee e48f3a 203c3a 6eb2f7", -0.04);
  fit("voss", 62, 1.13, 1.05, "673c35 2b2037 ead8b3 46e2a1 7a4824 e9ee72 3a9de4 3c2024 f7a76e", 0);
  fit("polly", 55, 1.11, 0.95, "b36b4b e2989a eab3c2 7ce246 862858 ee7f72 3ae48c 3a203c f76eb5", 0.04);
  fit("calder", 58, 0.96, 1.07, "f2ab73 205b58 b3d1ea e246a9 2b7d91 7289ee 863ae4 203c32 6edcf7", 0.08);
  fit("ugo", 74, 1.33, 0.97, "f8bc89 f0d8ab eae2b3 46e2c0 9d732f d1ee72 50e43a 3c2220 f7c36e", 0.12);
  fit("mimi", 63, 0.96, 1.09, "bb6740 5e2777 e6b3ea e2cb46 8332a9 ee72c9 e43a45 24203c cc6ef7", -0.12);
  fit("mace", 72, 1.3, 0.99, "b36b4b 914835 eac9b3 46e277 6e2c21 eed172 3ae4b4 3c202b f7826e", -0.08);
  fit("mila", 67, 1.39, 0.89, "f2ab73 49302e b3eae2 c046e2 247a59 72d1ee e43ac5 203c22 6ef7c3", -0.04);
  fit("chai", 59, 1.03, 1.01, "f8bc89 2b2037 ead1b3 46e28f 864428 eee372 3ae4cd 3c2027 f7976e", 0);
  fit("lua", 60, 1.01, 0.91, "dc9262 989ee2 b3c5ea e24684 2b6591 7872ee e4d93a 203c38 6ebcf7", 0.04);
  fit("pike", 70, 1.14, 1.03, "7cb9c5 276a77 b3d3ea e246ae 2f8b9d 728dee e4ab3a 203c31 6ee0f7", 0.08);
  fit("tora", 68, 1.16, 0.93, "c5927c 773f27 ead1b3 46e28f a95632 eee372 3a5ce4 3c2027 f7976e", 0.12);
  fit("amos", 61, 0.96, 1.05, "673c35 1e1c45 eae8b3 46e2d0 6e5821 c5ee72 b1e43a 3c2520 f7d06e", -0.12);
  fit("vida", 64, 0.96, 0.95, "b36b4b 914835 b3e2ea e246d8 247a71 72aeee 3a92e4 203c2a 6ef7ea", -0.08);
  fit("umber", 67, 1.36, 1.07, "7cc57e 277729 b3eac3 6546e2 28862b 72eec2 3ae4a3 2e3c20 6ef772", -0.04);
  fit("nila", 56, 0.97, 0.97, "f8bc89 2b2037 eab3c6 87e246 912b67 ee7672 3ae481 38203c f76ebe", 0);
  fit("flint", 65, 1.33, 1.09, "c58b7c 773727 eaccb3 46e27f 9d452f eed772 3ac2e4 3c202a f7896e", 0.04);
  fit("marta", 73, 1.42, 0.99, "b36b4b 20335b bcb3ea e25346 323ca9 b472ee e4d63a 20323c 6e79f7", 0.08);
  fit("saffron", 65, 1.05, 0.89, "f2ab73 f0d8ab eae2b3 46e2c0 6e5021 d1ee72 50e43a 3c2220 f7c36e", 0.12);
  fit("noor", 66, 1.04, 1.01, "f8bc89 1c4544 eab3b9 62e246 7a2442 ee9372 e4d33a 3c2039 f76e9e", -0.12);
  fit("clove", 63, 1.17, 0.91, "efd1a0 775227 eadeb3 46e2b3 865a28 dbee72 5ee43a 3c2021 f7b76e", -0.08);
  fit("zest", 61, 0.96, 1.03, "c5b77c 776727 e7eab3 46e2dd 917d2b baee72 3aa6e4 3c2720 f7dc6e", -0.04);
  fit("pippa", 54, 0.96, 0.93, "8b4a35 2b2037 eacfb3 46e287 9d4a2f eedd72 3ae4c5 3c2028 f7906e", 0);
  fit("benoit", 70, 0.96, 1.05, "673c35 98b2e2 b3d3ea e246ae 3295a9 728dee e43a67 203c31 6ee0f7", 0.04);
  fit("wes", 73, 1.38, 0.95, "efd1a0 774727 ead7b3 46e29e 6e4021 ecee72 3a4be4 3c2024 f7a56e", 0.08);
  fit("berry", 62, 1, 1.07, "f2ab73 f0d8ab eab3c8 8fe246 7a245a ee7274 3ae4cd 37203c f76ec5", 0.12);
  fit("osric", 71, 1.36, 0.97, "8b4a35 451c1f b3eae2 be46e2 288660 72d3ee e44b3a 203c22 6ef7c0", -0.12);
  fit("olive", 66, 1.44, 1.09, "673c35 914835 daeab3 46c3e2 8e912b 9dee72 7be43a 3c2d20 f3f76e", -0.08);
  fit("wisteria", 58, 1.08, 0.99, "b36b4b 49302e e0b3ea e2b846 6d2f9d ee72d7 e43aca 21203c bc6ef7", -0.04);
  fit("vulcan", 59, 1.07, 0.89, "f2ab73 2b2037 cfb3ea e28746 5032a9 dd72ee c83ae4 20283c 906ef7", 0);
  fit("kiko", 69, 0.96, 1.01, "7cc5bc 27776d b3e3ea e246dd 216e64 72b2ee e43a50 203c29 6ef7e5", 0.04);
  fit("nell", 67, 0.97, 0.91, "83c57c 2f7727 b3eabc 5046e2 2d7a24 72eeb2 d33ae4 323c20 7bf76e", 0.08);
  fit("pepin", 60, 0.96, 1.03, "ffcf9b f0d8ab eae8b3 46e2d0 866b28 c5ee72 3a6ae4 3c2520 f7d06e", 0.12);
  fit("soren", 63, 0.96, 0.93, "8b4a35 26451c d8b3ea e2a146 562b91 ee72e9 e43a72 20243c a76ef7", -0.12);
  fit("linus", 66, 1.41, 1.05, "7ca3c5 275277 b3c3ea e2467f 2f6a9d 7d72ee b43ae4 203c39 6eb7f7", -0.08);
  fit("cleo", 55, 1.03, 0.95, "c27cc5 732777 eab3df d0e246 a332a9 ee72a8 e45c3a 2b203c f06ef7", -0.04);
  fit("hugo", 77, 1.38, 1.07, "ffcf9b 2b2037 ead8b3 46e2a4 6e4221 e7ee72 3ae4e4 3c2023 f7a96e", 0);
  fit("bina", 72, 1.47, 0.97, "7c9dc5 274b77 b3beea e24672 244b7a 8772ee e44d3a 203c3c 6eacf7", 0.04);
  fit("nori", 64, 1.11, 1.09, "673c35 205b42 b3e5ea e246e2 288676 72b6ee e43aa0 203c28 6ef7e0", 0.08);
  fit("raul", 65, 0.96, 0.99, "b36b4b f0d8ab b3d8ea e246be 2b8b91 7299ee e49a3a 203c2e 6eeef7", 0.12);
  fit("rumi", 62, 0.98, 0.89, "f2ab73 1f451c e1b3ea e2bb46 6f2f9d ee72d5 3ae448 21203c be6ef7", -0.12);
  fit("giza", 60, 1, 1.01, "c5a97c 775827 eae2b3 46e2c0 a97b32 d1ee72 4d3ae4 3c2220 f7c36e", -0.08);
  fit("pollen", 53, 0.97, 0.91, "c5b27c 776227 eae9b3 46e2d2 6e5921 c2ee72 aee43a 3c2520 f7d36e", -0.04);
  fit("yves", 69, 0.97, 1.03, "7cb1c5 276177 b3cdea e2469c 24627a 727fee 3a50e4 203c34 6ed0f7", 0);
  fit("petra", 72, 1.44, 0.93, "8b4a35 e2df98 eadbb3 46e2ab 865528 e1ee72 d9e43a 3c2022 f7b06e", 0.04);
  fit("dove", 61, 1.05, 1.05, "7c97c5 274477 b3baea e24665 2b5191 9172ee e4a63a 20393c 6ea0f7", 0.08);
  fit("ronan", 70, 1.41, 0.95, "da9754 276a77 b3d3ea e246ae 2f8b9d 728dee e4563a 203c31 6ee0f7", 0.12);
  fit("anka", 65, 1.5, 1.07, "c5b27c 776227 eae9b3 46e2d2 a98932 c2ee72 3a67e4 3c2520 f7d36e", -0.12);
  fit("marlis", 57, 0.96, 0.97, "8b4a35 914835 b3cdea e2469c 21586e 727fee 943ae4 203c34 6ed0f7", -0.08);
  fit("felix", 71, 0.96, 1.09, "673c35 49302e eae4b3 46e2c5 7a5c24 cdee72 4be43a 3c2320 f7c76e", -0.04);
  fit("zeph", 68, 1.01, 0.99, "b36b4b 2b2037 b3eaea d546e2 28866e 72c0ee 3a3ae4 203c26 6ef7d5", 0);
  fit("ari", 66, 1.02, 0.89, "b27cc5 622777 e9b3ea e2d246 762b91 ee72c2 b1e43a 25203c d36ef7", 0.04);
  fit("bindi", 59, 1, 1.01, "f8bc89 5b3d20 eaeab3 46e2d5 9d822f c0ee72 3aaee4 3c2620 f7d56e", 0.08);
  fit("lawson", 62, 1, 0.91, "dc9262 f0d8ab b3e6ea df46e2 32a993 72b8ee e43aa3 203c27 6ef7de", 0.12);
  fit("shelby", 65, 1.46, 1.03, "c5937c 774027 ead2b3 46e291 6e3921 eee572 3a59e4 3c2027 f7996e", -0.12);
  fit("thalia", 54, 1.08, 0.93, "c57ca3 772752 eab3c3 7fe246 7a2452 ee7d72 3ae4de 39203c f76eb7", -0.08);
  fit("tess", 57, 0.94, 0.98, "b4704c 25454b 378885 e7ca43 345545 ffdf67 cd5f43 341f32 fff47a", -0.22);
}
function secondHead(head, surface, flow, eyes, style, small, themed) {
  const { id, hair, light, skin, coat, trim, accent, scarf, leather } = style;
  const gold = 15317094, ivory = 16773068, black = 1840935, k2 = small ? 12 : 20;
  const ball = (...args) => W(head, ...args);
  const lock = (color, points, r2, a2 = 0.54, turn = 0) => Y(head, color, points, r2, a2, turn);
  const crest = (color, x2, y2, z2, r2, h2, d2) => W(head, color, x2, y2, z2, r2, h2, d2, 1);
  const stem = (col, p2, r2) => G(head, col, p2, r2, small ? 7 : 13);
  function cap(color, r2 = 0.53) {
    ball(color, 0, 0.112, -0.155, r2, 0.49, 0.449, k2);
    ball(color, 0, 0.335, -0.043, r2 * 0.948, 0.28, 0.492, k2);
  }
  function fringe(color, highlight, cut = 0.1) {
    for (let j2 = -2; j2 <= 2; j2++) {
      let t2 = j2 * 0.174, u2 = t2 + 0.111, tip = t2 - 0.098, depth = 0.505 - 0.915 * t2 * t2;
      lock(j2 === -2 ? highlight : color, [[u2, 0.52, -0.01], [t2 + 0.057, 0.404, depth - 0.113], [t2, 0.26, depth], [tip, cut + 0.05 * Math.cos(j2 * 2), depth + 0.016]], 0.145, 0.52, 0.41 * t2);
    }
    for (const side of q) lock(color, [[0.29 * side, 0.445, 0.183], [0.44 * side, 0.199, 0.287], [0.452 * side, -0.092, 0.219], [0.407 * side, -0.349, 0.186]], 0.113, 0.78);
  }
  function leaf(parent, color, start, tip, width) {
    const mid = start.map((v2, i2) => (v2 + tip[i2]) * 0.5 + (i2 === 1 ? 0.053 : i2 === 2 ? 0.049 : 0));
    Y(parent, color, [start, mid, tip], width, 0.42, 0.3);
    tt(parent, gold, start, mid, 0.011, 6e-3);
  }
  const profile = ce[id]?.atlas;
  if (profile) {
    let plume = function(x2, y2, z2, dx, dy, dz, color, w2 = 0.12) {
      leaf(head, color, [x2, y2, z2], [x2 + dx, y2 + dy, z2 + dz], w2);
    };
    const { head: type, idx } = profile, variant = Math.floor(idx / 10) + idx % 10;
    const is = (words) => words.split(" ").includes(type), side = variant % 2 ? 1 : -1;
    const fur = is("bear fox cat marten hare badger boar owl wool ram walrus squirrel otter mouse seal rat bat");
    const fins = is("shark fin koi squid coral crab");
    const hard = is("helmet helm golem statue mask clock scorpion beetle");
    const birds = is("dove bird puffin");
    const bugs = is("mantis moth bee");
    const leafy = is("blossom bud flower lotus tree mushroom vine");
    const hood = is("hood veil witch wrap");
    const flat = themed && !fur && !fins && !birds && !bugs;
    const base = hard || hood || type === "cap" ? coat : hair;
    cap(base, hard || hood ? 0.555 : 0.526);
    const spray = (x2, y2, z2, col, n2, r2) => {
      for (let i2 = 0; i2 < n2; i2++) {
        const a2 = i2 * B / n2, petal = ball(col, x2 + Math.sin(a2) * r2, y2 + Math.cos(a2) * r2, z2, 0.066, r2, 0.048, 9);
        petal.rotation.z = -a2;
      }
      X(head, gold, x2, y2, z2 + 0.042, 0.081);
    };
    const ear = (s2, high, wide, sharp) => {
      const e2 = H(head, s2 * 0.364, 0.342, 2e-3);
      e2.rotation.z = -s2 * 0.42;
      if (sharp) {
        for (const j2 of [0, 1]) Y(e2, j2 ? scarf : hair, [[0, 0, j2 * 0.08], [0.023 * s2, high * 0.48, 0.038 + j2 * 0.064], [s2 * 0.036, high * (j2 ? 0.81 : 1), j2 * 0.075]], wide * (j2 ? 0.56 : 1), 0.54);
      } else {
        W(e2, hair, 0, high / 2, 0, wide, high / 2, 0.123);
        W(e2, scarf, 0, high / 2, 0.048, wide * 0.76, high * 0.366, 0.094);
      }
      et(e2, gold, 0, 0.08, 0, 0.12, 0.017);
    };
    if (fur) {
      for (const s2 of q) {
        if (type === "ram") {
          const pts = [];
          for (let j2 = 0; j2 < 14; j2++) {
            const a2 = j2 * 0.398, r2 = 0.295 - j2 * 0.012;
            pts.push([s2 * (0.404 + Math.sin(a2) * r2), 0.23 + Math.cos(a2) * r2, 0.022 + j2 * 0.016]);
            if (j2 % 3 === 1) ball(gold, ...pts[j2], 0.094);
          }
          stem(ivory, pts, 0.082);
        } else if (!is("seal walrus owl")) ear(s2, type === "hare" ? 0.69 : type === "bat" ? 0.541 : 0.384, is("rat bear mouse") ? 0.19 : 0.149, is("cat fox marten bat"));
        if (is("owl wool ram")) for (let j2 = 0; j2 < 4; j2++) ball(hair, s2 * j2 * 0.118, 0.471 - j2 * j2 * 9e-3, 0.266, 0.157, 0.16, 0.173, 10);
        if (is("owl fox badger cat")) for (let j2 = 0; j2 < 3; j2++) plume(s2 * 0.332, 0.144 - j2 * 0.113, 0.213, s2 * (0.31 - j2 * 0.033), 0.176 - j2 * 0.161, 0.04, j2 === 2 ? light : hair);
        if (type !== "owl") ball(light, s2 * 0.083, -0.191, 0.424, 0.146, 0.111, 0.084);
        if (is("boar walrus")) lock(ivory, [[s2 * 0.102, -0.182, 0.475], [s2 * 0.15, -0.247, 0.518], [s2 * 0.18, type === "boar" ? -0.107 : -0.402, 0.537]], 0.055, 0.91);
        if (is("seal otter walrus cat rat mouse")) for (let j2 = 0; j2 < 2; j2++) stem(leather, [[s2 * 0.11, -0.19, 0.508], [s2 * 0.229, -0.21, 0.48], [s2 * 0.364, -0.24 + 0.06 * j2, 0.391]], 8e-3);
        if (type === "squirrel") plume(s2 * 0.14, 0.366, 0.051, s2 * 0.198, 0.53, -0.3, hair, 0.23);
      }
      if (type === "owl") X(head, gold, 0, -0.156, 0.476, 0.101);
      else ball(type === "boar" ? scarf : black, 0, -0.149, 0.504, type === "boar" ? 0.122 : 0.073, 0.052, 0.048);
    } else if (fins || birds || bugs) {
      const crestColor = type === "shark" ? hair : coat;
      for (const s2 of q) {
        for (let j2 = 0; j2 < 3; j2++) plume(s2 * 0.363, 0.21 - j2 * 0.11, -0.038, s2 * (0.343 - 0.04 * j2), 0.38 - 0.24 * j2, -0.09, j2 === 1 ? scarf : crestColor, 0.153);
        if (bugs || type === "crab") {
          stem(leather, [[s2 * 0.21, 0.407, 0.184], [s2 * 0.277, 0.691, 0.219], [s2 * 0.43, 0.796, 0.22]], 0.036);
          ball(type === "crab" ? black : accent, s2 * 0.43, 0.8, 0.221, 0.074);
        }
        if (is("coral squid")) {
          for (let j2 = 0; j2 < 3; j2++) stem(j2 === 1 ? trim : scarf, [[s2 * 0.41, 0.12, -0.055], [s2 * (0.46 + 0.05 * j2), 0.38, -0.083 * j2], [s2 * (0.37 + 0.123 * j2), 0.68 + 0.18 * Math.sin(j2 * 3 + 1), 0.05 - j2 * 0.15]], 0.059);
        }
      }
      if (birds) lock(gold, [[0, -0.163, 0.363], [0, -0.159, 0.534], [0, -0.227, 0.662]], type === "puffin" ? 0.158 : 0.109, 0.72);
      else if (!bugs) plume(0, 0.386, 0.15, 0.03, 0.519, -0.549, crestColor, 0.241);
      for (let j2 = -1; j2 <= 1; j2++) X(head, j2 ? trim : accent, j2 * 0.123, 0.279 + 0.042 * Math.cos(j2 * 3), 0.448, 0.049);
    } else if (hard || hood || is("cap hat goggle")) {
      for (const s2 of q) {
        const e2 = H(head, s2 * 0.487, 0.041, 0.026);
        if (hard || type === "goggle") {
          W(e2, leather, 0, 0, 0, 0.125, 0.226, 0.21);
          W(e2, trim, s2 * 0.063, 0, 0, 0.081, 0.187, 0.168);
          X(e2, accent, s2 * 0.147, 0, 0, 0.06);
        } else lock(base, [[s2 * 0.348, 0.389, 0.146], [s2 * 0.477, 0.165, 0.2], [s2 * 0.44, -0.131, 0.151], [s2 * 0.456, -0.317, 0.082]], 0.142);
        stem(trim, [[0, 0.211, 0.492], [s2 * 0.239, 0.261, 0.394], [s2 * 0.391, 0.185, 0.323], [s2 * 0.494, 0.068, 0.182]], 0.034);
        if (!flat && is("scorpion beetle helmet helm")) plume(s2 * 0.336, 0.192, 0.081, s2 * 0.377, 0.539, -0.26, trim, 0.134);
      }
      if (type === "goggle" && !themed) {
        for (const s2 of q) {
          const lens = H(head, s2 * 0.187, 0.278, 0.401);
          lens.rotation.y = s2 * 0.39;
          lens.rotation.x = -0.4;
          W(lens, leather, 0, 0, 0, 0.187, 0.17, 0.085);
          W(lens, gold, 0, 0, 0.031, 0.174, 0.148, 0.081);
          W(lens, accent, 0, 0, 0.067, 0.143, 0.122, 0.058);
          W(lens, ivory, -0.051, 0.041, 0.119, 0.043, 0.024, 0.013);
        }
      } else if (!flat && is("cap hat witch")) {
        ball(leather, 0, 0.216, 0.355, type === "cap" ? 0.445 : 0.691, 0.051, type === "cap" ? 0.36 : 0.499);
        if (type !== "cap") Qe(head, coat, 0, 0.551, 0, type === "hat" ? 0.286 : 0.042, 0.417, 0.595);
        X(head, gold, 0, 0.399, 0.414, 0.098);
      } else {
        X(head, trim, 0, 0.293, 0.471, 0.11);
        X(head, scarf, 0, 0.296, 0.535, 0.073);
        if (hard && variant % 2) for (const s2 of q) U(head, leather, s2 * 0.087, -0.218, 0.411, 0.199, 0.179, 0.109, 0.046).rotation.z = s2 * 0.144;
      }
    } else {
      fringe(hair, light, 0.125 + variant % 4 * 0.022);
      for (const s2 of q) {
        ball(skin, s2 * 0.469, -0.095, 0.041, 0.097, 0.121, 0.083);
        ball(gold, s2 * 0.465, -0.172, 0.116, 0.037);
        if (is("braid bob pony ponytail twin waves curls beard")) {
          const n2 = type === "bob" ? 3 : type === "beard" ? 2 : 5;
          for (let i2 = 0; i2 < n2; i2++) {
            let y2 = 0.215 - i2 * 0.138, z2 = -0.056 - 0.085 * Math.sin(i2 * 0.8), x2 = s2 * (0.436 + 0.05 * Math.sin(i2 * 1.8));
            ball(hair, x2, y2, z2, 0.139, 0.162, 0.146, 11);
            if (i2 === n2 - 1) et(head, trim, x2, y2, z2, 0.137, 0.024);
          }
        }
        if (type === "beard") {
          lock(hair, [[s2 * 0.393, -0.099, 0.262], [s2 * 0.285, -0.27, 0.322], [s2 * 0.153, -0.355, 0.327], [s2 * 0.05, -0.46, 0.296]], 0.138);
          lock(light, [[0, -0.13, 0.435], [s2 * 0.14, -0.158, 0.47], [s2 * 0.301, -0.104, 0.396]], 0.059);
        }
        if (!flat && is("horn antler tree")) {
          stem(type === "tree" ? leather : ivory, [[s2 * 0.287, 0.338, 0.038], [s2 * 0.489, 0.496, -0.035], [s2 * 0.574, 0.832, 0.059]], 0.055);
          if (type !== "horn") stem(gold, [[s2 * 0.496, 0.548, 0.02], [s2 * 0.694, 0.612, 0.033], [s2 * 0.743, 0.711, 0.013]], 0.032);
        }
      }
      if (!flat) {
        if (type === "mushroom") {
          ball(ivory, 0, 0.429, 0, 0.67, 0.103, 0.619);
          ball(coat, 0, 0.481, 0, 0.674, 0.352, 0.624);
          for (let j2 = 0; j2 < 7; j2++) ball(ivory, 0.48 * Math.sin(j2 * B / 7), 0.682, 0.441 * Math.cos(j2 * B / 7), 0.104, 0.054, 0.095);
        } else if (is("bun knot twin pony ponytail")) {
          for (const s2 of type === "twin" ? q : [side]) {
            const x2 = s2 * (type === "twin" ? 0.445 : 0.19);
            ball(hair, x2, 0.512, -0.255, 0.253, 0.243, 0.253);
            et(head, gold, x2, 0.543, -0.255, 0.237, 0.026);
            if (is("pony ponytail")) lock(hair, [[x2, 0.579, -0.251], [s2 * 0.423, 0.351, -0.56], [s2 * 0.454, -0.104, -0.558]], 0.197);
          }
        } else if (type === "chef") {
          Qe(head, ivory, 0, 0.471, 0, 0.389, 0.489, 0.321);
          for (let j2 = -1; j2 <= 1; j2++) ball(ivory, j2 * 0.238, 0.717, 0, 0.255, 0.219, 0.312);
        } else if (is("hawk plume crest spike sweep")) for (let j2 = -2; j2 <= 2; j2++) plume(j2 * 0.095, 0.387, 0.239, j2 * 0.051 + 0.15 * side, 0.52 - 0.029 * j2 * j2, -0.539, j2 === 0 ? scarf : hair, 0.139);
        else if (type === "crown") for (let j2 = -2; j2 <= 2; j2++) plume(j2 * 0.151, 0.313, 0.394 - 0.029 * j2 * j2, j2 * 0.043, 0.389 - 0.026 * j2 * j2, -0.102, gold, 0.099);
      }
      if (leafy || type === "curls") for (let j2 = 0; j2 < (leafy ? 5 : 8); j2++) {
        const x2 = j2 * 0.109 - 0.401;
        if (!leafy) ball(hair, x2, 0.442 - x2 * x2, 0.331 - x2 * x2, 0.131, 0.141, 0.137, 10);
        else plume(side * (0.317 + 0.031 * j2), 0.13, 0.119, 0.275 * side * Math.sin(j2), 0.222 + 0.086 * j2, 0.081, coat, 0.112);
      }
      if (leafy || type === "braid") spray(0.392 * side, 0.22, 0.321, scarf, variant % 3 + 5, 0.117);
      else X(head, trim, 0.405 * side, 0.158, 0.32, 0.063);
    }
    return;
  }
  if (id === "arlo") {
    cap(hair, 0.56);
    ball(hair, 0, 0.31, 0, 0.57, 0.3, 0.493, k2);
    for (const s2 of q) {
      ball(leather, s2 * 0.509, 0.06, 0, 0.151, 0.234, 0.211);
      ball(trim, s2 * 0.546, 0.068, 0.023, 0.144, 0.177, 0.173);
      ball(hair, s2 * 0.61, 0.073, 0.013, 0.096, 0.116, 0.133);
      const dial = H(head, s2 * 0.194, 0.336, 0.405);
      dial.rotation.y = s2 * 0.37;
      dial.rotation.x = -0.25;
      W(dial, leather, 0, 0, 0, 0.204, 0.193, 0.075);
      W(dial, trim, 0, 0, 0.031, 0.185, 0.17, 0.08);
      W(dial, 1455686, 0, 0, 0.065, 0.142, 0.137, 0.077);
      W(dial, 8710399, -0.045, 0.048, 0.139, 0.048, 0.023, 9e-3);
      for (let i2 = 0; i2 < 4; i2++) ball(gold, s2 * (0.21 + 0.082 * i2), 0.51 - i2 * 0.041, 0.31 - i2 * 0.021, 0.029);
    }
    U(head, trim, 0, 0.319, 0.456, 0.137, 0.045, 0.069);
    for (let j2 = -2; j2 <= 2; j2++) crest(j2 % 2 ? light : hair, 0.098 * j2, 0.559, -0.057, 0.144, 0.146 - j2 * j2 * 0.013, 0.186);
    return;
  }
  if (id === "nera") {
    cap(hair, 0.56);
    for (let j2 = -3; j2 <= 3; j2++) crest(j2 % 2 ? light : hair, j2 * 0.13, 0.401 - 0.016 * j2 * j2, 0.326 - 0.022 * j2 * j2, 0.16, 0.224, 0.183);
    for (const s2 of q) {
      for (let j2 = 0; j2 < 3; j2++) crest(hair, s2 * 0.444, 0.189 - 0.17 * j2, -0.143, 0.183, 0.212, 0.27);
      const horn = [[0.3, 0.42, -0.12], [0.569, 0.56, -0.052], [0.732, 0.425, 0.053], [0.743, 0.227, 0.186], [0.63, 0.121, 0.291], [0.548, 0.23, 0.32], [0.571, 0.322, 0.357]];
      for (let j2 = 1; j2 < horn.length; j2++) {
        const at2 = (i2) => [s2 * horn[i2][0], ...horn[i2].slice(1)];
        tt(head, [leather, 4927824, 6373200, gold, 10839374, trim, ivory][j2], at2(j2 - 1), at2(j2), 0.173 - 0.022 * j2, 0.154 - 0.022 * j2);
        if (j2 < 6) ball(j2 === 3 ? gold : 7357782, ...at2(j2), 0.154 - 0.022 * j2);
      }
      X(head, accent, s2 * 0.456, -0.172, 0.23, 0.069);
    }
    return;
  }
  if (id === "lyra" || id === "wynn" || id === "tess") {
    cap(hair);
    fringe(hair, light, 0.13);
    for (const s2 of q) {
      if (id === "lyra") {
        for (let i2 = 0; i2 < 4; i2++) ball(i2 === 1 ? light : hair, s2 * (0.469 + 0.064 * Math.sin(i2)), 0.216 - i2 * 0.197, -0.123, 0.162 - i2 * 0.015, 0.196, 0.184);
        for (let j2 = 0; j2 < 3; j2++) leaf(head, j2 === 1 ? gold : accent, [s2 * 0.451, 0.255, 0.23], [s2 * (0.734 - 0.086 * j2), 0.408 + 0.117 * j2, 0.049], 0.077);
        X(head, trim, s2 * 0.48, -0.203, 0.25, 0.08);
      } else if (id === "wynn") {
        for (let j2 = 0; j2 < 4; j2++) lock(j2 % 2 ? light : hair, [[s2 * 0.31, 0.41, 0], [s2 * 0.48, 0.224 - j2 * 0.081, -0.01], [s2 * (0.68 - 0.06 * j2), 0.5 - j2 * 0.258, -0.42]], 0.141, 0.63);
        for (let j2 = 0; j2 < 2; j2++) leaf(head, j2 ? scarf : ivory, [s2 * 0.438, 0.117, 0.247], [s2 * (0.727 - j2 * 0.084), 0.408 + 0.23 * j2, -0.108], 0.088);
        X(head, gold, s2 * 0.445, 0.117, 0.255, 0.064);
      } else {
        ball(hair, s2 * 0.442, 0.338, -0.224, 0.24, 0.246, 0.234);
        ball(light, s2 * 0.475, 0.378, -0.131, 0.18, 0.18, 0.18);
        stem(leather, [[s2 * 0.15, 0.508, 0.054], [s2 * 0.18, 0.721, 0], [s2 * 0.367, 0.813, 0.154]], 0.019);
        ball(accent, s2 * 0.369, 0.81, 0.152, 0.083);
        ball(ivory, s2 * 0.35, 0.829, 0.223, 0.031);
        leaf(head, 8963678, [s2 * 0.429, 0.277, 0.277], [s2 * 0.625, 0.49, 0.186], 0.081);
      }
    }
    return;
  }
  if (id === "elio") {
    cap(hair);
    for (let j2 = -4; j2 <= 4; j2++) {
      const a2 = j2 * 0.308;
      lock(j2 % 3 ? hair : light, [[0.345 * Math.sin(a2), 0.23 + 0.15 * Math.cos(a2), -0.19], [0.48 * Math.sin(a2), 0.09 + 0.46 * Math.cos(a2), 0.097], [0.674 * Math.sin(a2 + 0.16), 0.128 + 0.635 * Math.cos(a2), -0.1]], 0.17, 0.74);
    }
    for (let j2 = -2; j2 <= 2; j2++) lock(j2 === 1 ? light : hair, [[0.162 * j2 - 0.1, 0.421, 0.103], [j2 * 0.153, 0.367, 0.393 - 0.032 * j2 * j2], [0.153 * j2 + 0.13, 0.136 + 0.042 * j2, 0.487 - 0.052 * j2 * j2]], 0.139, 0.52);
    for (const s2 of q) {
      stem(gold, [[0, 0.212, 0.527], [s2 * 0.291, 0.223, 0.411], [s2 * 0.511, 0.273, 0.18]], 0.021);
      X(head, trim, s2 * 0.479, -0.124, 0.213, 0.06);
    }
    X(head, accent, 0, 0.23, 0.546, 0.087);
    return;
  }
  if (id === "kest" || id === "zuri" || id === "paz") {
    const hare = id === "kest", bear = id === "paz";
    cap(bear ? skin : hair);
    if (!bear) fringe(hair, light, 0.134);
    for (const s2 of q) {
      if (bear) {
        ball(hair, s2 * 0.422, 0.433, -0.035, 0.211, 0.202, 0.158);
        ball(light, s2 * 0.429, 0.428, 0.059, 0.139, 0.131, 0.092);
        ball(skin, s2 * 0.253, 0.355, 0.133, 0.261, 0.226, 0.243);
        ball(hair, s2 * 0.497, 0.065, 0.07, 0.066, 0.156, 0.122);
        leaf(head, 8893777, [s2 * 0.35, 0.357, 0.386], [s2 * 0.618, 0.53, 0.24], 0.101);
      } else {
        const ear = H(head, 0.313 * s2, 0.368, -0.122);
        ear.rotation.z = -s2 * (hare ? 0.29 : 0.46);
        ear.rotation.x = hare ? -0.324 : -0.12;
        if (hare) {
          W(ear, hair, 0, 0.253, 0, 0.132, 0.398, 0.113);
          W(ear, 15110265, 0, 0.256, 0.041, 0.09, 0.321, 0.089);
          W(head, hair, s2 * 0.428, -0.145, 0.08, 0.128, 0.153, 0.179);
        } else {
          for (let j2 = 0; j2 < 2; j2++) Y(ear, j2 ? light : hair, [[0, -0.109, 0.097 * j2], [0, 0.162, 0.105 * j2], [0, j2 ? 0.362 : 0.49, 0.081 * j2]], j2 ? 0.106 : 0.185, 0.68);
          for (let j2 = 0; j2 < 2; j2++) lock(j2 ? hair : light, [[0.29 * s2, 0.391, 0.083], [s2 * 0.494, 0.084, 0.15 - j2 * 0.212], [s2 * 0.592, -0.276, 0.096 - j2 * 0.21]], 0.149, 0.55);
          X(head, gold, s2 * 0.54, 0.537, 4e-3, 0.058);
        }
      }
    }
    if (bear) ball(hair, 0, -0.15, 0.491, 0.059, 0.043, 0.029);
    return;
  }
  if (id === "coda") {
    cap(hair);
    for (let j2 = -3; j2 <= 3; j2++) for (let i2 = 0; i2 < 2; i2++) crest(j2 === 1 ? light : hair, j2 * 0.132, 0.398 + i2 * 0.137 - 0.012 * j2 * j2, 0.294 - i2 * 0.259 - j2 * j2 * 0.024, 0.176, 0.194, 0.177);
    stem(scarf, [[-0.485, 0.14, 0.191], [-0.307, 0.176, 0.402], [0, 0.172, 0.501], [0.307, 0.176, 0.402], [0.485, 0.14, 0.191]], 0.053);
    for (const s2 of q) {
      ball(leather, s2 * 0.521, 0.051, 0, 0.169, 0.225, 0.21);
      ball(trim, s2 * 0.589, 0.051, 0, 0.129, 0.187, 0.17);
      ball(scarf, s2 * 0.639, 0.051, 8e-3, 0.094, 0.142, 0.14);
      X(head, gold, s2 * 0.293, 0.181, 0.446, 0.053);
    }
    return;
  }
  if (id === "brin") {
    surface.visible = false;
    const brass = 11362356, sea = 1061962;
    ball(brass, 0, 0.061, -0.02, 0.637, 0.606, 0.606, k2);
    et(head, leather, 0, -0.341, 0, 0.429, 0.074);
    et(head, gold, 0, -0.318, 0, 0.459, 0.033);
    et(head, gold, 0, 0.496, 0, 0.422, 0.027);
    for (const side of q) {
      let tube = H(head, 0.558 * side, 0.04, -0.02);
      tube.rotation.y = side * 1.57;
      ball(7881521, 0.59 * side, 0.038, -0.02, 0.134, 0.224, 0.224);
      $e(tube, gold, 0, 0, 0.144, 0.179, 0.04);
      W(tube, sea, 0, 0, 0.159, 0.151, 0.151, 0.036);
      for (let j2 = -1; j2 <= 1; j2++) U(tube, brass, 0.063 * j2, 0, 0.2, 0.024, 0.266, 0.027);
      stem(brass, [[side * 0.31, 0.54, 0.03], [side * 0.237, 0.751, 0.033], [side * 0, 0.756, 0.033]], 0.047);
    }
    ball(sea, 0, 0.032, 0.448, 0.43, 0.436, 0.239, k2);
    $e(head, leather, 0, 0.032, 0.443, 0.445, 0.064, k2);
    $e(head, gold, 0, 0.032, 0.498, 0.425, 0.044, k2);
    $e(head, 2720390, 0, 0.032, 0.538, 0.375, 0.017, k2);
    for (let j2 = 0; j2 < 10; j2++) ball(ivory, 0.433 * Math.cos(j2 * B / 10), 0.032 + 0.433 * Math.sin(j2 * B / 10), 0.537, 0.021);
    for (let side of q) {
      const eye = H(head, side * 0.175, -0.05, 0.667);
      eyes.push(eye);
      eye.scale.x = 0.8;
      W(eye, 4640463, side * -0.061, 0.058, -0.039, 0.066, 0.141, 0.043);
      W(eye, 14811117, side * -0.061, 0.07, -0.011, 0.042, 0.109, 0.022);
    }
    stem(6593456, [[-0.305, 0.163, 0.605], [-0.219, 0.263, 0.611], [-0.141, 0.291, 0.61]], 0.025);
    ball(11987437, -0.321, 0.108, 0.605, 0.026);
    return;
  }
  if (id === "tor") {
    cap(hair, 0.565);
    for (let j2 = -3; j2 <= 3; j2++) {
      const x2 = j2 * 0.141;
      crest(j2 % 2 ? hair : light, x2, 0.438 - 0.85 * x2 * x2, 0.354 - x2 * x2, 0.164, 0.187, 0.138);
      crest(hair, x2, 0.555 - x2 * x2, 0.056, 0.2, 0.175, 0.223);
    }
    for (let side of q) {
      let horn = H(head, side * 0.473, 0.181, -0.019);
      horn.rotation.y = side * 0.48;
      const point = (u2) => [side * (0.163 - Math.cos(u2 * 5.4) * (0.31 - 0.194 * u2)), 0.051 + Math.sin(u2 * 5.4) * (0.32 - 0.106 * u2), -0.047 + 0.36 * u2];
      for (let j2 = 0; j2 < 15; j2++) {
        const a2 = j2 / 15, b2 = (j2 + 1) / 15;
        tt(horn, j2 === 8 || j2 === 9 ? gold : j2 % 3 === 0 ? 6767409 : 5321779, point(a2), point(b2), 0.154 - 0.117 * a2, 0.154 - 0.117 * b2, 9);
        if (j2 > 1 && j2 < 13 && j2 % 2 === 0) tt(horn, 11103545, point(a2), point(a2 + 0.012), 0.161 - 0.117 * a2, 0.161 - 0.117 * a2);
      }
      for (let j2 = 0; j2 < 3; j2++) crest(hair, side * (0.38 - 0.124 * j2), -0.229 - 0.088 * j2, 0.224 + 0.06 * j2, 0.133, 0.137, 0.121);
    }
    crest(light, 0, -0.36, 0.396, 0.124, 0.176, 0.117);
    return;
  }
  if (id === "senn") {
    cap(hair);
    for (let side of q) {
      ball(hair, 0.45 * side, -0.03, -0.122, 0.152, 0.365, 0.331);
      lock(hair, [[side * 0.27, 0.434, 0.295], [side * 0.449, 0.178, 0.271], [side * 0.422, -0.36, 0.292]], 0.147, 0.68);
      X(head, accent, 0.499 * side, -0.296, 0.17, 0.056);
    }
    for (let j2 = -1; j2 <= 1; j2++) {
      const y2 = 0.526 + j2 * 0.089;
      lock(j2 === 1 ? light : hair, [[0.34, y2, 0.046], [0.047, y2 - 0.1, 0.369], [-0.29, y2 - 0.298, 0.405], [-0.495, y2 - 0.416, 0.247]], 0.138, 0.59);
    }
    ball(hair, -0.21, 0.585, -0.253, 0.243, 0.25, 0.232);
    et(head, scarf, -0.206, 0.557, -0.232, 0.235, 0.039);
    for (let j2 = 0; j2 < 5; j2++) {
      let a2 = -0.43 + 0.458 * j2, b2 = H(head, 0.34, 0.341, 0.246);
      b2.rotation.z = -a2;
      Y(b2, j2 % 2 ? coat : trim, [[0, 0, 0], [0, 0.269, 0], [0, 0.503, 0]], 0.117, 0.336);
      tt(b2, gold, [0, 0, 0.013], [0, 0.41, 0.022], 0.011, 5e-3);
    }
    X(head, scarf, 0.354, 0.319, 0.377, 0.083);
    return;
  }
  if (id === "eira") {
    cap(hair, 0.552);
    for (let side of q) {
      for (let j2 = 0; j2 < 4; j2++) {
        const dx = side * (0.877 - 0.074 * j2);
        lock([coat, 9875921, hair, light][j2], [[side * 0.311, 0.074, 0.128], [side * 0.496, 0.37, 0.112], [dx, 0.873 - 0.075 * j2, -0.159 + j2 * 0.101]], 0.131, 0.83);
        lock(j2 % 2 ? hair : 12373990, [[side * 0.397, 0.269, -6e-3 - j2 * 0.081], [side * 0.507, -0.019, 0.14 - j2 * 0.106], [side * (0.474 + 0.047 * j2), -0.352 - j2 * 0.045, 0.233 - j2 * 0.144]], 0.149, 0.61);
      }
      lock(hair, [[0, 0.205, 0.45], [0.267 * side, 0.217, 0.449], [0.609 * side, 0.418, 0.287]], 0.156, 0.6);
      stem(gold, [[0, 0.15, 0.508], [0.23 * side, 0.178, 0.506], [0.425 * side, 0.275, 0.425]], 0.018);
      X(head, accent, side * 0.467, -0.321, 0.222, 0.069);
    }
    X(head, accent, 0, 0.231, 0.541, 0.103);
    return;
  }
  if (id === "tarn") {
    cap(hair);
    for (let side of q) {
      let ear = H(head, 0.396 * side, 0.39, -0.09);
      ear.rotation.z = -0.527 * side;
      for (const [c2, x2, y2, z2] of [[3810089, 0.234, 0.318, 0], [ivory, 0.191, 0.257, 0.058], [13006152, 0.133, 0.186, 0.102]]) {
        W(ear, c2, 0, 0.073, z2, x2, y2, 0.127, 1);
      }
      for (let j2 = 0; j2 < 3; j2++) lock(j2 === 1 ? ivory : hair, [[side * 0.397, 0.145 - j2 * 0.096, 0.126], [side * 0.519, 0.019 - j2 * 0.109, 0.15], [side * (0.665 - 0.048 * j2), -0.026 - j2 * 0.132, 0.134]], 0.127, 0.92);
      lock(ivory, [[side * 0.339, 0.23, 0.346], [side * 0.425, 0.068, 0.334], [side * 0.361, -0.149, 0.347]], 0.093, 0.53);
    }
    fringe(hair, light, 0.117);
    et(head, 3564375, 0, 0.361, -0.022, 0.533, 0.036);
    X(head, accent, 0, 0.36, 0.542, 0.058);
    return;
  }
  if (id === "ibis") {
    cap(hair);
    for (let side of q) {
      for (let j2 = 0; j2 < 3; j2++) {
        lock(j2 === 0 ? scarf : hair, [[side * 0.298, 0.41, 0.014], [side * 0.48, 0.07, 0.05 - j2 * 0.132], [side * 0.535, -0.345, -0.094 - j2 * 0.153], [side * 0.689, -0.52, -0.34 - j2 * 0.132]], 0.143, 0.84);
      }
      lock(trim, [[0, 0.132, 0.499], [side * 0.277, 0.162, 0.425], [side * 0.568, 0.401, 0.092]], 0.108, 0.38);
      lock(2899024, [[0, -0.213, 0.445], [side * 0.275, -0.205, 0.378], [side * 0.484, 0.03, 0.162]], 0.153, 0.66);
      X(head, scarf, 0.461 * side, 0.027, 0.275, 0.061);
    }
    for (let j2 = 0; j2 < 3; j2++) lock([scarf, trim, hair][j2], [[0, 0.412, 0.092], [0.103 * j2, 0.731 - 0.075 * j2, -0.216], [0.167 * j2, 0.946 - 0.121 * j2, -0.844]], 0.126, 0.57);
    J(head, 1058357, [[-0.466, 0.185, 0.217, 0, 0.177], [-0.318, 0.374, 0.393, 0, 0.076], [-0.176, 0.451, 0.478, 0, 0.04]]);
    lock(trim, [[0, -0.17, 0.506], [0, -0.242, 0.673], [0, -0.486, 0.803]], 0.131, 0.69);
    X(head, scarf, 0, 0.218, 0.49, 0.111);
    return;
  }
  if (id === "fen") {
    cap(hair);
    for (let j2 = 0; j2 < 15; j2++) {
      const a2 = j2 * B / 15;
      crest(j2 % 4 ? hair : light, 0.448 * Math.sin(a2), 0.178 + 0.13 * Math.cos(a2), 0.342 * Math.cos(a2) - 0.066, 0.149, 0.173, 0.16);
    }
    for (let side of q) crest(hair, 0.449 * side, -0.085, 0.117, 0.092, 0.148, 0.109);
    const hat = H(head, 0, 0.391, -0.057);
    hat.rotation.z = -0.195;
    W(hat, coat, 0, 0.055, 0, 0.58, 0.28, 0.54, k2);
    W(hat, style.palma ? 682605 : 3294257, 0, -0.035, 0.321, 0.553, 0.075, 0.433, k2);
    et(hat, scarf, 0, -0.024, 0, 0.52, 0.053);
    W(hat, scarf, 0, 0.351, 0, 0.164, 0.154, 0.161);
    leaf(hat, 7578931, [0, 0.384, 0], [0.324, 0.577, 0.031], 0.13);
    X(hat, accent, -0.263, 0.066, 0.478, 0.091);
    return;
  }
  if (id === "quin") {
    cap(hair);
    for (let side of q) {
      for (let j2 = 0; j2 < 3; j2++) lock(j2 % 2 ? 3835503 : hair, [[side * 0.33, 0.319, 0.148], [side * 0.456, 0.039, 0.187 - j2 * 0.157], [side * (0.521 - 0.038 * j2), -0.363, 0.169 - j2 * 0.234]], 0.146, 0.61);
      const comb = H(head, side * 0.471, 0.138, 0.116);
      comb.rotation.z = -side * 0.52;
      for (let j2 = 0; j2 < 3; j2++) {
        const gem = H(comb, side * 0.091 * j2, -0.071 * j2, -0.07 * j2);
        gem.rotation.z = -side * 0.37 * j2;
        X(gem, j2 === 1 ? accent : trim, 0, 0.114 - j2 * 0.035, 0, 0.076 - j2 * 9e-3);
      }
    }
    for (let j2 = 0; j2 < 4; j2++) lock(j2 === 2 ? light : hair, [[-0.357, 0.424, 0.079], [-0.177, 0.491 - 0.062 * j2, 0.391], [0.215, 0.396 - 0.076 * j2, 0.44], [0.482, 0.078 - 0.06 * j2, 0.192]], 0.132, 0.61);
    X(head, accent, -0.366, 0.246, 0.349, 0.068);
    return;
  }
  if (id === "muir") {
    cap(hair, 0.548);
    ball(hair, 0, 0.309, 0.042, 0.568, 0.27, 0.462, k2);
    for (let j2 = -2; j2 <= 2; j2++) {
      crest(j2 % 2 ? 6717507 : light, 0.19 * j2, 0.45 - 0.037 * j2 * j2, 0.232 - 0.027 * j2 * j2, 0.19, 0.197, 0.202);
    }
    for (let side of q) {
      crest(skin, 0.414 * side, -0.142, 0.064, 0.148, 0.144, 0.205);
      for (let j2 = 0; j2 < 3; j2++) ball(12041584, side * (0.29 + j2 * 0.039), -0.19 + 0.046 * j2, 0.374 - 0.036 * j2, 0.024);
      lock(ivory, [[side * 0.098, 0.021, 0.478], [side * 0.232, 0.108, 0.428], [side * 0.485, 0.166, 0.267]], 0.079, 0.63);
      leaf(head, 7510086, [side * 0.222, 0.499, 0], [side * 0.588, 0.771, -0.034], 0.144);
    }
    X(head, accent, 0, 0.278, 0.497, 0.095);
    return;
  }
  if (id === "rue") {
    cap(hair);
    fringe(hair, light, 0.126);
    for (let side of q) for (let j2 = 0; j2 < 3; j2++) {
      crest(hair, side * (0.472 + j2 * 0.043), -0.044 - 0.138 * j2, 4e-3 - j2 * 0.042, 0.147 - 0.016 * j2, 0.159, 0.195);
      if (j2 === 2) X(head, accent, 0.557 * side, -0.441, 0.023, 0.045);
    }
    const hat = H(head, 0, 0.349, -0.029);
    hat.rotation.z = 0.118;
    W(hat, trim, 0, 0.055, 0, 0.763, 0.122, 0.707, k2);
    if (style.palma) {
      J(hat, 2327888, [[-0.01, 0.704, 0.67], [0.053, 0.787, 0.736], [0.101, 0.79, 0.737]], k2);
      J(hat, 14283443, [[0.099, 0.79, 0.737], [0.141, 0.765, 0.716]], k2);
    }
    for (let j2 = 0; j2 < 20; j2++) {
      const a2 = j2 * B / 20;
      tt(hat, 12750682, [0.411 * Math.cos(a2), -0.012, 0.396 * Math.sin(a2)], [0.734 * Math.cos(a2), 0.015, 0.682 * Math.sin(a2)], 0.016, 9e-3);
    }
    J(hat, scarf, [[0.04, 0.768, 0.718], [0.112, 0.781, 0.726], [0.234, 0.675, 0.629], [0.445, 0.372, 0.353], [0.513, 0.251, 0.229], [0.548, 0.05, 0.057], [0.547, 1e-3, 1e-3]], k2);
    for (let j2 = 0; j2 < 12; j2++) {
      const a2 = j2 * B / 12, s2 = j2 % 2 ? 0.077 : 0.108, r2 = j2 % 2 ? 0.628 : 0.404;
      const spot = W(hat, style.palma ? 3613232 : ivory, r2 * Math.sin(a2), j2 % 2 ? 0.258 : 0.414, r2 * 0.936 * Math.cos(a2), style.palma ? s2 * 0.49 : s2, 0.03, s2, 10);
      spot.rotation.order = "YXZ";
      spot.rotation.y = a2;
      spot.rotation.x = 0.603;
    }
    leaf(hat, 7770695, [0.125, 0.506, 0.037], [0.47, 0.725, 0.049], 0.115);
  }
}
function secondOutfit(actor, style) {
  const { id, hair, coat, trim, scarf, leather, accent } = style;
  const { pack, limbs, wings, emitter } = actor.outfit;
  const seam = 15117913;
  const profile = ce[id]?.atlas;
  if (profile) {
    let spokes = function(n2, rule) {
      for (let i2 = 0; i2 < n2; i2++) {
        const h2 = H(core);
        h2.rotation.z = B * i2 / n2;
        rule(h2, i2);
      }
    };
    const { prop, idx } = profile;
    const { held, wand, tip, cast } = actor.outfit;
    const node = cast ? emitter : held ? wand : pack;
    const has = (keys) => keys.split(" ").includes(prop);
    if (cast) emitter.clear();
    if (held) {
      wand.clear();
      wand.add(tip, emitter);
      Qe(wand, leather, 0, 0.11, 0, 0.046, 0.046, 0.831);
      for (const y2 of [-0.283, 0.164, 0.38]) Qe(wand, trim, 0, y2, 0, 0.056, 0.056, 0.058);
      tip.position.set(0, 0.75, 0);
    }
    const core = H(node, 0, held ? 0.586 : cast ? 0 : 0.354, held || cast ? 0 : -0.346);
    if (!cast && !held) core.rotation.y = Math.PI;
    core.scale.setScalar(held ? 1.13 : cast ? 0.88 : 1.22);
    const hot = 16773058;
    if (has("anchor hook axe wrench key")) {
      G(core, trim, [[-0.222, 0.037, 0], [-0.15, -0.091, 0], [0, -0.136, 0], [0.15, -0.091, 0], [0.222, 0.037, 0]], 0.046);
      for (const s2 of q) Y(core, scarf, [[s2 * 0.183, -0.046, 0], [s2 * 0.222, 0.031, 0], [s2 * 0.217, 0.181, 0]], 0.101, 0.61);
      Qe(core, trim, 0, 0.033, 0, 0.046, 0.046, 0.324);
      X(core, accent, 0, 0.191, 0, 0.088);
    } else if (has("hammer log mallet relic column stone spool barrel")) {
      const h2 = H(core);
      h2.rotation.z = Math.PI / 2;
      Qe(h2, coat, 0, 0, 0, 0.162, 0.158, 0.49, 8);
      for (const s2 of q) Qe(h2, trim, 0, 0.185 * s2, 0, 0.175, 0.175, 0.058, 8);
      X(core, scarf, 0, 0, 0.154, 0.104);
    } else if (has("book letter scroll map frame doll")) {
      for (const s2 of q) {
        const h2 = H(core, 0.105 * s2, 0, 0);
        h2.rotation.y = -s2 * 0.239;
        U(h2, leather, 0, 0, -0.043, 0.227, 0.348, 0.069, 0.019);
        U(h2, hot, 0, 0, 0, 0.211, 0.314, 0.062, 0.019);
        for (let i2 = -1; i2 <= 1; i2++) U(h2, scarf, 9e-3, i2 * 0.052, 0.033, 0.14, 0.012, 0.01, 4e-3);
      }
      X(core, trim, 0, 0, 0.041, 0.069);
    } else if (has("wing fan feather veil leaf petal fin shell fish brush coral pen quill claw ink vine thorn")) {
      for (let i2 = -2; i2 <= 2; i2++) {
        const h2 = H(core, 0, -0.117, i2 * 0.017);
        h2.rotation.z = i2 * 0.472;
        Y(h2, i2 % 2 ? scarf : trim, [[0, 0, 0], [0, 0.204, -0.051], [0, 0.422 - 0.03 * Math.abs(i2), -0.086]], 0.09, 0.46);
        tt(h2, hot, [0, 0, 0], [0, 0.325, -0.035], 0.014, 7e-3);
      }
      X(core, accent, 0, -0.115, 0.028, 0.087);
    } else if (has("kettle vial jar lantern bell cup honey vase incense pepper flask flare")) {
      Qe(core, scarf, 0, 0, 0, 0.118, 0.174, 0.263, 9);
      for (const s2 of q) Qe(core, trim, 0, s2 * 0.136, 0, s2 > 0 ? 0.129 : 0.182, s2 > 0 ? 0.129 : 0.182, 0.047, 9);
      W(core, leather, 0, 0.171, 0, 0.109, 0.068, 0.109);
      X(core, accent, 0, 0.206, 0, 0.062);
      for (const s2 of q) G(core, trim, [[s2 * 0.085, 0.122, 0], [s2 * 0.192, 0.098, 0], [s2 * 0.207, -0.012, 0], [s2 * 0.135, -0.082, 0]], 0.019);
    } else if (has("gear sun wheel compass pan note scope clock coil star compass cross prism kite astrolabe")) {
      const count = has("star") ? 5 : has("cross prism") ? 4 : has("gear clock") ? 12 : 8;
      W(core, leather, 0, 0, 0, 0.2, 0.2, 0.087);
      W(core, coat, 0, 0, 0.044, 0.181, 0.181, 0.07);
      spokes(count, (h2, i2) => Y(h2, i2 % 2 ? trim : accent, [[0, 0.06, 0.11], [0, 0.164, 0.089], [0, 0.28, 0.041]], 0.062, 0.65));
      X(core, scarf, 0, 0, 0.112, 0.091);
    } else {
      W(core, scarf, 0, 0, 0, 0.192, 0.195, 0.189, 15);
      et(core, trim, 0, 0, 0, 0.245, 0.02).rotation.z = 0.39 + idx % 3;
      X(core, accent, 0.145, 0.124, 0.159, 0.074);
      for (const s2 of q) W(core, hot, s2 * 0.083, 0.029, 0.163, 0.038);
      if (has("seed fruit citrus nut mushroom flower bread berry candy")) Y(core, 9295736, [[0, 0.16, 0], [0.079, 0.257, 0.051], [0.209, 0.233, 0]], 0.062, 0.52);
    }
    for (const { shoulder } of limbs) {
      if (idx % 4 === 1) W(shoulder, trim, 0, 0.056, 0, 0.167, 0.091, 0.168);
      if (idx % 4 === 2) et(shoulder, scarf, 0, 0, 0, 0.156, 0.024);
    }
    return;
  }
  if (["lyra", "elio", "coda", "wynn", "tess"].includes(id)) {
    emitter.clear();
    if (id === "coda") {
      Qe(emitter, coat, 0, 0, 0, 0.192, 0.192, 0.26);
      for (const t2 of q) Qe(emitter, trim, 0, 0.12 * t2, 0, 0.204, 0.204, 0.051);
      for (let i2 = 0; i2 < 8; i2++) {
        let a2 = i2 * B / 8;
        X(emitter, accent, 0.181 * Math.sin(a2), 0, 0.181 * Math.cos(a2), 0.054);
      }
    } else if (id === "lyra") {
      emitter.scale.setScalar(0.78);
      emitter.position.y -= 0.088;
      G(emitter, trim, [[-0.21, 0.205, 0], [-0.163, -0.09, 0], [0, -0.205, 0], [0.172, -0.06, 0], [0.21, 0.205, 0]], 0.034);
      for (let i2 = -2; i2 <= 2; i2++) tt(emitter, accent, [0.058 * i2, -0.174 + 0.032 * Math.abs(i2), 0], [0.058 * i2, 0.128, 0], 9e-3);
      tt(emitter, trim, [-0.2, 0.13, 0], [0.2, 0.13, 0], 0.029);
    } else if (id === "wynn") {
      for (let j2 = -1; j2 < 2; j2++) {
        let k2 = H(emitter);
        k2.rotation.z = j2 * 0.576;
        Y(k2, j2 ? accent : trim, [[0, -0.156, 0], [0, 0.053, 0], [0, 0.287, 0]], 0.081, 0.57);
      }
    } else if (id === "elio") cityToken(emitter, "star", coat, trim, accent, false);
    else {
      W(emitter, accent, 0, 0, 0, 0.16, 0.205, 0.16);
      for (const j2 of q) Qe(emitter, leather, 0, j2 * 0.169, 0, 0.112, 0.122, 0.06);
      for (const j2 of q) W(emitter, trim, j2 * 0.163, 0.129, 0, 0.102, 0.044, 0.08);
    }
  }
  if (id === "paz" || id === "nera" || id === "kest") {
    const bag = H(pack, 0, 0.361, -0.336);
    W(bag, coat, 0, 0, 0, 0.29, 0.264, 0.173);
    for (let i2 of q) et(bag, trim, 0, i2 * 0.128, 0, 0.227, 0.019);
    X(bag, scarf, 0, 0, -0.174, 0.121);
    if (id === "paz") {
      Qe(bag, trim, 0, 0.227, 0, 0.15, 0.174, 0.078);
      W(bag, leather, 0, 0.298, 0, 0.065);
      G(bag, trim, [[0.195, 0, 0], [0.293, 0.02, 0], [0.415, 0.23, 0]], 0.066);
    }
  }
  if (id === "brin") {
    for (const side of q) {
      const tank = H(pack, side * 0.215, 0.389, -0.378);
      Qe(tank, 5404535, 0, 0, 0, 0.19, 0.19, 0.647);
      for (const k2 of q) {
        W(tank, 11757617, 0, k2 * 0.315, 0, 0.19, 0.099, 0.19);
        et(tank, seam, 0, k2 * 0.214, 0, 0.192, 0.022);
      }
      G(pack, leather, [[side * 0.204, 0.61, -0.43], [side * 0.417, 0.792, -0.338], [side * 0.38, 0.77, 0.052], [side * 0.263, 0.585, 0.269]], 0.055, 10);
    }
  }
  if (id === "tor") {
    for (let j2 = -4; j2 <= 4; j2++) {
      const a2 = j2 * 0.457;
      W(actor.hips, j2 % 2 ? hair : 14267785, 0.49 * Math.sin(a2), 0.729 + 0.062 * Math.abs(j2), 0.308 * Math.cos(a2), 0.14, 0.117, 0.126, 1);
    }
  }
  if (id === "tarn") {
    if (!actor.hotel) {
      emitter.clear();
      for (const side of q) {
        Y(emitter, side > 0 ? accent : 5276224, [[0, -0.124, 0], [side * 0.137, 0.139, 0], [side * 0.168, 0.334, 0]], 0.102, 0.51);
      }
      X(emitter, scarf, 0, 0.081, 5e-3, 0.115);
    }
    const tail = H(actor.outfit.tail, 0, 0.031, -0.153);
    const arc = (f2) => [0.716 * f2, -0.358 * Math.sin(f2 * 3.62), -0.934 * Math.sin(f2 * 1.778)];
    for (let j2 = 0; j2 < 7; j2++) {
      const point = arc(j2 / 7);
      W(tail, j2 === 6 ? 16766878 : j2 % 2 ? 6762803 : 11815716, ...point, 0.168, 0.186, 0.179, 1);
    }
  }
  if (id === "muir") {
    const shell = H(pack, 0, 0.316, -0.362);
    shell.scale.y = 0.86;
    W(shell, 8872501, 0, 0, 0, 0.683, 0.62, 0.366, 2);
    $e(shell, trim, 0, 0, -0.06, 0.624, 0.059, 16);
    for (let j2 = 0; j2 < 7; j2++) {
      const angle = j2 * B / 6, r2 = j2 ? 0.398 : 0;
      const plate = H(shell, r2 * Math.cos(angle), r2 * Math.sin(angle), j2 ? -0.24 : -0.357);
      plate.rotation.y = -0.357 * Math.cos(angle) * (j2 ? 1 : 0);
      plate.rotation.x = 0.41 * Math.sin(angle) * (j2 ? 1 : 0);
      Qe(plate, j2 % 2 ? 4613187 : 3624505, 0, 0, 0, 0.224, 0.23, 0.094, 6).rotation.x = z / 2;
    }
  }
  if (id === "quin") prismRack(pack, coat, actor.hotel);
  if (id === "senn") {
    for (let side of q) {
      const root = H(pack, 0.165 * side, 0.557, -0.295);
      for (let j2 = 0; j2 < 2; j2++) {
        const x2 = 0.801 * side * (1 - 0.199 * j2), y2 = j2 ? -0.425 : 0.434;
        const end = [x2, y2, -0.308];
        Y(root, j2 ? coat : trim, [[0, 0, 0], [x2 * 0.629, y2 * 0.534, -0.22], end], 0.226, 0.337, 0.276);
        G(root, seam, [[0, 0.019, 0], [x2 * 0.61, y2 * 0.593, -0.148], end], 0.016, 6);
        Y(root, j2 ? accent : scarf, [[x2 * 0.213, y2 * 0.134, -0.02], [x2 * 0.642, y2 * 0.482, -0.119], [x2 * 0.916, y2 * 0.91, -0.262]], 0.076, 0.307, 0.222);
      }
    }
  }
  if (id === "fen" || id === "tarn") {
    for (const side of q) {
      const fruit = H(pack, side * 0.271, 0.631, -0.462);
      W(fruit, id === "tarn" ? 12474406 : scarf, 0, 0, 0, 0.153, 0.163, 0.142, 1);
      Y(fruit, 8690755, [[0, 0.089, 0], [0.106 * side, 0.171, 0], [side * 0.209, 0.18, -0.022]], 0.063, 0.51);
    }
  }
  if (id === "rue" || id === "fen") {
    const apron = H(actor.outfit.front, 0, 0.103, 0.255);
    J(apron, id === "fen" ? leather : coat, [[-0.27, 0.115, 0.061], [-0.18, 0.158, 0.069], [0.021, 0.15, 0.043], [0.026, 0.054, 0.028]], 10);
    X(apron, accent, 0, -0.147, 0.061, 0.048);
  }
  if (!actor.hotel && (id === "eira" || id === "rue" || id === "senn" || id === "quin" || id === "fen")) {
    emitter.clear();
    if (id === "eira") {
      for (let j2 = 0; j2 < 6; j2++) {
        const ray = H(emitter);
        ray.rotation.z = j2 * B / 6;
        Y(ray, trim, [[0, 0.03, 0], [0, 0.157, 0], [0, 0.288, 0]], 0.048, 0.687);
      }
    } else if (id === "senn") {
      for (let side of q) Y(emitter, side === 1 ? coat : trim, [[0, -0.24, 0], [side * 0.107, 0.052, 0], [0, 0.257, 0]], 0.096, 0.45);
    } else if (id === "quin") {
      for (let side of q) $e(emitter, trim, side * 0.111, 0, 0, 0.119, 0.022, 12);
    } else {
      for (let j2 = 0; j2 < 5; j2++) {
        let a2 = j2 * B / 5;
        W(emitter, id === "fen" ? scarf : trim, 0.151 * Math.cos(a2), 0.151 * Math.sin(a2), 0, 0.099, 0.099, 0.049, 1);
      }
    }
    X(emitter, accent, 0, 0, 0.074, 0.108);
  }
}
function passBell(group, center) {
  const bell = H(group, 0, center, 0);
  J(bell, 8409393, [[-0.272, 0.333, 0.314], [-0.21, 0.328, 0.31], [-0.101, 0.251, 0.251], [0.103, 0.237, 0.237], [0.199, 0.175, 0.175], [0.23, 0.04, 0.04], [0.23, 0, 0]], 12);
  for (const [y2, r2] of [[-0.24, 0.337], [-0.15, 0.278], [0.094, 0.24]]) et(bell, 15710817, 0, y2, 0, r2, 0.023, 12);
  $e(bell, 15051864, 0, 0.262, 0, 0.105, 0.034);
  for (let j2 = 0; j2 < 6; j2++) {
    let plate = H(bell);
    plate.rotation.y = j2 * B / 6;
    X(plate, j2 % 2 ? 16767378 : 16549687, 0, -0.027, 0.238, 0.078);
  }
  W(bell, 5453367, 0, -0.251, 0, 0.155, 0.141, 0.151, 1);
}
function ribbonPlumes(tail, t2) {
  for (let side of [-1, 0, 1]) {
    let length = side === 0 ? 1 : 0.84;
    Y(tail, side === 0 ? t2.trim : t2.hair, [[0, 0.01, -0.03], [side * 0.176, -0.143, -0.448], [side * 0.295, -0.113, -0.766 * length], [side * 0.398, 0.088, -1.071 * length]], 0.146, 0.49, 0.03);
    G(tail, t2.scarf, [[0, 0.021, -0.045], [side * 0.176, -0.095, -0.448], [side * 0.319, -0.048, -0.813 * length]], 0.017, 8);
  }
}
function cityTailor(m2, front, tail, top, pants, edge, trim, cut) {
  const dress = cut === "gown" || cut === "show", silk = 16773081;
  if (dress) {
    const len = cut === "show" ? 0.274 : 0.426;
    J(front, top, [[-len, 0.474, 0.366], [-len * 0.72, 0.413, 0.342], [0.032, 0.316, 0.251]]);
    J(front, edge, [[-len, 0.478, 0.369], [-len + 0.042, 0.46, 0.365]]);
    for (let i2 = -3; i2 <= 3; i2++) {
      const j2 = i2 * 0.426;
      X(front, i2 % 2 ? trim : edge, Math.sin(j2) * 0.421, -len * 0.717, Math.cos(j2) * 0.34, 0.045);
    }
    for (const s2 of q) {
      G(m2, edge, [[s2 * 0.23, 0.719, 0.185], [s2 * 0.138, 0.547, 0.26], [0, 0.446, 0.273]], 0.026);
      for (let j2 = 0; j2 < 3; j2++) X(m2, trim, s2 * (0.064 + j2 * 0.059), 0.306 + j2 * 0.072, 0.245 - j2 * 0.012, 0.038);
    }
    X(m2, trim, 0, 0.513, 0.297, 0.075);
    X(m2, edge, 0, 0.082, 0.257, 0.064);
  } else {
    J(m2, silk, [[0.307, 0.052, 0.254], [0.618, 0.148, 0.285], [0.732, 0.12, 0.218]]);
    for (const s2 of q) {
      const lapel = H(m2, s2 * 0.138, 0.506, 0.252);
      lapel.rotation.z = -s2 * 0.433;
      lapel.rotation.y = s2 * 0.328;
      U(lapel, edge, 0, 0, 0, 0.108, 0.429, 0.048, 0.021);
      U(lapel, cut === "vest" ? top : pants, s2 * 0.011, 0.01, 0.014, 0.089, 0.423, 0.05, 0.012);
      U(lapel, edge, s2 * 0.041, 0.149, 0, 0.154, 0.083, 0.046, 0.01).rotation.z = 0.27 * s2;
      W(m2, trim, s2 * 0.066, 0.645, 0.304, 0.071, 0.065, 0.036, 8).rotation.z = s2 * 0.28;
      if (cut === "tails") Y(tail, top, [[s2 * 0.163, 0.179, 0], [s2 * 0.2, -0.133, -0.125], [s2 * 0.243, -0.58, -0.266]], 0.156, 0.43);
      if (cut === "vest") for (let k2 = 0; k2 < 3; k2++) X(m2, edge, s2 * 0.095, 0.161 + k2 * 0.068, 0.237, 0.028);
    }
    W(m2, edge, 0, 0.641, 0.334, 0.038);
    for (let k2 = 0; k2 < 3; k2++) W(m2, edge, 0, 0.18 + k2 * 0.087, 0.248, 0.022);
    U(m2, trim, 0.226, 0.56, 0.225, 0.107, 0.056, 0.031, 9e-3).rotation.y = 0.55;
    U(m2, edge, 0, 0.062, 0.251, 0.15, 0.084, 0.033, 9e-3);
  }
}
function cityToken(p2, gear, top, edge, trim, held) {
  const mount = H(p2, 0, held ? 0.568 : 0, 0);
  if (gear === "wand") {
    Qe(mount, 2300726, 0, 0, 0, 0.056, 0.055, 0.455);
    for (const y2 of [-0.17, 0.2]) Qe(mount, edge, 0, y2, 0, 0.067, 0.067, 0.073);
    Qe(mount, 16773574, 0, 0.26, 0, 0.059, 0.059, 0.081);
    X(mount, trim, 0, 0.35, 0, 0.055);
  } else if (gear === "cards" || gear === "fan") {
    const fan = gear === "fan", n2 = fan ? 4 : 1;
    for (let j2 = -n2; j2 <= n2; j2++) {
      const card = H(mount, 0, -0.111, j2 * 0.036);
      card.rotation.z = j2 * (fan ? 0.318 : 0.476);
      U(card, fan ? j2 % 2 ? trim : edge : 16771786, 0, 0.133, 0, fan ? 0.097 : 0.19, fan ? 0.327 : 0.28, 0.029, 0.012);
      X(card, j2 % 2 ? 13308984 : 1774886, 0, 0.158, 0.019, fan ? 0.033 : 0.059);
      W(card, edge, 0, 0.038, 0.016, 0.023);
    }
  } else if (gear === "star") {
    for (let j2 = 0; j2 < 8; j2++) {
      const ray = H(mount);
      ray.rotation.z = B * j2 / 8;
      Y(ray, j2 % 2 ? trim : edge, [[0, 0, 0], [0, 0.096, 0], [0, j2 % 2 ? 0.179 : 0.274, 0]], 0.059, 0.72);
    }
    X(mount, 16774083, 0, 0, 0.043, 0.104);
  } else {
    const wheel = gear === "wheel", r2 = wheel ? 0.246 : 0.192;
    W(mount, edge, 0, 0, 0, r2, r2, 0.079);
    W(mount, top, 0, 0, 0.023, r2 * 0.912, r2 * 0.912, 0.071);
    for (let j2 = 0; j2 < 12; j2++) {
      const bar = H(mount);
      bar.rotation.z = j2 * B / 12;
      U(bar, wheel ? j2 % 2 ? 14165570 : 1644585 : j2 % 2 ? trim : 16774107, 0, r2 * 0.73, 0.066, r2 * 0.3, r2 * 0.365, 0.026, 6e-3);
    }
    X(mount, edge, 0, 0, 0.095, 0.091);
  }
}
function cityDetails(actor, style, id) {
  const [top, pants, edge, trim, cut, gear, hat] = cityCloth[id], head = actor.crown;
  const h2 = H(head, 0, { tarn: 0.711, rook: 0.704, ossa: 0.656, nix: 0.695, sola: 0.687, vesk: 0.674, brin: 0.593, fen: 0.751, rue: 0.752, coda: 0.687, muir: 0.614, arlo: 0.629, wynn: 0.621, paz: 0.576, kest: 0.611, tor: 0.69 }[id] ?? 0.605, -0.051);
  if (["brim", "tall", "tilt"].includes(hat)) {
    if (ce[id]?.atlas) h2.position.y -= hat === "tilt" ? 0.061 : 0.026;
    const high = hat === "tall", mini = hat === "tilt", r2 = mini ? 0.251 : high ? 0.355 : 0.46;
    if (mini) {
      h2.position.x = id === "kest" ? 6e-3 : -0.211;
      h2.rotation.z = id === "kest" ? 0.06 : 0.27;
      h2.position.y += 0.027;
    }
    const y2 = high ? 0.438 : mini ? 0.298 : 0.21;
    W(h2, pants, 0, 0, 0, r2 * 1.43, 0.046, r2 * 1.378, 18);
    W(h2, edge, 0, -3e-3, 0, r2 * 1.45, 0.022, r2 * 1.408, 18);
    Qe(h2, top, 0, y2 * 0.486, 0, r2, r2 * 0.944, y2);
    Qe(h2, trim, 0, 0.071, 0, r2 * 1.027, r2 * 1.019, 0.078);
    Qe(h2, edge, 0, y2 - 0.011, 0, r2 * 1.02, r2 * 1.016, 0.028);
    X(h2, edge, r2 * 0.36, 0.101, r2 * 0.945, 0.068);
  } else if (hat === "crown") {
    for (let i2 = -3; i2 <= 3; i2++) {
      const a2 = i2 * 0.438, j2 = H(head, 0, 0.305, 0);
      j2.rotation.y = a2;
      Y(j2, edge, [[0, -0.018, 0.421], [0, 0.125, 0.429], [0, 0.311 + 0.088 * Math.cos(i2 * 3), 0.47]], 0.117, 0.46);
      X(j2, i2 % 2 ? trim : edge, 0, 0.178, 0.472, 0.056);
    }
    et(head, edge, 0, 0.351, 0, 0.451, 0.037);
    X(head, trim, 0, 0.428, 0.476, 0.094);
  } else {
    const side = hat === "pin" ? 1 : -1, plume = hat === "plume";
    const jewel = H(head, side * (id === "rue" ? 0.58 : id === "fen" ? 0.491 : 0.409), id === "rue" ? 0.407 : id === "fen" ? 0.449 : 0.283, 0.329);
    if (hat !== "pin") for (let j2 = -1; j2 <= 1; j2++) {
      const r2 = H(jewel);
      r2.rotation.z = side * (j2 * 0.449 - 0.367);
      const len = (plume ? 0.635 : 0.438) - 0.11 * Math.abs(j2);
      Y(r2, j2 === 0 ? trim : edge, [[0, 0, 0], [0, len * 0.52, -0.091], [0, len, -0.327]], plume ? 0.125 : 0.078, 0.47);
      tt(r2, 16772027, [0, 0.029, 0.026], [0, len * 0.67, -0.122], 0.013, 7e-3);
    }
    for (let j2 = 0; j2 < 6; j2++) W(jewel, edge, Math.cos(j2 * B / 6) * 0.087, Math.sin(j2 * B / 6) * 0.087, 0, 0.038);
    X(jewel, trim, 0, 0, 0.052, 0.089);
  }
  for (const { shoulder } of actor.outfit.limbs) {
    if (cut === "show" || cut === "tails") W(shoulder, edge, 0, 0.045, 0.015, 0.173, 0.064, 0.168);
  }
  if (!actor.outfit.held && !actor.outfit.cast) {
    const badge = H(actor.outfit.pack, 0, 0.358, -0.297);
    badge.rotation.y = Math.PI;
    cityToken(badge, gear, top, edge, trim, false);
  }
}
const cityCloth = {
  mako: [1927820, 1191472, 16768398, 15690322, "tux", "wand", "pin"],
  della: [1936501, 1191972, 15587829, 15684233, "vest", "fan", "plume"],
  olan: [12220966, 3153170, 16756830, 5418735, "gown", "cards", "crown"],
  cilla: [12199546, 3150378, 16768398, 5435263, "show", "wheel", "pin"],
  corvin: [1921676, 1189680, 15587829, 15699026, "tails", "wand", "tilt"],
  veya: [1936524, 1191978, 16756830, 15684202, "tux", "star", "pin"],
  joelle: [9193757, 3151634, 16768398, 5425391, "vest", "fan", "crest"],
  nomi: [2533306, 1191982, 15587829, 15684181, "gown", "cards", "plume"],
  balto: [12224038, 3153682, 16756830, 5415407, "show", "wheel", "crest"],
  ione: [2825612, 1184816, 16768398, 15723602, "tails", "chip", "crown"],
  fennel: [12212262, 3150354, 15587829, 5433327, "show", "wheel", "plume"],
  maud: [1922188, 1190960, 16756830, 15692882, "tails", "star", "crest"],
  silvio: [9207581, 3154450, 16768398, 5411311, "tux", "fan", "tilt"],
  yuki: [1917836, 1189680, 15587829, 15699026, "vest", "cards", "pin"],
  orin: [12218406, 3151378, 16756830, 5426671, "gown", "wheel", "crest"],
  tilda: [12199474, 3150367, 16768398, 5435318, "show", "chip", "tall"],
  bex: [9209885, 3155218, 15587829, 5407983, "tails", "star", "plume"],
  halden: [1927820, 1191983, 16756830, 15684946, "tux", "fan", "crown"],
  edda: [4332940, 1184304, 16768398, 15200082, "vest", "cards", "brim"],
  juna: [12207142, 3150358, 15587829, 5435362, "gown", "wheel", "plume"],
  russo: [9202717, 3152146, 16756830, 5423343, "vest", "wand", "crest"],
  alba: [4504102, 2568210, 16768398, 9327343, "gown", "chip", "pin"],
  indra: [2696890, 1187888, 15587829, 15708242, "show", "star", "crest"],
  harlow: [8948765, 3154706, 16756830, 5410543, "tails", "fan", "tall"],
  lark: [9195293, 3150355, 16768398, 5434095, "tux", "wand", "plume"],
  rin: [9182570, 2822704, 15587829, 6680402, "vest", "wheel", "plume"],
  peaches: [12226086, 3152146, 16756830, 5424111, "gown", "chip", "brim"],
  glen: [2538089, 1257490, 16768398, 15684330, "show", "star", "tilt"],
  odo: [9196061, 3150354, 15587829, 5432815, "tails", "fan", "plume"],
  zinnia: [1936489, 1191960, 16756830, 15684293, "tux", "cards", "crest"],
  jettie: [9205533, 3151890, 16768398, 5424623, "tails", "wheel", "crest"],
  kara: [1917580, 1191728, 15587829, 15689042, "tux", "wheel", "tall"],
  kirra: [9182578, 2429488, 16756830, 8712018, "vest", "chip", "plume"],
  tobin: [12236070, 3153170, 16768398, 5418735, "gown", "star", "crown"],
  kody: [2528698, 1191973, 15587829, 15684225, "show", "wheel", "brim"],
  orla: [8330636, 1708592, 16756830, 12316498, "tails", "cards", "pin"],
  basil: [1936424, 2240530, 16768398, 11031279, "tux", "wheel", "pin"],
  cato: [9204253, 3151378, 15587829, 5426671, "vest", "chip", "crest"],
  garth: [12226086, 3150866, 16756830, 5429231, "gown", "star", "tall"],
  neve: [2526906, 1191975, 16768398, 15684217, "show", "fan", "plume"],
  dirk: [12234790, 3151634, 15587829, 5425391, "gown", "wand", "plume"],
  enid: [2505914, 1191216, 16756830, 15690834, "show", "cards", "crown"],
  bijou: [9182517, 3150383, 16768398, 5435234, "tails", "wheel", "brim"],
  romi: [9203229, 3150354, 15587829, 5433327, "tux", "chip", "tilt"],
  kian: [1926540, 1191972, 16756830, 15684231, "vest", "wand", "pin"],
  dax: [3614394, 1189168, 16768398, 15701586, "gown", "fan", "crest"],
  yara: [2525626, 1191972, 15587829, 15684233, "show", "cards", "tall"],
  anki: [1926540, 1191972, 16756830, 15684231, "tails", "wheel", "plume"],
  bora: [9205021, 3150610, 16768398, 5430767, "tux", "chip", "crown"],
  meli: [2825612, 1189168, 15587829, 15702354, "vest", "star", "brim"],
  hoban: [1936451, 2240530, 16756830, 10900207, "vest", "wheel", "brim"],
  dara: [12235558, 3150866, 16768398, 5429999, "gown", "cards", "tilt"],
  mira: [12215334, 3150368, 15587829, 5435312, "show", "wheel", "pin"],
  tao: [9204765, 3150357, 16756830, 5435370, "tails", "chip", "crest"],
  rigel: [1926540, 1191968, 16768398, 15684251, "tux", "wheel", "tall"],
  nessa: [9182587, 1708592, 15587829, 12316498, "vest", "fan", "crest"],
  koji: [12220454, 3150364, 16756830, 5435333, "gown", "cards", "crown"],
  blythe: [2502842, 1191728, 16768398, 15689042, "show", "wheel", "brim"],
  bram: [2629004, 1190448, 15587829, 15695698, "tails", "chip", "crest"],
  mara: [9186077, 3150377, 16756830, 5435268, "tux", "star", "pin"],
  tycho: [5184908, 1188656, 16768398, 15704402, "tails", "wand", "pin"],
  ursa: [7216524, 1186608, 15587829, 15715666, "tux", "fan", "pin"],
  sonnet: [9182563, 1905200, 16756830, 11464530, "vest", "cards", "tall"],
  niles: [7584294, 3153938, 16768398, 5413871, "gown", "wheel", "plume"],
  kit: [2516666, 1191971, 15587829, 15684238, "show", "wand", "pin"],
  rhoda: [9182578, 1643056, 16756830, 12840786, "tails", "star", "brim"],
  nico: [7834653, 3151634, 16768398, 5425903, "tux", "fan", "tilt"],
  mae: [4230173, 3155474, 15587829, 5405935, "vest", "cards", "pin"],
  castor: [8239654, 3153426, 16756830, 5416687, "gown", "wheel", "crest"],
  elara: [2523578, 1191965, 16768398, 15684267, "show", "chip", "tall"],
  marlo: [7387686, 3153170, 15587829, 5418735, "gown", "wheel", "plume"],
  vera: [12223526, 3150370, 16756830, 5435304, "show", "star", "crown"],
  zoya: [9182517, 2429488, 16768398, 8515410, "tails", "fan", "brim"],
  vale: [7609740, 1187120, 15587829, 15712338, "tux", "cards", "tilt"],
  raff: [5540893, 3153170, 16756830, 5418735, "vest", "wheel", "plume"],
  sabine: [11778598, 3150357, 16768398, 5435370, "gown", "chip", "crest"],
  dune: [8829478, 3151890, 15587829, 5424623, "show", "star", "tall"],
  selma: [6954380, 1187888, 16756830, 15709010, "tails", "fan", "plume"],
  wilbur: [9208861, 3150361, 16768398, 5435351, "tux", "cards", "crest"],
  flor: [1929868, 1191956, 15587829, 15684311, "vest", "wheel", "brim"],
  bjorn: [4529548, 1191472, 16756830, 15690322, "tux", "wand", "plume"],
  naima: [2104716, 1191977, 16768398, 15684207, "vest", "chip", "tilt"],
  fern: [2522554, 1191958, 15587829, 15684304, "gown", "star", "pin"],
  faris: [4504102, 3154450, 16756830, 5412079, "show", "fan", "crest"],
  fjord: [6655005, 3150866, 16768398, 5429999, "tails", "wand", "crest"],
  yasmin: [9202717, 3150371, 15587829, 5435297, "tux", "wheel", "plume"],
  mikko: [4332940, 1191728, 16756830, 15689042, "vest", "chip", "crown"],
  dagny: [12199610, 1186608, 16768398, 15715666, "gown", "star", "brim"],
  gunnar: [6601254, 3152658, 15587829, 5420783, "show", "fan", "tilt"],
  anise: [1911436, 1191972, 16756830, 15684231, "tails", "cards", "pin"],
  otis: [2528186, 1454098, 16768398, 14832367, "show", "wheel", "pin"],
  inga: [4332940, 1191982, 15587829, 15684181, "tails", "wheel", "plume"],
  ada: [5512588, 1191472, 16756830, 15690322, "tux", "chip", "crest"],
  linn: [9202205, 3150376, 16768398, 5435273, "vest", "star", "plume"],
  ash: [7022266, 1191728, 15587829, 15689042, "gown", "wheel", "plume"],
  ivy: [2521786, 1191954, 16756830, 15684322, "show", "cards", "brim"],
  puck: [4951069, 3151634, 16768398, 5425903, "tails", "wheel", "pin"],
  leif: [1908364, 1191971, 15587829, 15684236, "tux", "chip", "pin"],
  hazel: [3836957, 3152914, 16756830, 5420015, "vest", "star", "crest"],
  mallow: [12199484, 2036272, 16768398, 10612562, "gown", "fan", "tall"],
  dorian: [12199600, 1188144, 15587829, 15707730, "gown", "wand", "tall"],
  elowen: [2538131, 2830354, 16756830, 7951087, "show", "wheel", "plume"],
  otto: [2264093, 3153426, 16768398, 5416687, "tails", "chip", "crown"],
  keir: [2001949, 3153682, 15587829, 5415407, "tux", "star", "brim"],
  penn: [9182500, 1970736, 16756830, 11071314, "vest", "wand", "tilt"],
  eris: [10009126, 3150364, 16768398, 5435336, "gown", "cards", "pin"],
  dex: [5777082, 1191978, 15587829, 15684202, "show", "wheel", "crest"],
  wren: [4230173, 3151378, 16756830, 5427439, "tails", "chip", "crest"],
  ludo: [2264093, 3153426, 16768398, 5416687, "tux", "star", "plume"],
  page: [9188125, 2495024, 15587829, 8384338, "vest", "fan", "crown"],
  koa: [4070796, 1191973, 16756830, 15684228, "tux", "wheel", "crest"],
  beryl: [6392861, 3150363, 16768398, 5435338, "vest", "cards", "brim"],
  nerio: [2519226, 1519634, 15587829, 14504687, "gown", "wheel", "plume"],
  sable: [12232486, 3150379, 16756830, 5435257, "show", "chip", "pin"],
  vico: [8920460, 1189936, 16768398, 15698258, "tails", "wheel", "pin"],
  voss: [2788381, 3151890, 15587829, 5424623, "tux", "fan", "tall"],
  polly: [9209373, 3150376, 16756830, 5435271, "vest", "cards", "plume"],
  calder: [8988346, 1191984, 16768398, 15686226, "gown", "wheel", "crown"],
  ugo: [2538034, 3153426, 15587829, 5416687, "show", "chip", "brim"],
  mimi: [9186589, 2101808, 16756830, 10219346, "tails", "star", "crest"],
  mace: [4962854, 3150356, 16768398, 5435375, "show", "wand", "tilt"],
  mila: [3480972, 1191966, 15587829, 15684262, "tails", "fan", "pin"],
  chai: [2657309, 3150866, 16756830, 5429231, "tux", "cards", "crest"],
  lua: [9182600, 1190448, 16768398, 15695698, "vest", "wheel", "tall"],
  pike: [9971386, 1191983, 15587829, 15684946, "gown", "wand", "crest"],
  tora: [3521062, 3150866, 16756830, 5429231, "show", "star", "pin"],
  amos: [1936448, 3154194, 16768398, 5412591, "tails", "fan", "brim"],
  vida: [5512588, 1191975, 15587829, 15684217, "tux", "cards", "tilt"],
  umber: [1918348, 1519634, 16756830, 14504687, "vest", "wheel", "pin"],
  nila: [12106278, 3150378, 16768398, 5435260, "gown", "chip", "crest"],
  flint: [2395165, 3150354, 15587829, 5433327, "vest", "wheel", "crest"],
  marta: [12199514, 1186608, 16756830, 15714898, "gown", "star", "tall"],
  saffron: [2538074, 3153426, 16768398, 5416687, "show", "fan", "plume"],
  noor: [6392861, 3150371, 15587829, 5435297, "tails", "cards", "crown"],
  clove: [1936442, 3152914, 16756830, 5420015, "tux", "wheel", "pin"],
  zest: [1936472, 3154962, 16768398, 5409263, "vest", "chip", "plume"],
  pippa: [2734630, 3150610, 15587829, 5431279, "gown", "star", "pin"],
  benoit: [11216570, 1191983, 16756830, 15684946, "show", "fan", "crest"],
  wes: [1936427, 3151634, 16768398, 5425391, "tails", "cards", "plume"],
  berry: [8490013, 3150380, 15587829, 5435252, "tux", "wheel", "plume"],
  osric: [5250444, 1191966, 16756830, 15684264, "tails", "wand", "crown"],
  olive: [1936513, 3156754, 16768398, 5400047, "tux", "chip", "brim"],
  wisteria: [9194781, 1905200, 15587829, 11464530, "vest", "star", "tilt"],
  vulcan: [12203814, 1249840, 16756830, 14675794, "gown", "fan", "pin"],
  kiko: [9643706, 1191974, 16768398, 15684223, "show", "wand", "plume"],
  nell: [1914764, 1847314, 15587829, 13128431, "tails", "wheel", "crest"],
  pepin: [1936477, 3154194, 16756830, 5412591, "tux", "chip", "plume"],
  soren: [9190429, 1577520, 16768398, 12971858, "vest", "star", "crown"],
  linus: [12199561, 1190192, 15587829, 15696978, "gown", "fan", "crest"],
  cleo: [12230438, 2626096, 16756830, 7532370, "show", "cards", "pin"],
  hugo: [2538086, 3152146, 16768398, 5424111, "show", "wheel", "tilt"],
  bina: [9182543, 1189424, 15587829, 15700306, "tails", "chip", "pin"],
  nori: [7937420, 1191973, 16756830, 15684228, "tux", "star", "crest"],
  raul: [9182596, 1191980, 16768398, 15684191, "vest", "fan", "tall"],
  rumi: [12221734, 1905200, 15587829, 11267922, "gown", "wheel", "plume"],
  giza: [2538113, 3153426, 16756830, 5416687, "show", "wheel", "plume"],
  pollen: [1936494, 3154450, 16768398, 5412079, "tails", "chip", "crest"],
  yves: [9182572, 1191472, 15587829, 15689554, "tux", "star", "pin"],
  petra: [1936466, 3152402, 16756830, 5422063, "vest", "fan", "pin"],
  dove: [12199516, 1188912, 16768398, 15703634, "gown", "cards", "crest"],
  ronan: [9182570, 1191983, 15587829, 15684946, "vest", "wand", "pin"],
  anka: [2538151, 3154450, 16756830, 5412079, "gown", "wheel", "tall"],
  marlis: [12199549, 1191472, 16768398, 15689554, "show", "chip", "plume"],
  felix: [1936500, 3153682, 15587829, 5415407, "tails", "star", "crown"],
  zeph: [8330636, 1191970, 16756830, 15684241, "tux", "wand", "brim"],
  ari: [9207069, 2232880, 16768398, 9760594, "vest", "cards", "crest"],
  bindi: [2538153, 3154450, 15587829, 5411311, "gown", "wheel", "pin"],
  lawson: [11740858, 1191972, 16756830, 15684231, "show", "chip", "crest"],
  shelby: [1936463, 3151122, 16768398, 5428719, "tails", "star", "crest"],
  thalia: [4819997, 3150377, 15587829, 5435268, "tux", "fan", "pin"],
  sola: [11673656, 2693167, 16768906, 1054515, "tux", "wand", "tilt"],
  vesk: [3285307, 1445665, 16763736, 15423041, "tux", "wheel", "crown"],
  kiri: [3937376, 1709619, 16767127, 16074120, "show", "wand", "plume"],
  orro: [1852260, 1842485, 16367962, 5371101, "tux", "chip", "crown"],
  vela: [12788841, 7541822, 16770224, 16744862, "gown", "cards", "plume"],
  pip: [2380381, 1320503, 16105807, 16271703, "vest", "cards", "tilt"],
  rook: [2826579, 1380902, 14661988, 10898681, "tails", "wand", "tall"],
  ossa: [1066815, 1382435, 16304743, 11412278, "tux", "chip", "brim"],
  luma: [5739996, 2173789, 16773572, 14385125, "gown", "star", "crown"],
  nix: [1644849, 1119528, 13821423, 4583647, "vest", "cards", "brim"],
  tor: [9312563, 2298919, 16564843, 16183266, "tails", "wheel", "tilt"],
  brin: [1262673, 1516093, 16760892, 15419232, "vest", "chip", "tall"],
  senn: [10035774, 5050937, 16107106, 5823960, "gown", "fan", "plume"],
  eira: [3624594, 1909580, 13301755, 7794687, "gown", "star", "crown"],
  tarn: [14992275, 3744313, 6825024, 15020112, "tux", "wand", "brim"],
  ibis: [1389616, 1513769, 15452261, 2807989, "tails", "cards", "crest"],
  fen: [13316685, 5117750, 16639148, 5040083, "vest", "chip", "pin"],
  quin: [1075563, 1775414, 16498803, 6159330, "show", "star", "crest"],
  muir: [4727099, 1512744, 16564579, 7460527, "vest", "chip", "brim"],
  rue: [12393282, 5050941, 16499305, 16411769, "gown", "cards", "pin"],
  arlo: [2105921, 1774120, 16499022, 15551542, "tails", "wheel", "tall"],
  nera: [2583943, 1521752, 16767902, 9043935, "gown", "star", "crest"],
  lyra: [6567063, 3216207, 16764542, 16675806, "gown", "fan", "plume"],
  elio: [9513271, 4462380, 16765823, 16742700, "tails", "star", "crown"],
  kest: [3351612, 2169386, 16370537, 16008538, "tux", "wand", "tilt"],
  zuri: [9184615, 3805755, 15185244, 16094942, "show", "cards", "crest"],
  coda: [14041896, 5575731, 16769956, 4252867, "vest", "wheel", "tilt"],
  wynn: [2639481, 1186099, 15004409, 5099225, "tux", "cards", "brim"],
  paz: [1272146, 1124644, 15909465, 15425092, "vest", "chip", "tall"],
  tess: [2455417, 1654601, 16770447, 15557259, "show", "star", "pin"]
};
const palmaCloth = {
  mako: [3622369, 6244380, 16773308, 5892940, "staff", "case", "flower"],
  della: [3662203, 6233173, 16773308, 15436876, "robe", "tank", "goggles"],
  olan: [3662172, 6102111, 16773308, 15429196, "surf", "melon", "pillbox"],
  cilla: [3630561, 6241308, 16773308, 7793484, "guard", "pop", "shades"],
  corvin: [5126113, 6248220, 16773308, 5040993, "sailor", "racket", "band"],
  veya: [3662237, 6233159, 16773308, 15444812, "aloha", "tank", "flower"],
  joelle: [3662144, 5315679, 16773308, 15422540, "wrap", "soap", "shades"],
  nomi: [10019127, 2628703, 16773308, 15420582, "dive", "lime", "shades"],
  balto: [11854135, 1907807, 16773308, 15420609, "staff", "ring", "flower"],
  ione: [3630561, 6241308, 16773308, 7793484, "robe", "fan", "goggles"],
  fennel: [5366071, 4463711, 16773308, 15420516, "guard", "buoy", "band"],
  maud: [7397687, 3677279, 16773308, 15420545, "sailor", "ring", "goggles"],
  silvio: [10740023, 2301023, 16773308, 15420593, "aloha", "soap", "sunhat"],
  yuki: [3657185, 6233125, 16773308, 14281548, "wrap", "lime", "cap"],
  orin: [3662138, 5184607, 16773308, 15421260, "dive", "paddle", "band"],
  tilda: [4536289, 6247452, 16773308, 5040985, "staff", "ring", "pillbox"],
  bex: [9822519, 2694239, 16773308, 15420580, "robe", "float", "spa"],
  halden: [3662266, 6233148, 16773308, 15451724, "surf", "melon", "band"],
  edda: [14759761, 1859396, 16773308, 5006571, "guard", "board", "flower"],
  juna: [7747553, 5725980, 16773308, 5041030, "sailor", "disc", "goggles"],
  russo: [14082359, 1845343, 16773308, 15420641, "wrap", "mallet", "goggles"],
  alba: [13361463, 1844063, 16773308, 15420630, "dive", "board", "spa"],
  indra: [14759837, 1859366, 16773308, 5024747, "staff", "float", "band"],
  harlow: [14759894, 2645788, 16773308, 5038571, "robe", "melon", "flower"],
  lark: [14794551, 1849951, 16773308, 13323499, "surf", "case", "shades"],
  rin: [10696673, 4546332, 16773308, 5041073, "guard", "board", "shades"],
  peaches: [3662149, 5512287, 16773308, 15423820, "sailor", "bell", "cap"],
  glen: [14780727, 1855327, 16773308, 10046699, "aloha", "soap", "goggles"],
  odo: [14796087, 1849439, 16773308, 13716715, "wrap", "tray", "goggles"],
  zinnia: [3662138, 5184607, 16773308, 15421260, "dive", "ball", "spa"],
  jettie: [3662147, 5446751, 16773308, 15423308, "robe", "racket", "sunhat"],
  kara: [8511799, 3218527, 16773308, 15420561, "surf", "tray", "cap"],
  kirra: [14759829, 1859369, 16773308, 5022955, "guard", "bell", "goggles"],
  tobin: [14767159, 1859417, 16773308, 6769899, "sailor", "soap", "pillbox"],
  kody: [9189345, 5136156, 16773308, 5041052, "aloha", "buoy", "spa"],
  orla: [3662268, 6233147, 16773308, 15452492, "wrap", "tray", "flower"],
  basil: [3662189, 6233178, 16773308, 15433292, "dive", "fan", "flower"],
  cato: [14759741, 1859404, 16773308, 5001707, "staff", "float", "shades"],
  garth: [4251959, 4922463, 16773308, 15420500, "robe", "tank", "sunhat"],
  neve: [12575031, 1843039, 16773308, 15420619, "surf", "pop", "cap"],
  dirk: [14606647, 1846111, 16773308, 15420648, "sailor", "paddle", "band"],
  enid: [3662291, 6233138, 16773308, 15457868, "aloha", "tray", "flower"],
  bijou: [14798903, 1848159, 16773308, 14372075, "wrap", "fan", "shades"],
  romi: [9189345, 5136156, 16773308, 5041052, "dive", "float", "sunhat"],
  kian: [3643617, 6236188, 16773308, 10939212, "staff", "mallet", "cap"],
  dax: [3654369, 6233120, 16773308, 13560652, "robe", "tray", "goggles"],
  yara: [8665057, 5332764, 16773308, 5041044, "surf", "disc", "pillbox"],
  anki: [13492535, 1844575, 16773308, 15420633, "guard", "bell", "spa"],
  bora: [14798135, 1848415, 16773308, 14241003, "sailor", "tank", "band"],
  meli: [3653601, 6233119, 16773308, 13364044, "aloha", "lime", "flower"],
  hoban: [3647969, 6234396, 16773308, 11987788, "dive", "mallet", "goggles"],
  dara: [10106849, 4742940, 16773308, 5041065, "staff", "tank", "pillbox"],
  mira: [14775863, 1857375, 16773308, 8801515, "robe", "disc", "spa"],
  tao: [14759783, 1859387, 16773308, 5011947, "surf", "bell", "band"],
  rigel: [7354337, 5857052, 16773308, 5041025, "guard", "case", "flower"],
  nessa: [3662268, 6233147, 16773308, 15452492, "sailor", "tank", "shades"],
  koji: [14781495, 1855071, 16773308, 10243307, "aloha", "ball", "sunhat"],
  blythe: [3662283, 6233141, 16773308, 15455820, "wrap", "fan", "cap"],
  bram: [14759891, 2580252, 16773308, 5037803, "dive", "ring", "goggles"],
  mara: [3629025, 6241820, 16773308, 7465804, "staff", "melon", "pillbox"],
  tycho: [6633441, 6184732, 16773308, 5041014, "surf", "racket", "shades"],
  ursa: [3639265, 6237980, 16773308, 9890636, "guard", "ring", "flower"],
  sonnet: [14769207, 1859421, 16773308, 7228651, "sailor", "ball", "cap"],
  niles: [14563297, 2973468, 16773308, 5041128, "aloha", "fan", "goggles"],
  kit: [3645665, 6235420, 16773308, 11463500, "wrap", "buoy", "shades"],
  rhoda: [4012001, 6246428, 16773308, 5040977, "dive", "ring", "spa"],
  nico: [3662141, 5250143, 16773308, 15421772, "staff", "pop", "band"],
  mae: [14759874, 2121500, 16773308, 5033707, "robe", "disc", "flower"],
  castor: [12247351, 1842527, 16773308, 15420614, "surf", "board", "shades"],
  elara: [3662166, 5905503, 16773308, 15427916, "guard", "soap", "sunhat"],
  marlo: [3662172, 6102111, 16773308, 15429196, "aloha", "paddle", "spa"],
  vera: [3618785, 6245916, 16773308, 5040972, "wrap", "board", "band"],
  zoya: [14759826, 1859370, 16773308, 5022187, "dive", "pop", "flower"],
  vale: [3642849, 6236444, 16773308, 10808140, "staff", "disc", "shades"],
  raff: [3662172, 6102111, 16773308, 15429196, "robe", "mallet", "flower"],
  sabine: [8271841, 5529372, 16773308, 5041038, "surf", "board", "cap"],
  dune: [14475575, 1845855, 16773308, 15420646, "guard", "lime", "goggles"],
  selma: [3646433, 6234908, 16773308, 11660108, "sailor", "ball", "pillbox"],
  wilbur: [7594295, 3546207, 16773308, 15420548, "aloha", "tray", "flower"],
  flor: [14785847, 1853279, 16773308, 11226347, "wrap", "float", "band"],
  bjorn: [3622369, 6244380, 16773308, 5892940, "robe", "case", "goggles"],
  naima: [3662232, 6233162, 16773308, 15443532, "surf", "board", "pillbox"],
  fern: [3618785, 6245916, 16773308, 5040972, "guard", "lime", "spa"],
  faris: [14759900, 2776860, 16773308, 5039851, "sailor", "ball", "band"],
  fjord: [14798903, 1848159, 16773308, 14372075, "aloha", "racket", "goggles"],
  yasmin: [14759863, 1859356, 16773308, 5030891, "wrap", "board", "shades"],
  mikko: [13842401, 3301148, 16773308, 5041118, "dive", "melon", "sunhat"],
  dagny: [3662175, 6167647, 16773308, 15429964, "staff", "pop", "cap"],
  gunnar: [13361463, 1844063, 16773308, 15420630, "robe", "tray", "goggles"],
  anise: [3662206, 6233172, 16773308, 15437388, "surf", "bell", "pillbox"],
  otis: [3631073, 6241052, 16773308, 7990092, "sailor", "buoy", "shades"],
  inga: [10019127, 2628703, 16773308, 15420582, "aloha", "tray", "flower"],
  ada: [3622369, 6244380, 16773308, 5892940, "wrap", "pop", "band"],
  linn: [14759888, 2514716, 16773308, 5037035, "dive", "disc", "goggles"],
  ash: [13842401, 3301148, 16773308, 5041118, "staff", "paddle", "shades"],
  ivy: [14783031, 1854559, 16773308, 10570987, "robe", "tray", "spa"],
  puck: [14803255, 1846367, 16773308, 15420651, "surf", "lime", "band"],
  leif: [3662200, 6233174, 16773308, 15436108, "guard", "ball", "flower"],
  hazel: [3662166, 5905503, 16773308, 15427916, "sailor", "tank", "shades"],
  mallow: [3662297, 6233136, 16773308, 15459148, "aloha", "float", "sunhat"],
  dorian: [7550945, 5791516, 16773308, 5041028, "dive", "paddle", "spa"],
  elowen: [14803255, 1846367, 16773308, 15420651, "staff", "tank", "band"],
  otto: [3662181, 6233182, 16773308, 15431244, "robe", "lime", "flower"],
  keir: [14235617, 3170076, 16773308, 5041123, "surf", "ball", "shades"],
  penn: [14759868, 1990428, 16773308, 5032427, "guard", "mallet", "sunhat"],
  eris: [14759820, 1859372, 16773308, 5020907, "sailor", "tank", "cap"],
  dex: [10893281, 4480796, 16773308, 5041075, "aloha", "melon", "goggles"],
  wren: [10893281, 4480796, 16773308, 5041075, "wrap", "pop", "shades"],
  ludo: [12247351, 1842527, 16773308, 15420614, "dive", "ring", "spa"],
  page: [8861665, 5267228, 16773308, 5041046, "staff", "bell", "band"],
  koa: [8992737, 5201692, 16773308, 5041049, "surf", "case", "band"],
  beryl: [6043617, 6249756, 16773308, 5041006, "guard", "ring", "goggles"],
  nerio: [3662246, 6233156, 16773308, 15446860, "sailor", "melon", "shades"],
  sable: [14759905, 2907932, 16773308, 5041131, "aloha", "pop", "spa"],
  vico: [14759880, 2252572, 16773308, 5034987, "wrap", "racket", "band"],
  voss: [11614177, 4153116, 16773308, 5041086, "dive", "ring", "flower"],
  polly: [14764087, 1859413, 16773308, 6049003, "staff", "soap", "shades"],
  calder: [3662271, 6233146, 16773308, 15453004, "robe", "lime", "sunhat"],
  ugo: [3662181, 6233182, 16773308, 15431244, "surf", "board", "cap"],
  mimi: [3662302, 6233133, 16773308, 15460428, "guard", "fan", "goggles"],
  mace: [14793271, 1850463, 16773308, 12995819, "aloha", "buoy", "flower"],
  mila: [3662172, 6102111, 16773308, 15429196, "wrap", "ring", "shades"],
  chai: [4251959, 4922463, 16773308, 15420500, "dive", "soap", "sunhat"],
  lua: [6676791, 3939423, 16773308, 15420534, "staff", "lime", "cap"],
  pike: [3628257, 6242076, 16773308, 7269196, "robe", "paddle", "shades"],
  tora: [14759752, 1859399, 16773308, 5004523, "surf", "ring", "flower"],
  amos: [3662198, 6233175, 16773308, 15435340, "guard", "float", "spa"],
  vida: [12575031, 1843039, 16773308, 15420619, "sailor", "melon", "band"],
  umber: [3662246, 6233156, 16773308, 15446860, "aloha", "board", "flower"],
  nila: [14759902, 2842396, 16773308, 5040363, "wrap", "disc", "shades"],
  flint: [5366071, 4463711, 16773308, 15420516, "staff", "mallet", "pillbox"],
  marta: [3662172, 6102111, 16773308, 15429196, "robe", "board", "spa"],
  saffron: [12247351, 1842527, 16773308, 15420614, "surf", "float", "band"],
  noor: [14759863, 1859356, 16773308, 5030891, "guard", "melon", "flower"],
  clove: [3662166, 5905503, 16773308, 15427916, "sailor", "case", "flower"],
  zest: [14759888, 2514716, 16773308, 5037035, "aloha", "board", "band"],
  pippa: [14797623, 1848671, 16773308, 14044395, "wrap", "bell", "cap"],
  benoit: [3662266, 6233148, 16773308, 15451724, "dive", "soap", "goggles"],
  wes: [3662144, 5315679, 16773308, 15422540, "staff", "tray", "flower"],
  berry: [3633377, 6240284, 16773308, 8514380, "robe", "ball", "spa"],
  osric: [3652833, 6233118, 16773308, 13232972, "guard", "racket", "sunhat"],
  olive: [14787383, 1852767, 16773308, 11619563, "sailor", "tray", "cap"],
  wisteria: [14769207, 1859421, 16773308, 7228651, "aloha", "bell", "goggles"],
  vulcan: [3662229, 6233163, 16773308, 15443020, "wrap", "soap", "pillbox"],
  kiko: [3641313, 6236956, 16773308, 10414924, "dive", "buoy", "band"],
  nell: [9232695, 2890847, 16773308, 15420572, "staff", "tray", "goggles"],
  pepin: [3662198, 6233175, 16773308, 15435340, "robe", "fan", "flower"],
  soren: [3662257, 6233151, 16773308, 15449676, "surf", "float", "shades"],
  linus: [4536289, 6247452, 16773308, 5040985, "guard", "tank", "band"],
  cleo: [9779169, 4939548, 16773308, 5041060, "sailor", "pop", "goggles"],
  hugo: [3662149, 5512287, 16773308, 15423820, "wrap", "buoy", "band"],
  bina: [5366071, 4463711, 16773308, 15420516, "dive", "tank", "flower"],
  nori: [3642849, 6236444, 16773308, 10808140, "staff", "fan", "shades"],
  raul: [3662249, 6233155, 16773308, 15447628, "robe", "float", "sunhat"],
  rumi: [14769975, 1859422, 16773308, 7425259, "surf", "paddle", "cap"],
  giza: [13842401, 3301148, 16773308, 5041118, "guard", "tank", "shades"],
  pollen: [10936631, 2235487, 16773308, 15420595, "sailor", "disc", "flower"],
  yves: [3662285, 6233140, 16773308, 15456588, "aloha", "bell", "band"],
  petra: [3662158, 5708895, 16773308, 15425868, "wrap", "ring", "band"],
  dove: [4448567, 4856927, 16773308, 15420503, "dive", "lime", "shades"],
  ronan: [3628257, 6242076, 16773308, 7269196, "surf", "mallet", "flower"],
  anka: [14774327, 1857887, 16773308, 8473835, "guard", "tank", "spa"],
  marlis: [14039009, 3235612, 16773308, 5041121, "sailor", "disc", "band"],
  felix: [14235617, 3170076, 16773308, 5041123, "aloha", "bell", "flower"],
  zeph: [3646433, 6234908, 16773308, 11660108, "wrap", "case", "shades"],
  ari: [7354337, 5857052, 16773308, 5041025, "dive", "tank", "band"],
  bindi: [3662203, 6233173, 16773308, 15436876, "staff", "ball", "cap"],
  lawson: [13492535, 1844575, 16773308, 15420633, "robe", "fan", "goggles"],
  shelby: [14800439, 1847647, 16773308, 14765291, "surf", "ring", "flower"],
  thalia: [14759894, 2645788, 16773308, 5038571, "guard", "melon", "band"],
  arlo: [14967355, 1257809, 16634473, 3004878, "staff", "mallet", "cap"],
  nera: [2850195, 3495815, 16774853, 16098119, "sailor", "ring", "flower"],
  lyra: [11085429, 6565989, 16774084, 16750952, "wrap", "fan", "flower"],
  elio: [16766843, 1457243, 12794916, 10692151, "aloha", "lime", "shades"],
  kest: [16774607, 2380882, 6600336, 14960421, "surf", "racket", "band"],
  zuri: [3220571, 2236219, 5828577, 14243776, "dive", "board", "goggles"],
  coda: [15354423, 4270135, 16770973, 2737596, "aloha", "ball", "shades"],
  wynn: [1722747, 1650517, 16314825, 16738646, "sailor", "bell", "cap"],
  paz: [2528650, 2308428, 16773298, 15960881, "aloha", "ring", "shades"],
  tess: [15558263, 9775411, 16762776, 9688129, "wrap", "pop", "flower"],
  // top, shorts, piping, accent, tailoring, equipment, headwear
  sola: [15220277, 1060691, 16773066, 16758316, "guard", "buoy", "shades"],
  vesk: [1142118, 1652295, 16305793, 16737859, "aloha", "mallet", "shades"],
  kiri: [2542013, 1525105, 16772279, 16737336, "surf", "paddle", "flower"],
  orro: [3429259, 1384761, 16772559, 16755768, "sailor", "ring", "cap"],
  vela: [16377029, 13130309, 16085078, 12004915, "wrap", "lime", "sunhat"],
  pip: [16753952, 556163, 16776166, 14960952, "surf", "ball", "dive"],
  rook: [1649996, 1516603, 16764008, 1877917, "staff", "bell", "pillbox"],
  ossa: [2061179, 1325399, 16182200, 16743492, "surf", "board", "goggles"],
  luma: [14704271, 9646949, 16773077, 9693896, "aloha", "float", "flower"],
  nix: [2566212, 1186608, 7791588, 16733077, "surf", "disc", "shades"],
  tor: [10299198, 4332593, 16766849, 16337205, "staff", "case", "pillbox"],
  brin: [16738100, 1127492, 16769937, 49076, "dive", "tank", "snorkel"],
  senn: [9119066, 3613506, 16503420, 16744538, "wrap", "fan", "flower"],
  eira: [15335423, 6991036, 3382203, 16435339, "robe", "soap", "spa"],
  tarn: [16761667, 5320231, 16773839, 16142376, "aloha", "racket", "band"],
  ibis: [16772295, 1976385, 10104882, 15051595, "staff", "tray", "cap"],
  fen: [8312482, 1539961, 1259094, 16756004, "sailor", "pop", "shadecap"],
  quin: [1543070, 1716552, 11992561, 15199576, "surf", "disc", "goggles"],
  muir: [16092465, 1588533, 16773069, 2196595, "guard", "ring", "shades"],
  rue: [13188159, 7747899, 16772026, 8766314, "wrap", "melon", "flower"]
};
function palmaBloom(p2, x2, y2, z2, r2, c2, d2 = 16757544) {
  const bud = H(p2, x2, y2, z2);
  for (let j2 = 0; j2 < 5; j2++) {
    const a2 = j2 * B / 5;
    W(bud, c2, r2 * 0.53 * Math.sin(a2), r2 * 0.53 * Math.cos(a2), 0, 0.34 * r2, 0.52 * r2, 0.2 * r2, 7).rotation.z = -a2 + 0.23;
  }
  W(bud, d2, 0, 0, 0.22 * r2, 0.28 * r2, 0.28 * r2, 0.2 * r2, 8);
  return bud;
}
function palmaRing(p2, r2, t2, c2, d2) {
  for (let j2 = 0; j2 < 8; j2++) $e(p2, j2 % 2 ? c2 : d2, 0, 0, 0, r2, t2, 5, B / 8 + 1e-3).rotation.z = B * j2 / 8;
}
function palmaSuit(actor, style, id, low) {
  const [top, pants, hem, trim, cut, gear] = (actor.hotel === 2 ? cityCloth : palmaCloth)[id], e2 = actor.hips, { leg, width, skin, face: f2 } = style;
  const casino = actor.hotel === 2, staff = cut === "staff" || casino, long = staff || cut === "robe" || cut === "dive", heavy = f2 === 3 || f2 === 7;
  const m2 = H(e2), tail = H(m2, 0, 0.104, -0.213), neck = H(m2, 0, 0.776, -0.19), front = H(m2), panels = [H(m2), H(m2)], pack = H(m2), wings = [];
  m2.scale.set(width, 1, Math.sqrt(width));
  const cream = 16774099, brass = 16496982, dark = 1517628;
  Qe(m2, skin, 0, 0.8, 0, 0.141, 0.162, 0.32);
  J(m2, top, [
    [-0.085, 0.323, 0.239],
    [0.054, 0.312, 0.242],
    [0.297, 0.272, 0.232],
    [0.602, 0.352, 0.276],
    [0.716, 0.344, 0.223],
    [0.793, 0.151, 0.14],
    [0.8, 0.106, 0.111]
  ]);
  J(m2, staff ? dark : trim, [
    [0.024, 0.323, 0.25],
    [0.109, 0.316, 0.247]
  ]);
  J(m2, hem, [
    [0.093, 0.32, 0.25],
    [0.118, 0.318, 0.247]
  ]);
  W(m2, pants, 0, -0.022, 0, 0.33, 0.14, 0.232);
  if (casino) cityTailor(m2, front, tail, top, pants, hem, trim, cut);
  else if (staff || cut === "sailor") {
    for (const s2 of q) {
      U(m2, hem, s2 * 0.241, 0.704, 0, 0.227, 0.054, 0.31, 0.016).rotation.z = -0.23 * s2;
      for (let j2 = 0; j2 < 3; j2++) W(m2, brass, s2 * 0.089, 0.225 + 0.136 * j2, 0.231 + 0.016 * j2, 0.029, 0.03, 0.025, 8);
    }
    U(m2, brass, 0, 0.056, 0.254, 0.156, 0.091, 0.028, 0.014);
    U(m2, brass, 0.172, 0.579, 0.245, 0.119, 0.064, 0.021, 9e-3).rotation.y = 0.36;
  }
  if (!casino && (cut === "wrap" || cut === "robe")) {
    const skirt = H(front);
    J(skirt, top, [
      [-0.384, 0.445, 0.358],
      [-0.259, 0.4, 0.323],
      [0.018, 0.316, 0.246]
    ]);
    J(skirt, hem, [
      [-0.377, 0.45, 0.364],
      [-0.324, 0.43, 0.353]
    ]);
    J(skirt, trim, [
      [-0.298, 0.418, 0.342],
      [-0.268, 0.407, 0.335]
    ]);
    G(
      m2,
      hem,
      [
        [0.185, 0.747, 0.156],
        [0.056, 0.498, 0.273],
        [-0.19, 0.102, 0.205]
      ],
      0.042
    );
    W(m2, hem, -0.173, 0.067, 0.222, 0.088, 0.077, 0.07);
    for (let s2 of q) U(m2, trim, -0.193 + s2 * 0.041, -0.041, 0.262, 0.08, 0.24, 0.05, 0.018).rotation.z = s2 * 0.33;
  } else if (cut === "surf" || cut === "dive") {
    for (let s2 of q)
      G(
        m2,
        hem,
        [
          [s2 * 0.31, 0.688, 0.134],
          [s2 * 0.189, 0.481, 0.231],
          [s2 * 0.14, 0.159, 0.217]
        ],
        0.028
      );
    G(
      m2,
      dark,
      [
        [0, 0.235, 0.243],
        [0, 0.563, 0.278],
        [0, 0.769, 0.167]
      ],
      0.016
    );
    U(m2, trim, 0, 0.56, 0.294, 0.033, 0.087, 0.02, 9e-3);
  } else if (!casino) {
    for (let s2 of q) {
      G(
        m2,
        hem,
        [
          [s2 * 0.21, 0.763, 0.111],
          [s2 * 0.141, 0.638, 0.249],
          [0, 0.485, 0.268]
        ],
        0.04
      );
      if (cut === "aloha")
        for (let j2 = 0; j2 < 3; j2++) {
          const x2 = s2 * (j2 % 2 ? 0.197 : 0.119);
          palmaBloom(m2, x2, 0.212 + 0.149 * j2, j2 % 2 ? 0.177 : j2 ? 0.243 : 0.22, 0.074, j2 === 1 ? trim : hem).rotation.y = s2 * 0.51;
        }
    }
  }
  if (cut === "guard") {
    U(m2, cream, 0, 0.379, 0.256, 0.236, 0.074, 0.032, 8e-3);
    U(m2, cream, 0, 0.379, 0.255, 0.076, 0.23, 0.035, 8e-3);
    G(
      m2,
      dark,
      [
        [-0.151, 0.758, 0.186],
        [0, 0.519, 0.306],
        [0.151, 0.758, 0.186]
      ],
      0.012
    );
    U(m2, brass, 0, 0.488, 0.31, 0.064, 0.093, 0.044, 0.012);
  }
  if (cut === "wrap" || cut === "robe" || cut === "aloha")
    palmaBloom(m2, 0.191, 0.606, 0.245, 0.098, trim).rotation.y = 0.58;
  const stance = H(e2.parent, 0, leg);
  const limbs = q.map((side) => {
    const half = leg * 0.5, thigh = H(stance, 0.171 * width * side, 6e-3, 0), shin = H(thigh, 0, -half, 0), foot = H(shin, 0, -half + 0.159, 0);
    const shoulder = H(
      e2,
      side * (f2 === 1 ? 0.422 : heavy ? 0.392 : f2 === 0 ? 0.404 : 0.383) * width,
      f2 === 1 ? 0.644 : f2 === 0 ? 0.665 : 0.682,
      0
    );
    const elbow = H(shoulder, 0, -0.361, 0.032), palm = H(elbow, 0, -0.31, 0.056);
    const w2 = Math.min(1.19, width);
    for (const bone of [thigh, shin]) bone.scale.x = w2;
    Qe(thigh, pants, 0, -half * 0.359, 0, 0.168, 0.144, half * 0.94);
    Qe(thigh, hem, 0, -half * 0.79, 0, 0.151, 0.151, 0.043);
    W(thigh, long ? pants : skin, 0, -half * 0.958, 0, 0.127, 0.14, 0.125, 9);
    Qe(shin, long ? pants : skin, 0, -half * 0.35, 0, 0.123, 0.096, half * 0.782);
    Qe(shin, staff ? pants : trim, 0, -half * 0.604, 0, 0.111, 0.121, 0.073);
    U(foot, staff ? dark : top, 0, -0.032, 0.069, 0.289, 0.218, 0.483, 0.072);
    U(foot, staff ? 4335410 : cream, 0, -0.117, 0.075, 0.297, 0.074, 0.493, 0.033);
    U(foot, staff ? brass : hem, 0, 0.047, 0.15, 0.293, 0.067, 0.089, 0.027);
    W(shoulder, top, 0, -0.045, 0, 0.153, 0.166, 0.164, 10);
    tt(shoulder, long ? top : skin, [0, -0.152, 0.015], [0, -0.366, 0.032], 0.106, 0.097);
    Qe(shoulder, top, 0, -0.155, 0.013, 0.147, 0.15, 0.149);
    Qe(shoulder, hem, 0, -0.213, 0.014, 0.154, 0.154, 0.038);
    W(elbow, long ? top : skin, 0, 0, 0, 0.104, 0.104, 0.104, 8);
    tt(elbow, long ? top : skin, [0, 0.012, 0], [0, -0.301, 0.052], 0.101, 0.085);
    Qe(elbow, staff ? brass : trim, 0, -0.233, 0.043, 0.108, 0.106, 0.07);
    W(palm, staff ? cream : skin, 0, -0.033, 0.011, 0.123 * w2, 0.136, 0.126, 10);
    W(palm, staff ? cream : skin, -side * 0.087, -0.018, 0.087, 0.058, 0.076, 0.071, 8);
    if (id === "orro") {
      const wing = H(pack, side * 0.276, 0.636, -0.354);
      wings.push(wing);
      for (let j2 = 0; j2 < 3; j2++)
        Y(
          wing,
          [top, hem, trim][j2],
          [
            [0, 0, 0],
            [side * 0.413, 0.26 - j2 * 0.186, -0.137],
            [side * (0.796 - j2 * 0.123), 0.633 - j2 * 0.429, -0.307]
          ],
          0.137,
          0.38
        );
    }
    return { thigh, shin, foot, shoulder, elbow, palm };
  });
  const held = f2 <= 2, cast = [4, 5, 6, 8].includes(f2);
  const wand = H(
    limbs[0].palm,
    held ? 0.016 : cast ? 0 : -0.032,
    held || cast ? 0 : -0.034,
    held ? f2 === 1 ? 0.26 : 0.201 : cast ? 0.168 : 0.121
  );
  const tip = H(wand), emitter = H(wand);
  if (held) {
    Qe(wand, dark, 0, 0.103, 0, 0.04, 0.041, 0.74);
    for (const y2 of [-0.257, 0.128, 0.35]) Qe(wand, brass, 0, y2, 0, 0.055, 0.055, 0.045);
    if (casino) cityToken(wand, gear, top, hem, trim, true);
    else if (gear === "buoy") {
      W(wand, top, 0, 0.56, 0, 0.148, 0.47, 0.123);
      Qe(wand, cream, 0, 0.629, 0, 0.15, 0.154, 0.116);
      for (const s2 of q)
        G(
          wand,
          top,
          [
            [0, 0.287, 0],
            [s2 * 0.196, 0.452, 0],
            [s2 * 0.181, 0.732, 0],
            [0, 0.898, 0]
          ],
          0.035
        );
    } else if (gear === "mallet") {
      const tub = H(wand, 0, 0.56);
      tub.rotation.x = Math.PI / 2;
      Qe(tub, 11232565, 0, 0, 0, 0.21, 0.21, 0.511);
      for (const s2 of q) Qe(tub, trim, 0, s2 * 0.231, 0, 0.224, 0.224, 0.084);
      palmaBloom(wand, 0, 0.565, 0.278, 0.157, hem);
    } else if (gear === "case") {
      U(wand, 8405026, 0, 0.531, 0, 0.265, 0.422, 0.601, 0.047);
      for (const s2 of q) U(wand, brass, 0, 0.528, s2 * 0.179, 0.278, 0.43, 0.051, 0.011);
      U(wand, cream, 0, 0.549, 0.312, 0.11, 0.126, 0.029, 0.018).rotation.z = 0.28;
    } else if (gear === "racket") {
      $e(wand, top, 0, 0.594, 0, 0.26, 0.04).scale.y *= 1.13;
      for (const s2 of q)
        for (let j2 = -2; j2 <= 2; j2++) {
          let x2 = 0.083 * j2, l2 = Math.sqrt(0.26 ** 2 - x2 * x2);
          tt(
            wand,
            cream,
            s2 === 1 ? [x2, 0.594 - l2 * 1.13, 0] : [-l2, 0.594 + x2 * 1.13, 4e-3],
            s2 === 1 ? [x2, 0.594 + l2 * 1.13, 0] : [l2, 0.594 + x2 * 1.13, 4e-3],
            9e-3
          );
        }
    } else {
      W(wand, top, 0, 0.621, 0, 0.165, 0.444, 0.066);
      for (let j2 = -1; j2 <= 1; j2++) U(wand, j2 ? trim : hem, j2 * 0.055, 0.715, 0.061, 0.037, 0.452, 0.012);
    }
    tip.position.y = f2 === 1 ? 0.771 : 1;
  } else if (cast) {
    emitter.position.set(-0.077, 0.401, 0.144);
    if (id === "lyra" || !casino && gear === "fan" && ce[id]?.atlas) {
      emitter.scale.setScalar(0.74);
      emitter.position.x -= 0.119;
      emitter.position.y -= 0.104;
    }
    tip.position.copy(emitter.position);
    if (casino) cityToken(emitter, gear, top, hem, trim, false);
    else if (gear === "fan") {
      for (let j2 = -3; j2 <= 3; j2++) {
        const rib = H(emitter, 0, -0.188);
        rib.rotation.z = j2 * 0.337;
        W(rib, j2 % 2 ? trim : top, 0, 0.273, 0, 0.086, 0.18, 0.029, 9);
        tt(rib, hem, [0, 0, 0.028], [0, 0.423, 0.028], 0.011);
      }
      W(emitter, brass, 0, -0.164, 0.016, 0.046);
    } else if (gear === "bell") {
      W(emitter, brass, 0, 0, 0, 0.204, 0.163, 0.204);
      Qe(emitter, dark, 0, -0.102, 0, 0.221, 0.236, 0.072);
      Qe(emitter, hem, 0, 0.17, 0, 0.05, 0.037, 0.076);
    } else if (gear === "disc") {
      $e(emitter, trim, 0, 0, 0, 0.208, 0.042);
      $e(emitter, top, 0, 0, 0, 0.161, 0.015);
      for (let j2 = 0; j2 < 3; j2++) {
        const vane = H(emitter);
        vane.rotation.z = B * j2 / 3;
        W(vane, hem, 0, 0.091, 0, 0.046, 0.102, 0.025).rotation.z = 0.44;
      }
      W(emitter, top, 0, 0, 0, 0.047);
    } else if (gear === "lime") {
      W(emitter, 9553457, 0, 0, 0, 0.228, 0.228, 0.049);
      $e(emitter, hem, 0, 0, 0.012, 0.231, 0.025);
      for (let j2 = 0; j2 < 8; j2++)
        tt(emitter, cream, [0, 0, 0.05], [0.221 * Math.cos(j2 * B / 8), 0.221 * Math.sin(j2 * B / 8), 0.02], 0.012);
    } else if (gear === "pop") {
      U(emitter, 15180897, 0, -0.156, 0, 0.05, 0.231, 0.05, 0.019);
      for (let j2 = 0; j2 < 3; j2++)
        U(emitter, [trim, cream, 16735302][j2], 0, j2 * 0.103 - 0.041, 0, 0.237, 0.121, 0.125, 0.033);
    } else if (gear === "float") {
      palmaRing(emitter, 0.187, 0.065, top, hem);
      palmaBloom(emitter, 0.094, 0.151, 0.069, 0.081, trim);
    } else if (gear === "melon") {
      W(emitter, 4301904, 0, 0, 0, 0.235, 0.235, 0.066);
      W(emitter, cream, 0, 0, 0.046, 0.212, 0.212, 0.049);
      W(emitter, top, 0, 0, 0.068, 0.192, 0.192, 0.057);
      for (let j2 = 0; j2 < 6; j2++)
        W(emitter, dark, 0.105 * Math.cos(j2 * B / 6), 0.105 * Math.sin(j2 * B / 6), 0.116, 0.013, 0.021, 0.013, 7);
    } else {
      W(emitter, gear === "soap" ? 7135478 : cream, 0, 0, 0, 0.22);
      if (gear === "soap") for (const s2 of q) W(emitter, 10087935, s2 * 0.18, s2 * 0.158, 0, 0.091);
      else
        for (let j2 = 0; j2 < 3; j2++)
          $e(emitter, [trim, top, pants][j2], 0, 0, 0, 0.187, 0.047).rotation.y = j2 * Math.PI / 3;
      W(emitter, 16777215, -0.068, 0.094, 0.178, 0.053, 0.054, 0.019);
    }
  } else tip.position.z = 0.14;
  return { tail, neck, limbs, held, cast, wand, tip, emitter, pack, panels, front, stance, wings };
}
function palmaHead(style) {
  if (style.id === "rue") return { ...style, palma: true, scarf: 15288144, trim: 9227090 };
  if (style.id === "fen") return { ...style, palma: true, coat: 7329971, scarf: 16361249, accent: 16773326 };
  return style;
}
function palmaDetails(actor, style, id, low) {
  const [top, pants, hem, trim, cut, gear, hat] = palmaCloth[id];
  const head = actor.crown, { pack, limbs } = actor.outfit;
  const brass = 16762202, white = 16774362, navy = 1385786;
  if (["quin", "senn", "muir", "tarn"].includes(id))
    secondOutfit(actor, { ...style, coat: top, accent: trim, trim: hem, scarf: trim });
  if (hat === "shades" && id !== "vesk" || hat === "goggles") {
    const swim = hat !== "shades", y2 = swim ? 0.162 : -0.045;
    for (let s2 of q) {
      const frame = H(head, s2 * 0.215, y2, 0.461);
      frame.rotation.y = s2 * 0.34;
      if (swim) {
        W(frame, navy, 0, 0, 0, 0.196, 0.141, 0.056);
        W(frame, 34725, 0, 0, 0.037, 0.173, 0.117, 0.048);
        $e(frame, hem, 0, 0, 0.054, 0.144, 0.02).scale.set(0.167, 0.111, 0.121);
      } else {
        U(frame, hem, 0, 0, 0, 0.385, 0.232, 0.082, 0.04);
        U(frame, id === "nix" ? 6693464 : 1122361, 0, -3e-3, 0.03, 0.36, 0.215, 0.062, 0.03);
      }
      U(frame, 9359327, -0.062, 0.032, swim ? 0.079 : 0.064, 0.034, 0.107, 0.011).rotation.z = -0.51;
      tt(head, swim ? trim : navy, [0.377 * s2, y2 + 0.046, 0.411], [0.49 * s2, y2 + 0.04, 0.021], 0.027);
    }
    U(head, swim ? navy : brass, 0, y2 + 0.025, 0.511, 0.125, 0.031, 0.043);
  }
  if (hat === "dive" || hat === "snorkel") {
    G(
      head,
      trim,
      [
        [0.24, -0.228, 0.394],
        [0.541, -0.122, 0.179],
        [0.558, 0.366, 0.071],
        [0.663, 0.577, 0.101]
      ],
      0.046
    );
    tt(head, top, [0.641, 0.531, 0.095], [0.687, 0.642, 0.118], 0.066);
  }
  if (hat === "flower" || hat === "shadecap") {
    const s2 = id === "rue" ? -1 : 1;
    const y2 = id === "rue" ? 0.303 : 0.201;
    for (let i2 of q) W(head, 4499806, 0.433 * s2, y2 + i2 * 0.101, 0.298, 0.077, 0.141, 0.044).rotation.z = s2 * i2 * 0.586;
    palmaBloom(head, 0.423 * s2, y2, id === "rue" ? 0.506 : 0.395, 0.176, id === "kiri" ? trim : hem, trim).rotation.y = 0.35 * s2;
  }
  if (hat === "sunhat" || hat === "pillbox" || hat === "cap") {
    const wide = hat === "sunhat", cap = hat === "cap";
    const hatRoot = H(head, 0, id === "tor" ? 0.653 : wide ? 0.527 : 0.531, -0.052);
    hatRoot.rotation.z = wide ? -0.133 : -0.073;
    const r2 = wide ? 0.49 : cap ? 0.381 : 0.312;
    if (wide) W(hatRoot, 16764803, 0, -0.043, 0, 0.807, 0.063, 0.763, 24);
    if (cap) W(hatRoot, navy, 0, -0.052, 0.226, 0.397, 0.046, 0.343);
    Qe(hatRoot, wide ? 16768662 : cap ? white : top, 0, 0.079, 0, r2 * 1.032, r2, 0.221, 20);
    Qe(hatRoot, wide ? trim : cap ? navy : hem, 0, 0.012, 0, r2 * 1.019, r2 * 1.025, 0.066, 20);
    W(hatRoot, wide ? 16768662 : cap ? white : top, 0, 0.175, 0, r2 * 1.04, 0.052, r2 * 1.04, 18);
    et(hatRoot, wide ? top : brass, 0, 0.166, 0, r2 * 1.029, 0.014, 20);
    if (wide) palmaBloom(hatRoot, 0.213, 0.088, 0.449, 0.11, top);
    else W(hatRoot, brass, 0, 0.085, r2 * 1.04, 0.059, 0.072, 0.019);
  }
  if (hat === "band" || hat === "spa") {
    const spa = hat === "spa";
    const band = H(head, 0, spa ? 0.356 : 0.176);
    band.rotation.z = spa ? 0.139 : -0.097;
    W(band, spa ? top : trim, 0, 0, 0, 0.548, spa ? 0.221 : 0.094, 0.563, 18);
    if (spa) {
      W(band, white, 0, 0.138, -0.066, 0.498, 0.235, 0.514);
      W(band, top, 0.146, 0.208, 0.302, 0.274, 0.154, 0.169).rotation.z = -0.477;
      palmaBloom(band, 0.332, 0.126, 0.411, 0.104, hem);
    }
  }
  if (gear === "board" || gear === "disc" && id === "nix") {
    const board = H(pack, 0, 0.386, -0.437);
    board.rotation.z = 0.891;
    W(board, hem, 0, 0, 0, 0.259, 0.995, 0.088);
    for (let j2 = -1; j2 <= 1; j2++) W(board, j2 ? trim : top, j2 * 0.066, 0, -0.079, 0.029, 0.886, 0.025);
    W(board, trim, 0, -0.68, -0.144, 0.031, 0.191, 0.135);
  }
  if (gear === "tray") {
    const tray = H(limbs[1].palm, 0.09, 0.07, 0.184);
    tray.rotation.x = 1.32;
    Qe(tray, brass, 0, 0, 0, 0.256, 0.238, 0.029);
    Qe(tray, white, 0, 0.096, 0, 0.079, 0.057, 0.169);
    W(tray, trim, 0, 0.179, 0, 0.073, 0.018, 0.073);
    tt(tray, top, [0, 0.122, 0], [0.056, 0.271, 0], 0.012);
  }
  if (gear === "ring" || gear === "tank") {
    if (gear === "tank")
      for (let side of q) {
        const tank = H(pack, side * 0.173, 0.36, -0.363);
        Qe(tank, trim, 0, 0, 0, 0.131, 0.131, 0.599);
        for (const s2 of q) {
          W(tank, navy, 0, s2 * 0.287, 0, 0.134, 0.09, 0.134);
          et(tank, hem, 0, s2 * 0.21, 0, 0.133, 0.025);
        }
      }
    const buoy = H(pack, 0, 0.136, gear === "ring" && id === "muir" ? -0.689 : -0.398);
    palmaRing(buoy, 0.43, 0.109, trim, white);
  }
}
function fitGoggles(head, low, resort) {
  const brass = resort ? 16767878 : 15047234;
  const leather = 4400169;
  const glass = resort ? 34473 : 25200;
  const n2 = low ? 10 : 22;
  for (const side of [-1, 1]) {
    const lens = H(head, 0.214 * side, 0.372, 0.453);
    lens.rotation.set(-0.31, side * 0.327, side * 0.1);
    W(lens, leather, 0, 0, -0.034, 0.222, 0.218, 0.103, n2);
    $e(lens, 8142882, 0, 0, 0.021, 0.184, 0.038, n2);
    $e(lens, brass, 0, 0, 0.049, 0.171, 0.026, n2);
    W(lens, glass, 0, 0, 0.044, 0.157, 0.157, 0.046, n2);
    W(lens, 3464926, 0.022, -0.047, 0.067, 0.107, 0.081, 0.025, n2);
    W(lens, 15204351, -0.049, 0.073, 0.085, 0.052, 0.017, 9e-3, 8).rotation.z = 0.53;
    const band = [[0.336 * side, 0.36, 0.378], [0.539 * side, 0.327, 0.132], [0.547 * side, 0.286, -0.166], [0.436 * side, 0.258, -0.453], [0.217 * side, 0.25, -0.572], [0, 0.25, -0.594]];
    G(head, leather, band, 0.069, low ? 6 : 12);
    const buckle = H(head, 0.523 * side, 0.336, 0.243);
    buckle.rotation.y = side * 1.02;
    U(buckle, brass, 0, 0, 0, 0.129, 0.13, 0.062, 0.018);
    U(buckle, leather, 0, 0, 0.031, 0.084, 0.081, 0.018, 7e-3);
    W(buckle, 16771489, 0, 0, 0.04, 0.024);
  }
  U(head, leather, 0, 0.36, 0.48, 0.201, 0.107, 0.085, 0.034);
  U(head, brass, 0, 0.373, 0.524, 0.087, 0.076, 0.051, 0.016);
}
function prismRack(pack, cloth, pool) {
  const edge = pool ? 16766342 : 15974518;
  for (const s2 of [-1, 1]) {
    const mount = H(pack, 0.31 * s2, 0.486, -0.339);
    mount.rotation.z = -s2 * 0.175;
    tt(mount, cloth, [0, 0, 0], [s2 * 0.449, 4e-3, -0.037], 0.096, 0.106);
    for (let j2 = 0; j2 < 3; j2++) {
      const pin = H(mount, s2 * (0.075 + 0.164 * j2), 0.011, -0.064);
      pin.rotation.z = -s2 * (0.064 + j2 * 0.32);
      const height = [0.491, 0.763, 0.518][j2];
      const color = (pool ? [1689282, 16757572, 41935] : [3582891, 8454132, 6908856])[j2];
      J(pin, color, [[0, 0.06, 0.048], [height * 0.69, 0.111, 0.072], [height, 1e-3, 1e-3]], 5);
      J(pin, edge, [[0, 0.088, 0.067], [0.12, 0.089, 0.07], [0.14, 0.097, 0.081], [0.155, 0.093, 0.072]], 7);
      tt(pin, 16774095, [0, 0.157, 0.056], [0, height * 0.69, 0.073], 0.012, 9e-3);
      tt(pin, 15400959, [0, height * 0.69, 0.072], [0, height, 0], 9e-3, 4e-3);
    }
  }
}
