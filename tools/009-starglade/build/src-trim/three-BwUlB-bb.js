var e = 1e3, t = 1001, n = 1002, r = 1003, i = 1006, a = 1008, o = 1009, s = 1012, c = 1014, l = 1015, u = 1016, d = 1017, f = 1018, p = 1020, m = 1023, h = 1026, g = 1027, _ = 1028, v = 1029, y = 1030, b = 1031, x = 1033, S = 2300, C = 2301, w = 2302, T = 2303, E = 2400, D = 2401, O = 2402, k = 3201, A = `srgb`, j = `srgb-linear`, M = `linear`, N = `srgb`, P = 7680, ee = 7681, F = 7682, I = 35044, te = 35048, ne = 2e3;
function L(e23) {
  for (let t2 = e23.length - 1; t2 >= 0; --t2) if (e23[t2] >= 65535) return true;
  return false;
}
function re(e23) {
  return ArrayBuffer.isView(e23) && !(e23 instanceof DataView);
}
function ie(e23) {
  return document.createElementNS(`http://www.w3.org/1999/xhtml`, e23);
}
function ae() {
  let e23 = ie(`canvas`);
  return e23.style.display = `block`, e23;
}
var oe = {};
function se(...e23) {
  let t2 = `THREE.` + e23.shift();
  console.log(t2, ...e23);
}
function ce(e23) {
  let t2 = e23[0];
  if (typeof t2 == `string` && t2.startsWith(`TSL:`)) {
    let t3 = e23[1];
    t3 && t3.isStackTrace ? e23[0] += ` ` + t3.getLocation() : e23[1] = `Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`;
  }
  return e23;
}
function R(...e23) {
  e23 = ce(e23);
  let t2 = `THREE.` + e23.shift();
  {
    let n2 = e23[0];
    n2 && n2.isStackTrace ? console.warn(n2.getError(t2)) : console.warn(t2, ...e23);
  }
}
function z(...e23) {
  e23 = ce(e23);
  let t2 = `THREE.` + e23.shift();
  {
    let n2 = e23[0];
    n2 && n2.isStackTrace ? console.error(n2.getError(t2)) : console.error(t2, ...e23);
  }
}
function le(...e23) {
  let t2 = e23.join(` `);
  t2 in oe || (oe[t2] = true, R(...e23));
}
function ue(e23, t2, n2) {
  return new Promise(function(r3, i2) {
    function a2() {
      switch (e23.clientWaitSync(t2, e23.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case e23.WAIT_FAILED:
          i2();
          break;
        case e23.TIMEOUT_EXPIRED:
          setTimeout(a2, n2);
          break;
        default:
          r3();
      }
    }
    setTimeout(a2, n2);
  });
}
var de = { 0: 0, 2: 6, 4: 4, 3: 5, 1: 1, 6: 2, 7: 7, 5: 3 }, fe = class {
  addEventListener(e23, t2) {
    this._listeners === void 0 && (this._listeners = {});
    let n2 = this._listeners;
    n2[e23] === void 0 && (n2[e23] = []), n2[e23].indexOf(t2) === -1 && n2[e23].push(t2);
  }
  hasEventListener(e23, t2) {
    let n2 = this._listeners;
    return n2 !== void 0 && n2[e23] !== void 0 && n2[e23].indexOf(t2) !== -1;
  }
  removeEventListener(e23, t2) {
    let n2 = this._listeners;
    if (n2 === void 0) return;
    let r3 = n2[e23];
    if (r3 !== void 0) {
      let e24 = r3.indexOf(t2);
      e24 !== -1 && r3.splice(e24, 1);
    }
  }
  dispatchEvent(e23) {
    let t2 = this._listeners;
    if (t2 === void 0) return;
    let n2 = t2[e23.type];
    if (n2 !== void 0) {
      e23.target = this;
      let t3 = n2.slice(0);
      for (let n3 = 0, r3 = t3.length; n3 < r3; n3++) t3[n3].call(this, e23);
      e23.target = null;
    }
  }
}, B = `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`), pe = 1234567, me = Math.PI / 180, he = 180 / Math.PI;
function ge() {
  let e23 = Math.random() * 4294967295 | 0, t2 = Math.random() * 4294967295 | 0, n2 = Math.random() * 4294967295 | 0, r3 = Math.random() * 4294967295 | 0;
  return (B[e23 & 255] + B[e23 >> 8 & 255] + B[e23 >> 16 & 255] + B[e23 >> 24 & 255] + `-` + B[t2 & 255] + B[t2 >> 8 & 255] + `-` + B[t2 >> 16 & 15 | 64] + B[t2 >> 24 & 255] + `-` + B[n2 & 63 | 128] + B[n2 >> 8 & 255] + `-` + B[n2 >> 16 & 255] + B[n2 >> 24 & 255] + B[r3 & 255] + B[r3 >> 8 & 255] + B[r3 >> 16 & 255] + B[r3 >> 24 & 255]).toLowerCase();
}
function V(e23, t2, n2) {
  return Math.max(t2, Math.min(n2, e23));
}
function _e(e23, t2) {
  return (e23 % t2 + t2) % t2;
}
function ve(e23, t2, n2, r3, i2) {
  return r3 + (e23 - t2) * (i2 - r3) / (n2 - t2);
}
function ye(e23, t2, n2) {
  return e23 === t2 ? 0 : (n2 - e23) / (t2 - e23);
}
function be(e23, t2, n2) {
  return (1 - n2) * e23 + n2 * t2;
}
function xe(e23, t2, n2, r3) {
  return be(e23, t2, 1 - Math.exp(-n2 * r3));
}
function Se(e23, t2 = 1) {
  return t2 - Math.abs(_e(e23, t2 * 2) - t2);
}
function Ce(e23, t2, n2) {
  return e23 <= t2 ? 0 : e23 >= n2 ? 1 : (e23 = (e23 - t2) / (n2 - t2), e23 * e23 * (3 - 2 * e23));
}
function we(e23, t2, n2) {
  return e23 <= t2 ? 0 : e23 >= n2 ? 1 : (e23 = (e23 - t2) / (n2 - t2), e23 * e23 * e23 * (e23 * (e23 * 6 - 15) + 10));
}
function Te(e23, t2) {
  return e23 + Math.floor(Math.random() * (t2 - e23 + 1));
}
function Ee(e23, t2) {
  return e23 + Math.random() * (t2 - e23);
}
function De(e23) {
  return e23 * (0.5 - Math.random());
}
function Oe(e23) {
  e23 !== void 0 && (pe = e23);
  let t2 = pe += 1831565813;
  return t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1), t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61), ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
}
function ke(e23) {
  return e23 * me;
}
function Ae(e23) {
  return e23 * he;
}
function je(e23) {
  return e23 > 0 && Number.isInteger(e23) && 2 ** Math.round(Math.log2(e23)) === e23;
}
function Me(e23) {
  return 2 ** Math.ceil(Math.log(e23) / Math.LN2);
}
function Ne(e23) {
  return 2 ** Math.floor(Math.log(e23) / Math.LN2);
}
function Pe(e23, t2, n2, r3, i2) {
  let a2 = Math.cos, o2 = Math.sin, s2 = a2(n2 / 2), c2 = o2(n2 / 2), l2 = a2((t2 + r3) / 2), u2 = o2((t2 + r3) / 2), d2 = a2((t2 - r3) / 2), f2 = o2((t2 - r3) / 2), p2 = a2((r3 - t2) / 2), m2 = o2((r3 - t2) / 2);
  switch (i2) {
    case `XYX`:
      e23.set(s2 * u2, c2 * d2, c2 * f2, s2 * l2);
      break;
    case `YZY`:
      e23.set(c2 * f2, s2 * u2, c2 * d2, s2 * l2);
      break;
    case `ZXZ`:
      e23.set(c2 * d2, c2 * f2, s2 * u2, s2 * l2);
      break;
    case `XZX`:
      e23.set(s2 * u2, c2 * m2, c2 * p2, s2 * l2);
      break;
    case `YXY`:
      e23.set(c2 * p2, s2 * u2, c2 * m2, s2 * l2);
      break;
    case `ZYZ`:
      e23.set(c2 * m2, c2 * p2, s2 * u2, s2 * l2);
      break;
    default:
      R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: ` + i2);
  }
}
function H(e23) {
  switch (e23.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function Fe(e23, t2) {
  if (t2.constructor === Float32Array) return e23;
  let n2 = H(t2);
  if (n2 === void 0) throw Error(`THREE.MathUtils: Invalid component type.`);
  return Math.max(e23 / n2, -1);
}
function Ie(e23, t2) {
  if (t2.constructor === Float32Array) return e23;
  let n2 = H(t2);
  if (n2 === void 0) throw Error(`THREE.MathUtils: Invalid component type.`);
  return Math.round(e23 * n2);
}
var Le = { DEG2RAD: me, RAD2DEG: he, generateUUID: ge, clamp: V, euclideanModulo: _e, mapLinear: ve, inverseLerp: ye, lerp: be, damp: xe, pingpong: Se, smoothstep: Ce, smootherstep: we, randInt: Te, randFloat: Ee, randFloatSpread: De, seededRandom: Oe, degToRad: ke, radToDeg: Ae, isPowerOfTwo: je, ceilPowerOfTwo: Me, floorPowerOfTwo: Ne, setQuaternionFromProperEuler: Pe, normalize: Ie, denormalize: Fe }, U = class {
  static {
    this.prototype.isVector2 = true;
  }
  constructor(e23 = 0, t2 = 0) {
    this.x = e23, this.y = t2;
  }
  get width() {
    return this.x;
  }
  set width(e23) {
    this.x = e23;
  }
  get height() {
    return this.y;
  }
  set height(e23) {
    this.y = e23;
  }
  set(e23, t2) {
    return this.x = e23, this.y = t2, this;
  }
  setScalar(e23) {
    return this.x = e23, this.y = e23, this;
  }
  setX(e23) {
    return this.x = e23, this;
  }
  setY(e23) {
    return this.y = e23, this;
  }
  setComponent(e23, t2) {
    switch (e23) {
      case 0:
        this.x = t2;
        break;
      case 1:
        this.y = t2;
        break;
      default:
        throw Error(`THREE.Vector2: index is out of range: ` + e23);
    }
    return this;
  }
  getComponent(e23) {
    switch (e23) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw Error(`THREE.Vector2: index is out of range: ` + e23);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e23) {
    return this.x = e23.x, this.y = e23.y, this;
  }
  add(e23) {
    return this.x += e23.x, this.y += e23.y, this;
  }
  addScalar(e23) {
    return this.x += e23, this.y += e23, this;
  }
  addVectors(e23, t2) {
    return this.x = e23.x + t2.x, this.y = e23.y + t2.y, this;
  }
  addScaledVector(e23, t2) {
    return this.x += e23.x * t2, this.y += e23.y * t2, this;
  }
  sub(e23) {
    return this.x -= e23.x, this.y -= e23.y, this;
  }
  subScalar(e23) {
    return this.x -= e23, this.y -= e23, this;
  }
  subVectors(e23, t2) {
    return this.x = e23.x - t2.x, this.y = e23.y - t2.y, this;
  }
  multiply(e23) {
    return this.x *= e23.x, this.y *= e23.y, this;
  }
  multiplyScalar(e23) {
    return this.x *= e23, this.y *= e23, this;
  }
  divide(e23) {
    return this.x /= e23.x, this.y /= e23.y, this;
  }
  divideScalar(e23) {
    return this.multiplyScalar(1 / e23);
  }
  applyMatrix3(e23) {
    let t2 = this.x, n2 = this.y, r3 = e23.elements;
    return this.x = r3[0] * t2 + r3[3] * n2 + r3[6], this.y = r3[1] * t2 + r3[4] * n2 + r3[7], this;
  }
  min(e23) {
    return this.x = Math.min(this.x, e23.x), this.y = Math.min(this.y, e23.y), this;
  }
  max(e23) {
    return this.x = Math.max(this.x, e23.x), this.y = Math.max(this.y, e23.y), this;
  }
  clamp(e23, t2) {
    return this.x = V(this.x, e23.x, t2.x), this.y = V(this.y, e23.y, t2.y), this;
  }
  clampScalar(e23, t2) {
    return this.x = V(this.x, e23, t2), this.y = V(this.y, e23, t2), this;
  }
  clampLength(e23, t2) {
    let n2 = this.length();
    return this.divideScalar(n2 || 1).multiplyScalar(V(n2, e23, t2));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e23) {
    return this.x * e23.x + this.y * e23.y;
  }
  cross(e23) {
    return this.x * e23.y - this.y * e23.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e23) {
    let t2 = Math.sqrt(this.lengthSq() * e23.lengthSq());
    if (t2 === 0) return Math.PI / 2;
    let n2 = this.dot(e23) / t2;
    return Math.acos(V(n2, -1, 1));
  }
  distanceTo(e23) {
    return Math.sqrt(this.distanceToSquared(e23));
  }
  distanceToSquared(e23) {
    let t2 = this.x - e23.x, n2 = this.y - e23.y;
    return t2 * t2 + n2 * n2;
  }
  manhattanDistanceTo(e23) {
    return Math.abs(this.x - e23.x) + Math.abs(this.y - e23.y);
  }
  setLength(e23) {
    return this.normalize().multiplyScalar(e23);
  }
  lerp(e23, t2) {
    return this.x += (e23.x - this.x) * t2, this.y += (e23.y - this.y) * t2, this;
  }
  lerpVectors(e23, t2, n2) {
    return this.x = e23.x + (t2.x - e23.x) * n2, this.y = e23.y + (t2.y - e23.y) * n2, this;
  }
  equals(e23) {
    return e23.x === this.x && e23.y === this.y;
  }
  fromArray(e23, t2 = 0) {
    return this.x = e23[t2], this.y = e23[t2 + 1], this;
  }
  toArray(e23 = [], t2 = 0) {
    return e23[t2] = this.x, e23[t2 + 1] = this.y, e23;
  }
  fromBufferAttribute(e23, t2) {
    return this.x = e23.getX(t2), this.y = e23.getY(t2), this;
  }
  rotateAround(e23, t2) {
    let n2 = Math.cos(t2), r3 = Math.sin(t2), i2 = this.x - e23.x, a2 = this.y - e23.y;
    return this.x = i2 * n2 - a2 * r3 + e23.x, this.y = i2 * r3 + a2 * n2 + e23.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, Re = class {
  constructor(e23 = 0, t2 = 0, n2 = 0, r3 = 1) {
    this.isQuaternion = true, this._x = e23, this._y = t2, this._z = n2, this._w = r3;
  }
  static slerpFlat(e23, t2, n2, r3, i2, a2, o2) {
    let s2 = n2[r3 + 0], c2 = n2[r3 + 1], l2 = n2[r3 + 2], u2 = n2[r3 + 3], d2 = i2[a2 + 0], f2 = i2[a2 + 1], p2 = i2[a2 + 2], m2 = i2[a2 + 3];
    if (u2 !== m2 || s2 !== d2 || c2 !== f2 || l2 !== p2) {
      let e24 = s2 * d2 + c2 * f2 + l2 * p2 + u2 * m2;
      e24 < 0 && (d2 = -d2, f2 = -f2, p2 = -p2, m2 = -m2, e24 = -e24);
      let t3 = 1 - o2;
      if (e24 < 0.9995) {
        let n3 = Math.acos(e24), r4 = Math.sin(n3);
        t3 = Math.sin(t3 * n3) / r4, o2 = Math.sin(o2 * n3) / r4, s2 = s2 * t3 + d2 * o2, c2 = c2 * t3 + f2 * o2, l2 = l2 * t3 + p2 * o2, u2 = u2 * t3 + m2 * o2;
      } else {
        s2 = s2 * t3 + d2 * o2, c2 = c2 * t3 + f2 * o2, l2 = l2 * t3 + p2 * o2, u2 = u2 * t3 + m2 * o2;
        let e25 = 1 / Math.sqrt(s2 * s2 + c2 * c2 + l2 * l2 + u2 * u2);
        s2 *= e25, c2 *= e25, l2 *= e25, u2 *= e25;
      }
    }
    e23[t2] = s2, e23[t2 + 1] = c2, e23[t2 + 2] = l2, e23[t2 + 3] = u2;
  }
  static multiplyQuaternionsFlat(e23, t2, n2, r3, i2, a2) {
    let o2 = n2[r3], s2 = n2[r3 + 1], c2 = n2[r3 + 2], l2 = n2[r3 + 3], u2 = i2[a2], d2 = i2[a2 + 1], f2 = i2[a2 + 2], p2 = i2[a2 + 3];
    return e23[t2] = o2 * p2 + l2 * u2 + s2 * f2 - c2 * d2, e23[t2 + 1] = s2 * p2 + l2 * d2 + c2 * u2 - o2 * f2, e23[t2 + 2] = c2 * p2 + l2 * f2 + o2 * d2 - s2 * u2, e23[t2 + 3] = l2 * p2 - o2 * u2 - s2 * d2 - c2 * f2, e23;
  }
  get x() {
    return this._x;
  }
  set x(e23) {
    this._x = e23, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e23) {
    this._y = e23, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e23) {
    this._z = e23, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e23) {
    this._w = e23, this._onChangeCallback();
  }
  set(e23, t2, n2, r3) {
    return this._x = e23, this._y = t2, this._z = n2, this._w = r3, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e23) {
    return this._x = e23.x, this._y = e23.y, this._z = e23.z, this._w = e23.w, this._onChangeCallback(), this;
  }
  setFromEuler(e23, t2 = true) {
    let n2 = e23._x, r3 = e23._y, i2 = e23._z, a2 = e23._order, o2 = Math.cos, s2 = Math.sin, c2 = o2(n2 / 2), l2 = o2(r3 / 2), u2 = o2(i2 / 2), d2 = s2(n2 / 2), f2 = s2(r3 / 2), p2 = s2(i2 / 2);
    switch (a2) {
      case `XYZ`:
        this._x = d2 * l2 * u2 + c2 * f2 * p2, this._y = c2 * f2 * u2 - d2 * l2 * p2, this._z = c2 * l2 * p2 + d2 * f2 * u2, this._w = c2 * l2 * u2 - d2 * f2 * p2;
        break;
      case `YXZ`:
        this._x = d2 * l2 * u2 + c2 * f2 * p2, this._y = c2 * f2 * u2 - d2 * l2 * p2, this._z = c2 * l2 * p2 - d2 * f2 * u2, this._w = c2 * l2 * u2 + d2 * f2 * p2;
        break;
      case `ZXY`:
        this._x = d2 * l2 * u2 - c2 * f2 * p2, this._y = c2 * f2 * u2 + d2 * l2 * p2, this._z = c2 * l2 * p2 + d2 * f2 * u2, this._w = c2 * l2 * u2 - d2 * f2 * p2;
        break;
      case `ZYX`:
        this._x = d2 * l2 * u2 - c2 * f2 * p2, this._y = c2 * f2 * u2 + d2 * l2 * p2, this._z = c2 * l2 * p2 - d2 * f2 * u2, this._w = c2 * l2 * u2 + d2 * f2 * p2;
        break;
      case `YZX`:
        this._x = d2 * l2 * u2 + c2 * f2 * p2, this._y = c2 * f2 * u2 + d2 * l2 * p2, this._z = c2 * l2 * p2 - d2 * f2 * u2, this._w = c2 * l2 * u2 - d2 * f2 * p2;
        break;
      case `XZY`:
        this._x = d2 * l2 * u2 - c2 * f2 * p2, this._y = c2 * f2 * u2 - d2 * l2 * p2, this._z = c2 * l2 * p2 + d2 * f2 * u2, this._w = c2 * l2 * u2 + d2 * f2 * p2;
        break;
      default:
        R(`Quaternion: .setFromEuler() encountered an unknown order: ` + a2);
    }
    return t2 === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e23, t2) {
    let n2 = t2 / 2, r3 = Math.sin(n2);
    return this._x = e23.x * r3, this._y = e23.y * r3, this._z = e23.z * r3, this._w = Math.cos(n2), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e23) {
    let t2 = e23.elements, n2 = t2[0], r3 = t2[4], i2 = t2[8], a2 = t2[1], o2 = t2[5], s2 = t2[9], c2 = t2[2], l2 = t2[6], u2 = t2[10], d2 = n2 + o2 + u2;
    if (d2 > 0) {
      let e24 = 0.5 / Math.sqrt(d2 + 1);
      this._w = 0.25 / e24, this._x = (l2 - s2) * e24, this._y = (i2 - c2) * e24, this._z = (a2 - r3) * e24;
    } else if (n2 > o2 && n2 > u2) {
      let e24 = 2 * Math.sqrt(1 + n2 - o2 - u2);
      this._w = (l2 - s2) / e24, this._x = 0.25 * e24, this._y = (r3 + a2) / e24, this._z = (i2 + c2) / e24;
    } else if (o2 > u2) {
      let e24 = 2 * Math.sqrt(1 + o2 - n2 - u2);
      this._w = (i2 - c2) / e24, this._x = (r3 + a2) / e24, this._y = 0.25 * e24, this._z = (s2 + l2) / e24;
    } else {
      let e24 = 2 * Math.sqrt(1 + u2 - n2 - o2);
      this._w = (a2 - r3) / e24, this._x = (i2 + c2) / e24, this._y = (s2 + l2) / e24, this._z = 0.25 * e24;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e23, t2) {
    let n2 = e23.dot(t2) + 1;
    return n2 < 1e-8 ? (n2 = 0, Math.abs(e23.x) > Math.abs(e23.z) ? (this._x = -e23.y, this._y = e23.x, this._z = 0, this._w = n2) : (this._x = 0, this._y = -e23.z, this._z = e23.y, this._w = n2)) : (this._x = e23.y * t2.z - e23.z * t2.y, this._y = e23.z * t2.x - e23.x * t2.z, this._z = e23.x * t2.y - e23.y * t2.x, this._w = n2), this.normalize();
  }
  angleTo(e23) {
    return 2 * Math.acos(Math.abs(V(this.dot(e23), -1, 1)));
  }
  rotateTowards(e23, t2) {
    let n2 = this.angleTo(e23);
    if (n2 === 0) return this;
    let r3 = Math.min(1, t2 / n2);
    return this.slerp(e23, r3), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e23) {
    return this._x * e23._x + this._y * e23._y + this._z * e23._z + this._w * e23._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e23 = this.length();
    return e23 === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e23 = 1 / e23, this._x *= e23, this._y *= e23, this._z *= e23, this._w *= e23), this._onChangeCallback(), this;
  }
  multiply(e23) {
    return this.multiplyQuaternions(this, e23);
  }
  premultiply(e23) {
    return this.multiplyQuaternions(e23, this);
  }
  multiplyQuaternions(e23, t2) {
    let n2 = e23._x, r3 = e23._y, i2 = e23._z, a2 = e23._w, o2 = t2._x, s2 = t2._y, c2 = t2._z, l2 = t2._w;
    return this._x = n2 * l2 + a2 * o2 + r3 * c2 - i2 * s2, this._y = r3 * l2 + a2 * s2 + i2 * o2 - n2 * c2, this._z = i2 * l2 + a2 * c2 + n2 * s2 - r3 * o2, this._w = a2 * l2 - n2 * o2 - r3 * s2 - i2 * c2, this._onChangeCallback(), this;
  }
  slerp(e23, t2) {
    let n2 = e23._x, r3 = e23._y, i2 = e23._z, a2 = e23._w, o2 = this.dot(e23);
    o2 < 0 && (n2 = -n2, r3 = -r3, i2 = -i2, a2 = -a2, o2 = -o2);
    let s2 = 1 - t2;
    if (o2 < 0.9995) {
      let e24 = Math.acos(o2), c2 = Math.sin(e24);
      s2 = Math.sin(s2 * e24) / c2, t2 = Math.sin(t2 * e24) / c2, this._x = this._x * s2 + n2 * t2, this._y = this._y * s2 + r3 * t2, this._z = this._z * s2 + i2 * t2, this._w = this._w * s2 + a2 * t2, this._onChangeCallback();
    } else this._x = this._x * s2 + n2 * t2, this._y = this._y * s2 + r3 * t2, this._z = this._z * s2 + i2 * t2, this._w = this._w * s2 + a2 * t2, this.normalize();
    return this;
  }
  slerpQuaternions(e23, t2, n2) {
    return this.copy(e23).slerp(t2, n2);
  }
  random() {
    let e23 = 2 * Math.PI * Math.random(), t2 = 2 * Math.PI * Math.random(), n2 = Math.random(), r3 = Math.sqrt(1 - n2), i2 = Math.sqrt(n2);
    return this.set(r3 * Math.sin(e23), r3 * Math.cos(e23), i2 * Math.sin(t2), i2 * Math.cos(t2));
  }
  equals(e23) {
    return e23._x === this._x && e23._y === this._y && e23._z === this._z && e23._w === this._w;
  }
  fromArray(e23, t2 = 0) {
    return this._x = e23[t2], this._y = e23[t2 + 1], this._z = e23[t2 + 2], this._w = e23[t2 + 3], this._onChangeCallback(), this;
  }
  toArray(e23 = [], t2 = 0) {
    return e23[t2] = this._x, e23[t2 + 1] = this._y, e23[t2 + 2] = this._z, e23[t2 + 3] = this._w, e23;
  }
  fromBufferAttribute(e23, t2) {
    return this._x = e23.getX(t2), this._y = e23.getY(t2), this._z = e23.getZ(t2), this._w = e23.getW(t2), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e23) {
    return this._onChangeCallback = e23, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}, W = class {
  static {
    this.prototype.isVector3 = true;
  }
  constructor(e23 = 0, t2 = 0, n2 = 0) {
    this.x = e23, this.y = t2, this.z = n2;
  }
  set(e23, t2, n2) {
    return n2 === void 0 && (n2 = this.z), this.x = e23, this.y = t2, this.z = n2, this;
  }
  setScalar(e23) {
    return this.x = e23, this.y = e23, this.z = e23, this;
  }
  setX(e23) {
    return this.x = e23, this;
  }
  setY(e23) {
    return this.y = e23, this;
  }
  setZ(e23) {
    return this.z = e23, this;
  }
  setComponent(e23, t2) {
    switch (e23) {
      case 0:
        this.x = t2;
        break;
      case 1:
        this.y = t2;
        break;
      case 2:
        this.z = t2;
        break;
      default:
        throw Error(`THREE.Vector3: index is out of range: ` + e23);
    }
    return this;
  }
  getComponent(e23) {
    switch (e23) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw Error(`THREE.Vector3: index is out of range: ` + e23);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e23) {
    return this.x = e23.x, this.y = e23.y, this.z = e23.z, this;
  }
  add(e23) {
    return this.x += e23.x, this.y += e23.y, this.z += e23.z, this;
  }
  addScalar(e23) {
    return this.x += e23, this.y += e23, this.z += e23, this;
  }
  addVectors(e23, t2) {
    return this.x = e23.x + t2.x, this.y = e23.y + t2.y, this.z = e23.z + t2.z, this;
  }
  addScaledVector(e23, t2) {
    return this.x += e23.x * t2, this.y += e23.y * t2, this.z += e23.z * t2, this;
  }
  sub(e23) {
    return this.x -= e23.x, this.y -= e23.y, this.z -= e23.z, this;
  }
  subScalar(e23) {
    return this.x -= e23, this.y -= e23, this.z -= e23, this;
  }
  subVectors(e23, t2) {
    return this.x = e23.x - t2.x, this.y = e23.y - t2.y, this.z = e23.z - t2.z, this;
  }
  multiply(e23) {
    return this.x *= e23.x, this.y *= e23.y, this.z *= e23.z, this;
  }
  multiplyScalar(e23) {
    return this.x *= e23, this.y *= e23, this.z *= e23, this;
  }
  multiplyVectors(e23, t2) {
    return this.x = e23.x * t2.x, this.y = e23.y * t2.y, this.z = e23.z * t2.z, this;
  }
  applyEuler(e23) {
    return this.applyQuaternion(K.setFromEuler(e23));
  }
  applyAxisAngle(e23, t2) {
    return this.applyQuaternion(K.setFromAxisAngle(e23, t2));
  }
  applyMatrix3(e23) {
    let t2 = this.x, n2 = this.y, r3 = this.z, i2 = e23.elements;
    return this.x = i2[0] * t2 + i2[3] * n2 + i2[6] * r3, this.y = i2[1] * t2 + i2[4] * n2 + i2[7] * r3, this.z = i2[2] * t2 + i2[5] * n2 + i2[8] * r3, this;
  }
  applyNormalMatrix(e23) {
    return this.applyMatrix3(e23).normalize();
  }
  applyMatrix4(e23) {
    let t2 = this.x, n2 = this.y, r3 = this.z, i2 = e23.elements, a2 = 1 / (i2[3] * t2 + i2[7] * n2 + i2[11] * r3 + i2[15]);
    return this.x = (i2[0] * t2 + i2[4] * n2 + i2[8] * r3 + i2[12]) * a2, this.y = (i2[1] * t2 + i2[5] * n2 + i2[9] * r3 + i2[13]) * a2, this.z = (i2[2] * t2 + i2[6] * n2 + i2[10] * r3 + i2[14]) * a2, this;
  }
  applyQuaternion(e23) {
    let t2 = this.x, n2 = this.y, r3 = this.z, i2 = e23.x, a2 = e23.y, o2 = e23.z, s2 = e23.w, c2 = 2 * (a2 * r3 - o2 * n2), l2 = 2 * (o2 * t2 - i2 * r3), u2 = 2 * (i2 * n2 - a2 * t2);
    return this.x = t2 + s2 * c2 + a2 * u2 - o2 * l2, this.y = n2 + s2 * l2 + o2 * c2 - i2 * u2, this.z = r3 + s2 * u2 + i2 * l2 - a2 * c2, this;
  }
  project(e23) {
    return this.applyMatrix4(e23.matrixWorldInverse).applyMatrix4(e23.projectionMatrix);
  }
  unproject(e23) {
    return this.applyMatrix4(e23.projectionMatrixInverse).applyMatrix4(e23.matrixWorld);
  }
  transformDirection(e23) {
    let t2 = this.x, n2 = this.y, r3 = this.z, i2 = e23.elements;
    return this.x = i2[0] * t2 + i2[4] * n2 + i2[8] * r3, this.y = i2[1] * t2 + i2[5] * n2 + i2[9] * r3, this.z = i2[2] * t2 + i2[6] * n2 + i2[10] * r3, this.normalize();
  }
  divide(e23) {
    return this.x /= e23.x, this.y /= e23.y, this.z /= e23.z, this;
  }
  divideScalar(e23) {
    return this.multiplyScalar(1 / e23);
  }
  min(e23) {
    return this.x = Math.min(this.x, e23.x), this.y = Math.min(this.y, e23.y), this.z = Math.min(this.z, e23.z), this;
  }
  max(e23) {
    return this.x = Math.max(this.x, e23.x), this.y = Math.max(this.y, e23.y), this.z = Math.max(this.z, e23.z), this;
  }
  clamp(e23, t2) {
    return this.x = V(this.x, e23.x, t2.x), this.y = V(this.y, e23.y, t2.y), this.z = V(this.z, e23.z, t2.z), this;
  }
  clampScalar(e23, t2) {
    return this.x = V(this.x, e23, t2), this.y = V(this.y, e23, t2), this.z = V(this.z, e23, t2), this;
  }
  clampLength(e23, t2) {
    let n2 = this.length();
    return this.divideScalar(n2 || 1).multiplyScalar(V(n2, e23, t2));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e23) {
    return this.x * e23.x + this.y * e23.y + this.z * e23.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e23) {
    return this.normalize().multiplyScalar(e23);
  }
  lerp(e23, t2) {
    return this.x += (e23.x - this.x) * t2, this.y += (e23.y - this.y) * t2, this.z += (e23.z - this.z) * t2, this;
  }
  lerpVectors(e23, t2, n2) {
    return this.x = e23.x + (t2.x - e23.x) * n2, this.y = e23.y + (t2.y - e23.y) * n2, this.z = e23.z + (t2.z - e23.z) * n2, this;
  }
  cross(e23) {
    return this.crossVectors(this, e23);
  }
  crossVectors(e23, t2) {
    let n2 = e23.x, r3 = e23.y, i2 = e23.z, a2 = t2.x, o2 = t2.y, s2 = t2.z;
    return this.x = r3 * s2 - i2 * o2, this.y = i2 * a2 - n2 * s2, this.z = n2 * o2 - r3 * a2, this;
  }
  projectOnVector(e23) {
    let t2 = e23.lengthSq();
    if (t2 === 0) return this.set(0, 0, 0);
    let n2 = e23.dot(this) / t2;
    return this.copy(e23).multiplyScalar(n2);
  }
  projectOnPlane(e23) {
    return G.copy(this).projectOnVector(e23), this.sub(G);
  }
  reflect(e23) {
    return this.sub(G.copy(e23).multiplyScalar(2 * this.dot(e23)));
  }
  angleTo(e23) {
    let t2 = Math.sqrt(this.lengthSq() * e23.lengthSq());
    if (t2 === 0) return Math.PI / 2;
    let n2 = this.dot(e23) / t2;
    return Math.acos(V(n2, -1, 1));
  }
  distanceTo(e23) {
    return Math.sqrt(this.distanceToSquared(e23));
  }
  distanceToSquared(e23) {
    let t2 = this.x - e23.x, n2 = this.y - e23.y, r3 = this.z - e23.z;
    return t2 * t2 + n2 * n2 + r3 * r3;
  }
  manhattanDistanceTo(e23) {
    return Math.abs(this.x - e23.x) + Math.abs(this.y - e23.y) + Math.abs(this.z - e23.z);
  }
  setFromSpherical(e23) {
    return this.setFromSphericalCoords(e23.radius, e23.phi, e23.theta);
  }
  setFromSphericalCoords(e23, t2, n2) {
    let r3 = Math.sin(t2) * e23;
    return this.x = r3 * Math.sin(n2), this.y = Math.cos(t2) * e23, this.z = r3 * Math.cos(n2), this;
  }
  setFromCylindrical(e23) {
    return this.setFromCylindricalCoords(e23.radius, e23.theta, e23.y);
  }
  setFromCylindricalCoords(e23, t2, n2) {
    return this.x = e23 * Math.sin(t2), this.y = n2, this.z = e23 * Math.cos(t2), this;
  }
  setFromMatrixPosition(e23) {
    let t2 = e23.elements;
    return this.x = t2[12], this.y = t2[13], this.z = t2[14], this;
  }
  setFromMatrixScale(e23) {
    let t2 = this.setFromMatrixColumn(e23, 0).length(), n2 = this.setFromMatrixColumn(e23, 1).length(), r3 = this.setFromMatrixColumn(e23, 2).length();
    return this.x = t2, this.y = n2, this.z = r3, this;
  }
  setFromMatrixColumn(e23, t2) {
    return this.fromArray(e23.elements, t2 * 4);
  }
  setFromMatrix3Column(e23, t2) {
    return this.fromArray(e23.elements, t2 * 3);
  }
  setFromEuler(e23) {
    return this.x = e23._x, this.y = e23._y, this.z = e23._z, this;
  }
  setFromColor(e23) {
    return this.x = e23.r, this.y = e23.g, this.z = e23.b, this;
  }
  equals(e23) {
    return e23.x === this.x && e23.y === this.y && e23.z === this.z;
  }
  fromArray(e23, t2 = 0) {
    return this.x = e23[t2], this.y = e23[t2 + 1], this.z = e23[t2 + 2], this;
  }
  toArray(e23 = [], t2 = 0) {
    return e23[t2] = this.x, e23[t2 + 1] = this.y, e23[t2 + 2] = this.z, e23;
  }
  fromBufferAttribute(e23, t2) {
    return this.x = e23.getX(t2), this.y = e23.getY(t2), this.z = e23.getZ(t2), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let e23 = Math.random() * Math.PI * 2, t2 = Math.random() * 2 - 1, n2 = Math.sqrt(1 - t2 * t2);
    return this.x = n2 * Math.cos(e23), this.y = t2, this.z = n2 * Math.sin(e23), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, G = new W(), K = new Re(), q = class {
  static {
    this.prototype.isMatrix3 = true;
  }
  constructor(e23, t2, n2, r3, i2, a2, o2, s2, c2) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e23 !== void 0 && this.set(e23, t2, n2, r3, i2, a2, o2, s2, c2);
  }
  set(e23, t2, n2, r3, i2, a2, o2, s2, c2) {
    let l2 = this.elements;
    return l2[0] = e23, l2[1] = r3, l2[2] = o2, l2[3] = t2, l2[4] = i2, l2[5] = s2, l2[6] = n2, l2[7] = a2, l2[8] = c2, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e23) {
    let t2 = this.elements, n2 = e23.elements;
    return t2[0] = n2[0], t2[1] = n2[1], t2[2] = n2[2], t2[3] = n2[3], t2[4] = n2[4], t2[5] = n2[5], t2[6] = n2[6], t2[7] = n2[7], t2[8] = n2[8], this;
  }
  extractBasis(e23, t2, n2) {
    return e23.setFromMatrix3Column(this, 0), t2.setFromMatrix3Column(this, 1), n2.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e23) {
    let t2 = e23.elements;
    return this.set(t2[0], t2[4], t2[8], t2[1], t2[5], t2[9], t2[2], t2[6], t2[10]), this;
  }
  multiply(e23) {
    return this.multiplyMatrices(this, e23);
  }
  premultiply(e23) {
    return this.multiplyMatrices(e23, this);
  }
  multiplyMatrices(e23, t2) {
    let n2 = e23.elements, r3 = t2.elements, i2 = this.elements, a2 = n2[0], o2 = n2[3], s2 = n2[6], c2 = n2[1], l2 = n2[4], u2 = n2[7], d2 = n2[2], f2 = n2[5], p2 = n2[8], m2 = r3[0], h2 = r3[3], g2 = r3[6], _2 = r3[1], v2 = r3[4], y2 = r3[7], b2 = r3[2], x2 = r3[5], S2 = r3[8];
    return i2[0] = a2 * m2 + o2 * _2 + s2 * b2, i2[3] = a2 * h2 + o2 * v2 + s2 * x2, i2[6] = a2 * g2 + o2 * y2 + s2 * S2, i2[1] = c2 * m2 + l2 * _2 + u2 * b2, i2[4] = c2 * h2 + l2 * v2 + u2 * x2, i2[7] = c2 * g2 + l2 * y2 + u2 * S2, i2[2] = d2 * m2 + f2 * _2 + p2 * b2, i2[5] = d2 * h2 + f2 * v2 + p2 * x2, i2[8] = d2 * g2 + f2 * y2 + p2 * S2, this;
  }
  multiplyScalar(e23) {
    let t2 = this.elements;
    return t2[0] *= e23, t2[3] *= e23, t2[6] *= e23, t2[1] *= e23, t2[4] *= e23, t2[7] *= e23, t2[2] *= e23, t2[5] *= e23, t2[8] *= e23, this;
  }
  determinant() {
    let e23 = this.elements, t2 = e23[0], n2 = e23[1], r3 = e23[2], i2 = e23[3], a2 = e23[4], o2 = e23[5], s2 = e23[6], c2 = e23[7], l2 = e23[8];
    return t2 * a2 * l2 - t2 * o2 * c2 - n2 * i2 * l2 + n2 * o2 * s2 + r3 * i2 * c2 - r3 * a2 * s2;
  }
  invert() {
    let e23 = this.elements, t2 = e23[0], n2 = e23[1], r3 = e23[2], i2 = e23[3], a2 = e23[4], o2 = e23[5], s2 = e23[6], c2 = e23[7], l2 = e23[8], u2 = l2 * a2 - o2 * c2, d2 = o2 * s2 - l2 * i2, f2 = c2 * i2 - a2 * s2, p2 = t2 * u2 + n2 * d2 + r3 * f2;
    if (p2 === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let m2 = 1 / p2;
    return e23[0] = u2 * m2, e23[1] = (r3 * c2 - l2 * n2) * m2, e23[2] = (o2 * n2 - r3 * a2) * m2, e23[3] = d2 * m2, e23[4] = (l2 * t2 - r3 * s2) * m2, e23[5] = (r3 * i2 - o2 * t2) * m2, e23[6] = f2 * m2, e23[7] = (n2 * s2 - c2 * t2) * m2, e23[8] = (a2 * t2 - n2 * i2) * m2, this;
  }
  transpose() {
    let e23, t2 = this.elements;
    return e23 = t2[1], t2[1] = t2[3], t2[3] = e23, e23 = t2[2], t2[2] = t2[6], t2[6] = e23, e23 = t2[5], t2[5] = t2[7], t2[7] = e23, this;
  }
  getNormalMatrix(e23) {
    return this.setFromMatrix4(e23).invert().transpose();
  }
  transposeIntoArray(e23) {
    let t2 = this.elements;
    return e23[0] = t2[0], e23[1] = t2[3], e23[2] = t2[6], e23[3] = t2[1], e23[4] = t2[4], e23[5] = t2[7], e23[6] = t2[2], e23[7] = t2[5], e23[8] = t2[8], this;
  }
  setUvTransform(e23, t2, n2, r3, i2, a2, o2) {
    let s2 = Math.cos(i2), c2 = Math.sin(i2);
    return this.set(n2 * s2, n2 * c2, -n2 * (s2 * a2 + c2 * o2) + a2 + e23, -r3 * c2, r3 * s2, -r3 * (-c2 * a2 + s2 * o2) + o2 + t2, 0, 0, 1), this;
  }
  scale(e23, t2) {
    return le(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`), this.premultiply(ze.makeScale(e23, t2)), this;
  }
  rotate(e23) {
    return le(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`), this.premultiply(ze.makeRotation(-e23)), this;
  }
  translate(e23, t2) {
    return le(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`), this.premultiply(ze.makeTranslation(e23, t2)), this;
  }
  makeTranslation(e23, t2) {
    return e23.isVector2 ? this.set(1, 0, e23.x, 0, 1, e23.y, 0, 0, 1) : this.set(1, 0, e23, 0, 1, t2, 0, 0, 1), this;
  }
  makeRotation(e23) {
    let t2 = Math.cos(e23), n2 = Math.sin(e23);
    return this.set(t2, -n2, 0, n2, t2, 0, 0, 0, 1), this;
  }
  makeScale(e23, t2) {
    return this.set(e23, 0, 0, 0, t2, 0, 0, 0, 1), this;
  }
  equals(e23) {
    let t2 = this.elements, n2 = e23.elements;
    for (let e24 = 0; e24 < 9; e24++) if (t2[e24] !== n2[e24]) return false;
    return true;
  }
  fromArray(e23, t2 = 0) {
    for (let n2 = 0; n2 < 9; n2++) this.elements[n2] = e23[n2 + t2];
    return this;
  }
  toArray(e23 = [], t2 = 0) {
    let n2 = this.elements;
    return e23[t2] = n2[0], e23[t2 + 1] = n2[1], e23[t2 + 2] = n2[2], e23[t2 + 3] = n2[3], e23[t2 + 4] = n2[4], e23[t2 + 5] = n2[5], e23[t2 + 6] = n2[6], e23[t2 + 7] = n2[7], e23[t2 + 8] = n2[8], e23;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, ze = new q(), Be = new q().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), Ve = new q().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function He() {
  let e23 = { enabled: true, workingColorSpace: j, spaces: {}, convert: function(e24, t3, n3) {
    return this.enabled === false || t3 === n3 || !t3 || !n3 || (this.spaces[t3].transfer === `srgb` && (e24.r = Ue(e24.r), e24.g = Ue(e24.g), e24.b = Ue(e24.b)), this.spaces[t3].primaries !== this.spaces[n3].primaries && (e24.applyMatrix3(this.spaces[t3].toXYZ), e24.applyMatrix3(this.spaces[n3].fromXYZ)), this.spaces[n3].transfer === `srgb` && (e24.r = We(e24.r), e24.g = We(e24.g), e24.b = We(e24.b))), e24;
  }, workingToColorSpace: function(e24, t3) {
    return this.convert(e24, this.workingColorSpace, t3);
  }, colorSpaceToWorking: function(e24, t3) {
    return this.convert(e24, t3, this.workingColorSpace);
  }, getPrimaries: function(e24) {
    return this.spaces[e24].primaries;
  }, getTransfer: function(e24) {
    return e24 === `` ? M : this.spaces[e24].transfer;
  }, getToneMappingMode: function(e24) {
    return this.spaces[e24].outputColorSpaceConfig.toneMappingMode || `standard`;
  }, getLuminanceCoefficients: function(e24, t3 = this.workingColorSpace) {
    return e24.fromArray(this.spaces[t3].luminanceCoefficients);
  }, define: function(e24) {
    Object.assign(this.spaces, e24);
  }, _getMatrix: function(e24, t3, n3) {
    return e24.copy(this.spaces[n3].fromXYZ).multiply(this.spaces[t3].toXYZ);
  }, _getDrawingBufferColorSpace: function(e24) {
    return this.spaces[e24].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(e24 = this.workingColorSpace) {
    return this.spaces[e24].workingColorSpaceConfig.unpackColorSpace;
  } }, t2 = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], n2 = [0.2126, 0.7152, 0.0722], r3 = [0.3127, 0.329];
  return e23.define({ [j]: { primaries: t2, whitePoint: r3, transfer: M, toXYZ: Be, fromXYZ: Ve, luminanceCoefficients: n2, workingColorSpaceConfig: { unpackColorSpace: A }, outputColorSpaceConfig: { drawingBufferColorSpace: A } }, [A]: { primaries: t2, whitePoint: r3, transfer: N, toXYZ: Be, fromXYZ: Ve, luminanceCoefficients: n2, outputColorSpaceConfig: { drawingBufferColorSpace: A } } }), e23;
}
var J = He();
function Ue(e23) {
  return e23 < 0.04045 ? e23 * 0.0773993808 : (e23 * 0.9478672986 + 0.0521327014) ** 2.4;
}
function We(e23) {
  return e23 < 31308e-7 ? e23 * 12.92 : 1.055 * e23 ** 0.41666 - 0.055;
}
var Ge, Ke = class {
  static getDataURL(e23, t2 = `image/png`) {
    if (/^data:/i.test(e23.src) || typeof HTMLCanvasElement > `u`) return e23.src;
    let n2;
    if (e23 instanceof HTMLCanvasElement) n2 = e23;
    else {
      Ge === void 0 && (Ge = ie(`canvas`)), Ge.width = e23.width, Ge.height = e23.height;
      let t3 = Ge.getContext(`2d`);
      e23 instanceof ImageData ? t3.putImageData(e23, 0, 0) : t3.drawImage(e23, 0, 0, e23.width, e23.height), n2 = Ge;
    }
    return n2.toDataURL(t2);
  }
  static sRGBToLinear(e23) {
    if (typeof HTMLImageElement < `u` && e23 instanceof HTMLImageElement || typeof HTMLCanvasElement < `u` && e23 instanceof HTMLCanvasElement || typeof ImageBitmap < `u` && e23 instanceof ImageBitmap) {
      let t2 = ie(`canvas`);
      t2.width = e23.width, t2.height = e23.height;
      let n2 = t2.getContext(`2d`);
      n2.drawImage(e23, 0, 0, e23.width, e23.height);
      let r3 = n2.getImageData(0, 0, e23.width, e23.height), i2 = r3.data;
      for (let e24 = 0; e24 < i2.length; e24++) i2[e24] = Ue(i2[e24] / 255) * 255;
      return n2.putImageData(r3, 0, 0), t2;
    }
    if (e23.data) {
      let t2 = e23.data.slice(0);
      for (let e24 = 0; e24 < t2.length; e24++) t2 instanceof Uint8Array || t2 instanceof Uint8ClampedArray ? t2[e24] = Math.floor(Ue(t2[e24] / 255) * 255) : t2[e24] = Ue(t2[e24]);
      return { data: t2, width: e23.width, height: e23.height };
    }
    return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`), e23;
  }
}, qe = 0, Je = class {
  constructor(e23 = null) {
    this.isTextureSource = true, Object.defineProperty(this, "id", { value: qe++ }), this.uuid = ge(), this.data = e23, this.dataReady = true, this.version = 0;
  }
  getSize(e23) {
    let t2 = this.data;
    return typeof HTMLVideoElement < `u` && t2 instanceof HTMLVideoElement ? e23.set(t2.videoWidth, t2.videoHeight, 0) : typeof VideoFrame < `u` && t2 instanceof VideoFrame ? e23.set(t2.displayWidth, t2.displayHeight, 0) : t2 === null ? e23.set(0, 0, 0) : e23.set(t2.width || 0, t2.height || 0, t2.depth || 0), e23;
  }
  set needsUpdate(e23) {
    e23 === true && this.version++;
  }
  toJSON(e23) {
    let t2 = e23 === void 0 || typeof e23 == `string`;
    if (!t2 && e23.images[this.uuid] !== void 0) return e23.images[this.uuid];
    let n2 = { uuid: this.uuid, url: `` }, r3 = this.data;
    if (r3 !== null) {
      let e24;
      if (Array.isArray(r3)) {
        e24 = [];
        for (let t3 = 0, n3 = r3.length; t3 < n3; t3++) r3[t3].isDataTexture ? e24.push(Ye(r3[t3].image)) : e24.push(Ye(r3[t3]));
      } else e24 = Ye(r3);
      n2.url = e24;
    }
    return t2 || (e23.images[this.uuid] = n2), n2;
  }
};
function Ye(e23) {
  return typeof HTMLImageElement < `u` && e23 instanceof HTMLImageElement || typeof HTMLCanvasElement < `u` && e23 instanceof HTMLCanvasElement || typeof ImageBitmap < `u` && e23 instanceof ImageBitmap ? Ke.getDataURL(e23) : e23.data ? { data: Array.from(e23.data), width: e23.width, height: e23.height, type: e23.data.constructor.name } : (R(`Texture: Unable to serialize Texture.`), {});
}
var Xe = 0, Ze = new W(), Qe = class r2 extends fe {
  constructor(e23 = r2.DEFAULT_IMAGE, n2 = r2.DEFAULT_MAPPING, s2 = t, c2 = t, l2 = i, u2 = a, d2 = m, f2 = o, p2 = r2.DEFAULT_ANISOTROPY, h2 = ``) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: Xe++ }), this.uuid = ge(), this.name = ``, this.source = new Je(e23), this.mipmaps = [], this.mapping = n2, this.channel = 0, this.wrapS = s2, this.wrapT = c2, this.magFilter = l2, this.minFilter = u2, this.anisotropy = p2, this.format = d2, this.internalFormat = null, this.type = f2, this.offset = new U(0, 0), this.repeat = new U(1, 1), this.center = new U(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new q(), this.generateMipmaps = true, this.mipmapsAutoUpdate = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h2, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e23 && e23.depth && e23.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = false, this.normalized = false;
  }
  get width() {
    return this.source.getSize(Ze).x;
  }
  get height() {
    return this.source.getSize(Ze).y;
  }
  get depth() {
    return this.source.getSize(Ze).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e23) {
    this.source.data = e23;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e23, t2) {
    this.updateRanges.push({ start: e23, count: t2 });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e23) {
    return this.name = e23.name, this.source = e23.source, this.mipmaps = e23.mipmaps.slice(0), this.mapping = e23.mapping, this.channel = e23.channel, this.wrapS = e23.wrapS, this.wrapT = e23.wrapT, this.magFilter = e23.magFilter, this.minFilter = e23.minFilter, this.anisotropy = e23.anisotropy, this.format = e23.format, this.internalFormat = e23.internalFormat, this.type = e23.type, this.normalized = e23.normalized, this.offset.copy(e23.offset), this.repeat.copy(e23.repeat), this.center.copy(e23.center), this.rotation = e23.rotation, this.matrixAutoUpdate = e23.matrixAutoUpdate, this.matrix.copy(e23.matrix), this.generateMipmaps = e23.generateMipmaps, this.mipmapsAutoUpdate = e23.mipmapsAutoUpdate, this.premultiplyAlpha = e23.premultiplyAlpha, this.flipY = e23.flipY, this.unpackAlignment = e23.unpackAlignment, this.colorSpace = e23.colorSpace, this.renderTarget = e23.renderTarget, this.isRenderTargetTexture = e23.isRenderTargetTexture, this.isPMREMTexture = e23.isPMREMTexture, this.isArrayTexture = e23.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e23.userData)), this.needsUpdate = true, this;
  }
  setValues(e23) {
    for (let t2 in e23) {
      let n2 = e23[t2];
      if (n2 === void 0) {
        R(`Texture.setValues(): parameter '${t2}' has value of undefined.`);
        continue;
      }
      let r3 = this[t2];
      r3 === void 0 ? R(`Texture.setValues(): property '${t2}' does not exist.`) : r3 && n2 && r3.isVector2 && n2.isVector2 || r3 && n2 && r3.isVector3 && n2.isVector3 || r3 && n2 && r3.isMatrix3 && n2.isMatrix3 ? r3.copy(n2) : this[t2] = n2;
    }
  }
  toJSON(e23) {
    let t2 = e23 === void 0 || typeof e23 == `string`;
    if (!t2 && e23.textures[this.uuid] !== void 0) return e23.textures[this.uuid];
    let n2 = { metadata: { version: 4.7, type: `Texture`, generator: `Texture.toJSON` }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e23).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, mipmapsAutoUpdate: this.mipmapsAutoUpdate, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n2.userData = this.userData), t2 || (e23.textures[this.uuid] = n2), n2;
  }
  dispose() {
    this.dispatchEvent({ type: `dispose` });
  }
  transformUv(r3) {
    if (this.mapping !== 300) return r3;
    if (r3.applyMatrix3(this.matrix), r3.x < 0 || r3.x > 1) switch (this.wrapS) {
      case e:
        r3.x -= Math.floor(r3.x);
        break;
      case t:
        r3.x = r3.x < 0 ? 0 : 1;
        break;
      case n:
        Math.abs(Math.floor(r3.x) % 2) === 1 ? r3.x = Math.ceil(r3.x) - r3.x : r3.x -= Math.floor(r3.x);
    }
    if (r3.y < 0 || r3.y > 1) switch (this.wrapT) {
      case e:
        r3.y -= Math.floor(r3.y);
        break;
      case t:
        r3.y = r3.y < 0 ? 0 : 1;
        break;
      case n:
        Math.abs(Math.floor(r3.y) % 2) === 1 ? r3.y = Math.ceil(r3.y) - r3.y : r3.y -= Math.floor(r3.y);
    }
    return this.flipY && (r3.y = 1 - r3.y), r3;
  }
  set needsUpdate(e23) {
    e23 === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e23) {
    e23 === true && this.pmremVersion++;
  }
};
Qe.DEFAULT_IMAGE = null, Qe.DEFAULT_MAPPING = 300, Qe.DEFAULT_ANISOTROPY = 1;
var $e = class {
  static {
    this.prototype.isVector4 = true;
  }
  constructor(e23 = 0, t2 = 0, n2 = 0, r3 = 1) {
    this.x = e23, this.y = t2, this.z = n2, this.w = r3;
  }
  get width() {
    return this.z;
  }
  set width(e23) {
    this.z = e23;
  }
  get height() {
    return this.w;
  }
  set height(e23) {
    this.w = e23;
  }
  set(e23, t2, n2, r3) {
    return this.x = e23, this.y = t2, this.z = n2, this.w = r3, this;
  }
  setScalar(e23) {
    return this.x = e23, this.y = e23, this.z = e23, this.w = e23, this;
  }
  setX(e23) {
    return this.x = e23, this;
  }
  setY(e23) {
    return this.y = e23, this;
  }
  setZ(e23) {
    return this.z = e23, this;
  }
  setW(e23) {
    return this.w = e23, this;
  }
  setComponent(e23, t2) {
    switch (e23) {
      case 0:
        this.x = t2;
        break;
      case 1:
        this.y = t2;
        break;
      case 2:
        this.z = t2;
        break;
      case 3:
        this.w = t2;
        break;
      default:
        throw Error(`THREE.Vector4: index is out of range: ` + e23);
    }
    return this;
  }
  getComponent(e23) {
    switch (e23) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw Error(`THREE.Vector4: index is out of range: ` + e23);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e23) {
    return this.x = e23.x, this.y = e23.y, this.z = e23.z, this.w = e23.w === void 0 ? 1 : e23.w, this;
  }
  add(e23) {
    return this.x += e23.x, this.y += e23.y, this.z += e23.z, this.w += e23.w, this;
  }
  addScalar(e23) {
    return this.x += e23, this.y += e23, this.z += e23, this.w += e23, this;
  }
  addVectors(e23, t2) {
    return this.x = e23.x + t2.x, this.y = e23.y + t2.y, this.z = e23.z + t2.z, this.w = e23.w + t2.w, this;
  }
  addScaledVector(e23, t2) {
    return this.x += e23.x * t2, this.y += e23.y * t2, this.z += e23.z * t2, this.w += e23.w * t2, this;
  }
  sub(e23) {
    return this.x -= e23.x, this.y -= e23.y, this.z -= e23.z, this.w -= e23.w, this;
  }
  subScalar(e23) {
    return this.x -= e23, this.y -= e23, this.z -= e23, this.w -= e23, this;
  }
  subVectors(e23, t2) {
    return this.x = e23.x - t2.x, this.y = e23.y - t2.y, this.z = e23.z - t2.z, this.w = e23.w - t2.w, this;
  }
  multiply(e23) {
    return this.x *= e23.x, this.y *= e23.y, this.z *= e23.z, this.w *= e23.w, this;
  }
  multiplyScalar(e23) {
    return this.x *= e23, this.y *= e23, this.z *= e23, this.w *= e23, this;
  }
  applyMatrix4(e23) {
    let t2 = this.x, n2 = this.y, r3 = this.z, i2 = this.w, a2 = e23.elements;
    return this.x = a2[0] * t2 + a2[4] * n2 + a2[8] * r3 + a2[12] * i2, this.y = a2[1] * t2 + a2[5] * n2 + a2[9] * r3 + a2[13] * i2, this.z = a2[2] * t2 + a2[6] * n2 + a2[10] * r3 + a2[14] * i2, this.w = a2[3] * t2 + a2[7] * n2 + a2[11] * r3 + a2[15] * i2, this;
  }
  divide(e23) {
    return this.x /= e23.x, this.y /= e23.y, this.z /= e23.z, this.w /= e23.w, this;
  }
  divideScalar(e23) {
    return this.multiplyScalar(1 / e23);
  }
  setAxisAngleFromQuaternion(e23) {
    this.w = 2 * Math.acos(e23.w);
    let t2 = Math.sqrt(1 - e23.w * e23.w);
    return t2 < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e23.x / t2, this.y = e23.y / t2, this.z = e23.z / t2), this;
  }
  setAxisAngleFromRotationMatrix(e23) {
    let t2, n2, r3, i2, a2 = 0.01, o2 = 0.1, s2 = e23.elements, c2 = s2[0], l2 = s2[4], u2 = s2[8], d2 = s2[1], f2 = s2[5], p2 = s2[9], m2 = s2[2], h2 = s2[6], g2 = s2[10];
    if (Math.abs(l2 - d2) < a2 && Math.abs(u2 - m2) < a2 && Math.abs(p2 - h2) < a2) {
      if (Math.abs(l2 + d2) < o2 && Math.abs(u2 + m2) < o2 && Math.abs(p2 + h2) < o2 && Math.abs(c2 + f2 + g2 - 3) < o2) return this.set(1, 0, 0, 0), this;
      t2 = Math.PI;
      let e24 = (c2 + 1) / 2, s3 = (f2 + 1) / 2, _3 = (g2 + 1) / 2, v2 = (l2 + d2) / 4, y2 = (u2 + m2) / 4, b2 = (p2 + h2) / 4;
      return e24 > s3 && e24 > _3 ? e24 < a2 ? (n2 = 0, r3 = 0.707106781, i2 = 0.707106781) : (n2 = Math.sqrt(e24), r3 = v2 / n2, i2 = y2 / n2) : s3 > _3 ? s3 < a2 ? (n2 = 0.707106781, r3 = 0, i2 = 0.707106781) : (r3 = Math.sqrt(s3), n2 = v2 / r3, i2 = b2 / r3) : _3 < a2 ? (n2 = 0.707106781, r3 = 0.707106781, i2 = 0) : (i2 = Math.sqrt(_3), n2 = y2 / i2, r3 = b2 / i2), this.set(n2, r3, i2, t2), this;
    }
    let _2 = Math.sqrt((h2 - p2) * (h2 - p2) + (u2 - m2) * (u2 - m2) + (d2 - l2) * (d2 - l2));
    return Math.abs(_2) < 1e-3 && (_2 = 1), this.x = (h2 - p2) / _2, this.y = (u2 - m2) / _2, this.z = (d2 - l2) / _2, this.w = Math.acos((c2 + f2 + g2 - 1) / 2), this;
  }
  setFromMatrixPosition(e23) {
    let t2 = e23.elements;
    return this.x = t2[12], this.y = t2[13], this.z = t2[14], this.w = t2[15], this;
  }
  min(e23) {
    return this.x = Math.min(this.x, e23.x), this.y = Math.min(this.y, e23.y), this.z = Math.min(this.z, e23.z), this.w = Math.min(this.w, e23.w), this;
  }
  max(e23) {
    return this.x = Math.max(this.x, e23.x), this.y = Math.max(this.y, e23.y), this.z = Math.max(this.z, e23.z), this.w = Math.max(this.w, e23.w), this;
  }
  clamp(e23, t2) {
    return this.x = V(this.x, e23.x, t2.x), this.y = V(this.y, e23.y, t2.y), this.z = V(this.z, e23.z, t2.z), this.w = V(this.w, e23.w, t2.w), this;
  }
  clampScalar(e23, t2) {
    return this.x = V(this.x, e23, t2), this.y = V(this.y, e23, t2), this.z = V(this.z, e23, t2), this.w = V(this.w, e23, t2), this;
  }
  clampLength(e23, t2) {
    let n2 = this.length();
    return this.divideScalar(n2 || 1).multiplyScalar(V(n2, e23, t2));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e23) {
    return this.x * e23.x + this.y * e23.y + this.z * e23.z + this.w * e23.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e23) {
    return this.normalize().multiplyScalar(e23);
  }
  lerp(e23, t2) {
    return this.x += (e23.x - this.x) * t2, this.y += (e23.y - this.y) * t2, this.z += (e23.z - this.z) * t2, this.w += (e23.w - this.w) * t2, this;
  }
  lerpVectors(e23, t2, n2) {
    return this.x = e23.x + (t2.x - e23.x) * n2, this.y = e23.y + (t2.y - e23.y) * n2, this.z = e23.z + (t2.z - e23.z) * n2, this.w = e23.w + (t2.w - e23.w) * n2, this;
  }
  equals(e23) {
    return e23.x === this.x && e23.y === this.y && e23.z === this.z && e23.w === this.w;
  }
  fromArray(e23, t2 = 0) {
    return this.x = e23[t2], this.y = e23[t2 + 1], this.z = e23[t2 + 2], this.w = e23[t2 + 3], this;
  }
  toArray(e23 = [], t2 = 0) {
    return e23[t2] = this.x, e23[t2 + 1] = this.y, e23[t2 + 2] = this.z, e23[t2 + 3] = this.w, e23;
  }
  fromBufferAttribute(e23, t2) {
    return this.x = e23.getX(t2), this.y = e23.getY(t2), this.z = e23.getZ(t2), this.w = e23.getW(t2), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}, et = class extends fe {
  constructor(e23 = 1, t2 = 1, n2 = {}) {
    super(), n2 = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: i, depthBuffer: true, stencilBuffer: false, resolveColorBuffer: true, resolveDepthBuffer: true, resolveStencilBuffer: true, storeMultisampledColorBuffer: true, storeMultisampledDepthBuffer: true, storeMultisampledStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false, useArrayDepthTexture: false }, n2), this.isRenderTarget = true, this.width = e23, this.height = t2, this.depth = n2.depth, this.scissor = new $e(0, 0, e23, t2), this.scissorTest = false, this.viewport = new $e(0, 0, e23, t2), this.textures = [];
    let r3 = n2.count;
    for (let i2 = 0; i2 < r3; i2++) this.textures[i2] = new Qe({ width: e23, height: t2, depth: n2.depth }), this.textures[i2].isRenderTargetTexture = true, this.textures[i2].renderTarget = this;
    this._setTextureOptions(n2), this.depthBuffer = n2.depthBuffer, this.stencilBuffer = n2.stencilBuffer, this.resolveColorBuffer = n2.resolveColorBuffer, this.resolveDepthBuffer = n2.resolveDepthBuffer, this.resolveStencilBuffer = n2.resolveStencilBuffer, this.storeMultisampledColorBuffer = n2.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = n2.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = n2.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = n2.depthTexture, this.samples = n2.samples, this.multiview = n2.multiview, this.useArrayDepthTexture = n2.useArrayDepthTexture;
  }
  _setTextureOptions(e23 = {}) {
    let t2 = { minFilter: i, generateMipmaps: false, flipY: false, internalFormat: null };
    e23.mapping !== void 0 && (t2.mapping = e23.mapping), e23.wrapS !== void 0 && (t2.wrapS = e23.wrapS), e23.wrapT !== void 0 && (t2.wrapT = e23.wrapT), e23.wrapR !== void 0 && (t2.wrapR = e23.wrapR), e23.magFilter !== void 0 && (t2.magFilter = e23.magFilter), e23.minFilter !== void 0 && (t2.minFilter = e23.minFilter), e23.format !== void 0 && (t2.format = e23.format), e23.type !== void 0 && (t2.type = e23.type), e23.anisotropy !== void 0 && (t2.anisotropy = e23.anisotropy), e23.colorSpace !== void 0 && (t2.colorSpace = e23.colorSpace), e23.flipY !== void 0 && (t2.flipY = e23.flipY), e23.generateMipmaps !== void 0 && (t2.generateMipmaps = e23.generateMipmaps), e23.mipmapsAutoUpdate !== void 0 && (t2.mipmapsAutoUpdate = e23.mipmapsAutoUpdate), e23.internalFormat !== void 0 && (t2.internalFormat = e23.internalFormat);
    for (let e24 = 0; e24 < this.textures.length; e24++) this.textures[e24].setValues(t2);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e23) {
    this.textures[0] = e23;
  }
  set depthTexture(e23) {
    this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e23 !== null && e23.renderTarget === null && (e23.renderTarget = this), this._depthTexture = e23;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e23, t2, n2 = 1) {
    if (this.width !== e23 || this.height !== t2 || this.depth !== n2) {
      this.width = e23, this.height = t2, this.depth = n2;
      for (let r3 = 0, i2 = this.textures.length; r3 < i2; r3++) this.textures[r3].image.width = e23, this.textures[r3].image.height = t2, this.textures[r3].image.depth = n2, this.textures[r3].isData3DTexture !== true && (this.textures[r3].isArrayTexture = this.textures[r3].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e23, t2), this.scissor.set(0, 0, e23, t2);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e23) {
    this.width = e23.width, this.height = e23.height, this.depth = e23.depth, this.scissor.copy(e23.scissor), this.scissorTest = e23.scissorTest, this.viewport.copy(e23.viewport), this.textures.length = 0;
    for (let t2 = 0, n2 = e23.textures.length; t2 < n2; t2++) {
      this.textures[t2] = e23.textures[t2].clone(), this.textures[t2].isRenderTargetTexture = true, this.textures[t2].renderTarget = this;
      let n3 = Object.assign({}, e23.textures[t2].image);
      this.textures[t2].source = new Je(n3);
    }
    if (this.depthBuffer = e23.depthBuffer, this.stencilBuffer = e23.stencilBuffer, this.resolveColorBuffer = e23.resolveColorBuffer, this.resolveDepthBuffer = e23.resolveDepthBuffer, this.resolveStencilBuffer = e23.resolveStencilBuffer, this.storeMultisampledColorBuffer = e23.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e23.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e23.storeMultisampledStencilBuffer, e23.depthTexture !== null) {
      if (e23.depthTexture.renderTarget === e23) {
        let t2 = e23.depthTexture.clone();
        t2.renderTarget = null, this.depthTexture = t2;
      } else this.depthTexture = e23.depthTexture;
    } else this.depthTexture = null;
    return this.samples = e23.samples, this.multiview = e23.multiview, this.useArrayDepthTexture = e23.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: `dispose` });
  }
}, tt = class extends et {
  constructor(e23 = 1, t2 = 1, n2 = {}) {
    super(e23, t2, n2), this.isWebGLRenderTarget = true;
  }
}, nt = class extends Qe {
  constructor(e23 = null, n2 = 1, i2 = 1, a2 = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e23, width: n2, height: i2, depth: a2 }, this.magFilter = r, this.minFilter = r, this.wrapR = t, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  copy(e23) {
    return super.copy(e23), this.wrapR = e23.wrapR, this;
  }
  addLayerUpdate(e23) {
    this.layerUpdates.add(e23);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}, rt = class extends Qe {
  constructor(e23 = null, n2 = 1, i2 = 1, a2 = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e23, width: n2, height: i2, depth: a2 }, this.magFilter = r, this.minFilter = r, this.wrapR = t, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
  copy(e23) {
    return super.copy(e23), this.wrapR = e23.wrapR, this;
  }
}, Y = class e2 {
  static {
    this.prototype.isMatrix4 = true;
  }
  constructor(e23, t2, n2, r3, i2, a2, o2, s2, c2, l2, u2, d2, f2, p2, m2, h2) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e23 !== void 0 && this.set(e23, t2, n2, r3, i2, a2, o2, s2, c2, l2, u2, d2, f2, p2, m2, h2);
  }
  set(e23, t2, n2, r3, i2, a2, o2, s2, c2, l2, u2, d2, f2, p2, m2, h2) {
    let g2 = this.elements;
    return g2[0] = e23, g2[4] = t2, g2[8] = n2, g2[12] = r3, g2[1] = i2, g2[5] = a2, g2[9] = o2, g2[13] = s2, g2[2] = c2, g2[6] = l2, g2[10] = u2, g2[14] = d2, g2[3] = f2, g2[7] = p2, g2[11] = m2, g2[15] = h2, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new e2().fromArray(this.elements);
  }
  copy(e23) {
    let t2 = this.elements, n2 = e23.elements;
    return t2[0] = n2[0], t2[1] = n2[1], t2[2] = n2[2], t2[3] = n2[3], t2[4] = n2[4], t2[5] = n2[5], t2[6] = n2[6], t2[7] = n2[7], t2[8] = n2[8], t2[9] = n2[9], t2[10] = n2[10], t2[11] = n2[11], t2[12] = n2[12], t2[13] = n2[13], t2[14] = n2[14], t2[15] = n2[15], this;
  }
  copyPosition(e23) {
    let t2 = this.elements, n2 = e23.elements;
    return t2[12] = n2[12], t2[13] = n2[13], t2[14] = n2[14], this;
  }
  setFromMatrix3(e23) {
    let t2 = e23.elements;
    return this.set(t2[0], t2[3], t2[6], 0, t2[1], t2[4], t2[7], 0, t2[2], t2[5], t2[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e23, t2, n2) {
    return this.determinantAffine() === 0 ? (e23.set(1, 0, 0), t2.set(0, 1, 0), n2.set(0, 0, 1), this) : (e23.setFromMatrixColumn(this, 0), t2.setFromMatrixColumn(this, 1), n2.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e23, t2, n2) {
    return this.set(e23.x, t2.x, n2.x, 0, e23.y, t2.y, n2.y, 0, e23.z, t2.z, n2.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e23) {
    if (e23.determinantAffine() === 0) return this.identity();
    let t2 = this.elements, n2 = e23.elements, r3 = 1 / it.setFromMatrixColumn(e23, 0).length(), i2 = 1 / it.setFromMatrixColumn(e23, 1).length(), a2 = 1 / it.setFromMatrixColumn(e23, 2).length();
    return t2[0] = n2[0] * r3, t2[1] = n2[1] * r3, t2[2] = n2[2] * r3, t2[3] = 0, t2[4] = n2[4] * i2, t2[5] = n2[5] * i2, t2[6] = n2[6] * i2, t2[7] = 0, t2[8] = n2[8] * a2, t2[9] = n2[9] * a2, t2[10] = n2[10] * a2, t2[11] = 0, t2[12] = 0, t2[13] = 0, t2[14] = 0, t2[15] = 1, this;
  }
  makeRotationFromEuler(e23) {
    let t2 = this.elements, n2 = e23.x, r3 = e23.y, i2 = e23.z, a2 = Math.cos(n2), o2 = Math.sin(n2), s2 = Math.cos(r3), c2 = Math.sin(r3), l2 = Math.cos(i2), u2 = Math.sin(i2);
    if (e23.order === `XYZ`) {
      let e24 = a2 * l2, n3 = a2 * u2, r4 = o2 * l2, i3 = o2 * u2;
      t2[0] = s2 * l2, t2[4] = -s2 * u2, t2[8] = c2, t2[1] = n3 + r4 * c2, t2[5] = e24 - i3 * c2, t2[9] = -o2 * s2, t2[2] = i3 - e24 * c2, t2[6] = r4 + n3 * c2, t2[10] = a2 * s2;
    } else if (e23.order === `YXZ`) {
      let e24 = s2 * l2, n3 = s2 * u2, r4 = c2 * l2, i3 = c2 * u2;
      t2[0] = e24 + i3 * o2, t2[4] = r4 * o2 - n3, t2[8] = a2 * c2, t2[1] = a2 * u2, t2[5] = a2 * l2, t2[9] = -o2, t2[2] = n3 * o2 - r4, t2[6] = i3 + e24 * o2, t2[10] = a2 * s2;
    } else if (e23.order === `ZXY`) {
      let e24 = s2 * l2, n3 = s2 * u2, r4 = c2 * l2, i3 = c2 * u2;
      t2[0] = e24 - i3 * o2, t2[4] = -a2 * u2, t2[8] = r4 + n3 * o2, t2[1] = n3 + r4 * o2, t2[5] = a2 * l2, t2[9] = i3 - e24 * o2, t2[2] = -a2 * c2, t2[6] = o2, t2[10] = a2 * s2;
    } else if (e23.order === `ZYX`) {
      let e24 = a2 * l2, n3 = a2 * u2, r4 = o2 * l2, i3 = o2 * u2;
      t2[0] = s2 * l2, t2[4] = r4 * c2 - n3, t2[8] = e24 * c2 + i3, t2[1] = s2 * u2, t2[5] = i3 * c2 + e24, t2[9] = n3 * c2 - r4, t2[2] = -c2, t2[6] = o2 * s2, t2[10] = a2 * s2;
    } else if (e23.order === `YZX`) {
      let e24 = a2 * s2, n3 = a2 * c2, r4 = o2 * s2, i3 = o2 * c2;
      t2[0] = s2 * l2, t2[4] = i3 - e24 * u2, t2[8] = r4 * u2 + n3, t2[1] = u2, t2[5] = a2 * l2, t2[9] = -o2 * l2, t2[2] = -c2 * l2, t2[6] = n3 * u2 + r4, t2[10] = e24 - i3 * u2;
    } else if (e23.order === `XZY`) {
      let e24 = a2 * s2, n3 = a2 * c2, r4 = o2 * s2, i3 = o2 * c2;
      t2[0] = s2 * l2, t2[4] = -u2, t2[8] = c2 * l2, t2[1] = e24 * u2 + i3, t2[5] = a2 * l2, t2[9] = n3 * u2 - r4, t2[2] = r4 * u2 - n3, t2[6] = o2 * l2, t2[10] = i3 * u2 + e24;
    }
    return t2[3] = 0, t2[7] = 0, t2[11] = 0, t2[12] = 0, t2[13] = 0, t2[14] = 0, t2[15] = 1, this;
  }
  makeRotationFromQuaternion(e23) {
    return this.compose(ot, e23, st);
  }
  lookAt(e23, t2, n2) {
    let r3 = this.elements;
    return ut.subVectors(e23, t2), ut.lengthSq() === 0 && (ut.z = 1), ut.normalize(), ct.crossVectors(n2, ut), ct.lengthSq() === 0 && (Math.abs(n2.z) === 1 ? ut.x += 1e-4 : ut.z += 1e-4, ut.normalize(), ct.crossVectors(n2, ut)), ct.normalize(), lt.crossVectors(ut, ct), r3[0] = ct.x, r3[4] = lt.x, r3[8] = ut.x, r3[1] = ct.y, r3[5] = lt.y, r3[9] = ut.y, r3[2] = ct.z, r3[6] = lt.z, r3[10] = ut.z, this;
  }
  multiply(e23) {
    return this.multiplyMatrices(this, e23);
  }
  premultiply(e23) {
    return this.multiplyMatrices(e23, this);
  }
  multiplyMatrices(e23, t2) {
    let n2 = e23.elements, r3 = t2.elements, i2 = this.elements, a2 = n2[0], o2 = n2[4], s2 = n2[8], c2 = n2[12], l2 = n2[1], u2 = n2[5], d2 = n2[9], f2 = n2[13], p2 = n2[2], m2 = n2[6], h2 = n2[10], g2 = n2[14], _2 = n2[3], v2 = n2[7], y2 = n2[11], b2 = n2[15], x2 = r3[0], S2 = r3[4], C2 = r3[8], w2 = r3[12], T2 = r3[1], E2 = r3[5], D2 = r3[9], O2 = r3[13], k2 = r3[2], A2 = r3[6], j2 = r3[10], M2 = r3[14], N2 = r3[3], P2 = r3[7], ee2 = r3[11], F2 = r3[15];
    return i2[0] = a2 * x2 + o2 * T2 + s2 * k2 + c2 * N2, i2[4] = a2 * S2 + o2 * E2 + s2 * A2 + c2 * P2, i2[8] = a2 * C2 + o2 * D2 + s2 * j2 + c2 * ee2, i2[12] = a2 * w2 + o2 * O2 + s2 * M2 + c2 * F2, i2[1] = l2 * x2 + u2 * T2 + d2 * k2 + f2 * N2, i2[5] = l2 * S2 + u2 * E2 + d2 * A2 + f2 * P2, i2[9] = l2 * C2 + u2 * D2 + d2 * j2 + f2 * ee2, i2[13] = l2 * w2 + u2 * O2 + d2 * M2 + f2 * F2, i2[2] = p2 * x2 + m2 * T2 + h2 * k2 + g2 * N2, i2[6] = p2 * S2 + m2 * E2 + h2 * A2 + g2 * P2, i2[10] = p2 * C2 + m2 * D2 + h2 * j2 + g2 * ee2, i2[14] = p2 * w2 + m2 * O2 + h2 * M2 + g2 * F2, i2[3] = _2 * x2 + v2 * T2 + y2 * k2 + b2 * N2, i2[7] = _2 * S2 + v2 * E2 + y2 * A2 + b2 * P2, i2[11] = _2 * C2 + v2 * D2 + y2 * j2 + b2 * ee2, i2[15] = _2 * w2 + v2 * O2 + y2 * M2 + b2 * F2, this;
  }
  multiplyScalar(e23) {
    let t2 = this.elements;
    return t2[0] *= e23, t2[4] *= e23, t2[8] *= e23, t2[12] *= e23, t2[1] *= e23, t2[5] *= e23, t2[9] *= e23, t2[13] *= e23, t2[2] *= e23, t2[6] *= e23, t2[10] *= e23, t2[14] *= e23, t2[3] *= e23, t2[7] *= e23, t2[11] *= e23, t2[15] *= e23, this;
  }
  determinant() {
    let e23 = this.elements, t2 = e23[0], n2 = e23[4], r3 = e23[8], i2 = e23[12], a2 = e23[1], o2 = e23[5], s2 = e23[9], c2 = e23[13], l2 = e23[2], u2 = e23[6], d2 = e23[10], f2 = e23[14], p2 = e23[3], m2 = e23[7], h2 = e23[11], g2 = e23[15], _2 = s2 * f2 - c2 * d2, v2 = o2 * f2 - c2 * u2, y2 = o2 * d2 - s2 * u2, b2 = a2 * f2 - c2 * l2, x2 = a2 * d2 - s2 * l2, S2 = a2 * u2 - o2 * l2;
    return t2 * (m2 * _2 - h2 * v2 + g2 * y2) - n2 * (p2 * _2 - h2 * b2 + g2 * x2) + r3 * (p2 * v2 - m2 * b2 + g2 * S2) - i2 * (p2 * y2 - m2 * x2 + h2 * S2);
  }
  determinantAffine() {
    let e23 = this.elements, t2 = e23[0], n2 = e23[4], r3 = e23[8], i2 = e23[1], a2 = e23[5], o2 = e23[9], s2 = e23[2], c2 = e23[6], l2 = e23[10];
    return t2 * (a2 * l2 - o2 * c2) - n2 * (i2 * l2 - o2 * s2) + r3 * (i2 * c2 - a2 * s2);
  }
  transpose() {
    let e23 = this.elements, t2;
    return t2 = e23[1], e23[1] = e23[4], e23[4] = t2, t2 = e23[2], e23[2] = e23[8], e23[8] = t2, t2 = e23[6], e23[6] = e23[9], e23[9] = t2, t2 = e23[3], e23[3] = e23[12], e23[12] = t2, t2 = e23[7], e23[7] = e23[13], e23[13] = t2, t2 = e23[11], e23[11] = e23[14], e23[14] = t2, this;
  }
  setPosition(e23, t2, n2) {
    let r3 = this.elements;
    return e23.isVector3 ? (r3[12] = e23.x, r3[13] = e23.y, r3[14] = e23.z) : (r3[12] = e23, r3[13] = t2, r3[14] = n2), this;
  }
  invert() {
    let e23 = this.elements, t2 = e23[0], n2 = e23[1], r3 = e23[2], i2 = e23[3], a2 = e23[4], o2 = e23[5], s2 = e23[6], c2 = e23[7], l2 = e23[8], u2 = e23[9], d2 = e23[10], f2 = e23[11], p2 = e23[12], m2 = e23[13], h2 = e23[14], g2 = e23[15], _2 = t2 * o2 - n2 * a2, v2 = t2 * s2 - r3 * a2, y2 = t2 * c2 - i2 * a2, b2 = n2 * s2 - r3 * o2, x2 = n2 * c2 - i2 * o2, S2 = r3 * c2 - i2 * s2, C2 = l2 * m2 - u2 * p2, w2 = l2 * h2 - d2 * p2, T2 = l2 * g2 - f2 * p2, E2 = u2 * h2 - d2 * m2, D2 = u2 * g2 - f2 * m2, O2 = d2 * g2 - f2 * h2, k2 = _2 * O2 - v2 * D2 + y2 * E2 + b2 * T2 - x2 * w2 + S2 * C2;
    if (k2 === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let A2 = 1 / k2;
    return e23[0] = (o2 * O2 - s2 * D2 + c2 * E2) * A2, e23[1] = (r3 * D2 - n2 * O2 - i2 * E2) * A2, e23[2] = (m2 * S2 - h2 * x2 + g2 * b2) * A2, e23[3] = (d2 * x2 - u2 * S2 - f2 * b2) * A2, e23[4] = (s2 * T2 - a2 * O2 - c2 * w2) * A2, e23[5] = (t2 * O2 - r3 * T2 + i2 * w2) * A2, e23[6] = (h2 * y2 - p2 * S2 - g2 * v2) * A2, e23[7] = (l2 * S2 - d2 * y2 + f2 * v2) * A2, e23[8] = (a2 * D2 - o2 * T2 + c2 * C2) * A2, e23[9] = (n2 * T2 - t2 * D2 - i2 * C2) * A2, e23[10] = (p2 * x2 - m2 * y2 + g2 * _2) * A2, e23[11] = (u2 * y2 - l2 * x2 - f2 * _2) * A2, e23[12] = (o2 * w2 - a2 * E2 - s2 * C2) * A2, e23[13] = (t2 * E2 - n2 * w2 + r3 * C2) * A2, e23[14] = (m2 * v2 - p2 * b2 - h2 * _2) * A2, e23[15] = (l2 * b2 - u2 * v2 + d2 * _2) * A2, this;
  }
  scale(e23) {
    let t2 = this.elements, n2 = e23.x, r3 = e23.y, i2 = e23.z;
    return t2[0] *= n2, t2[4] *= r3, t2[8] *= i2, t2[1] *= n2, t2[5] *= r3, t2[9] *= i2, t2[2] *= n2, t2[6] *= r3, t2[10] *= i2, t2[3] *= n2, t2[7] *= r3, t2[11] *= i2, this;
  }
  getMaxScaleOnAxis() {
    let e23 = this.elements, t2 = e23[0] * e23[0] + e23[1] * e23[1] + e23[2] * e23[2], n2 = e23[4] * e23[4] + e23[5] * e23[5] + e23[6] * e23[6], r3 = e23[8] * e23[8] + e23[9] * e23[9] + e23[10] * e23[10];
    return Math.sqrt(Math.max(t2, n2, r3));
  }
  makeTranslation(e23, t2, n2) {
    return e23.isVector3 ? this.set(1, 0, 0, e23.x, 0, 1, 0, e23.y, 0, 0, 1, e23.z, 0, 0, 0, 1) : this.set(1, 0, 0, e23, 0, 1, 0, t2, 0, 0, 1, n2, 0, 0, 0, 1), this;
  }
  makeRotationX(e23) {
    let t2 = Math.cos(e23), n2 = Math.sin(e23);
    return this.set(1, 0, 0, 0, 0, t2, -n2, 0, 0, n2, t2, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e23) {
    let t2 = Math.cos(e23), n2 = Math.sin(e23);
    return this.set(t2, 0, n2, 0, 0, 1, 0, 0, -n2, 0, t2, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e23) {
    let t2 = Math.cos(e23), n2 = Math.sin(e23);
    return this.set(t2, -n2, 0, 0, n2, t2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e23, t2) {
    let n2 = Math.cos(t2), r3 = Math.sin(t2), i2 = 1 - n2, a2 = e23.x, o2 = e23.y, s2 = e23.z, c2 = i2 * a2, l2 = i2 * o2;
    return this.set(c2 * a2 + n2, c2 * o2 - r3 * s2, c2 * s2 + r3 * o2, 0, c2 * o2 + r3 * s2, l2 * o2 + n2, l2 * s2 - r3 * a2, 0, c2 * s2 - r3 * o2, l2 * s2 + r3 * a2, i2 * s2 * s2 + n2, 0, 0, 0, 0, 1), this;
  }
  makeScale(e23, t2, n2) {
    return this.set(e23, 0, 0, 0, 0, t2, 0, 0, 0, 0, n2, 0, 0, 0, 0, 1), this;
  }
  makeShear(e23, t2, n2, r3, i2, a2) {
    return this.set(1, n2, i2, 0, e23, 1, a2, 0, t2, r3, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e23, t2, n2) {
    let r3 = this.elements, i2 = t2._x, a2 = t2._y, o2 = t2._z, s2 = t2._w, c2 = i2 + i2, l2 = a2 + a2, u2 = o2 + o2, d2 = i2 * c2, f2 = i2 * l2, p2 = i2 * u2, m2 = a2 * l2, h2 = a2 * u2, g2 = o2 * u2, _2 = s2 * c2, v2 = s2 * l2, y2 = s2 * u2, b2 = n2.x, x2 = n2.y, S2 = n2.z;
    return r3[0] = (1 - (m2 + g2)) * b2, r3[1] = (f2 + y2) * b2, r3[2] = (p2 - v2) * b2, r3[3] = 0, r3[4] = (f2 - y2) * x2, r3[5] = (1 - (d2 + g2)) * x2, r3[6] = (h2 + _2) * x2, r3[7] = 0, r3[8] = (p2 + v2) * S2, r3[9] = (h2 - _2) * S2, r3[10] = (1 - (d2 + m2)) * S2, r3[11] = 0, r3[12] = e23.x, r3[13] = e23.y, r3[14] = e23.z, r3[15] = 1, this;
  }
  decompose(e23, t2, n2) {
    let r3 = this.elements;
    e23.x = r3[12], e23.y = r3[13], e23.z = r3[14];
    let i2 = this.determinantAffine();
    if (i2 === 0) return n2.set(1, 1, 1), t2.identity(), this;
    let a2 = it.set(r3[0], r3[1], r3[2]).length(), o2 = it.set(r3[4], r3[5], r3[6]).length(), s2 = it.set(r3[8], r3[9], r3[10]).length();
    i2 < 0 && (a2 = -a2), at.copy(this);
    let c2 = 1 / a2, l2 = 1 / o2, u2 = 1 / s2;
    return at.elements[0] *= c2, at.elements[1] *= c2, at.elements[2] *= c2, at.elements[4] *= l2, at.elements[5] *= l2, at.elements[6] *= l2, at.elements[8] *= u2, at.elements[9] *= u2, at.elements[10] *= u2, t2.setFromRotationMatrix(at), n2.x = a2, n2.y = o2, n2.z = s2, this;
  }
  makePerspective(e23, t2, n2, r3, i2, a2, o2 = ne, s2 = false) {
    let c2 = this.elements, l2 = 2 * i2 / (t2 - e23), u2 = 2 * i2 / (n2 - r3), d2 = (t2 + e23) / (t2 - e23), f2 = (n2 + r3) / (n2 - r3), p2, m2;
    if (s2) p2 = i2 / (a2 - i2), m2 = a2 * i2 / (a2 - i2);
    else if (o2 === 2e3) p2 = -(a2 + i2) / (a2 - i2), m2 = -2 * a2 * i2 / (a2 - i2);
    else if (o2 === 2001) p2 = -a2 / (a2 - i2), m2 = -a2 * i2 / (a2 - i2);
    else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: ` + o2);
    return c2[0] = l2, c2[4] = 0, c2[8] = d2, c2[12] = 0, c2[1] = 0, c2[5] = u2, c2[9] = f2, c2[13] = 0, c2[2] = 0, c2[6] = 0, c2[10] = p2, c2[14] = m2, c2[3] = 0, c2[7] = 0, c2[11] = -1, c2[15] = 0, this;
  }
  makeOrthographic(e23, t2, n2, r3, i2, a2, o2 = ne, s2 = false) {
    let c2 = this.elements, l2 = 2 / (t2 - e23), u2 = 2 / (n2 - r3), d2 = -(t2 + e23) / (t2 - e23), f2 = -(n2 + r3) / (n2 - r3), p2, m2;
    if (s2) p2 = 1 / (a2 - i2), m2 = a2 / (a2 - i2);
    else if (o2 === 2e3) p2 = -2 / (a2 - i2), m2 = -(a2 + i2) / (a2 - i2);
    else if (o2 === 2001) p2 = -1 / (a2 - i2), m2 = -i2 / (a2 - i2);
    else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: ` + o2);
    return c2[0] = l2, c2[4] = 0, c2[8] = 0, c2[12] = d2, c2[1] = 0, c2[5] = u2, c2[9] = 0, c2[13] = f2, c2[2] = 0, c2[6] = 0, c2[10] = p2, c2[14] = m2, c2[3] = 0, c2[7] = 0, c2[11] = 0, c2[15] = 1, this;
  }
  equals(e23) {
    let t2 = this.elements, n2 = e23.elements;
    for (let e24 = 0; e24 < 16; e24++) if (t2[e24] !== n2[e24]) return false;
    return true;
  }
  fromArray(e23, t2 = 0) {
    for (let n2 = 0; n2 < 16; n2++) this.elements[n2] = e23[n2 + t2];
    return this;
  }
  toArray(e23 = [], t2 = 0) {
    let n2 = this.elements;
    return e23[t2] = n2[0], e23[t2 + 1] = n2[1], e23[t2 + 2] = n2[2], e23[t2 + 3] = n2[3], e23[t2 + 4] = n2[4], e23[t2 + 5] = n2[5], e23[t2 + 6] = n2[6], e23[t2 + 7] = n2[7], e23[t2 + 8] = n2[8], e23[t2 + 9] = n2[9], e23[t2 + 10] = n2[10], e23[t2 + 11] = n2[11], e23[t2 + 12] = n2[12], e23[t2 + 13] = n2[13], e23[t2 + 14] = n2[14], e23[t2 + 15] = n2[15], e23;
  }
}, it = new W(), at = new Y(), ot = new W(0, 0, 0), st = new W(1, 1, 1), ct = new W(), lt = new W(), ut = new W(), dt = new Y(), ft = new Re(), pt = class e3 {
  constructor(t2 = 0, n2 = 0, r3 = 0, i2 = e3.DEFAULT_ORDER) {
    this.isEuler = true, this._x = t2, this._y = n2, this._z = r3, this._order = i2;
  }
  get x() {
    return this._x;
  }
  set x(e23) {
    this._x = e23, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e23) {
    this._y = e23, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e23) {
    this._z = e23, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e23) {
    this._order = e23, this._onChangeCallback();
  }
  set(e23, t2, n2, r3 = this._order) {
    return this._x = e23, this._y = t2, this._z = n2, this._order = r3, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e23) {
    return this._x = e23._x, this._y = e23._y, this._z = e23._z, this._order = e23._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e23, t2 = this._order, n2 = true) {
    let r3 = e23.elements, i2 = r3[0], a2 = r3[4], o2 = r3[8], s2 = r3[1], c2 = r3[5], l2 = r3[9], u2 = r3[2], d2 = r3[6], f2 = r3[10];
    switch (t2) {
      case `XYZ`:
        this._y = Math.asin(V(o2, -1, 1)), Math.abs(o2) < 0.9999999 ? (this._x = Math.atan2(-l2, f2), this._z = Math.atan2(-a2, i2)) : (this._x = Math.atan2(d2, c2), this._z = 0);
        break;
      case `YXZ`:
        this._x = Math.asin(-V(l2, -1, 1)), Math.abs(l2) < 0.9999999 ? (this._y = Math.atan2(o2, f2), this._z = Math.atan2(s2, c2)) : (this._y = Math.atan2(-u2, i2), this._z = 0);
        break;
      case `ZXY`:
        this._x = Math.asin(V(d2, -1, 1)), Math.abs(d2) < 0.9999999 ? (this._y = Math.atan2(-u2, f2), this._z = Math.atan2(-a2, c2)) : (this._y = 0, this._z = Math.atan2(s2, i2));
        break;
      case `ZYX`:
        this._y = Math.asin(-V(u2, -1, 1)), Math.abs(u2) < 0.9999999 ? (this._x = Math.atan2(d2, f2), this._z = Math.atan2(s2, i2)) : (this._x = 0, this._z = Math.atan2(-a2, c2));
        break;
      case `YZX`:
        this._z = Math.asin(V(s2, -1, 1)), Math.abs(s2) < 0.9999999 ? (this._x = Math.atan2(-l2, c2), this._y = Math.atan2(-u2, i2)) : (this._x = 0, this._y = Math.atan2(o2, f2));
        break;
      case `XZY`:
        this._z = Math.asin(-V(a2, -1, 1)), Math.abs(a2) < 0.9999999 ? (this._x = Math.atan2(d2, c2), this._y = Math.atan2(o2, i2)) : (this._x = Math.atan2(-l2, f2), this._y = 0);
        break;
      default:
        R(`Euler: .setFromRotationMatrix() encountered an unknown order: ` + t2);
    }
    return this._order = t2, n2 === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e23, t2, n2) {
    return dt.makeRotationFromQuaternion(e23), this.setFromRotationMatrix(dt, t2, n2);
  }
  setFromVector3(e23, t2 = this._order) {
    return this.set(e23.x, e23.y, e23.z, t2);
  }
  reorder(e23) {
    return ft.setFromEuler(this), this.setFromQuaternion(ft, e23);
  }
  equals(e23) {
    return e23._x === this._x && e23._y === this._y && e23._z === this._z && e23._order === this._order;
  }
  fromArray(e23) {
    return this._x = e23[0], this._y = e23[1], this._z = e23[2], e23[3] !== void 0 && (this._order = e23[3]), this._onChangeCallback(), this;
  }
  toArray(e23 = [], t2 = 0) {
    return e23[t2] = this._x, e23[t2 + 1] = this._y, e23[t2 + 2] = this._z, e23[t2 + 3] = this._order, e23;
  }
  _onChange(e23) {
    return this._onChangeCallback = e23, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
pt.DEFAULT_ORDER = `XYZ`;
var mt = class {
  constructor() {
    this.mask = 1;
  }
  set(e23) {
    this.mask = 1 << e23 >>> 0;
  }
  enable(e23) {
    this.mask |= 1 << e23;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e23) {
    this.mask ^= 1 << e23;
  }
  disable(e23) {
    this.mask &= ~(1 << e23);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e23) {
    return (this.mask & e23.mask) !== 0;
  }
  isEnabled(e23) {
    return !!(this.mask & 1 << e23);
  }
}, ht = 0, gt = new W(), _t = new Re(), vt = new Y(), yt = new W(), bt = new W(), xt = new W(), St = new Re(), Ct = new W(1, 0, 0), wt = new W(0, 1, 0), Tt = new W(0, 0, 1), Et = { type: `added` }, Dt = { type: `removed` }, Ot = { type: `childadded`, child: null }, kt = { type: `childremoved`, child: null }, At = class e4 extends fe {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: ht++ }), this.uuid = ge(), this.name = ``, this.type = `Object3D`, this.parent = null, this.children = [], this.up = e4.DEFAULT_UP.clone();
    let t2 = new W(), n2 = new pt(), r3 = new Re(), i2 = new W(1, 1, 1);
    function a2() {
      r3.setFromEuler(n2, false);
    }
    function o2() {
      n2.setFromQuaternion(r3, void 0, false);
    }
    n2._onChange(a2), r3._onChange(o2), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t2 }, rotation: { configurable: true, enumerable: true, value: n2 }, quaternion: { configurable: true, enumerable: true, value: r3 }, scale: { configurable: true, enumerable: true, value: i2 }, modelViewMatrix: { value: new Y() }, normalMatrix: { value: new q() } }), this.matrix = new Y(), this.matrixWorld = new Y(), this.matrixAutoUpdate = e4.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = e4.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new mt(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e23) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e23), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
  }
  applyQuaternion(e23) {
    return this.quaternion.premultiply(e23), this;
  }
  setRotationFromAxisAngle(e23, t2) {
    this.quaternion.setFromAxisAngle(e23, t2);
  }
  setRotationFromEuler(e23) {
    this.quaternion.setFromEuler(e23, true);
  }
  setRotationFromMatrix(e23) {
    this.quaternion.setFromRotationMatrix(e23);
  }
  setRotationFromQuaternion(e23) {
    this.quaternion.copy(e23);
  }
  rotateOnAxis(e23, t2) {
    return _t.setFromAxisAngle(e23, t2), this.quaternion.multiply(_t), this;
  }
  rotateOnWorldAxis(e23, t2) {
    return _t.setFromAxisAngle(e23, t2), this.quaternion.premultiply(_t), this;
  }
  rotateX(e23) {
    return this.rotateOnAxis(Ct, e23);
  }
  rotateY(e23) {
    return this.rotateOnAxis(wt, e23);
  }
  rotateZ(e23) {
    return this.rotateOnAxis(Tt, e23);
  }
  translateOnAxis(e23, t2) {
    return gt.copy(e23).applyQuaternion(this.quaternion), this.position.add(gt.multiplyScalar(t2)), this;
  }
  translateX(e23) {
    return this.translateOnAxis(Ct, e23);
  }
  translateY(e23) {
    return this.translateOnAxis(wt, e23);
  }
  translateZ(e23) {
    return this.translateOnAxis(Tt, e23);
  }
  localToWorld(e23) {
    return this.updateWorldMatrix(true, false), e23.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e23) {
    return this.updateWorldMatrix(true, false), e23.applyMatrix4(vt.copy(this.matrixWorld).invert());
  }
  lookAt(e23, t2, n2) {
    e23.isVector3 ? yt.copy(e23) : yt.set(e23, t2, n2);
    let r3 = this.parent;
    this.updateWorldMatrix(true, false), bt.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? vt.lookAt(bt, yt, this.up) : vt.lookAt(yt, bt, this.up), this.quaternion.setFromRotationMatrix(vt), r3 && (vt.extractRotation(r3.matrixWorld), _t.setFromRotationMatrix(vt), this.quaternion.premultiply(_t.invert()));
  }
  add(e23) {
    if (arguments.length > 1) {
      for (let e24 = 0; e24 < arguments.length; e24++) this.add(arguments[e24]);
      return this;
    }
    return e23 === this ? (z(`Object3D.add: object can't be added as a child of itself.`, e23), this) : (e23 && e23.isObject3D ? (e23.removeFromParent(), e23.parent = this, this.children.push(e23), e23.dispatchEvent(Et), Ot.child = e23, this.dispatchEvent(Ot), Ot.child = null) : z(`Object3D.add: object not an instance of THREE.Object3D.`, e23), this);
  }
  remove(e23) {
    if (arguments.length > 1) {
      for (let e24 = 0; e24 < arguments.length; e24++) this.remove(arguments[e24]);
      return this;
    }
    let t2 = this.children.indexOf(e23);
    return t2 !== -1 && (e23.parent = null, this.children.splice(t2, 1), e23.dispatchEvent(Dt), kt.child = e23, this.dispatchEvent(kt), kt.child = null), this;
  }
  removeFromParent() {
    let e23 = this.parent;
    return e23 !== null && e23.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e23) {
    return this.updateWorldMatrix(true, false), vt.copy(this.matrixWorld).invert(), e23.parent !== null && (e23.parent.updateWorldMatrix(true, false), vt.multiply(e23.parent.matrixWorld)), e23.applyMatrix4(vt), e23.removeFromParent(), e23.parent = this, this.children.push(e23), e23.updateWorldMatrix(false, true), e23.dispatchEvent(Et), Ot.child = e23, this.dispatchEvent(Ot), Ot.child = null, this;
  }
  getObjectById(e23) {
    return this.getObjectByProperty(`id`, e23);
  }
  getObjectByName(e23) {
    return this.getObjectByProperty(`name`, e23);
  }
  getObjectByProperty(e23, t2) {
    if (this[e23] === t2) return this;
    for (let n2 = 0, r3 = this.children.length; n2 < r3; n2++) {
      let r4 = this.children[n2].getObjectByProperty(e23, t2);
      if (r4 !== void 0) return r4;
    }
  }
  getObjectsByProperty(e23, t2, n2 = []) {
    this[e23] === t2 && n2.push(this);
    let r3 = this.children;
    for (let i2 = 0, a2 = r3.length; i2 < a2; i2++) r3[i2].getObjectsByProperty(e23, t2, n2);
    return n2;
  }
  getWorldPosition(e23) {
    return this.updateWorldMatrix(true, false), e23.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e23) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(bt, e23, xt), e23;
  }
  getWorldScale(e23) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(bt, St, e23), e23;
  }
  getWorldDirection(e23) {
    this.updateWorldMatrix(true, false);
    let t2 = this.matrixWorld.elements;
    return e23.set(t2[8], t2[9], t2[10]).normalize();
  }
  raycast() {
  }
  intersectsFrustum() {
    return true;
  }
  traverse(e23) {
    e23(this);
    let t2 = this.children;
    for (let n2 = 0, r3 = t2.length; n2 < r3; n2++) t2[n2].traverse(e23);
  }
  traverseVisible(e23) {
    if (this.visible === false) return;
    e23(this);
    let t2 = this.children;
    for (let n2 = 0, r3 = t2.length; n2 < r3; n2++) t2[n2].traverseVisible(e23);
  }
  traverseAncestors(e23) {
    let t2 = this.parent;
    t2 !== null && (e23(t2), t2.traverseAncestors(e23));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    let e23 = this.pivot;
    if (e23 !== null) {
      let t2 = e23.x, n2 = e23.y, r3 = e23.z, i2 = this.matrix.elements;
      i2[12] += t2 - i2[0] * t2 - i2[4] * n2 - i2[8] * r3, i2[13] += n2 - i2[1] * t2 - i2[5] * n2 - i2[9] * r3, i2[14] += r3 - i2[2] * t2 - i2[6] * n2 - i2[10] * r3;
    }
    this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e23) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e23) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e23 = true);
    let t2 = this.children;
    for (let n2 = 0, r3 = t2.length; n2 < r3; n2++) t2[n2].updateMatrixWorld(e23);
  }
  updateWorldMatrix(e23, t2, n2 = false) {
    let r3 = this.parent;
    if (e23 === true && r3 !== null && r3.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n2) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, n2 = true), t2 === true) {
      let e24 = this.children;
      for (let t3 = 0, r4 = e24.length; t3 < r4; t3++) e24[t3].updateWorldMatrix(false, true, n2);
    }
  }
  toJSON(e23) {
    let t2 = e23 === void 0 || typeof e23 == `string`, n2 = {};
    t2 && (e23 = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n2.metadata = { version: 4.7, type: `Object`, generator: `Object3D.toJSON` });
    let r3 = {};
    r3.uuid = this.uuid, r3.type = this.type, r3.name = this.name, r3.castShadow = this.castShadow, r3.receiveShadow = this.receiveShadow, r3.visible = this.visible, r3.frustumCulled = this.frustumCulled, r3.renderOrder = this.renderOrder, r3.static = this.static, r3.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (r3.userData = this.userData), r3.layers = this.layers.mask, r3.matrix = this.matrix.toArray(), r3.up = this.up.toArray(), this.pivot !== null && (r3.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (r3.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r3.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r3.type = `InstancedMesh`, r3.count = this.count, r3.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r3.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r3.type = `BatchedMesh`, r3.perObjectFrustumCulled = this.perObjectFrustumCulled, r3.sortObjects = this.sortObjects, r3.drawRanges = this._drawRanges, r3.reservedRanges = this._reservedRanges, r3.geometryInfo = this._geometryInfo.map((e24) => ({ ...e24, boundingBox: e24.boundingBox ? e24.boundingBox.toJSON() : void 0, boundingSphere: e24.boundingSphere ? e24.boundingSphere.toJSON() : void 0 })), r3.instanceInfo = this._instanceInfo.map((e24) => ({ ...e24 })), r3.availableInstanceIds = this._availableInstanceIds.slice(), r3.availableGeometryIds = this._availableGeometryIds.slice(), r3.nextIndexStart = this._nextIndexStart, r3.nextVertexStart = this._nextVertexStart, r3.geometryCount = this._geometryCount, r3.maxInstanceCount = this._maxInstanceCount, r3.maxVertexCount = this._maxVertexCount, r3.maxIndexCount = this._maxIndexCount, r3.geometryInitialized = this._geometryInitialized, r3.matricesTexture = this._matricesTexture.toJSON(e23), r3.indirectTexture = this._indirectTexture.toJSON(e23), this._colorsTexture !== null && (r3.colorsTexture = this._colorsTexture.toJSON(e23)), this.boundingSphere !== null && (r3.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r3.boundingBox = this.boundingBox.toJSON()));
    function i2(t3, n3) {
      return t3[n3.uuid] === void 0 && (t3[n3.uuid] = n3.toJSON(e23)), n3.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? r3.background = this.background.toJSON() : this.background.isTexture && (r3.background = this.background.toJSON(e23).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (r3.environment = this.environment.toJSON(e23).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r3.geometry = i2(e23.geometries, this.geometry);
      let t3 = this.geometry.parameters;
      if (t3 !== void 0 && t3.shapes !== void 0) {
        let n3 = t3.shapes;
        if (Array.isArray(n3)) for (let t4 = 0, r4 = n3.length; t4 < r4; t4++) {
          let r5 = n3[t4];
          i2(e23.shapes, r5);
        }
        else i2(e23.shapes, n3);
      }
    }
    if (this.isSkinnedMesh && (r3.bindMode = this.bindMode, r3.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i2(e23.skeletons, this.skeleton), r3.skeleton = this.skeleton.uuid)), this.material !== void 0) {
      if (Array.isArray(this.material)) {
        let t3 = [];
        for (let n3 = 0, r4 = this.material.length; n3 < r4; n3++) t3.push(i2(e23.materials, this.material[n3]));
        r3.material = t3;
      } else r3.material = i2(e23.materials, this.material);
    }
    if (this.children.length > 0) {
      r3.children = [];
      for (let t3 = 0; t3 < this.children.length; t3++) r3.children.push(this.children[t3].toJSON(e23).object);
    }
    if (this.animations.length > 0) {
      r3.animations = [];
      for (let t3 = 0; t3 < this.animations.length; t3++) {
        let n3 = this.animations[t3];
        r3.animations.push(i2(e23.animations, n3));
      }
    }
    if (t2) {
      let t3 = a2(e23.geometries), r4 = a2(e23.materials), i3 = a2(e23.textures), o2 = a2(e23.images), s2 = a2(e23.shapes), c2 = a2(e23.skeletons), l2 = a2(e23.animations), u2 = a2(e23.nodes);
      t3.length > 0 && (n2.geometries = t3), r4.length > 0 && (n2.materials = r4), i3.length > 0 && (n2.textures = i3), o2.length > 0 && (n2.images = o2), s2.length > 0 && (n2.shapes = s2), c2.length > 0 && (n2.skeletons = c2), l2.length > 0 && (n2.animations = l2), u2.length > 0 && (n2.nodes = u2);
    }
    return n2.object = r3, n2;
    function a2(e24) {
      let t3 = [];
      for (let n3 in e24) {
        let r4 = e24[n3];
        delete r4.metadata, t3.push(r4);
      }
      return t3;
    }
  }
  clone(e23) {
    return new this.constructor().copy(this, e23);
  }
  copy(e23, t2 = true) {
    if (this.name = e23.name, this.up.copy(e23.up), this.position.copy(e23.position), this.rotation.order = e23.rotation.order, this.quaternion.copy(e23.quaternion), this.scale.copy(e23.scale), this.pivot = e23.pivot === null ? null : e23.pivot.clone(), this.matrix.copy(e23.matrix), this.matrixWorld.copy(e23.matrixWorld), this.matrixAutoUpdate = e23.matrixAutoUpdate, this.matrixWorldAutoUpdate = e23.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e23.matrixWorldNeedsUpdate, this.layers.mask = e23.layers.mask, this.visible = e23.visible, this.castShadow = e23.castShadow, this.receiveShadow = e23.receiveShadow, this.frustumCulled = e23.frustumCulled, this.renderOrder = e23.renderOrder, this.static = e23.static, this.animations = e23.animations.slice(), this.userData = JSON.parse(JSON.stringify(e23.userData)), t2 === true) for (let t3 = 0; t3 < e23.children.length; t3++) {
      let n2 = e23.children[t3];
      this.add(n2.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: `dispose` });
  }
};
At.DEFAULT_UP = new W(0, 1, 0), At.DEFAULT_MATRIX_AUTO_UPDATE = true, At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var jt = class extends At {
  constructor() {
    super(), this.isGroup = true, this.type = `Group`;
  }
}, Mt = { type: `move` }, Nt = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new jt(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new jt(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new W(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new W()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new jt(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new W(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new W(), this._grip.eventsEnabled = false), this._grip;
  }
  dispatchEvent(e23) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e23), this._grip !== null && this._grip.dispatchEvent(e23), this._hand !== null && this._hand.dispatchEvent(e23), this;
  }
  connect(e23) {
    if (e23 && e23.hand) {
      let t2 = this._hand;
      if (t2) for (let n2 of e23.hand.values()) this._getHandJoint(t2, n2);
    }
    return this.dispatchEvent({ type: `connected`, data: e23 }), this;
  }
  disconnect(e23) {
    return this.dispatchEvent({ type: `disconnected`, data: e23 }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(e23, t2, n2) {
    let r3 = null, i2 = null, a2 = null, o2 = this._targetRay, s2 = this._grip, c2 = this._hand;
    if (e23 && t2.session.visibilityState !== `visible-blurred`) {
      if (c2 && e23.hand) {
        a2 = true;
        for (let r5 of e23.hand.values()) {
          let e24 = t2.getJointPose(r5, n2), i4 = this._getHandJoint(c2, r5);
          e24 !== null && (i4.matrix.fromArray(e24.transform.matrix), i4.matrix.decompose(i4.position, i4.quaternion, i4.scale), i4.matrixWorldNeedsUpdate = true, i4.jointRadius = e24.radius), i4.visible = e24 !== null;
        }
        let r4 = c2.joints[`index-finger-tip`], i3 = c2.joints[`thumb-tip`], o3 = r4.position.distanceTo(i3.position);
        c2.inputState.pinching && o3 > 0.025 ? (c2.inputState.pinching = false, this.dispatchEvent({ type: `pinchend`, handedness: e23.handedness, target: this })) : !c2.inputState.pinching && o3 <= 0.015 && (c2.inputState.pinching = true, this.dispatchEvent({ type: `pinchstart`, handedness: e23.handedness, target: this }));
      } else s2 !== null && e23.gripSpace && (i2 = t2.getPose(e23.gripSpace, n2), i2 !== null && (s2.matrix.fromArray(i2.transform.matrix), s2.matrix.decompose(s2.position, s2.quaternion, s2.scale), s2.matrixWorldNeedsUpdate = true, i2.linearVelocity ? (s2.hasLinearVelocity = true, s2.linearVelocity.copy(i2.linearVelocity)) : s2.hasLinearVelocity = false, i2.angularVelocity ? (s2.hasAngularVelocity = true, s2.angularVelocity.copy(i2.angularVelocity)) : s2.hasAngularVelocity = false, s2.eventsEnabled && s2.dispatchEvent({ type: `gripUpdated`, data: e23, target: this })));
      o2 !== null && (r3 = t2.getPose(e23.targetRaySpace, n2), r3 === null && i2 !== null && (r3 = i2), r3 !== null && (o2.matrix.fromArray(r3.transform.matrix), o2.matrix.decompose(o2.position, o2.quaternion, o2.scale), o2.matrixWorldNeedsUpdate = true, r3.linearVelocity ? (o2.hasLinearVelocity = true, o2.linearVelocity.copy(r3.linearVelocity)) : o2.hasLinearVelocity = false, r3.angularVelocity ? (o2.hasAngularVelocity = true, o2.angularVelocity.copy(r3.angularVelocity)) : o2.hasAngularVelocity = false, this.dispatchEvent(Mt)));
    }
    return o2 !== null && (o2.visible = r3 !== null), s2 !== null && (s2.visible = i2 !== null), c2 !== null && (c2.visible = a2 !== null), this;
  }
  _getHandJoint(e23, t2) {
    if (e23.joints[t2.jointName] === void 0) {
      let n2 = new jt();
      n2.matrixAutoUpdate = false, n2.visible = false, e23.joints[t2.jointName] = n2, e23.add(n2);
    }
    return e23.joints[t2.jointName];
  }
}, Pt = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Ft = { h: 0, s: 0, l: 0 }, It = { h: 0, s: 0, l: 0 };
function Lt(e23, t2, n2) {
  return n2 < 0 && (n2 += 1), n2 > 1 && --n2, n2 < 1 / 6 ? e23 + (t2 - e23) * 6 * n2 : n2 < 0.5 ? t2 : n2 < 2 / 3 ? e23 + (t2 - e23) * 6 * (2 / 3 - n2) : e23;
}
var X = class {
  constructor(e23, t2, n2) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e23, t2, n2);
  }
  set(e23, t2, n2) {
    if (t2 === void 0 && n2 === void 0) {
      let t3 = e23;
      t3 && t3.isColor ? this.copy(t3) : typeof t3 == `number` ? this.setHex(t3) : typeof t3 == `string` && this.setStyle(t3);
    } else this.setRGB(e23, t2, n2);
    return this;
  }
  setScalar(e23) {
    return this.r = e23, this.g = e23, this.b = e23, this;
  }
  setHex(e23, t2 = A) {
    return e23 = Math.floor(e23), this.r = (e23 >> 16 & 255) / 255, this.g = (e23 >> 8 & 255) / 255, this.b = (e23 & 255) / 255, J.colorSpaceToWorking(this, t2), this;
  }
  setRGB(e23, t2, n2, r3 = J.workingColorSpace) {
    return this.r = e23, this.g = t2, this.b = n2, J.colorSpaceToWorking(this, r3), this;
  }
  setHSL(e23, t2, n2, r3 = J.workingColorSpace) {
    if (e23 = _e(e23, 1), t2 = V(t2, 0, 1), n2 = V(n2, 0, 1), t2 === 0) this.r = this.g = this.b = n2;
    else {
      let r4 = n2 <= 0.5 ? n2 * (1 + t2) : n2 + t2 - n2 * t2, i2 = 2 * n2 - r4;
      this.r = Lt(i2, r4, e23 + 1 / 3), this.g = Lt(i2, r4, e23), this.b = Lt(i2, r4, e23 - 1 / 3);
    }
    return J.colorSpaceToWorking(this, r3), this;
  }
  setStyle(e23, t2 = A) {
    function n2(t3) {
      t3 !== void 0 && parseFloat(t3) < 1 && R(`Color: Alpha component of ` + e23 + ` will be ignored.`);
    }
    let r3;
    if (r3 = /^(\w+)\(([^\)]*)\)/.exec(e23)) {
      let i2, a2 = r3[1], o2 = r3[2];
      switch (a2) {
        case `rgb`:
        case `rgba`:
          if (i2 = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o2)) return n2(i2[4]), this.setRGB(Math.min(255, parseInt(i2[1], 10)) / 255, Math.min(255, parseInt(i2[2], 10)) / 255, Math.min(255, parseInt(i2[3], 10)) / 255, t2);
          if (i2 = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o2)) return n2(i2[4]), this.setRGB(Math.min(100, parseFloat(i2[1])) / 100, Math.min(100, parseFloat(i2[2])) / 100, Math.min(100, parseFloat(i2[3])) / 100, t2);
          break;
        case `hsl`:
        case `hsla`:
          if (i2 = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o2)) return n2(i2[4]), this.setHSL(parseFloat(i2[1]) / 360, parseFloat(i2[2]) / 100, parseFloat(i2[3]) / 100, t2);
          break;
        default:
          R(`Color: Unknown color model ` + e23);
      }
    } else if (r3 = /^\#([A-Fa-f\d]+)$/.exec(e23)) {
      let n3 = r3[1], i2 = n3.length;
      if (i2 === 3) return this.setRGB(parseInt(n3.charAt(0), 16) / 15, parseInt(n3.charAt(1), 16) / 15, parseInt(n3.charAt(2), 16) / 15, t2);
      if (i2 === 6) return this.setHex(parseInt(n3, 16), t2);
      R(`Color: Invalid hex color ` + e23);
    } else if (e23 && e23.length > 0) return this.setColorName(e23, t2);
    return this;
  }
  setColorName(e23, t2 = A) {
    let n2 = Pt[e23.toLowerCase()];
    return n2 === void 0 ? R(`Color: Unknown color ` + e23) : this.setHex(n2, t2), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e23) {
    return this.r = e23.r, this.g = e23.g, this.b = e23.b, this;
  }
  copySRGBToLinear(e23) {
    return this.r = Ue(e23.r), this.g = Ue(e23.g), this.b = Ue(e23.b), this;
  }
  copyLinearToSRGB(e23) {
    return this.r = We(e23.r), this.g = We(e23.g), this.b = We(e23.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e23 = A) {
    return J.workingToColorSpace(Rt.copy(this), e23), Math.round(V(Rt.r * 255, 0, 255)) * 65536 + Math.round(V(Rt.g * 255, 0, 255)) * 256 + Math.round(V(Rt.b * 255, 0, 255));
  }
  getHexString(e23 = A) {
    return (`000000` + this.getHex(e23).toString(16)).slice(-6);
  }
  getHSL(e23, t2 = J.workingColorSpace) {
    J.workingToColorSpace(Rt.copy(this), t2);
    let n2 = Rt.r, r3 = Rt.g, i2 = Rt.b, a2 = Math.max(n2, r3, i2), o2 = Math.min(n2, r3, i2), s2, c2, l2 = (o2 + a2) / 2;
    if (o2 === a2) s2 = 0, c2 = 0;
    else {
      let e24 = a2 - o2;
      switch (c2 = l2 <= 0.5 ? e24 / (a2 + o2) : e24 / (2 - a2 - o2), a2) {
        case n2:
          s2 = (r3 - i2) / e24 + (r3 < i2 ? 6 : 0);
          break;
        case r3:
          s2 = (i2 - n2) / e24 + 2;
          break;
        case i2:
          s2 = (n2 - r3) / e24 + 4;
      }
      s2 /= 6;
    }
    return e23.h = s2, e23.s = c2, e23.l = l2, e23;
  }
  getRGB(e23, t2 = J.workingColorSpace) {
    return J.workingToColorSpace(Rt.copy(this), t2), e23.r = Rt.r, e23.g = Rt.g, e23.b = Rt.b, e23;
  }
  getStyle(e23 = A) {
    J.workingToColorSpace(Rt.copy(this), e23);
    let t2 = Rt.r, n2 = Rt.g, r3 = Rt.b;
    return e23 === `srgb` ? `rgb(${Math.round(t2 * 255)},${Math.round(n2 * 255)},${Math.round(r3 * 255)})` : `color(${e23} ${t2.toFixed(3)} ${n2.toFixed(3)} ${r3.toFixed(3)})`;
  }
  offsetHSL(e23, t2, n2) {
    return this.getHSL(Ft), this.setHSL(Ft.h + e23, Ft.s + t2, Ft.l + n2);
  }
  add(e23) {
    return this.r += e23.r, this.g += e23.g, this.b += e23.b, this;
  }
  addColors(e23, t2) {
    return this.r = e23.r + t2.r, this.g = e23.g + t2.g, this.b = e23.b + t2.b, this;
  }
  addScalar(e23) {
    return this.r += e23, this.g += e23, this.b += e23, this;
  }
  sub(e23) {
    return this.r = Math.max(0, this.r - e23.r), this.g = Math.max(0, this.g - e23.g), this.b = Math.max(0, this.b - e23.b), this;
  }
  multiply(e23) {
    return this.r *= e23.r, this.g *= e23.g, this.b *= e23.b, this;
  }
  multiplyScalar(e23) {
    return this.r *= e23, this.g *= e23, this.b *= e23, this;
  }
  lerp(e23, t2) {
    return this.r += (e23.r - this.r) * t2, this.g += (e23.g - this.g) * t2, this.b += (e23.b - this.b) * t2, this;
  }
  lerpColors(e23, t2, n2) {
    return this.r = e23.r + (t2.r - e23.r) * n2, this.g = e23.g + (t2.g - e23.g) * n2, this.b = e23.b + (t2.b - e23.b) * n2, this;
  }
  lerpHSL(e23, t2) {
    this.getHSL(Ft), e23.getHSL(It);
    let n2 = be(Ft.h, It.h, t2), r3 = be(Ft.s, It.s, t2), i2 = be(Ft.l, It.l, t2);
    return this.setHSL(n2, r3, i2), this;
  }
  setFromVector3(e23) {
    return this.r = e23.x, this.g = e23.y, this.b = e23.z, this;
  }
  applyMatrix3(e23) {
    let t2 = this.r, n2 = this.g, r3 = this.b, i2 = e23.elements;
    return this.r = i2[0] * t2 + i2[3] * n2 + i2[6] * r3, this.g = i2[1] * t2 + i2[4] * n2 + i2[7] * r3, this.b = i2[2] * t2 + i2[5] * n2 + i2[8] * r3, this;
  }
  equals(e23) {
    return e23.r === this.r && e23.g === this.g && e23.b === this.b;
  }
  fromArray(e23, t2 = 0) {
    return this.r = e23[t2], this.g = e23[t2 + 1], this.b = e23[t2 + 2], this;
  }
  toArray(e23 = [], t2 = 0) {
    return e23[t2] = this.r, e23[t2 + 1] = this.g, e23[t2 + 2] = this.b, e23;
  }
  fromBufferAttribute(e23, t2) {
    return this.r = e23.getX(t2), this.g = e23.getY(t2), this.b = e23.getZ(t2), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, Rt = new X();
X.NAMES = Pt;
var zt = class extends At {
  constructor() {
    super(), this.isScene = true, this.type = `Scene`, this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new pt(), this.environmentIntensity = 1, this.environmentRotation = new pt(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < `u` && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`, { detail: this }));
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.background = e23.background === null ? null : e23.background.clone(), this.environment = e23.environment === null ? null : e23.environment.clone(), this.fog = e23.fog === null ? null : e23.fog.clone(), this.backgroundBlurriness = e23.backgroundBlurriness, this.backgroundIntensity = e23.backgroundIntensity, this.backgroundRotation.copy(e23.backgroundRotation), this.environmentIntensity = e23.environmentIntensity, this.environmentRotation.copy(e23.environmentRotation), this.overrideMaterial = e23.overrideMaterial === null ? null : e23.overrideMaterial.clone(), this.matrixAutoUpdate = e23.matrixAutoUpdate, this;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return this.fog !== null && (t2.object.fog = this.fog.toJSON()), t2.object.backgroundBlurriness = this.backgroundBlurriness, t2.object.backgroundIntensity = this.backgroundIntensity, t2.object.backgroundRotation = this.backgroundRotation.toArray(), t2.object.environmentIntensity = this.environmentIntensity, t2.object.environmentRotation = this.environmentRotation.toArray(), t2;
  }
}, Bt = new W(), Vt = new W(), Ht = new W(), Ut = new W(), Wt = new W(), Gt = new W(), Kt = new W(), qt = new W(), Jt = new W(), Yt = new W(), Xt = new $e(), Zt = new $e(), Qt = new $e(), $t = class e5 {
  constructor(e23 = new W(), t2 = new W(), n2 = new W()) {
    this.a = e23, this.b = t2, this.c = n2;
  }
  static getNormal(e23, t2, n2, r3) {
    r3.subVectors(n2, t2), Bt.subVectors(e23, t2), r3.cross(Bt);
    let i2 = r3.lengthSq();
    return i2 > 0 ? r3.multiplyScalar(1 / Math.sqrt(i2)) : r3.set(0, 0, 0);
  }
  static getBarycoord(e23, t2, n2, r3, i2) {
    Bt.subVectors(r3, t2), Vt.subVectors(n2, t2), Ht.subVectors(e23, t2);
    let a2 = Bt.dot(Bt), o2 = Bt.dot(Vt), s2 = Bt.dot(Ht), c2 = Vt.dot(Vt), l2 = Vt.dot(Ht), u2 = a2 * c2 - o2 * o2;
    if (u2 === 0) return i2.set(0, 0, 0), null;
    let d2 = 1 / u2, f2 = (c2 * s2 - o2 * l2) * d2, p2 = (a2 * l2 - o2 * s2) * d2;
    return i2.set(1 - f2 - p2, p2, f2);
  }
  static containsPoint(e23, t2, n2, r3) {
    return this.getBarycoord(e23, t2, n2, r3, Ut) !== null && Ut.x >= 0 && Ut.y >= 0 && Ut.x + Ut.y <= 1;
  }
  static getInterpolation(e23, t2, n2, r3, i2, a2, o2, s2) {
    return this.getBarycoord(e23, t2, n2, r3, Ut) === null ? (s2.x = 0, s2.y = 0, `z` in s2 && (s2.z = 0), `w` in s2 && (s2.w = 0), null) : (s2.setScalar(0), s2.addScaledVector(i2, Ut.x), s2.addScaledVector(a2, Ut.y), s2.addScaledVector(o2, Ut.z), s2);
  }
  static getInterpolatedAttribute(e23, t2, n2, r3, i2, a2) {
    return Xt.setScalar(0), Zt.setScalar(0), Qt.setScalar(0), Xt.fromBufferAttribute(e23, t2), Zt.fromBufferAttribute(e23, n2), Qt.fromBufferAttribute(e23, r3), a2.setScalar(0), a2.addScaledVector(Xt, i2.x), a2.addScaledVector(Zt, i2.y), a2.addScaledVector(Qt, i2.z), a2;
  }
  static isFrontFacing(e23, t2, n2, r3) {
    return Bt.subVectors(n2, t2), Vt.subVectors(e23, t2), Bt.cross(Vt).dot(r3) < 0;
  }
  set(e23, t2, n2) {
    return this.a.copy(e23), this.b.copy(t2), this.c.copy(n2), this;
  }
  setFromPointsAndIndices(e23, t2, n2, r3) {
    return this.a.copy(e23[t2]), this.b.copy(e23[n2]), this.c.copy(e23[r3]), this;
  }
  setFromAttributeAndIndices(e23, t2, n2, r3) {
    return this.a.fromBufferAttribute(e23, t2), this.b.fromBufferAttribute(e23, n2), this.c.fromBufferAttribute(e23, r3), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e23) {
    return this.a.copy(e23.a), this.b.copy(e23.b), this.c.copy(e23.c), this;
  }
  getArea() {
    return Bt.subVectors(this.c, this.b), Vt.subVectors(this.a, this.b), Bt.cross(Vt).length() * 0.5;
  }
  getMidpoint(e23) {
    return e23.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t2) {
    return e5.getNormal(this.a, this.b, this.c, t2);
  }
  getPlane(e23) {
    return e23.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t2, n2) {
    return e5.getBarycoord(t2, this.a, this.b, this.c, n2);
  }
  getInterpolation(t2, n2, r3, i2, a2) {
    return e5.getInterpolation(t2, this.a, this.b, this.c, n2, r3, i2, a2);
  }
  containsPoint(t2) {
    return e5.containsPoint(t2, this.a, this.b, this.c);
  }
  isFrontFacing(t2) {
    return e5.isFrontFacing(this.a, this.b, this.c, t2);
  }
  intersectsBox(e23) {
    return e23.intersectsTriangle(this);
  }
  closestPointToPoint(e23, t2) {
    let n2 = this.a, r3 = this.b, i2 = this.c, a2, o2;
    Wt.subVectors(r3, n2), Gt.subVectors(i2, n2), qt.subVectors(e23, n2);
    let s2 = Wt.dot(qt), c2 = Gt.dot(qt);
    if (s2 <= 0 && c2 <= 0) return t2.copy(n2);
    Jt.subVectors(e23, r3);
    let l2 = Wt.dot(Jt), u2 = Gt.dot(Jt);
    if (l2 >= 0 && u2 <= l2) return t2.copy(r3);
    let d2 = s2 * u2 - l2 * c2;
    if (d2 <= 0 && s2 >= 0 && l2 <= 0 && s2 - l2 > 0) return a2 = s2 / (s2 - l2), t2.copy(n2).addScaledVector(Wt, a2);
    Yt.subVectors(e23, i2);
    let f2 = Wt.dot(Yt), p2 = Gt.dot(Yt);
    if (p2 >= 0 && f2 <= p2) return t2.copy(i2);
    let m2 = f2 * c2 - s2 * p2;
    if (m2 <= 0 && c2 >= 0 && p2 <= 0) return o2 = c2 / (c2 - p2), t2.copy(n2).addScaledVector(Gt, o2);
    let h2 = l2 * p2 - f2 * u2;
    if (h2 <= 0 && u2 - l2 >= 0 && f2 - p2 >= 0) return Kt.subVectors(i2, r3), o2 = (u2 - l2) / (u2 - l2 + (f2 - p2)), t2.copy(r3).addScaledVector(Kt, o2);
    let g2 = 1 / (h2 + m2 + d2);
    return a2 = m2 * g2, o2 = d2 * g2, t2.copy(n2).addScaledVector(Wt, a2).addScaledVector(Gt, o2);
  }
  equals(e23) {
    return e23.a.equals(this.a) && e23.b.equals(this.b) && e23.c.equals(this.c);
  }
}, en = class {
  constructor(e23 = new W(1 / 0, 1 / 0, 1 / 0), t2 = new W(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e23, this.max = t2;
  }
  set(e23, t2) {
    return this.min.copy(e23), this.max.copy(t2), this;
  }
  setFromArray(e23) {
    this.makeEmpty();
    for (let t2 = 0, n2 = e23.length; t2 < n2; t2 += 3) this.expandByPoint(nn.fromArray(e23, t2));
    return this;
  }
  setFromBufferAttribute(e23) {
    this.makeEmpty();
    for (let t2 = 0, n2 = e23.count; t2 < n2; t2++) this.expandByPoint(nn.fromBufferAttribute(e23, t2));
    return this;
  }
  setFromPoints(e23) {
    this.makeEmpty();
    for (let t2 = 0, n2 = e23.length; t2 < n2; t2++) this.expandByPoint(e23[t2]);
    return this;
  }
  setFromCenterAndSize(e23, t2) {
    let n2 = nn.copy(t2).multiplyScalar(0.5);
    return this.min.copy(e23).sub(n2), this.max.copy(e23).add(n2), this;
  }
  setFromObject(e23, t2 = false) {
    return this.makeEmpty(), this.expandByObject(e23, t2);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e23) {
    return this.min.copy(e23.min), this.max.copy(e23.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e23) {
    return this.isEmpty() ? e23.set(0, 0, 0) : e23.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e23) {
    return this.isEmpty() ? e23.set(0, 0, 0) : e23.subVectors(this.max, this.min);
  }
  expandByPoint(e23) {
    return this.min.min(e23), this.max.max(e23), this;
  }
  expandByVector(e23) {
    return this.min.sub(e23), this.max.add(e23), this;
  }
  expandByScalar(e23) {
    return this.min.addScalar(-e23), this.max.addScalar(e23), this;
  }
  expandByObject(e23, t2 = false) {
    e23.updateWorldMatrix(false, false);
    let n2 = e23.geometry;
    if (n2 !== void 0) {
      let r4 = n2.getAttribute(`position`);
      if (t2 === true && r4 !== void 0 && e23.isInstancedMesh !== true && e23.isBatchedMesh !== true) for (let t3 = 0, n3 = r4.count; t3 < n3; t3++) e23.isMesh === true ? e23.getVertexPosition(t3, nn) : nn.fromBufferAttribute(r4, t3), nn.applyMatrix4(e23.matrixWorld), this.expandByPoint(nn);
      else e23.boundingBox === void 0 ? (n2.boundingBox === null && n2.computeBoundingBox(), rn.copy(n2.boundingBox)) : (e23.boundingBox === null && e23.computeBoundingBox(), rn.copy(e23.boundingBox)), rn.applyMatrix4(e23.matrixWorld), this.union(rn);
    }
    let r3 = e23.children;
    for (let e24 = 0, n3 = r3.length; e24 < n3; e24++) this.expandByObject(r3[e24], t2);
    return this;
  }
  containsPoint(e23) {
    return e23.x >= this.min.x && e23.x <= this.max.x && e23.y >= this.min.y && e23.y <= this.max.y && e23.z >= this.min.z && e23.z <= this.max.z;
  }
  containsBox(e23) {
    return this.min.x <= e23.min.x && e23.max.x <= this.max.x && this.min.y <= e23.min.y && e23.max.y <= this.max.y && this.min.z <= e23.min.z && e23.max.z <= this.max.z;
  }
  getParameter(e23, t2) {
    return t2.set((e23.x - this.min.x) / (this.max.x - this.min.x), (e23.y - this.min.y) / (this.max.y - this.min.y), (e23.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e23) {
    return e23.max.x >= this.min.x && e23.min.x <= this.max.x && e23.max.y >= this.min.y && e23.min.y <= this.max.y && e23.max.z >= this.min.z && e23.min.z <= this.max.z;
  }
  intersectsSphere(e23) {
    return this.clampPoint(e23.center, nn), nn.distanceToSquared(e23.center) <= e23.radius * e23.radius;
  }
  intersectsPlane(e23) {
    let t2, n2;
    return e23.normal.x > 0 ? (t2 = e23.normal.x * this.min.x, n2 = e23.normal.x * this.max.x) : (t2 = e23.normal.x * this.max.x, n2 = e23.normal.x * this.min.x), e23.normal.y > 0 ? (t2 += e23.normal.y * this.min.y, n2 += e23.normal.y * this.max.y) : (t2 += e23.normal.y * this.max.y, n2 += e23.normal.y * this.min.y), e23.normal.z > 0 ? (t2 += e23.normal.z * this.min.z, n2 += e23.normal.z * this.max.z) : (t2 += e23.normal.z * this.max.z, n2 += e23.normal.z * this.min.z), t2 <= -e23.constant && n2 >= -e23.constant;
  }
  intersectsTriangle(e23) {
    if (this.isEmpty()) return false;
    this.getCenter(dn), fn.subVectors(this.max, dn), an.subVectors(e23.a, dn), on.subVectors(e23.b, dn), sn.subVectors(e23.c, dn), cn.subVectors(on, an), ln.subVectors(sn, on), un.subVectors(an, sn);
    let t2 = [0, -cn.z, cn.y, 0, -ln.z, ln.y, 0, -un.z, un.y, cn.z, 0, -cn.x, ln.z, 0, -ln.x, un.z, 0, -un.x, -cn.y, cn.x, 0, -ln.y, ln.x, 0, -un.y, un.x, 0];
    return !hn(t2, an, on, sn, fn) || (t2 = [1, 0, 0, 0, 1, 0, 0, 0, 1], !hn(t2, an, on, sn, fn)) ? false : (pn.crossVectors(cn, ln), t2 = [pn.x, pn.y, pn.z], hn(t2, an, on, sn, fn));
  }
  clampPoint(e23, t2) {
    return t2.copy(e23).clamp(this.min, this.max);
  }
  distanceToPoint(e23) {
    return this.clampPoint(e23, nn).distanceTo(e23);
  }
  getBoundingSphere(e23) {
    return this.isEmpty() ? e23.makeEmpty() : (this.getCenter(e23.center), e23.radius = this.getSize(nn).length() * 0.5), e23;
  }
  intersect(e23) {
    return this.min.max(e23.min), this.max.min(e23.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e23) {
    return this.min.min(e23.min), this.max.max(e23.max), this;
  }
  applyMatrix4(e23) {
    return this.isEmpty() || (tn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e23), tn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e23), tn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e23), tn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e23), tn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e23), tn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e23), tn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e23), tn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e23), this.setFromPoints(tn)), this;
  }
  translate(e23) {
    return this.min.add(e23), this.max.add(e23), this;
  }
  equals(e23) {
    return e23.min.equals(this.min) && e23.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e23) {
    return this.min.fromArray(e23.min), this.max.fromArray(e23.max), this;
  }
}, tn = [new W(), new W(), new W(), new W(), new W(), new W(), new W(), new W()], nn = new W(), rn = new en(), an = new W(), on = new W(), sn = new W(), cn = new W(), ln = new W(), un = new W(), dn = new W(), fn = new W(), pn = new W(), mn = new W();
function hn(e23, t2, n2, r3, i2) {
  for (let a2 = 0, o2 = e23.length - 3; a2 <= o2; a2 += 3) {
    mn.fromArray(e23, a2);
    let o3 = i2.x * Math.abs(mn.x) + i2.y * Math.abs(mn.y) + i2.z * Math.abs(mn.z), s2 = t2.dot(mn), c2 = n2.dot(mn), l2 = r3.dot(mn);
    if (Math.max(-Math.max(s2, c2, l2), Math.min(s2, c2, l2)) > o3) return false;
  }
  return true;
}
var gn = _n();
function _n() {
  let e23 = new ArrayBuffer(4), t2 = new Float32Array(e23), n2 = new Uint32Array(e23), r3 = new Uint32Array(512), i2 = new Uint32Array(512);
  for (let e24 = 0; e24 < 256; ++e24) {
    let t3 = e24 - 127;
    t3 < -27 ? (r3[e24] = 0, r3[e24 | 256] = 32768, i2[e24] = 24, i2[e24 | 256] = 24) : t3 < -14 ? (r3[e24] = 1024 >> -t3 - 14, r3[e24 | 256] = 1024 >> -t3 - 14 | 32768, i2[e24] = -t3 - 1, i2[e24 | 256] = -t3 - 1) : t3 <= 15 ? (r3[e24] = t3 + 15 << 10, r3[e24 | 256] = t3 + 15 << 10 | 32768, i2[e24] = 13, i2[e24 | 256] = 13) : t3 < 128 ? (r3[e24] = 31744, r3[e24 | 256] = 64512, i2[e24] = 24, i2[e24 | 256] = 24) : (r3[e24] = 31744, r3[e24 | 256] = 64512, i2[e24] = 13, i2[e24 | 256] = 13);
  }
  let a2 = new Uint32Array(2048), o2 = new Uint32Array(64), s2 = new Uint32Array(64);
  for (let e24 = 1; e24 < 1024; ++e24) {
    let t3 = e24 << 13, n3 = 0;
    for (; !(t3 & 8388608); ) t3 <<= 1, n3 -= 8388608;
    t3 &= -8388609, n3 += 947912704, a2[e24] = t3 | n3;
  }
  for (let e24 = 1024; e24 < 2048; ++e24) a2[e24] = 939524096 + (e24 - 1024 << 13);
  for (let e24 = 1; e24 < 31; ++e24) o2[e24] = e24 << 23;
  o2[31] = 1199570944, o2[32] = 2147483648;
  for (let e24 = 33; e24 < 63; ++e24) o2[e24] = 2147483648 + (e24 - 32 << 23);
  o2[63] = 3347054592;
  for (let e24 = 1; e24 < 64; ++e24) e24 !== 32 && (s2[e24] = 1024);
  return { floatView: t2, uint32View: n2, baseTable: r3, shiftTable: i2, mantissaTable: a2, exponentTable: o2, offsetTable: s2 };
}
function vn(e23) {
  Math.abs(e23) > 65504 && R(`DataUtils.toHalfFloat(): Value out of range.`), e23 = V(e23, -65504, 65504), gn.floatView[0] = e23;
  let t2 = gn.uint32View[0], n2 = t2 >> 23 & 511;
  return gn.baseTable[n2] + ((t2 & 8388607) >> gn.shiftTable[n2]);
}
function yn(e23) {
  let t2 = e23 >> 10;
  return gn.uint32View[0] = gn.mantissaTable[gn.offsetTable[t2] + (e23 & 1023)] + gn.exponentTable[t2], gn.floatView[0];
}
var bn = class {
  static toHalfFloat(e23) {
    return vn(e23);
  }
  static fromHalfFloat(e23) {
    return yn(e23);
  }
}, xn = new W(), Sn = new U(), Cn = 0, wn = class extends fe {
  constructor(e23, t2, n2 = false) {
    if (super(), Array.isArray(e23)) throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: Cn++ }), this.name = ``, this.array = e23, this.itemSize = t2, this.count = e23 === void 0 ? 0 : e23.length / t2, this.normalized = n2, this.usage = I, this.updateRanges = [], this.gpuType = l, this.version = 0, this._normalizationScale = e23 === void 0 ? void 0 : H(e23);
  }
  onUploadCallback() {
  }
  set needsUpdate(e23) {
    e23 === true && this.version++;
  }
  setUsage(e23) {
    return this.usage = e23, this;
  }
  addUpdateRange(e23, t2) {
    this.updateRanges.push({ start: e23, count: t2 });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e23) {
    return this.name = e23.name, this.array = new e23.array.constructor(e23.array), this.itemSize = e23.itemSize, this.count = e23.count, this.normalized = e23.normalized, this.usage = e23.usage, this.gpuType = e23.gpuType, this._normalizationScale = e23._normalizationScale, this;
  }
  copyAt(e23, t2, n2) {
    e23 *= this.itemSize, n2 *= t2.itemSize;
    for (let r3 = 0, i2 = this.itemSize; r3 < i2; r3++) this.array[e23 + r3] = t2.array[n2 + r3];
    return this;
  }
  copyArray(e23) {
    return this.array.set(e23), this;
  }
  applyMatrix3(e23) {
    if (this.itemSize === 2) for (let t2 = 0, n2 = this.count; t2 < n2; t2++) Sn.fromBufferAttribute(this, t2), Sn.applyMatrix3(e23), this.setXY(t2, Sn.x, Sn.y);
    else if (this.itemSize === 3) for (let t2 = 0, n2 = this.count; t2 < n2; t2++) xn.fromBufferAttribute(this, t2), xn.applyMatrix3(e23), this.setXYZ(t2, xn.x, xn.y, xn.z);
    return this;
  }
  applyMatrix4(e23) {
    for (let t2 = 0, n2 = this.count; t2 < n2; t2++) xn.fromBufferAttribute(this, t2), xn.applyMatrix4(e23), this.setXYZ(t2, xn.x, xn.y, xn.z);
    return this;
  }
  applyNormalMatrix(e23) {
    for (let t2 = 0, n2 = this.count; t2 < n2; t2++) xn.fromBufferAttribute(this, t2), xn.applyNormalMatrix(e23), this.setXYZ(t2, xn.x, xn.y, xn.z);
    return this;
  }
  transformDirection(e23) {
    for (let t2 = 0, n2 = this.count; t2 < n2; t2++) xn.fromBufferAttribute(this, t2), xn.transformDirection(e23), this.setXYZ(t2, xn.x, xn.y, xn.z);
    return this;
  }
  set(e23, t2 = 0) {
    return this.array.set(e23, t2), this;
  }
  getComponent(e23, t2) {
    let n2 = this.array[e23 * this.itemSize + t2];
    return this.normalized && (n2 = this._denormalize(n2)), n2;
  }
  setComponent(e23, t2, n2) {
    return this.normalized && (n2 = this._normalize(n2)), this.array[e23 * this.itemSize + t2] = n2, this;
  }
  getX(e23) {
    let t2 = this.array[e23 * this.itemSize];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  setX(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.array[e23 * this.itemSize] = t2, this;
  }
  getY(e23) {
    let t2 = this.array[e23 * this.itemSize + 1];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  setY(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.array[e23 * this.itemSize + 1] = t2, this;
  }
  getZ(e23) {
    let t2 = this.array[e23 * this.itemSize + 2];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  setZ(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.array[e23 * this.itemSize + 2] = t2, this;
  }
  getW(e23) {
    let t2 = this.array[e23 * this.itemSize + 3];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  setW(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.array[e23 * this.itemSize + 3] = t2, this;
  }
  setXY(e23, t2, n2) {
    return e23 *= this.itemSize, this.normalized && (t2 = this._normalize(t2), n2 = this._normalize(n2)), this.array[e23 + 0] = t2, this.array[e23 + 1] = n2, this;
  }
  setXYZ(e23, t2, n2, r3) {
    return e23 *= this.itemSize, this.normalized && (t2 = this._normalize(t2), n2 = this._normalize(n2), r3 = this._normalize(r3)), this.array[e23 + 0] = t2, this.array[e23 + 1] = n2, this.array[e23 + 2] = r3, this;
  }
  setXYZW(e23, t2, n2, r3, i2) {
    return e23 *= this.itemSize, this.normalized && (t2 = this._normalize(t2), n2 = this._normalize(n2), r3 = this._normalize(r3), i2 = this._normalize(i2)), this.array[e23 + 0] = t2, this.array[e23 + 1] = n2, this.array[e23 + 2] = r3, this.array[e23 + 3] = i2, this;
  }
  onUpload(e23) {
    return this.onUploadCallback = e23, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e23 = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return e23.name = this.name, e23.usage = this.usage, e23.gpuType = this.gpuType, e23;
  }
  dispose() {
    this.dispatchEvent({ type: `dispose` });
  }
  _denormalize(e23) {
    let t2 = this._normalizationScale;
    return t2 === void 0 ? Fe(e23, this.array) : Math.max(e23 / t2, -1);
  }
  _normalize(e23) {
    let t2 = this._normalizationScale;
    return t2 === void 0 ? Ie(e23, this.array) : Math.round(e23 * t2);
  }
}, Tn = class extends wn {
  constructor(e23, t2, n2) {
    super(new Uint16Array(e23), t2, n2);
  }
}, En = class extends wn {
  constructor(e23, t2, n2) {
    super(new Uint32Array(e23), t2, n2);
  }
}, Z = class extends wn {
  constructor(e23, t2, n2) {
    super(new Float32Array(e23), t2, n2);
  }
}, Dn = new en(), On = new W(), kn = new W(), An = class {
  constructor(e23 = new W(), t2 = -1) {
    this.isSphere = true, this.center = e23, this.radius = t2;
  }
  set(e23, t2) {
    return this.center.copy(e23), this.radius = t2, this;
  }
  setFromPoints(e23, t2) {
    let n2 = this.center;
    t2 === void 0 ? Dn.setFromPoints(e23).getCenter(n2) : n2.copy(t2);
    let r3 = 0;
    for (let t3 = 0, i2 = e23.length; t3 < i2; t3++) r3 = Math.max(r3, n2.distanceToSquared(e23[t3]));
    return this.radius = Math.sqrt(r3), this;
  }
  copy(e23) {
    return this.center.copy(e23.center), this.radius = e23.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e23) {
    return e23.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e23) {
    return e23.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e23) {
    let t2 = this.radius + e23.radius;
    return e23.center.distanceToSquared(this.center) <= t2 * t2;
  }
  intersectsBox(e23) {
    return e23.intersectsSphere(this);
  }
  intersectsPlane(e23) {
    return Math.abs(e23.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e23, t2) {
    let n2 = this.center.distanceToSquared(e23);
    return t2.copy(e23), n2 > this.radius * this.radius && (t2.sub(this.center).normalize(), t2.multiplyScalar(this.radius).add(this.center)), t2;
  }
  getBoundingBox(e23) {
    return this.isEmpty() ? (e23.makeEmpty(), e23) : (e23.set(this.center, this.center), e23.expandByScalar(this.radius), e23);
  }
  applyMatrix4(e23) {
    return this.center.applyMatrix4(e23), this.radius *= e23.getMaxScaleOnAxis(), this;
  }
  translate(e23) {
    return this.center.add(e23), this;
  }
  expandByPoint(e23) {
    if (this.isEmpty()) return this.center.copy(e23), this.radius = 0, this;
    On.subVectors(e23, this.center);
    let t2 = On.lengthSq();
    if (t2 > this.radius * this.radius) {
      let e24 = Math.sqrt(t2), n2 = (e24 - this.radius) * 0.5;
      this.center.addScaledVector(On, n2 / e24), this.radius += n2;
    }
    return this;
  }
  union(e23) {
    return e23.isEmpty() ? this : this.isEmpty() ? (this.copy(e23), this) : (this.center.equals(e23.center) === true ? this.radius = Math.max(this.radius, e23.radius) : (kn.subVectors(e23.center, this.center).setLength(e23.radius), this.expandByPoint(On.copy(e23.center).add(kn)), this.expandByPoint(On.copy(e23.center).sub(kn))), this);
  }
  equals(e23) {
    return e23.center.equals(this.center) && e23.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e23) {
    return this.radius = e23.radius, this.center.fromArray(e23.center), this;
  }
}, jn = 0, Mn = new Y(), Nn = new At(), Pn = new W(), Fn = new en(), In = new en(), Ln = new W(), Rn = class e6 extends fe {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: jn++ }), this.uuid = ge(), this.name = ``, this.type = `BufferGeometry`, this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = false;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e23) {
    return this.index = Array.isArray(e23) ? new (L(e23) ? En : Tn)(e23, 1) : e23, this;
  }
  setIndirect(e23, t2 = 0) {
    return this.indirect = e23, this.indirectOffset = t2, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e23) {
    return this.attributes[e23];
  }
  setAttribute(e23, t2) {
    return this.attributes[e23] = t2, this;
  }
  deleteAttribute(e23) {
    return delete this.attributes[e23], this;
  }
  hasAttribute(e23) {
    return this.attributes[e23] !== void 0;
  }
  addGroup(e23, t2, n2 = 0) {
    this.groups.push({ start: e23, count: t2, materialIndex: n2 });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e23, t2) {
    this.drawRange.start = e23, this.drawRange.count = t2;
  }
  applyMatrix4(e23) {
    let t2 = this.attributes.position;
    t2 !== void 0 && (t2.applyMatrix4(e23), t2.needsUpdate = true);
    let n2 = this.attributes.normal;
    if (n2 !== void 0) {
      let t3 = new q().getNormalMatrix(e23);
      n2.applyNormalMatrix(t3), n2.needsUpdate = true;
    }
    let r3 = this.attributes.tangent;
    return r3 !== void 0 && (r3.transformDirection(e23), r3.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = true, this;
  }
  applyQuaternion(e23) {
    return Mn.makeRotationFromQuaternion(e23), this.applyMatrix4(Mn), this;
  }
  rotateX(e23) {
    return Mn.makeRotationX(e23), this.applyMatrix4(Mn), this;
  }
  rotateY(e23) {
    return Mn.makeRotationY(e23), this.applyMatrix4(Mn), this;
  }
  rotateZ(e23) {
    return Mn.makeRotationZ(e23), this.applyMatrix4(Mn), this;
  }
  translate(e23, t2, n2) {
    return Mn.makeTranslation(e23, t2, n2), this.applyMatrix4(Mn), this;
  }
  scale(e23, t2, n2) {
    return Mn.makeScale(e23, t2, n2), this.applyMatrix4(Mn), this;
  }
  lookAt(e23) {
    return Nn.lookAt(e23), Nn.updateMatrix(), this.applyMatrix4(Nn.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Pn).negate(), this.translate(Pn.x, Pn.y, Pn.z), this;
  }
  setFromPoints(e23) {
    let t2 = this.getAttribute(`position`);
    if (t2 === void 0) {
      let t3 = [];
      for (let n2 = 0, r3 = e23.length; n2 < r3; n2++) {
        let r4 = e23[n2];
        t3.push(r4.x, r4.y, r4.z || 0);
      }
      this.setAttribute(`position`, new Z(t3, 3));
    } else {
      let n2 = Math.min(e23.length, t2.count);
      for (let r3 = 0; r3 < n2; r3++) {
        let n3 = e23[r3];
        t2.setXYZ(r3, n3.x, n3.y, n3.z || 0);
      }
      e23.length > t2.count && R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`), t2.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new en());
    let e23 = this.attributes.position, t2 = this.morphAttributes.position;
    if (e23 && e23.isGLBufferAttribute) z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`, this), this.boundingBox.set(new W(-1 / 0, -1 / 0, -1 / 0), new W(1 / 0, 1 / 0, 1 / 0));
    else {
      if (e23 !== void 0) {
        if (this.boundingBox.setFromBufferAttribute(e23), t2) for (let e24 = 0, n2 = t2.length; e24 < n2; e24++) {
          let n3 = t2[e24];
          Fn.setFromBufferAttribute(n3), this.morphTargetsRelative ? (Ln.addVectors(this.boundingBox.min, Fn.min), this.boundingBox.expandByPoint(Ln), Ln.addVectors(this.boundingBox.max, Fn.max), this.boundingBox.expandByPoint(Ln)) : (this.boundingBox.expandByPoint(Fn.min), this.boundingBox.expandByPoint(Fn.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`, this);
    }
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new An());
    let e23 = this.attributes.position, t2 = this.morphAttributes.position;
    if (e23 && e23.isGLBufferAttribute) z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`, this), this.boundingSphere.set(new W(), 1 / 0);
    else if (e23) {
      let n2 = this.boundingSphere.center;
      if (Fn.setFromBufferAttribute(e23), t2) for (let e24 = 0, n3 = t2.length; e24 < n3; e24++) {
        let n4 = t2[e24];
        In.setFromBufferAttribute(n4), this.morphTargetsRelative ? (Ln.addVectors(Fn.min, In.min), Fn.expandByPoint(Ln), Ln.addVectors(Fn.max, In.max), Fn.expandByPoint(Ln)) : (Fn.expandByPoint(In.min), Fn.expandByPoint(In.max));
      }
      Fn.getCenter(n2);
      let r3 = 0;
      for (let t3 = 0, i2 = e23.count; t3 < i2; t3++) Ln.fromBufferAttribute(e23, t3), r3 = Math.max(r3, n2.distanceToSquared(Ln));
      if (t2) for (let i2 = 0, a2 = t2.length; i2 < a2; i2++) {
        let a3 = t2[i2], o2 = this.morphTargetsRelative;
        for (let t3 = 0, i3 = a3.count; t3 < i3; t3++) Ln.fromBufferAttribute(a3, t3), o2 && (Pn.fromBufferAttribute(e23, t3), Ln.add(Pn)), r3 = Math.max(r3, n2.distanceToSquared(Ln));
      }
      this.boundingSphere.radius = Math.sqrt(r3), isNaN(this.boundingSphere.radius) && z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`, this);
    }
  }
  computeTangents() {
    let e23 = this.index, t2 = this.attributes;
    if (e23 === null || t2.position === void 0 || t2.normal === void 0 || t2.uv === void 0) {
      z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);
      return;
    }
    let n2 = t2.position, r3 = t2.normal, i2 = t2.uv, a2 = this.getAttribute(`tangent`);
    (a2 === void 0 || a2.count !== n2.count) && (a2 = new wn(new Float32Array(4 * n2.count), 4), this.setAttribute(`tangent`, a2));
    let o2 = [], s2 = [], c2 = new Uint8Array(n2.count);
    for (let e24 = 0; e24 < n2.count; e24++) o2[e24] = new W(), s2[e24] = new W();
    let l2 = new W(), u2 = new W(), d2 = new W(), f2 = new U(), p2 = new U(), m2 = new U(), h2 = new W(), g2 = new W();
    function _2(e24, t3, r4) {
      c2[e24] = c2[t3] = c2[r4] = 1, l2.fromBufferAttribute(n2, e24), u2.fromBufferAttribute(n2, t3), d2.fromBufferAttribute(n2, r4), f2.fromBufferAttribute(i2, e24), p2.fromBufferAttribute(i2, t3), m2.fromBufferAttribute(i2, r4), u2.sub(l2), d2.sub(l2), p2.sub(f2), m2.sub(f2);
      let a3 = 1 / (p2.x * m2.y - m2.x * p2.y);
      isFinite(a3) && (h2.copy(u2).multiplyScalar(m2.y).addScaledVector(d2, -p2.y).multiplyScalar(a3), g2.copy(d2).multiplyScalar(p2.x).addScaledVector(u2, -m2.x).multiplyScalar(a3), o2[e24].add(h2), o2[t3].add(h2), o2[r4].add(h2), s2[e24].add(g2), s2[t3].add(g2), s2[r4].add(g2));
    }
    let v2 = this.groups;
    v2.length === 0 && (v2 = [{ start: 0, count: e23.count }]);
    for (let t3 = 0, n3 = v2.length; t3 < n3; ++t3) {
      let n4 = v2[t3], r4 = n4.start, i3 = n4.count;
      for (let t4 = r4, n5 = r4 + i3; t4 < n5; t4 += 3) _2(e23.getX(t4 + 0), e23.getX(t4 + 1), e23.getX(t4 + 2));
    }
    let y2 = new W(), b2 = new W(), x2 = new W(), S2 = new W();
    function C2(e24) {
      x2.fromBufferAttribute(r3, e24), S2.copy(x2);
      let t3 = o2[e24];
      y2.copy(t3), y2.sub(x2.multiplyScalar(x2.dot(t3))).normalize(), b2.crossVectors(S2, t3);
      let n3 = b2.dot(s2[e24]) < 0 ? -1 : 1;
      a2.setXYZW(e24, y2.x, y2.y, y2.z, n3);
    }
    for (let e24 = 0, t3 = n2.count; e24 < t3; ++e24) c2[e24] && C2(e24);
    this._transformed = true;
  }
  computeVertexNormals() {
    let e23 = this.index, t2 = this.getAttribute(`position`);
    if (t2 !== void 0) {
      let n2 = this.getAttribute(`normal`);
      if (n2 === void 0 || n2.count !== t2.count) n2 = new wn(new Float32Array(t2.count * 3), 3), this.setAttribute(`normal`, n2);
      else for (let e24 = 0, t3 = n2.count; e24 < t3; e24++) n2.setXYZ(e24, 0, 0, 0);
      let r3 = new W(), i2 = new W(), a2 = new W(), o2 = new W(), s2 = new W(), c2 = new W(), l2 = new W(), u2 = new W();
      if (e23) for (let d2 = 0, f2 = e23.count; d2 < f2; d2 += 3) {
        let f3 = e23.getX(d2 + 0), p2 = e23.getX(d2 + 1), m2 = e23.getX(d2 + 2);
        r3.fromBufferAttribute(t2, f3), i2.fromBufferAttribute(t2, p2), a2.fromBufferAttribute(t2, m2), l2.subVectors(a2, i2), u2.subVectors(r3, i2), l2.cross(u2), o2.fromBufferAttribute(n2, f3), s2.fromBufferAttribute(n2, p2), c2.fromBufferAttribute(n2, m2), o2.add(l2), s2.add(l2), c2.add(l2), n2.setXYZ(f3, o2.x, o2.y, o2.z), n2.setXYZ(p2, s2.x, s2.y, s2.z), n2.setXYZ(m2, c2.x, c2.y, c2.z);
      }
      else for (let e24 = 0, o3 = t2.count; e24 < o3; e24 += 3) r3.fromBufferAttribute(t2, e24 + 0), i2.fromBufferAttribute(t2, e24 + 1), a2.fromBufferAttribute(t2, e24 + 2), l2.subVectors(a2, i2), u2.subVectors(r3, i2), l2.cross(u2), n2.setXYZ(e24 + 0, l2.x, l2.y, l2.z), n2.setXYZ(e24 + 1, l2.x, l2.y, l2.z), n2.setXYZ(e24 + 2, l2.x, l2.y, l2.z);
      this.normalizeNormals(), n2.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let e23 = this.attributes.normal;
    for (let t2 = 0, n2 = e23.count; t2 < n2; t2++) Ln.fromBufferAttribute(e23, t2), Ln.normalize(), e23.setXYZ(t2, Ln.x, Ln.y, Ln.z);
  }
  toNonIndexed() {
    function t2(e23, t3) {
      let n3 = e23.array, r4 = e23.itemSize, i3 = e23.normalized, a3 = new n3.constructor(t3.length * r4), o3 = 0, s2 = 0;
      for (let i4 = 0, c2 = t3.length; i4 < c2; i4++) {
        o3 = e23.isInterleavedBufferAttribute ? t3[i4] * e23.data.stride + e23.offset : t3[i4] * r4;
        for (let e24 = 0; e24 < r4; e24++) a3[s2++] = n3[o3++];
      }
      return new wn(a3, r4, i3);
    }
    if (this.index === null) return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`), this;
    let n2 = new e6(), r3 = this.index.array, i2 = this.attributes;
    for (let e23 in i2) {
      let a3 = t2(i2[e23], r3);
      n2.setAttribute(e23, a3);
    }
    let a2 = this.morphAttributes;
    for (let e23 in a2) {
      let i3 = [], o3 = a2[e23];
      for (let e24 = 0, n3 = o3.length; e24 < n3; e24++) {
        let n4 = t2(o3[e24], r3);
        i3.push(n4);
      }
      n2.morphAttributes[e23] = i3;
    }
    n2.morphTargetsRelative = this.morphTargetsRelative;
    let o2 = this.groups;
    for (let e23 = 0, t3 = o2.length; e23 < t3; e23++) {
      let t4 = o2[e23];
      n2.addGroup(t4.start, t4.count, t4.materialIndex);
    }
    return n2;
  }
  toJSON() {
    let e23 = { metadata: { version: 4.7, type: `BufferGeometry`, generator: `BufferGeometry.toJSON` } };
    if (e23.uuid = this.uuid, e23.type = this.parameters !== void 0 && this._transformed === true ? `BufferGeometry` : this.type, e23.name = this.name, Object.keys(this.userData).length > 0 && (e23.userData = this.userData), this.parameters !== void 0 && this._transformed !== true) {
      let t3 = this.parameters;
      for (let n3 in t3) t3[n3] !== void 0 && (e23[n3] = t3[n3]);
      return e23;
    }
    e23.data = { attributes: {} };
    let t2 = this.index;
    t2 !== null && (e23.data.index = { type: t2.array.constructor.name, array: Array.prototype.slice.call(t2.array) });
    let n2 = this.attributes;
    for (let t3 in n2) {
      let r4 = n2[t3];
      e23.data.attributes[t3] = r4.toJSON(e23.data);
    }
    let r3 = {}, i2 = false;
    for (let t3 in this.morphAttributes) {
      let n3 = this.morphAttributes[t3], a3 = [];
      for (let t4 = 0, r4 = n3.length; t4 < r4; t4++) {
        let r5 = n3[t4];
        a3.push(r5.toJSON(e23.data));
      }
      a3.length > 0 && (r3[t3] = a3, i2 = true);
    }
    i2 && (e23.data.morphAttributes = r3, e23.data.morphTargetsRelative = this.morphTargetsRelative);
    let a2 = this.groups;
    a2.length > 0 && (e23.data.groups = JSON.parse(JSON.stringify(a2)));
    let o2 = this.boundingSphere;
    return o2 !== null && (e23.data.boundingSphere = o2.toJSON()), e23;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e23) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let t2 = {};
    this.name = e23.name;
    let n2 = e23.index;
    n2 !== null && this.setIndex(n2.clone());
    let r3 = e23.attributes;
    for (let e24 in r3) {
      let n3 = r3[e24];
      this.setAttribute(e24, n3.clone(t2));
    }
    let i2 = e23.morphAttributes;
    for (let e24 in i2) {
      let n3 = [], r4 = i2[e24];
      for (let e25 = 0, i3 = r4.length; e25 < i3; e25++) n3.push(r4[e25].clone(t2));
      this.morphAttributes[e24] = n3;
    }
    this.morphTargetsRelative = e23.morphTargetsRelative;
    let a2 = e23.groups;
    for (let e24 = 0, t3 = a2.length; e24 < t3; e24++) {
      let t4 = a2[e24];
      this.addGroup(t4.start, t4.count, t4.materialIndex);
    }
    let o2 = e23.boundingBox;
    o2 !== null && (this.boundingBox = o2.clone());
    let s2 = e23.boundingSphere;
    return s2 !== null && (this.boundingSphere = s2.clone()), this.drawRange.start = e23.drawRange.start, this.drawRange.count = e23.drawRange.count, this.userData = e23.userData, this._transformed = e23._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: `dispose` });
  }
}, zn = class {
  constructor(e23, t2) {
    this.isInterleavedBuffer = true, this.array = e23, this.stride = t2, this.count = e23 === void 0 ? 0 : e23.length / t2, this.usage = I, this.updateRanges = [], this.version = 0, this.uuid = ge();
  }
  onUploadCallback() {
  }
  set needsUpdate(e23) {
    e23 === true && this.version++;
  }
  setUsage(e23) {
    return this.usage = e23, this;
  }
  addUpdateRange(e23, t2) {
    this.updateRanges.push({ start: e23, count: t2 });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e23) {
    return this.array = new e23.array.constructor(e23.array), this.count = e23.count, this.stride = e23.stride, this.usage = e23.usage, this;
  }
  copyAt(e23, t2, n2) {
    e23 *= this.stride, n2 *= t2.stride;
    for (let r3 = 0, i2 = this.stride; r3 < i2; r3++) this.array[e23 + r3] = t2.array[n2 + r3];
    return this;
  }
  set(e23, t2 = 0) {
    return this.array.set(e23, t2), this;
  }
  clone(e23) {
    e23.arrayBuffers === void 0 && (e23.arrayBuffers = {});
    let t2 = Bn(this.array);
    e23.arrayBuffers[t2] === void 0 && (e23.arrayBuffers[t2] = this.array.slice(0).buffer);
    let n2 = new this.array.constructor(e23.arrayBuffers[t2]), r3 = new this.constructor(n2, this.stride);
    return r3.setUsage(this.usage), r3;
  }
  onUpload(e23) {
    return this.onUploadCallback = e23, this;
  }
  toJSON(e23) {
    e23.arrayBuffers === void 0 && (e23.arrayBuffers = {});
    let t2 = Bn(this.array);
    e23.arrayBuffers[t2] === void 0 && (e23.arrayBuffers[t2] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
    let n2 = { uuid: this.uuid, buffer: t2, type: this.array.constructor.name, stride: this.stride };
    return n2.usage = this.usage, n2;
  }
};
function Bn(e23) {
  return e23.buffer._uuid === void 0 && (e23.buffer._uuid = ge()), e23.byteOffset === 0 && e23.byteLength === e23.buffer.byteLength ? e23.buffer._uuid : e23.buffer._uuid + `:` + e23.byteOffset + `:` + e23.byteLength;
}
var Vn = new W(), Hn = class e7 {
  constructor(e23, t2, n2, r3 = false) {
    this.isInterleavedBufferAttribute = true, this.name = ``, this.data = e23, this.itemSize = t2, this.offset = n2, this.normalized = r3, this._normalizationScale = e23 === void 0 ? void 0 : H(e23.array);
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(e23) {
    this.data.needsUpdate = e23;
  }
  applyMatrix4(e23) {
    for (let t2 = 0, n2 = this.data.count; t2 < n2; t2++) Vn.fromBufferAttribute(this, t2), Vn.applyMatrix4(e23), this.setXYZ(t2, Vn.x, Vn.y, Vn.z);
    return this;
  }
  applyNormalMatrix(e23) {
    for (let t2 = 0, n2 = this.count; t2 < n2; t2++) Vn.fromBufferAttribute(this, t2), Vn.applyNormalMatrix(e23), this.setXYZ(t2, Vn.x, Vn.y, Vn.z);
    return this;
  }
  transformDirection(e23) {
    for (let t2 = 0, n2 = this.count; t2 < n2; t2++) Vn.fromBufferAttribute(this, t2), Vn.transformDirection(e23), this.setXYZ(t2, Vn.x, Vn.y, Vn.z);
    return this;
  }
  getComponent(e23, t2) {
    let n2 = this.array[e23 * this.data.stride + this.offset + t2];
    return this.normalized && (n2 = this._denormalize(n2)), n2;
  }
  setComponent(e23, t2, n2) {
    return this.normalized && (n2 = this._normalize(n2)), this.data.array[e23 * this.data.stride + this.offset + t2] = n2, this;
  }
  setX(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.data.array[e23 * this.data.stride + this.offset] = t2, this;
  }
  setY(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.data.array[e23 * this.data.stride + this.offset + 1] = t2, this;
  }
  setZ(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.data.array[e23 * this.data.stride + this.offset + 2] = t2, this;
  }
  setW(e23, t2) {
    return this.normalized && (t2 = this._normalize(t2)), this.data.array[e23 * this.data.stride + this.offset + 3] = t2, this;
  }
  getX(e23) {
    let t2 = this.data.array[e23 * this.data.stride + this.offset];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  getY(e23) {
    let t2 = this.data.array[e23 * this.data.stride + this.offset + 1];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  getZ(e23) {
    let t2 = this.data.array[e23 * this.data.stride + this.offset + 2];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  getW(e23) {
    let t2 = this.data.array[e23 * this.data.stride + this.offset + 3];
    return this.normalized && (t2 = this._denormalize(t2)), t2;
  }
  setXY(e23, t2, n2) {
    return e23 = e23 * this.data.stride + this.offset, this.normalized && (t2 = this._normalize(t2), n2 = this._normalize(n2)), this.data.array[e23 + 0] = t2, this.data.array[e23 + 1] = n2, this;
  }
  setXYZ(e23, t2, n2, r3) {
    return e23 = e23 * this.data.stride + this.offset, this.normalized && (t2 = this._normalize(t2), n2 = this._normalize(n2), r3 = this._normalize(r3)), this.data.array[e23 + 0] = t2, this.data.array[e23 + 1] = n2, this.data.array[e23 + 2] = r3, this;
  }
  setXYZW(e23, t2, n2, r3, i2) {
    return e23 = e23 * this.data.stride + this.offset, this.normalized && (t2 = this._normalize(t2), n2 = this._normalize(n2), r3 = this._normalize(r3), i2 = this._normalize(i2)), this.data.array[e23 + 0] = t2, this.data.array[e23 + 1] = n2, this.data.array[e23 + 2] = r3, this.data.array[e23 + 3] = i2, this;
  }
  clone(t2) {
    if (t2 === void 0) {
      se(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);
      let e23 = [];
      for (let t3 = 0; t3 < this.count; t3++) {
        let n2 = t3 * this.data.stride + this.offset;
        for (let t4 = 0; t4 < this.itemSize; t4++) e23.push(this.data.array[n2 + t4]);
      }
      return new wn(new this.array.constructor(e23), this.itemSize, this.normalized);
    }
    return t2.interleavedBuffers === void 0 && (t2.interleavedBuffers = {}), t2.interleavedBuffers[this.data.uuid] === void 0 && (t2.interleavedBuffers[this.data.uuid] = this.data.clone(t2)), new e7(t2.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(e23) {
    if (e23 === void 0) {
      se(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);
      let e24 = [];
      for (let t2 = 0; t2 < this.count; t2++) {
        let n2 = t2 * this.data.stride + this.offset;
        for (let t3 = 0; t3 < this.itemSize; t3++) e24.push(this.data.array[n2 + t3]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: e24, normalized: this.normalized };
    }
    return e23.interleavedBuffers === void 0 && (e23.interleavedBuffers = {}), e23.interleavedBuffers[this.data.uuid] === void 0 && (e23.interleavedBuffers[this.data.uuid] = this.data.toJSON(e23)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
  _denormalize(e23) {
    let t2 = this._normalizationScale;
    return t2 === void 0 ? Fe(e23, this.data.array) : Math.max(e23 / t2, -1);
  }
  _normalize(e23) {
    let t2 = this._normalizationScale;
    return t2 === void 0 ? Ie(e23, this.data.array) : Math.round(e23 * t2);
  }
}, Un = new W(), Wn = new W(), Gn = new q(), Kn = class {
  constructor(e23 = new W(1, 0, 0), t2 = 0) {
    this.isPlane = true, this.normal = e23, this.constant = t2;
  }
  set(e23, t2) {
    return this.normal.copy(e23), this.constant = t2, this;
  }
  setComponents(e23, t2, n2, r3) {
    return this.normal.set(e23, t2, n2), this.constant = r3, this;
  }
  setFromNormalAndCoplanarPoint(e23, t2) {
    return this.normal.copy(e23), this.constant = -t2.dot(this.normal), this;
  }
  setFromCoplanarPoints(e23, t2, n2) {
    let r3 = Un.subVectors(n2, t2).cross(Wn.subVectors(e23, t2)).normalize();
    return this.setFromNormalAndCoplanarPoint(r3, e23), this;
  }
  copy(e23) {
    return this.normal.copy(e23.normal), this.constant = e23.constant, this;
  }
  normalize() {
    let e23 = 1 / this.normal.length();
    return this.normal.multiplyScalar(e23), this.constant *= e23, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e23) {
    return this.normal.dot(e23) + this.constant;
  }
  distanceToSphere(e23) {
    return this.distanceToPoint(e23.center) - e23.radius;
  }
  projectPoint(e23, t2) {
    return t2.copy(e23).addScaledVector(this.normal, -this.distanceToPoint(e23));
  }
  intersectLine(e23, t2, n2 = true) {
    let r3 = e23.delta(Un), i2 = this.normal.dot(r3);
    if (i2 === 0) return this.distanceToPoint(e23.start) === 0 ? t2.copy(e23.start) : null;
    let a2 = -(e23.start.dot(this.normal) + this.constant) / i2;
    return n2 === true && (a2 < 0 || a2 > 1) ? null : t2.copy(e23.start).addScaledVector(r3, a2);
  }
  intersectsLine(e23) {
    let t2 = this.distanceToPoint(e23.start), n2 = this.distanceToPoint(e23.end);
    return t2 < 0 && n2 > 0 || n2 < 0 && t2 > 0;
  }
  intersectsBox(e23) {
    return e23.intersectsPlane(this);
  }
  intersectsSphere(e23) {
    return e23.intersectsPlane(this);
  }
  coplanarPoint(e23) {
    return e23.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e23, t2) {
    let n2 = t2 || Gn.getNormalMatrix(e23), r3 = this.coplanarPoint(Un).applyMatrix4(e23), i2 = this.normal.applyMatrix3(n2).normalize();
    return this.constant = -r3.dot(i2), this;
  }
  translate(e23) {
    return this.constant -= e23.dot(this.normal), this;
  }
  equals(e23) {
    return e23.normal.equals(this.normal) && e23.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { normal: this.normal.toArray(), constant: this.constant };
  }
  fromJSON(e23) {
    return this.normal.fromArray(e23.normal), this.constant = e23.constant, this;
  }
}, qn = 0, Jn = class extends fe {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: qn++ }), this.uuid = ge(), this.name = ``, this.type = `Material`, this.blending = 1, this.side = 0, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new X(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = P, this.stencilZFail = P, this.stencilZPass = P, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e23) {
    this._alphaTest > 0 != e23 > 0 && this.version++, this._alphaTest = e23;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e23) {
    if (e23 !== void 0) for (let t2 in e23) {
      let n2 = e23[t2];
      if (n2 === void 0) {
        R(`Material: parameter '${t2}' has value of undefined.`);
        continue;
      }
      let r3 = this[t2];
      r3 === void 0 ? R(`Material: '${t2}' is not a property of THREE.${this.type}.`) : r3 && r3.isColor ? r3.set(n2) : r3 && r3.isVector2 && n2 && n2.isVector2 || r3 && r3.isEuler && n2 && n2.isEuler || r3 && r3.isVector3 && n2 && n2.isVector3 ? r3.copy(n2) : this[t2] = n2;
    }
  }
  toJSON(e23) {
    let t2 = e23 === void 0 || typeof e23 == `string`;
    t2 && (e23 = { textures: {}, images: {} });
    let n2 = { metadata: { version: 4.7, type: `Material`, generator: `Material.toJSON` } };
    n2.uuid = this.uuid, n2.type = this.type, n2.blending = this.blending, n2.side = this.side, n2.shadowSide = this.shadowSide, n2.vertexColors = this.vertexColors, n2.opacity = this.opacity, n2.transparent = this.transparent, n2.blendSrc = this.blendSrc, n2.blendDst = this.blendDst, n2.blendEquation = this.blendEquation, n2.blendSrcAlpha = this.blendSrcAlpha, n2.blendDstAlpha = this.blendDstAlpha, n2.blendEquationAlpha = this.blendEquationAlpha, n2.blendColor = this.blendColor.getHex(), n2.blendAlpha = this.blendAlpha, n2.depthFunc = this.depthFunc, n2.depthTest = this.depthTest, n2.depthWrite = this.depthWrite, n2.colorWrite = this.colorWrite, n2.clipIntersection = this.clipIntersection, n2.clipShadows = this.clipShadows, n2.stencilWriteMask = this.stencilWriteMask, n2.stencilFunc = this.stencilFunc, n2.stencilRef = this.stencilRef, n2.stencilFuncMask = this.stencilFuncMask, n2.stencilFail = this.stencilFail, n2.stencilZFail = this.stencilZFail, n2.stencilZPass = this.stencilZPass, n2.stencilWrite = this.stencilWrite, n2.polygonOffset = this.polygonOffset, n2.polygonOffsetFactor = this.polygonOffsetFactor, n2.polygonOffsetUnits = this.polygonOffsetUnits, n2.dithering = this.dithering, n2.alphaTest = this.alphaTest, n2.alphaHash = this.alphaHash, n2.alphaToCoverage = this.alphaToCoverage, n2.premultipliedAlpha = this.premultipliedAlpha, n2.forceSinglePass = this.forceSinglePass, n2.allowOverride = this.allowOverride, n2.visible = this.visible, n2.toneMapped = this.toneMapped, n2.name = this.name, this.color && this.color.isColor && (n2.color = this.color.getHex()), this.roughness !== void 0 && (n2.roughness = this.roughness), this.metalness !== void 0 && (n2.metalness = this.metalness), this.sheen !== void 0 && (n2.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n2.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n2.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n2.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (n2.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n2.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n2.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n2.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n2.shininess = this.shininess), this.clearcoat !== void 0 && (n2.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n2.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (n2.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (n2.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e23).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (n2.clearcoatMap = this.clearcoatMap.toJSON(e23).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n2.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e23).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n2.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e23).uuid, n2.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n2.sheenColorMap = this.sheenColorMap.toJSON(e23).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n2.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e23).uuid), this.dispersion !== void 0 && (n2.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (n2.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (n2.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n2.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (n2.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (n2.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (n2.iridescenceMap = this.iridescenceMap.toJSON(e23).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n2.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e23).uuid), this.anisotropy !== void 0 && (n2.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n2.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n2.anisotropyMap = this.anisotropyMap.toJSON(e23).uuid), this.map && this.map.isTexture && (n2.map = this.map.toJSON(e23).uuid), this.matcap && this.matcap.isTexture && (n2.matcap = this.matcap.toJSON(e23).uuid), this.alphaMap && this.alphaMap.isTexture && (n2.alphaMap = this.alphaMap.toJSON(e23).uuid), this.lightMap && this.lightMap.isTexture && (n2.lightMap = this.lightMap.toJSON(e23).uuid, n2.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n2.aoMap = this.aoMap.toJSON(e23).uuid, n2.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n2.bumpMap = this.bumpMap.toJSON(e23).uuid, n2.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n2.normalMap = this.normalMap.toJSON(e23).uuid, n2.normalMapType = this.normalMapType, n2.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n2.displacementMap = this.displacementMap.toJSON(e23).uuid, n2.displacementScale = this.displacementScale, n2.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n2.roughnessMap = this.roughnessMap.toJSON(e23).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n2.metalnessMap = this.metalnessMap.toJSON(e23).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n2.emissiveMap = this.emissiveMap.toJSON(e23).uuid), this.specularMap && this.specularMap.isTexture && (n2.specularMap = this.specularMap.toJSON(e23).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n2.specularIntensityMap = this.specularIntensityMap.toJSON(e23).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n2.specularColorMap = this.specularColorMap.toJSON(e23).uuid), this.envMap && this.envMap.isTexture && (n2.envMap = this.envMap.toJSON(e23).uuid, this.combine !== void 0 && (n2.combine = this.combine)), this.envMapRotation !== void 0 && (n2.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n2.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n2.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n2.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n2.gradientMap = this.gradientMap.toJSON(e23).uuid), this.transmission !== void 0 && (n2.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n2.transmissionMap = this.transmissionMap.toJSON(e23).uuid), this.thickness !== void 0 && (n2.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n2.thicknessMap = this.thicknessMap.toJSON(e23).uuid), this.attenuationDistance !== void 0 && (n2.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n2.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n2.size = this.size), this.sizeAttenuation !== void 0 && (n2.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n2.clippingPlanes = this.clippingPlanes.map((e24) => e24.toJSON())), this.rotation !== void 0 && (n2.rotation = this.rotation), this.depthPacking !== void 0 && (n2.depthPacking = this.depthPacking), this.linewidth !== void 0 && (n2.linewidth = this.linewidth), this.linecap !== void 0 && (n2.linecap = this.linecap), this.linejoin !== void 0 && (n2.linejoin = this.linejoin), this.dashSize !== void 0 && (n2.dashSize = this.dashSize), this.gapSize !== void 0 && (n2.gapSize = this.gapSize), this.scale !== void 0 && (n2.scale = this.scale), this.wireframe !== void 0 && (n2.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (n2.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (n2.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (n2.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (n2.flatShading = this.flatShading), this.fog !== void 0 && (n2.fog = this.fog), Object.keys(this.userData).length > 0 && (n2.userData = this.userData);
    function r3(e24) {
      let t3 = [];
      for (let n3 in e24) {
        let r4 = e24[n3];
        delete r4.metadata, t3.push(r4);
      }
      return t3;
    }
    if (t2) {
      let t3 = r3(e23.textures), i2 = r3(e23.images);
      t3.length > 0 && (n2.textures = t3), i2.length > 0 && (n2.images = i2);
    }
    return n2;
  }
  fromJSON(e23, t2) {
    if (e23.uuid !== void 0 && (this.uuid = e23.uuid), e23.name !== void 0 && (this.name = e23.name), e23.color !== void 0 && this.color !== void 0 && this.color.setHex(e23.color), e23.roughness !== void 0 && (this.roughness = e23.roughness), e23.metalness !== void 0 && (this.metalness = e23.metalness), e23.sheen !== void 0 && (this.sheen = e23.sheen), e23.sheenColor !== void 0 && (this.sheenColor = new X().setHex(e23.sheenColor)), e23.sheenRoughness !== void 0 && (this.sheenRoughness = e23.sheenRoughness), e23.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e23.emissive), e23.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e23.specular), e23.specularIntensity !== void 0 && (this.specularIntensity = e23.specularIntensity), e23.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e23.specularColor), e23.shininess !== void 0 && (this.shininess = e23.shininess), e23.clearcoat !== void 0 && (this.clearcoat = e23.clearcoat), e23.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e23.clearcoatRoughness), e23.diffuseRoughness !== void 0 && (this.diffuseRoughness = e23.diffuseRoughness), e23.dispersion !== void 0 && (this.dispersion = e23.dispersion), e23.retroreflectivity !== void 0 && (this.retroreflectivity = e23.retroreflectivity), e23.iridescence !== void 0 && (this.iridescence = e23.iridescence), e23.iridescenceIOR !== void 0 && (this.iridescenceIOR = e23.iridescenceIOR), e23.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e23.iridescenceThicknessMinimum), e23.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e23.iridescenceThicknessMaximum), e23.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e23.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e23.iridescenceThicknessRange[1]), e23.transmission !== void 0 && (this.transmission = e23.transmission), e23.thickness !== void 0 && (this.thickness = e23.thickness), e23.attenuationDistance !== void 0 && (this.attenuationDistance = e23.attenuationDistance), e23.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e23.attenuationColor), e23.anisotropy !== void 0 && (this.anisotropy = e23.anisotropy), e23.anisotropyRotation !== void 0 && (this.anisotropyRotation = e23.anisotropyRotation), e23.fog !== void 0 && (this.fog = e23.fog), e23.flatShading !== void 0 && (this.flatShading = e23.flatShading), e23.blending !== void 0 && (this.blending = e23.blending), e23.combine !== void 0 && (this.combine = e23.combine), e23.side !== void 0 && (this.side = e23.side), e23.shadowSide !== void 0 && (this.shadowSide = e23.shadowSide), e23.opacity !== void 0 && (this.opacity = e23.opacity), e23.transparent !== void 0 && (this.transparent = e23.transparent), e23.alphaTest !== void 0 && (this.alphaTest = e23.alphaTest), e23.alphaHash !== void 0 && (this.alphaHash = e23.alphaHash), e23.depthFunc !== void 0 && (this.depthFunc = e23.depthFunc), e23.depthTest !== void 0 && (this.depthTest = e23.depthTest), e23.depthWrite !== void 0 && (this.depthWrite = e23.depthWrite), e23.colorWrite !== void 0 && (this.colorWrite = e23.colorWrite), e23.clippingPlanes !== void 0 && (this.clippingPlanes = e23.clippingPlanes.map((e24) => new Kn().fromJSON(e24))), e23.clipIntersection !== void 0 && (this.clipIntersection = e23.clipIntersection), e23.clipShadows !== void 0 && (this.clipShadows = e23.clipShadows), e23.depthPacking !== void 0 && (this.depthPacking = e23.depthPacking), e23.blendSrc !== void 0 && (this.blendSrc = e23.blendSrc), e23.blendDst !== void 0 && (this.blendDst = e23.blendDst), e23.blendEquation !== void 0 && (this.blendEquation = e23.blendEquation), e23.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e23.blendSrcAlpha), e23.blendDstAlpha !== void 0 && (this.blendDstAlpha = e23.blendDstAlpha), e23.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e23.blendEquationAlpha), e23.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e23.blendColor), e23.blendAlpha !== void 0 && (this.blendAlpha = e23.blendAlpha), e23.stencilWriteMask !== void 0 && (this.stencilWriteMask = e23.stencilWriteMask), e23.stencilFunc !== void 0 && (this.stencilFunc = e23.stencilFunc), e23.stencilRef !== void 0 && (this.stencilRef = e23.stencilRef), e23.stencilFuncMask !== void 0 && (this.stencilFuncMask = e23.stencilFuncMask), e23.stencilFail !== void 0 && (this.stencilFail = e23.stencilFail), e23.stencilZFail !== void 0 && (this.stencilZFail = e23.stencilZFail), e23.stencilZPass !== void 0 && (this.stencilZPass = e23.stencilZPass), e23.stencilWrite !== void 0 && (this.stencilWrite = e23.stencilWrite), e23.wireframe !== void 0 && (this.wireframe = e23.wireframe), e23.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e23.wireframeLinewidth), e23.wireframeLinecap !== void 0 && (this.wireframeLinecap = e23.wireframeLinecap), e23.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e23.wireframeLinejoin), e23.rotation !== void 0 && (this.rotation = e23.rotation), e23.linewidth !== void 0 && (this.linewidth = e23.linewidth), e23.linecap !== void 0 && (this.linecap = e23.linecap), e23.linejoin !== void 0 && (this.linejoin = e23.linejoin), e23.dashSize !== void 0 && (this.dashSize = e23.dashSize), e23.gapSize !== void 0 && (this.gapSize = e23.gapSize), e23.scale !== void 0 && (this.scale = e23.scale), e23.polygonOffset !== void 0 && (this.polygonOffset = e23.polygonOffset), e23.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e23.polygonOffsetFactor), e23.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e23.polygonOffsetUnits), e23.dithering !== void 0 && (this.dithering = e23.dithering), e23.alphaToCoverage !== void 0 && (this.alphaToCoverage = e23.alphaToCoverage), e23.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e23.premultipliedAlpha), e23.forceSinglePass !== void 0 && (this.forceSinglePass = e23.forceSinglePass), e23.allowOverride !== void 0 && (this.allowOverride = e23.allowOverride), e23.visible !== void 0 && (this.visible = e23.visible), e23.toneMapped !== void 0 && (this.toneMapped = e23.toneMapped), e23.userData !== void 0 && (this.userData = e23.userData), e23.vertexColors !== void 0 && (this.vertexColors = typeof e23.vertexColors == `number` ? e23.vertexColors > 0 : e23.vertexColors), e23.size !== void 0 && (this.size = e23.size), e23.sizeAttenuation !== void 0 && (this.sizeAttenuation = e23.sizeAttenuation), e23.map !== void 0 && (this.map = t2[e23.map] || null), e23.matcap !== void 0 && (this.matcap = t2[e23.matcap] || null), e23.alphaMap !== void 0 && (this.alphaMap = t2[e23.alphaMap] || null), e23.bumpMap !== void 0 && (this.bumpMap = t2[e23.bumpMap] || null), e23.bumpScale !== void 0 && (this.bumpScale = e23.bumpScale), e23.normalMap !== void 0 && (this.normalMap = t2[e23.normalMap] || null), e23.normalMapType !== void 0 && (this.normalMapType = e23.normalMapType), e23.normalScale !== void 0) {
      let t3 = e23.normalScale;
      Array.isArray(t3) === false && (t3 = [t3, t3]), this.normalScale = new U().fromArray(t3);
    }
    return e23.displacementMap !== void 0 && (this.displacementMap = t2[e23.displacementMap] || null), e23.displacementScale !== void 0 && (this.displacementScale = e23.displacementScale), e23.displacementBias !== void 0 && (this.displacementBias = e23.displacementBias), e23.roughnessMap !== void 0 && (this.roughnessMap = t2[e23.roughnessMap] || null), e23.metalnessMap !== void 0 && (this.metalnessMap = t2[e23.metalnessMap] || null), e23.emissiveMap !== void 0 && (this.emissiveMap = t2[e23.emissiveMap] || null), e23.emissiveIntensity !== void 0 && (this.emissiveIntensity = e23.emissiveIntensity), e23.specularMap !== void 0 && (this.specularMap = t2[e23.specularMap] || null), e23.specularIntensityMap !== void 0 && (this.specularIntensityMap = t2[e23.specularIntensityMap] || null), e23.specularColorMap !== void 0 && (this.specularColorMap = t2[e23.specularColorMap] || null), e23.envMap !== void 0 && (this.envMap = t2[e23.envMap] || null), e23.envMapRotation !== void 0 && this.envMapRotation.fromArray(e23.envMapRotation), e23.envMapIntensity !== void 0 && (this.envMapIntensity = e23.envMapIntensity), e23.reflectivity !== void 0 && (this.reflectivity = e23.reflectivity), e23.refractionRatio !== void 0 && (this.refractionRatio = e23.refractionRatio), e23.lightMap !== void 0 && (this.lightMap = t2[e23.lightMap] || null), e23.lightMapIntensity !== void 0 && (this.lightMapIntensity = e23.lightMapIntensity), e23.aoMap !== void 0 && (this.aoMap = t2[e23.aoMap] || null), e23.aoMapIntensity !== void 0 && (this.aoMapIntensity = e23.aoMapIntensity), e23.gradientMap !== void 0 && (this.gradientMap = t2[e23.gradientMap] || null), e23.clearcoatMap !== void 0 && (this.clearcoatMap = t2[e23.clearcoatMap] || null), e23.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t2[e23.clearcoatRoughnessMap] || null), e23.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t2[e23.clearcoatNormalMap] || null), e23.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new U().fromArray(e23.clearcoatNormalScale)), e23.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t2[e23.diffuseRoughnessMap] || null), e23.iridescenceMap !== void 0 && (this.iridescenceMap = t2[e23.iridescenceMap] || null), e23.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t2[e23.iridescenceThicknessMap] || null), e23.transmissionMap !== void 0 && (this.transmissionMap = t2[e23.transmissionMap] || null), e23.thicknessMap !== void 0 && (this.thicknessMap = t2[e23.thicknessMap] || null), e23.anisotropyMap !== void 0 && (this.anisotropyMap = t2[e23.anisotropyMap] || null), e23.sheenColorMap !== void 0 && (this.sheenColorMap = t2[e23.sheenColorMap] || null), e23.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t2[e23.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e23) {
    this.name = e23.name, this.blending = e23.blending, this.side = e23.side, this.vertexColors = e23.vertexColors, this.opacity = e23.opacity, this.transparent = e23.transparent, this.blendSrc = e23.blendSrc, this.blendDst = e23.blendDst, this.blendEquation = e23.blendEquation, this.blendSrcAlpha = e23.blendSrcAlpha, this.blendDstAlpha = e23.blendDstAlpha, this.blendEquationAlpha = e23.blendEquationAlpha, this.blendColor.copy(e23.blendColor), this.blendAlpha = e23.blendAlpha, this.depthFunc = e23.depthFunc, this.depthTest = e23.depthTest, this.depthWrite = e23.depthWrite, this.stencilWriteMask = e23.stencilWriteMask, this.stencilFunc = e23.stencilFunc, this.stencilRef = e23.stencilRef, this.stencilFuncMask = e23.stencilFuncMask, this.stencilFail = e23.stencilFail, this.stencilZFail = e23.stencilZFail, this.stencilZPass = e23.stencilZPass, this.stencilWrite = e23.stencilWrite;
    let t2 = e23.clippingPlanes, n2 = null;
    if (t2 !== null) {
      let e24 = t2.length;
      n2 = Array(e24);
      for (let r3 = 0; r3 !== e24; ++r3) n2[r3] = t2[r3].clone();
    }
    return this.clippingPlanes = n2, this.clipIntersection = e23.clipIntersection, this.clipShadows = e23.clipShadows, this.shadowSide = e23.shadowSide, this.colorWrite = e23.colorWrite, this.precision = e23.precision, this.polygonOffset = e23.polygonOffset, this.polygonOffsetFactor = e23.polygonOffsetFactor, this.polygonOffsetUnits = e23.polygonOffsetUnits, this.dithering = e23.dithering, this.alphaTest = e23.alphaTest, this.alphaHash = e23.alphaHash, this.alphaToCoverage = e23.alphaToCoverage, this.premultipliedAlpha = e23.premultipliedAlpha, this.forceSinglePass = e23.forceSinglePass, this.allowOverride = e23.allowOverride, this.visible = e23.visible, this.toneMapped = e23.toneMapped, this.userData = JSON.parse(JSON.stringify(e23.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: `dispose` });
  }
  set needsUpdate(e23) {
    e23 === true && this.version++;
  }
}, Yn = new W(), Xn = new W(), Zn = new W(), Qn = new W(), $n = class {
  constructor(e23 = new W(), t2 = new W(0, 0, -1)) {
    this.origin = e23, this.direction = t2;
  }
  set(e23, t2) {
    return this.origin.copy(e23), this.direction.copy(t2), this;
  }
  copy(e23) {
    return this.origin.copy(e23.origin), this.direction.copy(e23.direction), this;
  }
  at(e23, t2) {
    return t2.copy(this.origin).addScaledVector(this.direction, e23);
  }
  lookAt(e23) {
    return this.direction.copy(e23).sub(this.origin).normalize(), this;
  }
  recast(e23) {
    return this.origin.copy(this.at(e23, Yn)), this;
  }
  closestPointToPoint(e23, t2) {
    t2.subVectors(e23, this.origin);
    let n2 = t2.dot(this.direction);
    return n2 < 0 ? t2.copy(this.origin) : t2.copy(this.origin).addScaledVector(this.direction, n2);
  }
  distanceToPoint(e23) {
    return Math.sqrt(this.distanceSqToPoint(e23));
  }
  distanceSqToPoint(e23) {
    let t2 = Yn.subVectors(e23, this.origin).dot(this.direction);
    return t2 < 0 ? this.origin.distanceToSquared(e23) : (Yn.copy(this.origin).addScaledVector(this.direction, t2), Yn.distanceToSquared(e23));
  }
  distanceSqToSegment(e23, t2, n2, r3) {
    Xn.copy(e23).add(t2).multiplyScalar(0.5), Zn.copy(t2).sub(e23).normalize(), Qn.copy(this.origin).sub(Xn);
    let i2 = e23.distanceTo(t2) * 0.5, a2 = -this.direction.dot(Zn), o2 = Qn.dot(this.direction), s2 = -Qn.dot(Zn), c2 = Qn.lengthSq(), l2 = Math.abs(1 - a2 * a2), u2, d2, f2, p2;
    if (l2 > 0) {
      if (u2 = a2 * s2 - o2, d2 = a2 * o2 - s2, p2 = i2 * l2, u2 >= 0) {
        if (d2 >= -p2) {
          if (d2 <= p2) {
            let e24 = 1 / l2;
            u2 *= e24, d2 *= e24, f2 = u2 * (u2 + a2 * d2 + 2 * o2) + d2 * (a2 * u2 + d2 + 2 * s2) + c2;
          } else d2 = i2, u2 = Math.max(0, -(a2 * d2 + o2)), f2 = -u2 * u2 + d2 * (d2 + 2 * s2) + c2;
        } else d2 = -i2, u2 = Math.max(0, -(a2 * d2 + o2)), f2 = -u2 * u2 + d2 * (d2 + 2 * s2) + c2;
      } else d2 <= -p2 ? (u2 = Math.max(0, -(-a2 * i2 + o2)), d2 = u2 > 0 ? -i2 : Math.min(Math.max(-i2, -s2), i2), f2 = -u2 * u2 + d2 * (d2 + 2 * s2) + c2) : d2 <= p2 ? (u2 = 0, d2 = Math.min(Math.max(-i2, -s2), i2), f2 = d2 * (d2 + 2 * s2) + c2) : (u2 = Math.max(0, -(a2 * i2 + o2)), d2 = u2 > 0 ? i2 : Math.min(Math.max(-i2, -s2), i2), f2 = -u2 * u2 + d2 * (d2 + 2 * s2) + c2);
    } else d2 = a2 > 0 ? -i2 : i2, u2 = Math.max(0, -(a2 * d2 + o2)), f2 = -u2 * u2 + d2 * (d2 + 2 * s2) + c2;
    return n2 && n2.copy(this.origin).addScaledVector(this.direction, u2), r3 && r3.copy(Xn).addScaledVector(Zn, d2), f2;
  }
  intersectSphere(e23, t2) {
    if (e23.radius < 0) return null;
    Yn.subVectors(e23.center, this.origin);
    let n2 = Yn.dot(this.direction), r3 = Yn.dot(Yn) - n2 * n2, i2 = e23.radius * e23.radius;
    if (r3 > i2) return null;
    let a2 = Math.sqrt(i2 - r3), o2 = n2 - a2, s2 = n2 + a2;
    return s2 < 0 ? null : o2 < 0 ? this.at(s2, t2) : this.at(o2, t2);
  }
  intersectsSphere(e23) {
    return e23.radius < 0 ? false : this.distanceSqToPoint(e23.center) <= e23.radius * e23.radius;
  }
  distanceToPlane(e23) {
    let t2 = e23.normal.dot(this.direction);
    if (t2 === 0) return e23.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n2 = -(this.origin.dot(e23.normal) + e23.constant) / t2;
    return n2 >= 0 ? n2 : null;
  }
  intersectPlane(e23, t2) {
    let n2 = this.distanceToPlane(e23);
    return n2 === null ? null : this.at(n2, t2);
  }
  intersectsPlane(e23) {
    let t2 = e23.distanceToPoint(this.origin);
    return t2 === 0 || e23.normal.dot(this.direction) * t2 < 0;
  }
  intersectBox(e23, t2) {
    let n2, r3, i2, a2, o2, s2, c2 = 1 / this.direction.x, l2 = 1 / this.direction.y, u2 = 1 / this.direction.z, d2 = this.origin;
    return c2 >= 0 ? (n2 = (e23.min.x - d2.x) * c2, r3 = (e23.max.x - d2.x) * c2) : (n2 = (e23.max.x - d2.x) * c2, r3 = (e23.min.x - d2.x) * c2), l2 >= 0 ? (i2 = (e23.min.y - d2.y) * l2, a2 = (e23.max.y - d2.y) * l2) : (i2 = (e23.max.y - d2.y) * l2, a2 = (e23.min.y - d2.y) * l2), n2 > a2 || i2 > r3 || ((i2 > n2 || isNaN(n2)) && (n2 = i2), (a2 < r3 || isNaN(r3)) && (r3 = a2), u2 >= 0 ? (o2 = (e23.min.z - d2.z) * u2, s2 = (e23.max.z - d2.z) * u2) : (o2 = (e23.max.z - d2.z) * u2, s2 = (e23.min.z - d2.z) * u2), n2 > s2 || o2 > r3) || ((o2 > n2 || n2 !== n2) && (n2 = o2), (s2 < r3 || r3 !== r3) && (r3 = s2), r3 < 0) ? null : this.at(n2 >= 0 ? n2 : r3, t2);
  }
  intersectsBox(e23) {
    return this.intersectBox(e23, Yn) !== null;
  }
  intersectTriangle(e23, t2, n2, r3, i2) {
    let a2 = this.origin, o2 = this.direction, s2 = o2.x, c2 = o2.y, l2 = o2.z, u2 = e23.x - a2.x, d2 = e23.y - a2.y, f2 = e23.z - a2.z, p2 = t2.x - a2.x, m2 = t2.y - a2.y, h2 = t2.z - a2.z, g2 = n2.x - a2.x, _2 = n2.y - a2.y, v2 = n2.z - a2.z, y2 = Math.abs(s2), b2 = Math.abs(c2), x2 = Math.abs(l2), S2, C2, w2, T2, E2, D2, O2, k2, A2, j2, M2, N2;
    if (y2 >= b2 && y2 >= x2 ? (w2 = s2, D2 = u2, A2 = p2, N2 = g2, s2 >= 0 ? (S2 = c2, C2 = l2, T2 = d2, E2 = f2, O2 = m2, k2 = h2, j2 = _2, M2 = v2) : (S2 = l2, C2 = c2, T2 = f2, E2 = d2, O2 = h2, k2 = m2, j2 = v2, M2 = _2)) : b2 >= x2 ? (w2 = c2, D2 = d2, A2 = m2, N2 = _2, c2 >= 0 ? (S2 = l2, C2 = s2, T2 = f2, E2 = u2, O2 = h2, k2 = p2, j2 = v2, M2 = g2) : (S2 = s2, C2 = l2, T2 = u2, E2 = f2, O2 = p2, k2 = h2, j2 = g2, M2 = v2)) : (w2 = l2, D2 = f2, A2 = h2, N2 = v2, l2 >= 0 ? (S2 = s2, C2 = c2, T2 = u2, E2 = d2, O2 = p2, k2 = m2, j2 = g2, M2 = _2) : (S2 = c2, C2 = s2, T2 = d2, E2 = u2, O2 = m2, k2 = p2, j2 = _2, M2 = g2)), w2 === 0) return null;
    let P2 = S2 / w2, ee2 = C2 / w2, F2 = 1 / w2, I2 = T2 - P2 * D2, te2 = E2 - ee2 * D2, ne2 = O2 - P2 * A2, L2 = k2 - ee2 * A2, re2 = j2 - P2 * N2, ie2 = M2 - ee2 * N2, ae2 = re2 * L2 - ie2 * ne2, oe2 = I2 * ie2 - te2 * re2, se2 = ne2 * te2 - L2 * I2;
    if (r3) {
      if (ae2 < 0 || oe2 < 0 || se2 < 0) return null;
    } else if ((ae2 < 0 || oe2 < 0 || se2 < 0) && (ae2 > 0 || oe2 > 0 || se2 > 0)) return null;
    let ce2 = ae2 + oe2 + se2;
    if (ce2 === 0) return null;
    let R2 = F2 * (ae2 * D2 + oe2 * A2 + se2 * N2);
    return (ce2 > 0 ? R2 < 0 : R2 > 0) ? null : this.at(R2 / ce2, i2);
  }
  applyMatrix4(e23) {
    return this.origin.applyMatrix4(e23), this.direction.transformDirection(e23), this;
  }
  equals(e23) {
    return e23.origin.equals(this.origin) && e23.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, er = class extends Jn {
  constructor(e23) {
    super(), this.isMeshBasicMaterial = true, this.type = `MeshBasicMaterial`, this.color = new X(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new pt(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = `round`, this.wireframeLinejoin = `round`, this.fog = true, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.color.copy(e23.color), this.map = e23.map, this.lightMap = e23.lightMap, this.lightMapIntensity = e23.lightMapIntensity, this.aoMap = e23.aoMap, this.aoMapIntensity = e23.aoMapIntensity, this.specularMap = e23.specularMap, this.alphaMap = e23.alphaMap, this.envMap = e23.envMap, this.envMapRotation.copy(e23.envMapRotation), this.combine = e23.combine, this.reflectivity = e23.reflectivity, this.refractionRatio = e23.refractionRatio, this.wireframe = e23.wireframe, this.wireframeLinewidth = e23.wireframeLinewidth, this.wireframeLinecap = e23.wireframeLinecap, this.wireframeLinejoin = e23.wireframeLinejoin, this.fog = e23.fog, this;
  }
}, tr = new Y(), nr = new $n(), rr = new An(), ir = new W(), ar = new W(), or = new W(), sr = new W(), cr = new W(), lr = new W(), ur = new W(), dr = new W(), fr = class extends At {
  constructor(e23 = new Rn(), t2 = new er()) {
    super(), this.isMesh = true, this.type = `Mesh`, this.geometry = e23, this.material = t2, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.morphTargetInfluences = e23.morphTargetInfluences === void 0 ? void 0 : e23.morphTargetInfluences.slice(), this.morphTargetDictionary = e23.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e23.morphTargetDictionary), this.material = Array.isArray(e23.material) ? e23.material.slice() : e23.material, this.geometry = e23.geometry, this;
  }
  updateMorphTargets() {
    let e23 = this.geometry.morphAttributes, t2 = Object.keys(e23);
    if (t2.length > 0) {
      let n2 = e23[t2[0]];
      if (n2 !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let e24 = 0, t3 = n2.length; e24 < t3; e24++) {
          let t4 = n2[e24].name || String(e24);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[t4] = e24;
        }
      }
    }
  }
  getVertexPosition(e23, t2) {
    let n2 = this.geometry, r3 = n2.attributes.position, i2 = n2.morphAttributes.position, a2 = n2.morphTargetsRelative;
    t2.fromBufferAttribute(r3, e23);
    let o2 = this.morphTargetInfluences;
    if (i2 && o2) {
      lr.set(0, 0, 0);
      for (let n3 = 0, r4 = i2.length; n3 < r4; n3++) {
        let r5 = o2[n3], s2 = i2[n3];
        r5 !== 0 && (cr.fromBufferAttribute(s2, e23), a2 ? lr.addScaledVector(cr, r5) : lr.addScaledVector(cr.sub(t2), r5));
      }
      t2.add(lr);
    }
    return t2;
  }
  intersectsFrustum(e23) {
    return e23.intersectsObject(this);
  }
  raycast(e23, t2) {
    let n2 = this.geometry, r3 = this.material, i2 = this.matrixWorld;
    r3 !== void 0 && (n2.boundingSphere === null && n2.computeBoundingSphere(), rr.copy(n2.boundingSphere), rr.applyMatrix4(i2), nr.copy(e23.ray).recast(e23.near), rr.containsPoint(nr.origin) === false && (nr.intersectSphere(rr, ir) === null || nr.origin.distanceToSquared(ir) > (e23.far - e23.near) ** 2) || (tr.copy(i2).invert(), nr.copy(e23.ray).applyMatrix4(tr), (n2.boundingBox === null || nr.intersectsBox(n2.boundingBox) !== false) && this._computeIntersections(e23, t2, nr)));
  }
  _computeIntersections(e23, t2, n2) {
    let r3, i2 = this.geometry, a2 = this.material, o2 = i2.index, s2 = i2.attributes.position, c2 = i2.attributes.uv, l2 = i2.attributes.uv1, u2 = i2.attributes.normal, d2 = i2.groups, f2 = i2.drawRange;
    if (o2 !== null) {
      if (Array.isArray(a2)) for (let i3 = 0, s3 = d2.length; i3 < s3; i3++) {
        let s4 = d2[i3], p2 = a2[s4.materialIndex], m2 = Math.max(s4.start, f2.start), h2 = Math.min(o2.count, Math.min(s4.start + s4.count, f2.start + f2.count));
        for (let i4 = m2, a3 = h2; i4 < a3; i4 += 3) {
          let a4 = o2.getX(i4), d3 = o2.getX(i4 + 1), f3 = o2.getX(i4 + 2);
          r3 = mr(this, p2, e23, n2, c2, l2, u2, a4, d3, f3), r3 && (r3.faceIndex = Math.floor(i4 / 3), r3.face.materialIndex = s4.materialIndex, t2.push(r3));
        }
      }
      else {
        let i3 = Math.max(0, f2.start), s3 = Math.min(o2.count, f2.start + f2.count);
        for (let d3 = i3, f3 = s3; d3 < f3; d3 += 3) {
          let i4 = o2.getX(d3), s4 = o2.getX(d3 + 1), f4 = o2.getX(d3 + 2);
          r3 = mr(this, a2, e23, n2, c2, l2, u2, i4, s4, f4), r3 && (r3.faceIndex = Math.floor(d3 / 3), t2.push(r3));
        }
      }
    } else if (s2 !== void 0) {
      if (Array.isArray(a2)) for (let i3 = 0, o3 = d2.length; i3 < o3; i3++) {
        let o4 = d2[i3], p2 = a2[o4.materialIndex], m2 = Math.max(o4.start, f2.start), h2 = Math.min(s2.count, Math.min(o4.start + o4.count, f2.start + f2.count));
        for (let i4 = m2, a3 = h2; i4 < a3; i4 += 3) {
          let a4 = i4, s3 = i4 + 1, d3 = i4 + 2;
          r3 = mr(this, p2, e23, n2, c2, l2, u2, a4, s3, d3), r3 && (r3.faceIndex = Math.floor(i4 / 3), r3.face.materialIndex = o4.materialIndex, t2.push(r3));
        }
      }
      else {
        let i3 = Math.max(0, f2.start), o3 = Math.min(s2.count, f2.start + f2.count);
        for (let s3 = i3, d3 = o3; s3 < d3; s3 += 3) {
          let i4 = s3, o4 = s3 + 1, d4 = s3 + 2;
          r3 = mr(this, a2, e23, n2, c2, l2, u2, i4, o4, d4), r3 && (r3.faceIndex = Math.floor(s3 / 3), t2.push(r3));
        }
      }
    }
  }
};
function pr(e23, t2, n2, r3, i2, a2, o2, s2) {
  let c2;
  if (c2 = t2.side === 1 ? r3.intersectTriangle(o2, a2, i2, true, s2) : r3.intersectTriangle(i2, a2, o2, t2.side === 0, s2), c2 === null) return null;
  dr.copy(s2), dr.applyMatrix4(e23.matrixWorld);
  let l2 = n2.ray.origin.distanceTo(dr);
  return l2 < n2.near || l2 > n2.far ? null : { distance: l2, point: dr.clone(), object: e23 };
}
function mr(e23, t2, n2, r3, i2, a2, o2, s2, c2, l2) {
  e23.getVertexPosition(s2, ar), e23.getVertexPosition(c2, or), e23.getVertexPosition(l2, sr);
  let u2 = pr(e23, t2, n2, r3, ar, or, sr, ur);
  if (u2) {
    let e24 = new W();
    $t.getBarycoord(ur, ar, or, sr, e24), i2 && (u2.uv = $t.getInterpolatedAttribute(i2, s2, c2, l2, e24, new U())), a2 && (u2.uv1 = $t.getInterpolatedAttribute(a2, s2, c2, l2, e24, new U())), o2 && (u2.normal = $t.getInterpolatedAttribute(o2, s2, c2, l2, e24, new W()), u2.normal.dot(r3.direction) > 0 && u2.normal.multiplyScalar(-1));
    let t3 = { a: s2, b: c2, c: l2, normal: new W(), materialIndex: 0 };
    $t.getNormal(ar, or, sr, t3.normal), u2.face = t3, u2.barycoord = e24;
  }
  return u2;
}
var hr = new $e(), gr = new $e(), _r = new $e(), vr = new $e(), yr = new Y(), br = new W(), xr = new An(), Sr = new Y(), Cr = new $n(), wr = class extends fr {
  constructor(e23, t2) {
    super(e23, t2), this.isSkinnedMesh = true, this.type = `SkinnedMesh`, this.bindMode = `attached`, this.bindMatrix = new Y(), this.bindMatrixInverse = new Y(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    let e23 = this.geometry;
    this.boundingBox === null && (this.boundingBox = new en()), this.boundingBox.makeEmpty();
    let t2 = e23.getAttribute(`position`);
    for (let e24 = 0; e24 < t2.count; e24++) this.getVertexPosition(e24, br), this.boundingBox.expandByPoint(br);
  }
  computeBoundingSphere() {
    let e23 = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new An()), this.boundingSphere.makeEmpty();
    let t2 = e23.getAttribute(`position`);
    for (let e24 = 0; e24 < t2.count; e24++) this.getVertexPosition(e24, br), this.boundingSphere.expandByPoint(br);
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.bindMode = e23.bindMode, this.bindMatrix.copy(e23.bindMatrix), this.bindMatrixInverse.copy(e23.bindMatrixInverse), this.skeleton = e23.skeleton, this.boundingBox = e23.boundingBox === null ? null : e23.boundingBox.clone(), this.boundingSphere = e23.boundingSphere === null ? null : e23.boundingSphere.clone(), this;
  }
  raycast(e23, t2) {
    let n2 = this.material, r3 = this.matrixWorld;
    n2 !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), xr.copy(this.boundingSphere), xr.applyMatrix4(r3), e23.ray.intersectsSphere(xr) !== false && (Sr.copy(r3).invert(), Cr.copy(e23.ray).applyMatrix4(Sr), (this.boundingBox === null || Cr.intersectsBox(this.boundingBox) !== false) && this._computeIntersections(e23, t2, Cr)));
  }
  getVertexPosition(e23, t2) {
    return super.getVertexPosition(e23, t2), this.applyBoneTransform(e23, t2), t2;
  }
  bind(e23, t2) {
    this.skeleton = e23, t2 === void 0 && (this.updateMatrixWorld(true), this.skeleton.calculateInverses(), t2 = this.matrixWorld), this.bindMatrix.copy(t2), this.bindMatrixInverse.copy(t2).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    let e23 = new $e(), t2 = this.geometry.attributes.skinWeight;
    for (let n2 = 0, r3 = t2.count; n2 < r3; n2++) {
      e23.fromBufferAttribute(t2, n2);
      let r4 = 1 / e23.manhattanLength();
      r4 === 1 / 0 ? e23.set(1, 0, 0, 0) : e23.multiplyScalar(r4), t2.setXYZW(n2, e23.x, e23.y, e23.z, e23.w);
    }
  }
  updateMatrixWorld(e23) {
    super.updateMatrixWorld(e23), this.bindMode === `attached` ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === `detached` ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : R(`SkinnedMesh: Unrecognized bindMode: ` + this.bindMode);
  }
  applyBoneTransform(e23, t2) {
    let n2 = this.skeleton, r3 = this.geometry;
    gr.fromBufferAttribute(r3.attributes.skinIndex, e23), _r.fromBufferAttribute(r3.attributes.skinWeight, e23), t2.isVector4 ? (hr.copy(t2), t2.set(0, 0, 0, 0)) : (hr.set(t2.x, t2.y, t2.z, 1), t2.set(0, 0, 0)), hr.applyMatrix4(this.bindMatrix);
    for (let e24 = 0; e24 < 4; e24++) {
      let r4 = _r.getComponent(e24);
      if (r4 !== 0) {
        let i2 = gr.getComponent(e24);
        yr.multiplyMatrices(n2.bones[i2].matrixWorld, n2.boneInverses[i2]), t2.addScaledVector(vr.copy(hr).applyMatrix4(yr), r4);
      }
    }
    return t2.isVector4 && (t2.w = hr.w), t2.applyMatrix4(this.bindMatrixInverse);
  }
}, Tr = class extends At {
  constructor() {
    super(), this.isBone = true, this.type = `Bone`;
  }
}, Er = class extends Qe {
  constructor(e23 = null, t2 = 1, n2 = 1, i2, a2, o2, s2, c2, l2 = r, u2 = r, d2, f2) {
    super(null, o2, s2, c2, l2, u2, i2, a2, d2, f2), this.isDataTexture = true, this.image = { data: e23, width: t2, height: n2 }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
}, Dr = new Y(), Or = new Y(), kr = class e8 {
  constructor(e23 = [], t2 = []) {
    this.uuid = ge(), this.bones = e23.slice(0), this.boneInverses = t2, this.boneMatrices = null, this.previousBoneMatrices = null, this.boneTexture = null, this.previousBoneTexture = null, this.init();
  }
  init() {
    let e23 = this.bones, t2 = this.boneInverses;
    if (this.boneMatrices = new Float32Array(e23.length * 16), t2.length === 0) this.calculateInverses();
    else if (e23.length !== t2.length) {
      R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`), this.boneInverses = [];
      for (let e24 = 0, t3 = this.bones.length; e24 < t3; e24++) this.boneInverses.push(new Y());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let e23 = 0, t2 = this.bones.length; e23 < t2; e23++) {
      let t3 = new Y();
      this.bones[e23] && t3.copy(this.bones[e23].matrixWorld).invert(), this.boneInverses.push(t3);
    }
  }
  pose() {
    for (let e23 = 0, t2 = this.bones.length; e23 < t2; e23++) {
      let t3 = this.bones[e23];
      t3 && t3.matrixWorld.copy(this.boneInverses[e23]).invert();
    }
    for (let e23 = 0, t2 = this.bones.length; e23 < t2; e23++) {
      let t3 = this.bones[e23];
      t3 && (t3.parent && t3.parent.isBone ? (t3.matrix.copy(t3.parent.matrixWorld).invert(), t3.matrix.multiply(t3.matrixWorld)) : t3.matrix.copy(t3.matrixWorld), t3.matrix.decompose(t3.position, t3.quaternion, t3.scale));
    }
  }
  update() {
    let e23 = this.bones, t2 = this.boneInverses, n2 = this.boneMatrices, r3 = this.boneTexture;
    for (let r4 = 0, i2 = e23.length; r4 < i2; r4++) {
      let i3 = e23[r4] ? e23[r4].matrixWorld : Or;
      Dr.multiplyMatrices(i3, t2[r4]), Dr.toArray(n2, r4 * 16);
    }
    r3 !== null && (r3.needsUpdate = true);
  }
  clone() {
    return new e8(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let e23 = Math.sqrt(this.bones.length * 4);
    e23 = Math.ceil(e23 / 4) * 4, e23 = Math.max(e23, 4);
    let t2 = new Float32Array(e23 * e23 * 4);
    t2.set(this.boneMatrices);
    let n2 = new Er(t2, e23, e23, m, l);
    return n2.needsUpdate = true, this.boneMatrices = t2, this.boneTexture = n2, this;
  }
  getBoneByName(e23) {
    for (let t2 = 0, n2 = this.bones.length; t2 < n2; t2++) {
      let n3 = this.bones[t2];
      if (n3.name === e23) return n3;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null), this.previousBoneTexture !== null && (this.previousBoneTexture.dispose(), this.previousBoneTexture = null);
  }
  fromJSON(e23, t2) {
    this.uuid = e23.uuid;
    for (let n2 = 0, r3 = e23.bones.length; n2 < r3; n2++) {
      let r4 = e23.bones[n2], i2 = t2[r4];
      i2 === void 0 && (R(`Skeleton: No bone found with UUID:`, r4), i2 = new Tr()), this.bones.push(i2), this.boneInverses.push(new Y().fromArray(e23.boneInverses[n2]));
    }
    return this.init(), this;
  }
  toJSON() {
    let e23 = { metadata: { version: 4.7, type: `Skeleton`, generator: `Skeleton.toJSON` }, bones: [], boneInverses: [] };
    e23.uuid = this.uuid;
    let t2 = this.bones, n2 = this.boneInverses;
    for (let r3 = 0, i2 = t2.length; r3 < i2; r3++) {
      let i3 = t2[r3];
      e23.bones.push(i3.uuid);
      let a2 = n2[r3];
      e23.boneInverses.push(a2.toArray());
    }
    return e23;
  }
}, Ar = class extends wn {
  constructor(e23, t2, n2, r3 = 1) {
    super(e23, t2, n2), this.isInstancedBufferAttribute = true, this.meshPerAttribute = r3;
  }
  copy(e23) {
    return super.copy(e23), this.meshPerAttribute = e23.meshPerAttribute, this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.meshPerAttribute = this.meshPerAttribute, e23.isInstancedBufferAttribute = true, e23;
  }
}, jr = new Y(), Mr = new Y(), Nr = [], Pr = new en(), Fr = new Y(), Ir = new fr(), Lr = new An(), Rr = class extends fr {
  constructor(e23, t2, n2) {
    super(e23, t2), this.isInstancedMesh = true, this.instanceMatrix = new Ar(new Float32Array(n2 * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n2, this.boundingBox = null, this.boundingSphere = null;
    for (let e24 = 0; e24 < n2; e24++) this.setMatrixAt(e24, Fr);
  }
  computeBoundingBox() {
    let e23 = this.geometry, t2 = this.count;
    this.boundingBox === null && (this.boundingBox = new en()), e23.boundingBox === null && e23.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n2 = 0; n2 < t2; n2++) this.getMatrixAt(n2, jr), Pr.copy(e23.boundingBox).applyMatrix4(jr), this.boundingBox.union(Pr);
  }
  computeBoundingSphere() {
    let e23 = this.geometry, t2 = this.count;
    this.boundingSphere === null && (this.boundingSphere = new An()), e23.boundingSphere === null && e23.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n2 = 0; n2 < t2; n2++) this.getMatrixAt(n2, jr), Lr.copy(e23.boundingSphere).applyMatrix4(jr), this.boundingSphere.union(Lr);
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.instanceMatrix.copy(e23.instanceMatrix), this.morphTexture = e23.morphTexture === null ? null : e23.morphTexture.clone(), this.instanceColor = e23.instanceColor === null ? null : e23.instanceColor.clone(), this.count = e23.count, this.boundingBox = e23.boundingBox === null ? null : e23.boundingBox.clone(), this.boundingSphere = e23.boundingSphere === null ? null : e23.boundingSphere.clone(), this;
  }
  getColorAt(e23, t2) {
    return this.instanceColor === null ? t2.setRGB(1, 1, 1) : t2.fromArray(this.instanceColor.array, e23 * 3);
  }
  getMatrixAt(e23, t2) {
    return t2.fromArray(this.instanceMatrix.array, e23 * 16);
  }
  getMorphAt(e23, t2) {
    let n2 = t2.morphTargetInfluences, r3 = this.morphTexture.source.data.data, i2 = e23 * (n2.length + 1) + 1;
    for (let e24 = 0; e24 < n2.length; e24++) n2[e24] = r3[i2 + e24];
  }
  raycast(e23, t2) {
    let n2 = this.matrixWorld, r3 = this.count;
    if (Ir.geometry = this.geometry, Ir.material = this.material, Ir.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Lr.copy(this.boundingSphere), Lr.applyMatrix4(n2), e23.ray.intersectsSphere(Lr) !== false)) for (let i2 = 0; i2 < r3; i2++) {
      this.getMatrixAt(i2, jr), Mr.multiplyMatrices(n2, jr), Ir.matrixWorld = Mr, Ir.raycast(e23, Nr);
      for (let e24 = 0, n3 = Nr.length; e24 < n3; e24++) {
        let n4 = Nr[e24];
        n4.instanceId = i2, n4.object = this, t2.push(n4);
      }
      Nr.length = 0;
    }
  }
  setColorAt(e23, t2) {
    return this.instanceColor === null && (this.instanceColor = new Ar(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t2.toArray(this.instanceColor.array, e23 * 3), this;
  }
  setMatrixAt(e23, t2) {
    return t2.toArray(this.instanceMatrix.array, e23 * 16), this;
  }
  setMorphAt(e23, t2) {
    let n2 = t2.morphTargetInfluences, r3 = n2.length + 1;
    this.morphTexture === null && (this.morphTexture = new Er(new Float32Array(r3 * this.count), r3, this.count, _, l));
    let i2 = this.morphTexture.source.data.data, a2 = 0;
    for (let e24 = 0; e24 < n2.length; e24++) a2 += n2[e24];
    let o2 = this.geometry.morphTargetsRelative ? 1 : 1 - a2, s2 = r3 * e23;
    return i2[s2] = o2, i2.set(n2, s2 + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, zr = new An(), Br = new U(0.5, 0.5), Vr = new W(), Hr = class {
  constructor(e23 = new Kn(), t2 = new Kn(), n2 = new Kn(), r3 = new Kn(), i2 = new Kn(), a2 = new Kn()) {
    this.planes = [e23, t2, n2, r3, i2, a2];
  }
  set(e23, t2, n2, r3, i2, a2) {
    let o2 = this.planes;
    return o2[0].copy(e23), o2[1].copy(t2), o2[2].copy(n2), o2[3].copy(r3), o2[4].copy(i2), o2[5].copy(a2), this;
  }
  copy(e23) {
    let t2 = this.planes;
    for (let n2 = 0; n2 < 6; n2++) t2[n2].copy(e23.planes[n2]);
    return this;
  }
  setFromProjectionMatrix(e23, t2 = ne, n2 = false) {
    let r3 = this.planes, i2 = e23.elements, a2 = i2[0], o2 = i2[1], s2 = i2[2], c2 = i2[3], l2 = i2[4], u2 = i2[5], d2 = i2[6], f2 = i2[7], p2 = i2[8], m2 = i2[9], h2 = i2[10], g2 = i2[11], _2 = i2[12], v2 = i2[13], y2 = i2[14], b2 = i2[15];
    if (r3[0].setComponents(c2 - a2, f2 - l2, g2 - p2, b2 - _2).normalize(), r3[1].setComponents(c2 + a2, f2 + l2, g2 + p2, b2 + _2).normalize(), r3[2].setComponents(c2 + o2, f2 + u2, g2 + m2, b2 + v2).normalize(), r3[3].setComponents(c2 - o2, f2 - u2, g2 - m2, b2 - v2).normalize(), n2) r3[4].setComponents(s2, d2, h2, y2).normalize(), r3[5].setComponents(c2 - s2, f2 - d2, g2 - h2, b2 - y2).normalize();
    else if (r3[4].setComponents(c2 - s2, f2 - d2, g2 - h2, b2 - y2).normalize(), t2 === 2e3) r3[5].setComponents(c2 + s2, f2 + d2, g2 + h2, b2 + y2).normalize();
    else if (t2 === 2001) r3[5].setComponents(s2, d2, h2, y2).normalize();
    else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: ` + t2);
    return this;
  }
  intersectsObject(e23) {
    if (e23.boundingSphere !== void 0) e23.boundingSphere === null && e23.computeBoundingSphere(), zr.copy(e23.boundingSphere).applyMatrix4(e23.matrixWorld);
    else {
      let t2 = e23.geometry;
      t2.boundingSphere === null && t2.computeBoundingSphere(), zr.copy(t2.boundingSphere).applyMatrix4(e23.matrixWorld);
    }
    return this.intersectsSphere(zr);
  }
  intersectsSprite(e23) {
    return zr.center.set(0, 0, 0), zr.radius = 0.7071067811865476 + Br.distanceTo(e23.center), zr.applyMatrix4(e23.matrixWorld), this.intersectsSphere(zr);
  }
  intersectsSphere(e23) {
    let t2 = this.planes, n2 = e23.center, r3 = -e23.radius;
    for (let e24 = 0; e24 < 6; e24++) if (t2[e24].distanceToPoint(n2) < r3) return false;
    return true;
  }
  intersectsBox(e23) {
    let t2 = this.planes;
    for (let n2 = 0; n2 < 6; n2++) {
      let r3 = t2[n2];
      if (Vr.x = r3.normal.x > 0 ? e23.max.x : e23.min.x, Vr.y = r3.normal.y > 0 ? e23.max.y : e23.min.y, Vr.z = r3.normal.z > 0 ? e23.max.z : e23.min.z, r3.distanceToPoint(Vr) < 0) return false;
    }
    return true;
  }
  containsPoint(e23) {
    let t2 = this.planes;
    for (let n2 = 0; n2 < 6; n2++) if (t2[n2].distanceToPoint(e23) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Ur = new Y(), Wr = class e9 {
  constructor() {
    this.coordinateSystem = ne, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e23) {
    let t2 = e23.cameras, n2 = this._frustums;
    for (let e24 = 0; e24 < t2.length; e24++) {
      let r3 = t2[e24];
      Ur.multiplyMatrices(r3.projectionMatrix, r3.matrixWorldInverse), n2[e24] === void 0 && (n2[e24] = new Hr()), n2[e24].setFromProjectionMatrix(Ur, r3.coordinateSystem, r3.reversedDepth);
    }
    return this._count = t2.length, this;
  }
  getFrustum(e23) {
    return this._frustums[e23];
  }
  intersectsObject(e23) {
    let t2 = this._frustums;
    for (let n2 = 0; n2 < this._count; n2++) if (t2[n2].intersectsObject(e23)) return true;
    return false;
  }
  intersectsSprite(e23) {
    let t2 = this._frustums;
    for (let n2 = 0; n2 < this._count; n2++) if (t2[n2].intersectsSprite(e23)) return true;
    return false;
  }
  intersectsSphere(e23) {
    let t2 = this._frustums;
    for (let n2 = 0; n2 < this._count; n2++) if (t2[n2].intersectsSphere(e23)) return true;
    return false;
  }
  intersectsBox(e23) {
    let t2 = this._frustums;
    for (let n2 = 0; n2 < this._count; n2++) if (t2[n2].intersectsBox(e23)) return true;
    return false;
  }
  containsPoint(e23) {
    let t2 = this._frustums;
    for (let n2 = 0; n2 < this._count; n2++) if (t2[n2].containsPoint(e23)) return true;
    return false;
  }
  copy(e23) {
    this.coordinateSystem = e23.coordinateSystem;
    let t2 = this._frustums, n2 = e23._frustums;
    for (let r3 = 0; r3 < e23._count; r3++) t2[r3] === void 0 && (t2[r3] = new Hr()), t2[r3].copy(n2[r3]);
    return this._count = e23._count, this;
  }
  clone() {
    return new e9().copy(this);
  }
}, Gr = class extends Jn {
  constructor(e23) {
    super(), this.isPointsMaterial = true, this.type = `PointsMaterial`, this.color = new X(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.color.copy(e23.color), this.map = e23.map, this.alphaMap = e23.alphaMap, this.size = e23.size, this.sizeAttenuation = e23.sizeAttenuation, this.fog = e23.fog, this;
  }
}, Kr = new Y(), qr = new $n(), Jr = new An(), Yr = new W(), Xr = class extends At {
  constructor(e23 = new Rn(), t2 = new Gr()) {
    super(), this.isPoints = true, this.type = `Points`, this.geometry = e23, this.material = t2, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.morphTargetInfluences = e23.morphTargetInfluences === void 0 ? void 0 : e23.morphTargetInfluences.slice(), this.morphTargetDictionary = e23.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e23.morphTargetDictionary), this.material = Array.isArray(e23.material) ? e23.material.slice() : e23.material, this.geometry = e23.geometry, this;
  }
  intersectsFrustum(e23) {
    return e23.intersectsObject(this);
  }
  raycast(e23, t2) {
    let n2 = this.geometry, r3 = this.matrixWorld, i2 = e23.params.Points.threshold, a2 = n2.drawRange;
    if (n2.boundingSphere === null && n2.computeBoundingSphere(), Jr.copy(n2.boundingSphere), Jr.applyMatrix4(r3), Jr.radius += i2, e23.ray.intersectsSphere(Jr) === false) return;
    Kr.copy(r3).invert(), qr.copy(e23.ray).applyMatrix4(Kr);
    let o2 = i2 / ((this.scale.x + this.scale.y + this.scale.z) / 3), s2 = o2 * o2, c2 = n2.index, l2 = n2.attributes.position;
    if (c2 !== null) {
      let n3 = Math.max(0, a2.start), i3 = Math.min(c2.count, a2.start + a2.count);
      for (let a3 = n3, o3 = i3; a3 < o3; a3++) {
        let n4 = c2.getX(a3);
        Yr.fromBufferAttribute(l2, n4), Zr(Yr, n4, s2, r3, e23, t2, this);
      }
    } else {
      let n3 = Math.max(0, a2.start), i3 = Math.min(l2.count, a2.start + a2.count);
      for (let a3 = n3, o3 = i3; a3 < o3; a3++) Yr.fromBufferAttribute(l2, a3), Zr(Yr, a3, s2, r3, e23, t2, this);
    }
  }
  updateMorphTargets() {
    let e23 = this.geometry.morphAttributes, t2 = Object.keys(e23);
    if (t2.length > 0) {
      let n2 = e23[t2[0]];
      if (n2 !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let e24 = 0, t3 = n2.length; e24 < t3; e24++) {
          let t4 = n2[e24].name || String(e24);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[t4] = e24;
        }
      }
    }
  }
};
function Zr(e23, t2, n2, r3, i2, a2, o2) {
  let s2 = qr.distanceSqToPoint(e23);
  if (s2 < n2) {
    let n3 = new W();
    qr.closestPointToPoint(e23, n3), n3.applyMatrix4(r3);
    let c2 = i2.ray.origin.distanceTo(n3);
    if (c2 < i2.near || c2 > i2.far) return;
    a2.push({ distance: c2, distanceToRay: Math.sqrt(s2), point: n3, index: t2, face: null, faceIndex: null, barycoord: null, object: o2 });
  }
}
var Qr = class extends Qe {
  constructor(e23 = [], t2 = 301, n2, r3, i2, a2, o2, s2, c2, l2) {
    super(e23, t2, n2, r3, i2, a2, o2, s2, c2, l2), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e23) {
    this.image = e23;
  }
}, $r = class extends Qe {
  constructor(e23, t2, n2, r3, i2, a2, o2, s2, c2) {
    super(e23, t2, n2, r3, i2, a2, o2, s2, c2), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, ei = class extends Qe {
  constructor(e23, t2, n2 = c, i2, a2, o2, s2 = r, l2 = r, u2, d2 = h, f2 = 1) {
    if (d2 !== 1026 && d2 !== 1027) throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);
    super({ width: e23, height: t2, depth: f2 }, i2, a2, o2, s2, l2, d2, n2, u2), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e23) {
    return super.copy(e23), this.source = new Je(Object.assign({}, e23.image)), this.compareFunction = e23.compareFunction, this;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.compareFunction = this.compareFunction, t2;
  }
}, ti = class extends ei {
  constructor(e23, t2 = c, n2 = 301, i2, a2, o2 = r, s2 = r, l2, u2 = h) {
    let d2 = { width: e23, height: e23, depth: 1 }, f2 = [d2, d2, d2, d2, d2, d2];
    super(e23, e23, t2, n2, i2, a2, o2, s2, l2, u2), this.image = f2, this.isCubeDepthTexture = true, this.isCubeTexture = true;
  }
  get images() {
    return this.image;
  }
  set images(e23) {
    this.image = e23;
  }
}, ni = class extends Qe {
  constructor(e23 = null) {
    super(), this.sourceTexture = e23, this.isExternalTexture = true;
  }
  copy(e23) {
    return super.copy(e23), this.sourceTexture = e23.sourceTexture, this;
  }
}, ri = class e10 extends Rn {
  constructor(e23 = 1, t2 = 1, n2 = 1, r3 = 1, i2 = 1, a2 = 1) {
    super(), this.type = `BoxGeometry`, this.parameters = { width: e23, height: t2, depth: n2, widthSegments: r3, heightSegments: i2, depthSegments: a2 };
    let o2 = this;
    r3 = Math.floor(r3), i2 = Math.floor(i2), a2 = Math.floor(a2);
    let s2 = [], c2 = [], l2 = [], u2 = [], d2 = 0, f2 = 0;
    p2(`z`, `y`, `x`, -1, -1, n2, t2, e23, a2, i2, 0), p2(`z`, `y`, `x`, 1, -1, n2, t2, -e23, a2, i2, 1), p2(`x`, `z`, `y`, 1, 1, e23, n2, t2, r3, a2, 2), p2(`x`, `z`, `y`, 1, -1, e23, n2, -t2, r3, a2, 3), p2(`x`, `y`, `z`, 1, -1, e23, t2, n2, r3, i2, 4), p2(`x`, `y`, `z`, -1, -1, e23, t2, -n2, r3, i2, 5), this.setIndex(s2), this.setAttribute(`position`, new Z(c2, 3)), this.setAttribute(`normal`, new Z(l2, 3)), this.setAttribute(`uv`, new Z(u2, 2));
    function p2(e24, t3, n3, r4, i3, a3, p3, m2, h2, g2, _2) {
      let v2 = a3 / h2, y2 = p3 / g2, b2 = a3 / 2, x2 = p3 / 2, S2 = m2 / 2, C2 = h2 + 1, w2 = g2 + 1, T2 = 0, E2 = 0, D2 = new W();
      for (let a4 = 0; a4 < w2; a4++) {
        let o3 = a4 * y2 - x2;
        for (let s3 = 0; s3 < C2; s3++) D2[e24] = (s3 * v2 - b2) * r4, D2[t3] = o3 * i3, D2[n3] = S2, c2.push(D2.x, D2.y, D2.z), D2[e24] = 0, D2[t3] = 0, D2[n3] = m2 > 0 ? 1 : -1, l2.push(D2.x, D2.y, D2.z), u2.push(s3 / h2), u2.push(1 - a4 / g2), T2 += 1;
      }
      for (let e25 = 0; e25 < g2; e25++) for (let t4 = 0; t4 < h2; t4++) {
        let n4 = d2 + t4 + C2 * e25, r5 = d2 + t4 + C2 * (e25 + 1), i4 = d2 + (t4 + 1) + C2 * (e25 + 1), a4 = d2 + (t4 + 1) + C2 * e25;
        s2.push(n4, r5, a4), s2.push(r5, i4, a4), E2 += 6;
      }
      o2.addGroup(f2, E2, _2), f2 += E2, d2 += T2;
    }
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  static fromJSON(t2) {
    return new e10(t2.width, t2.height, t2.depth, t2.widthSegments, t2.heightSegments, t2.depthSegments);
  }
}, ii = class e11 extends Rn {
  constructor(e23 = 1, t2 = 32, n2 = 0, r3 = Math.PI * 2) {
    super(), this.type = `CircleGeometry`, this.parameters = { radius: e23, segments: t2, thetaStart: n2, thetaLength: r3 }, t2 = Math.max(3, t2);
    let i2 = [], a2 = [], o2 = [], s2 = [], c2 = new W(), l2 = new U();
    a2.push(0, 0, 0), o2.push(0, 0, 1), s2.push(0.5, 0.5);
    for (let i3 = 0, u2 = 3; i3 <= t2; i3++, u2 += 3) {
      let d2 = n2 + i3 / t2 * r3;
      c2.x = e23 * Math.cos(d2), c2.y = e23 * Math.sin(d2), a2.push(c2.x, c2.y, c2.z), o2.push(0, 0, 1), l2.x = (a2[u2] / e23 + 1) / 2, l2.y = (a2[u2 + 1] / e23 + 1) / 2, s2.push(l2.x, l2.y);
    }
    for (let e24 = 1; e24 <= t2; e24++) i2.push(e24, e24 + 1, 0);
    this.setIndex(i2), this.setAttribute(`position`, new Z(a2, 3)), this.setAttribute(`normal`, new Z(o2, 3)), this.setAttribute(`uv`, new Z(s2, 2));
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  static fromJSON(t2) {
    return new e11(t2.radius, t2.segments, t2.thetaStart, t2.thetaLength);
  }
}, ai = class e12 extends Rn {
  constructor(e23 = 1, t2 = 1, n2 = 1, r3 = 32, i2 = 1, a2 = false, o2 = 0, s2 = Math.PI * 2) {
    super(), this.type = `CylinderGeometry`, this.parameters = { radiusTop: e23, radiusBottom: t2, height: n2, radialSegments: r3, heightSegments: i2, openEnded: a2, thetaStart: o2, thetaLength: s2 };
    let c2 = this;
    r3 = Math.floor(r3), i2 = Math.floor(i2);
    let l2 = [], u2 = [], d2 = [], f2 = [], p2 = 0, m2 = [], h2 = n2 / 2, g2 = 0;
    _2(), a2 === false && (e23 > 0 && v2(true), t2 > 0 && v2(false)), this.setIndex(l2), this.setAttribute(`position`, new Z(u2, 3)), this.setAttribute(`normal`, new Z(d2, 3)), this.setAttribute(`uv`, new Z(f2, 2));
    function _2() {
      let a3 = new W(), _3 = new W(), v3 = 0, y2 = (t2 - e23) / n2;
      for (let c3 = 0; c3 <= i2; c3++) {
        let l3 = [], g3 = c3 / i2, v4 = g3 * (t2 - e23) + e23;
        for (let e24 = 0; e24 <= r3; e24++) {
          let t3 = e24 / r3, i3 = t3 * s2 + o2, c4 = Math.sin(i3), m3 = Math.cos(i3);
          _3.x = v4 * c4, _3.y = -g3 * n2 + h2, _3.z = v4 * m3, u2.push(_3.x, _3.y, _3.z), a3.set(c4, y2, m3).normalize(), d2.push(a3.x, a3.y, a3.z), f2.push(t3, 1 - g3), l3.push(p2++);
        }
        m2.push(l3);
      }
      for (let n3 = 0; n3 < r3; n3++) for (let r4 = 0; r4 < i2; r4++) {
        let a4 = m2[r4][n3], o3 = m2[r4 + 1][n3], s3 = m2[r4 + 1][n3 + 1], c3 = m2[r4][n3 + 1];
        (e23 > 0 || r4 !== 0) && (l2.push(a4, o3, c3), v3 += 3), (t2 > 0 || r4 !== i2 - 1) && (l2.push(o3, s3, c3), v3 += 3);
      }
      c2.addGroup(g2, v3, 0), g2 += v3;
    }
    function v2(n3) {
      let i3 = p2, a3 = new U(), m3 = new W(), _3 = 0, v3 = n3 === true ? e23 : t2, y2 = n3 === true ? 1 : -1;
      for (let e24 = 1; e24 <= r3; e24++) u2.push(0, h2 * y2, 0), d2.push(0, y2, 0), f2.push(0.5, 0.5), p2++;
      let b2 = p2;
      for (let e24 = 0; e24 <= r3; e24++) {
        let t3 = e24 / r3 * s2 + o2, n4 = Math.cos(t3), i4 = Math.sin(t3);
        m3.x = v3 * i4, m3.y = h2 * y2, m3.z = v3 * n4, u2.push(m3.x, m3.y, m3.z), d2.push(0, y2, 0), a3.x = n4 * 0.5 + 0.5, a3.y = i4 * 0.5 * y2 + 0.5, f2.push(a3.x, a3.y), p2++;
      }
      for (let e24 = 0; e24 < r3; e24++) {
        let t3 = i3 + e24, r4 = b2 + e24;
        n3 === true ? l2.push(r4, r4 + 1, t3) : l2.push(r4 + 1, r4, t3), _3 += 3;
      }
      c2.addGroup(g2, _3, n3 === true ? 1 : 2), g2 += _3;
    }
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  static fromJSON(t2) {
    return new e12(t2.radiusTop, t2.radiusBottom, t2.height, t2.radialSegments, t2.heightSegments, t2.openEnded, t2.thetaStart, t2.thetaLength);
  }
}, oi = class e13 extends Rn {
  constructor(e23 = [], t2 = [], n2 = 1, r3 = 0) {
    super(), this.type = `PolyhedronGeometry`, this.parameters = { vertices: e23, indices: t2, radius: n2, detail: r3 };
    let i2 = [], a2 = [];
    o2(r3), c2(n2), l2(), this.setAttribute(`position`, new Z(i2, 3)), this.setAttribute(`normal`, new Z(i2.slice(), 3)), this.setAttribute(`uv`, new Z(a2, 2)), r3 === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o2(e24) {
      let n3 = new W(), r4 = new W(), i3 = new W();
      for (let a3 = 0; a3 < t2.length; a3 += 3) f2(t2[a3 + 0], n3), f2(t2[a3 + 1], r4), f2(t2[a3 + 2], i3), s2(n3, r4, i3, e24);
    }
    function s2(e24, t3, n3, r4) {
      let i3 = r4 + 1, a3 = [];
      for (let r5 = 0; r5 <= i3; r5++) {
        a3[r5] = [];
        let o3 = e24.clone().lerp(n3, r5 / i3), s3 = t3.clone().lerp(n3, r5 / i3), c3 = i3 - r5;
        for (let e25 = 0; e25 <= c3; e25++) e25 === 0 && r5 === i3 ? a3[r5][e25] = o3 : a3[r5][e25] = o3.clone().lerp(s3, e25 / c3);
      }
      for (let e25 = 0; e25 < i3; e25++) for (let t4 = 0; t4 < 2 * (i3 - e25) - 1; t4++) {
        let n4 = Math.floor(t4 / 2);
        t4 % 2 == 0 ? (d2(a3[e25][n4 + 1]), d2(a3[e25 + 1][n4]), d2(a3[e25][n4])) : (d2(a3[e25][n4 + 1]), d2(a3[e25 + 1][n4 + 1]), d2(a3[e25 + 1][n4]));
      }
    }
    function c2(e24) {
      let t3 = new W();
      for (let n3 = 0; n3 < i2.length; n3 += 3) t3.x = i2[n3 + 0], t3.y = i2[n3 + 1], t3.z = i2[n3 + 2], t3.normalize().multiplyScalar(e24), i2[n3 + 0] = t3.x, i2[n3 + 1] = t3.y, i2[n3 + 2] = t3.z;
    }
    function l2() {
      let e24 = new W();
      for (let t3 = 0; t3 < i2.length; t3 += 3) {
        e24.x = i2[t3 + 0], e24.y = i2[t3 + 1], e24.z = i2[t3 + 2];
        let n3 = h2(e24) / 2 / Math.PI + 0.5, r4 = g2(e24) / Math.PI + 0.5;
        a2.push(n3, 1 - r4);
      }
      p2(), u2();
    }
    function u2() {
      for (let e24 = 0; e24 < a2.length; e24 += 6) {
        let t3 = a2[e24 + 0], n3 = a2[e24 + 2], r4 = a2[e24 + 4];
        Math.max(t3, n3, r4) > 0.9 && Math.min(t3, n3, r4) < 0.1 && (t3 < 0.2 && (a2[e24 + 0] += 1), n3 < 0.2 && (a2[e24 + 2] += 1), r4 < 0.2 && (a2[e24 + 4] += 1));
      }
    }
    function d2(e24) {
      i2.push(e24.x, e24.y, e24.z);
    }
    function f2(t3, n3) {
      let r4 = t3 * 3;
      n3.x = e23[r4 + 0], n3.y = e23[r4 + 1], n3.z = e23[r4 + 2];
    }
    function p2() {
      let e24 = new W(), t3 = new W(), n3 = new W(), r4 = new W(), o3 = new U(), s3 = new U(), c3 = new U();
      for (let l3 = 0, u3 = 0; l3 < i2.length; l3 += 9, u3 += 6) {
        e24.set(i2[l3 + 0], i2[l3 + 1], i2[l3 + 2]), t3.set(i2[l3 + 3], i2[l3 + 4], i2[l3 + 5]), n3.set(i2[l3 + 6], i2[l3 + 7], i2[l3 + 8]), o3.set(a2[u3 + 0], a2[u3 + 1]), s3.set(a2[u3 + 2], a2[u3 + 3]), c3.set(a2[u3 + 4], a2[u3 + 5]), r4.copy(e24).add(t3).add(n3).divideScalar(3);
        let d3 = h2(r4);
        m2(o3, u3 + 0, e24, d3), m2(s3, u3 + 2, t3, d3), m2(c3, u3 + 4, n3, d3);
      }
    }
    function m2(e24, t3, n3, r4) {
      r4 < 0 && e24.x === 1 && (a2[t3] = e24.x - 1), n3.x === 0 && n3.z === 0 && (a2[t3] = r4 / 2 / Math.PI + 0.5);
    }
    function h2(e24) {
      return Math.atan2(e24.z, -e24.x);
    }
    function g2(e24) {
      return Math.atan2(-e24.y, Math.sqrt(e24.x * e24.x + e24.z * e24.z));
    }
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  static fromJSON(t2) {
    return new e13(t2.vertices, t2.indices, t2.radius, t2.detail);
  }
}, si = class {
  constructor() {
    this.type = `Curve`, this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    R(`Curve: .getPoint() not implemented.`);
  }
  getPointAt(e23, t2) {
    let n2 = this.getUtoTmapping(e23);
    return this.getPoint(n2, t2);
  }
  getPoints(e23 = 5) {
    let t2 = [];
    for (let n2 = 0; n2 <= e23; n2++) t2.push(this.getPoint(n2 / e23));
    return t2;
  }
  getSpacedPoints(e23 = 5) {
    let t2 = [];
    for (let n2 = 0; n2 <= e23; n2++) t2.push(this.getPointAt(n2 / e23));
    return t2;
  }
  getLength() {
    let e23 = this.getLengths();
    return e23[e23.length - 1];
  }
  getLengths(e23 = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e23 + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let t2 = [], n2, r3 = this.getPoint(0), i2 = 0;
    t2.push(0);
    for (let a2 = 1; a2 <= e23; a2++) n2 = this.getPoint(a2 / e23), i2 += n2.distanceTo(r3), t2.push(i2), r3 = n2;
    return this.cacheArcLengths = t2, t2;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e23, t2 = null) {
    let n2 = this.getLengths(), r3 = 0, i2 = n2.length, a2;
    a2 = t2 || e23 * n2[i2 - 1];
    let o2 = 0, s2 = i2 - 1, c2;
    for (; o2 <= s2; ) if (r3 = Math.floor(o2 + (s2 - o2) / 2), c2 = n2[r3] - a2, c2 < 0) o2 = r3 + 1;
    else if (c2 > 0) s2 = r3 - 1;
    else {
      s2 = r3;
      break;
    }
    if (r3 = s2, n2[r3] === a2) return r3 / (i2 - 1);
    let l2 = n2[r3], u2 = n2[r3 + 1] - l2, d2 = (a2 - l2) / u2;
    return (r3 + d2) / (i2 - 1);
  }
  getTangent(e23, t2) {
    let n2 = 1e-4, r3 = e23 - n2, i2 = e23 + n2;
    r3 < 0 && (r3 = 0), i2 > 1 && (i2 = 1);
    let a2 = this.getPoint(r3), o2 = this.getPoint(i2), s2 = t2 || (a2.isVector2 ? new U() : new W());
    return s2.copy(o2).sub(a2).normalize(), s2;
  }
  getTangentAt(e23, t2) {
    let n2 = this.getUtoTmapping(e23);
    return this.getTangent(n2, t2);
  }
  computeFrenetFrames(e23, t2 = false) {
    let n2 = new W(), r3 = [], i2 = [], a2 = [], o2 = new W(), s2 = new Y();
    for (let t3 = 0; t3 <= e23; t3++) {
      let n3 = t3 / e23;
      r3[t3] = this.getTangentAt(n3, new W());
    }
    i2[0] = new W(), a2[0] = new W();
    let c2 = Number.MAX_VALUE, l2 = Math.abs(r3[0].x), u2 = Math.abs(r3[0].y), d2 = Math.abs(r3[0].z);
    l2 <= c2 && (c2 = l2, n2.set(1, 0, 0)), u2 <= c2 && (c2 = u2, n2.set(0, 1, 0)), d2 <= c2 && n2.set(0, 0, 1), o2.crossVectors(r3[0], n2).normalize(), i2[0].crossVectors(r3[0], o2), a2[0].crossVectors(r3[0], i2[0]);
    for (let t3 = 1; t3 <= e23; t3++) {
      if (i2[t3] = i2[t3 - 1].clone(), a2[t3] = a2[t3 - 1].clone(), o2.crossVectors(r3[t3 - 1], r3[t3]), o2.length() > 2 ** -52) {
        o2.normalize();
        let e24 = Math.acos(V(r3[t3 - 1].dot(r3[t3]), -1, 1));
        i2[t3].applyMatrix4(s2.makeRotationAxis(o2, e24));
      }
      a2[t3].crossVectors(r3[t3], i2[t3]);
    }
    if (t2 === true) {
      let t3 = Math.acos(V(i2[0].dot(i2[e23]), -1, 1));
      t3 /= e23, r3[0].dot(o2.crossVectors(i2[0], i2[e23])) > 0 && (t3 = -t3);
      for (let n3 = 1; n3 <= e23; n3++) i2[n3].applyMatrix4(s2.makeRotationAxis(r3[n3], t3 * n3)), a2[n3].crossVectors(r3[n3], i2[n3]);
    }
    return { tangents: r3, normals: i2, binormals: a2 };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e23) {
    return this.arcLengthDivisions = e23.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
  toJSON() {
    let e23 = { metadata: { version: 4.7, type: `Curve`, generator: `Curve.toJSON` } };
    return e23.arcLengthDivisions = this.arcLengthDivisions, e23.type = this.type, e23;
  }
  fromJSON(e23) {
    return this.arcLengthDivisions = e23.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
}, ci = class extends si {
  constructor(e23 = 0, t2 = 0, n2 = 1, r3 = 1, i2 = 0, a2 = Math.PI * 2, o2 = false, s2 = 0) {
    super(), this.isEllipseCurve = true, this.type = `EllipseCurve`, this.aX = e23, this.aY = t2, this.xRadius = n2, this.yRadius = r3, this.aStartAngle = i2, this.aEndAngle = a2, this.aClockwise = o2, this.aRotation = s2;
  }
  getPoint(e23, t2 = new U()) {
    let n2 = t2, r3 = Math.PI * 2, i2 = this.aEndAngle - this.aStartAngle, a2 = Math.abs(i2) < 2 ** -52;
    for (; i2 < 0; ) i2 += r3;
    for (; i2 > r3; ) i2 -= r3;
    i2 < 2 ** -52 && (i2 = a2 ? 0 : r3), this.aClockwise === true && !a2 && (i2 === r3 ? i2 = -r3 : i2 -= r3);
    let o2 = this.aStartAngle + e23 * i2, s2 = this.aX + this.xRadius * Math.cos(o2), c2 = this.aY + this.yRadius * Math.sin(o2);
    if (this.aRotation !== 0) {
      let e24 = Math.cos(this.aRotation), t3 = Math.sin(this.aRotation), n3 = s2 - this.aX, r4 = c2 - this.aY;
      s2 = n3 * e24 - r4 * t3 + this.aX, c2 = n3 * t3 + r4 * e24 + this.aY;
    }
    return n2.set(s2, c2);
  }
  copy(e23) {
    return super.copy(e23), this.aX = e23.aX, this.aY = e23.aY, this.xRadius = e23.xRadius, this.yRadius = e23.yRadius, this.aStartAngle = e23.aStartAngle, this.aEndAngle = e23.aEndAngle, this.aClockwise = e23.aClockwise, this.aRotation = e23.aRotation, this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.aX = this.aX, e23.aY = this.aY, e23.xRadius = this.xRadius, e23.yRadius = this.yRadius, e23.aStartAngle = this.aStartAngle, e23.aEndAngle = this.aEndAngle, e23.aClockwise = this.aClockwise, e23.aRotation = this.aRotation, e23;
  }
  fromJSON(e23) {
    return super.fromJSON(e23), this.aX = e23.aX, this.aY = e23.aY, this.xRadius = e23.xRadius, this.yRadius = e23.yRadius, this.aStartAngle = e23.aStartAngle, this.aEndAngle = e23.aEndAngle, this.aClockwise = e23.aClockwise, this.aRotation = e23.aRotation, this;
  }
}, li = class extends ci {
  constructor(e23, t2, n2, r3, i2, a2) {
    super(e23, t2, n2, n2, r3, i2, a2), this.isArcCurve = true, this.type = `ArcCurve`;
  }
};
function ui() {
  let e23 = 0, t2 = 0, n2 = 0, r3 = 0;
  function i2(i3, a2, o2, s2) {
    e23 = i3, t2 = o2, n2 = -3 * i3 + 3 * a2 - 2 * o2 - s2, r3 = 2 * i3 - 2 * a2 + o2 + s2;
  }
  return { initCatmullRom: function(e24, t3, n3, r4, a2) {
    i2(t3, n3, a2 * (n3 - e24), a2 * (r4 - t3));
  }, initNonuniformCatmullRom: function(e24, t3, n3, r4, a2, o2, s2) {
    let c2 = (t3 - e24) / a2 - (n3 - e24) / (a2 + o2) + (n3 - t3) / o2, l2 = (n3 - t3) / o2 - (r4 - t3) / (o2 + s2) + (r4 - n3) / s2;
    c2 *= o2, l2 *= o2, i2(t3, n3, c2, l2);
  }, calc: function(i3) {
    let a2 = i3 * i3, o2 = a2 * i3;
    return e23 + t2 * i3 + n2 * a2 + r3 * o2;
  } };
}
var di = new W(), fi = new W(), pi = new ui(), mi = new ui(), hi = new ui(), gi = class extends si {
  constructor(e23 = [], t2 = false, n2 = `centripetal`, r3 = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = `CatmullRomCurve3`, this.points = e23, this.closed = t2, this.curveType = n2, this.tension = r3;
  }
  getPoint(e23, t2 = new W()) {
    let n2 = t2, r3 = this.points, i2 = r3.length, a2 = (i2 - +!this.closed) * e23, o2 = Math.floor(a2), s2 = a2 - o2;
    this.closed ? o2 += o2 > 0 ? 0 : (Math.floor(Math.abs(o2) / i2) + 1) * i2 : s2 === 0 && o2 === i2 - 1 && (o2 = i2 - 2, s2 = 1);
    let c2, l2;
    this.closed || o2 > 0 ? c2 = r3[(o2 - 1) % i2] : (fi.subVectors(r3[0], r3[1]).add(r3[0]), c2 = fi);
    let u2 = r3[o2 % i2], d2 = r3[(o2 + 1) % i2];
    if (this.closed || o2 + 2 < i2 ? l2 = r3[(o2 + 2) % i2] : (di.subVectors(r3[i2 - 1], r3[i2 - 2]).add(r3[i2 - 1]), l2 = di), this.curveType === `centripetal` || this.curveType === `chordal`) {
      let e24 = this.curveType === `chordal` ? 0.5 : 0.25, t3 = c2.distanceToSquared(u2) ** +e24, n3 = u2.distanceToSquared(d2) ** +e24, r4 = d2.distanceToSquared(l2) ** +e24;
      n3 < 1e-4 && (n3 = 1), t3 < 1e-4 && (t3 = n3), r4 < 1e-4 && (r4 = n3), pi.initNonuniformCatmullRom(c2.x, u2.x, d2.x, l2.x, t3, n3, r4), mi.initNonuniformCatmullRom(c2.y, u2.y, d2.y, l2.y, t3, n3, r4), hi.initNonuniformCatmullRom(c2.z, u2.z, d2.z, l2.z, t3, n3, r4);
    } else this.curveType === `catmullrom` && (pi.initCatmullRom(c2.x, u2.x, d2.x, l2.x, this.tension), mi.initCatmullRom(c2.y, u2.y, d2.y, l2.y, this.tension), hi.initCatmullRom(c2.z, u2.z, d2.z, l2.z, this.tension));
    return n2.set(pi.calc(s2), mi.calc(s2), hi.calc(s2)), n2;
  }
  copy(e23) {
    super.copy(e23), this.points = [];
    for (let t2 = 0, n2 = e23.points.length; t2 < n2; t2++) {
      let n3 = e23.points[t2];
      this.points.push(n3.clone());
    }
    return this.closed = e23.closed, this.curveType = e23.curveType, this.tension = e23.tension, this;
  }
  toJSON() {
    let e23 = super.toJSON();
    e23.points = [];
    for (let t2 = 0, n2 = this.points.length; t2 < n2; t2++) {
      let n3 = this.points[t2];
      e23.points.push(n3.toArray());
    }
    return e23.closed = this.closed, e23.curveType = this.curveType, e23.tension = this.tension, e23;
  }
  fromJSON(e23) {
    super.fromJSON(e23), this.points = [];
    for (let t2 = 0, n2 = e23.points.length; t2 < n2; t2++) {
      let n3 = e23.points[t2];
      this.points.push(new W().fromArray(n3));
    }
    return this.closed = e23.closed, this.curveType = e23.curveType, this.tension = e23.tension, this;
  }
};
function _i(e23, t2, n2, r3, i2) {
  let a2 = (r3 - t2) * 0.5, o2 = (i2 - n2) * 0.5, s2 = e23 * e23, c2 = e23 * s2;
  return (2 * n2 - 2 * r3 + a2 + o2) * c2 + (-3 * n2 + 3 * r3 - 2 * a2 - o2) * s2 + a2 * e23 + n2;
}
function vi(e23, t2) {
  let n2 = 1 - e23;
  return n2 * n2 * t2;
}
function yi(e23, t2) {
  return 2 * (1 - e23) * e23 * t2;
}
function bi(e23, t2) {
  return e23 * e23 * t2;
}
function xi(e23, t2, n2, r3) {
  return vi(e23, t2) + yi(e23, n2) + bi(e23, r3);
}
function Si(e23, t2) {
  let n2 = 1 - e23;
  return n2 * n2 * n2 * t2;
}
function Ci(e23, t2) {
  let n2 = 1 - e23;
  return 3 * n2 * n2 * e23 * t2;
}
function wi(e23, t2) {
  return 3 * (1 - e23) * e23 * e23 * t2;
}
function Ti(e23, t2) {
  return e23 * e23 * e23 * t2;
}
function Ei(e23, t2, n2, r3, i2) {
  return Si(e23, t2) + Ci(e23, n2) + wi(e23, r3) + Ti(e23, i2);
}
var Di = class extends si {
  constructor(e23 = new U(), t2 = new U(), n2 = new U(), r3 = new U()) {
    super(), this.isCubicBezierCurve = true, this.type = `CubicBezierCurve`, this.v0 = e23, this.v1 = t2, this.v2 = n2, this.v3 = r3;
  }
  getPoint(e23, t2 = new U()) {
    let n2 = t2, r3 = this.v0, i2 = this.v1, a2 = this.v2, o2 = this.v3;
    return n2.set(Ei(e23, r3.x, i2.x, a2.x, o2.x), Ei(e23, r3.y, i2.y, a2.y, o2.y)), n2;
  }
  copy(e23) {
    return super.copy(e23), this.v0.copy(e23.v0), this.v1.copy(e23.v1), this.v2.copy(e23.v2), this.v3.copy(e23.v3), this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.v0 = this.v0.toArray(), e23.v1 = this.v1.toArray(), e23.v2 = this.v2.toArray(), e23.v3 = this.v3.toArray(), e23;
  }
  fromJSON(e23) {
    return super.fromJSON(e23), this.v0.fromArray(e23.v0), this.v1.fromArray(e23.v1), this.v2.fromArray(e23.v2), this.v3.fromArray(e23.v3), this;
  }
}, Oi = class extends si {
  constructor(e23 = new W(), t2 = new W(), n2 = new W(), r3 = new W()) {
    super(), this.isCubicBezierCurve3 = true, this.type = `CubicBezierCurve3`, this.v0 = e23, this.v1 = t2, this.v2 = n2, this.v3 = r3;
  }
  getPoint(e23, t2 = new W()) {
    let n2 = t2, r3 = this.v0, i2 = this.v1, a2 = this.v2, o2 = this.v3;
    return n2.set(Ei(e23, r3.x, i2.x, a2.x, o2.x), Ei(e23, r3.y, i2.y, a2.y, o2.y), Ei(e23, r3.z, i2.z, a2.z, o2.z)), n2;
  }
  copy(e23) {
    return super.copy(e23), this.v0.copy(e23.v0), this.v1.copy(e23.v1), this.v2.copy(e23.v2), this.v3.copy(e23.v3), this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.v0 = this.v0.toArray(), e23.v1 = this.v1.toArray(), e23.v2 = this.v2.toArray(), e23.v3 = this.v3.toArray(), e23;
  }
  fromJSON(e23) {
    return super.fromJSON(e23), this.v0.fromArray(e23.v0), this.v1.fromArray(e23.v1), this.v2.fromArray(e23.v2), this.v3.fromArray(e23.v3), this;
  }
}, ki = class extends si {
  constructor(e23 = new U(), t2 = new U()) {
    super(), this.isLineCurve = true, this.type = `LineCurve`, this.v1 = e23, this.v2 = t2;
  }
  getPoint(e23, t2 = new U()) {
    let n2 = t2;
    return e23 === 1 ? n2.copy(this.v2) : (n2.copy(this.v2).sub(this.v1), n2.multiplyScalar(e23).add(this.v1)), n2;
  }
  getPointAt(e23, t2) {
    return this.getPoint(e23, t2);
  }
  getTangent(e23, t2 = new U()) {
    return t2.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e23, t2) {
    return this.getTangent(e23, t2);
  }
  copy(e23) {
    return super.copy(e23), this.v1.copy(e23.v1), this.v2.copy(e23.v2), this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.v1 = this.v1.toArray(), e23.v2 = this.v2.toArray(), e23;
  }
  fromJSON(e23) {
    return super.fromJSON(e23), this.v1.fromArray(e23.v1), this.v2.fromArray(e23.v2), this;
  }
}, Ai = class extends si {
  constructor(e23 = new W(), t2 = new W()) {
    super(), this.isLineCurve3 = true, this.type = `LineCurve3`, this.v1 = e23, this.v2 = t2;
  }
  getPoint(e23, t2 = new W()) {
    let n2 = t2;
    return e23 === 1 ? n2.copy(this.v2) : (n2.copy(this.v2).sub(this.v1), n2.multiplyScalar(e23).add(this.v1)), n2;
  }
  getPointAt(e23, t2) {
    return this.getPoint(e23, t2);
  }
  getTangent(e23, t2 = new W()) {
    return t2.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e23, t2) {
    return this.getTangent(e23, t2);
  }
  copy(e23) {
    return super.copy(e23), this.v1.copy(e23.v1), this.v2.copy(e23.v2), this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.v1 = this.v1.toArray(), e23.v2 = this.v2.toArray(), e23;
  }
  fromJSON(e23) {
    return super.fromJSON(e23), this.v1.fromArray(e23.v1), this.v2.fromArray(e23.v2), this;
  }
}, ji = class extends si {
  constructor(e23 = new U(), t2 = new U(), n2 = new U()) {
    super(), this.isQuadraticBezierCurve = true, this.type = `QuadraticBezierCurve`, this.v0 = e23, this.v1 = t2, this.v2 = n2;
  }
  getPoint(e23, t2 = new U()) {
    let n2 = t2, r3 = this.v0, i2 = this.v1, a2 = this.v2;
    return n2.set(xi(e23, r3.x, i2.x, a2.x), xi(e23, r3.y, i2.y, a2.y)), n2;
  }
  copy(e23) {
    return super.copy(e23), this.v0.copy(e23.v0), this.v1.copy(e23.v1), this.v2.copy(e23.v2), this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.v0 = this.v0.toArray(), e23.v1 = this.v1.toArray(), e23.v2 = this.v2.toArray(), e23;
  }
  fromJSON(e23) {
    return super.fromJSON(e23), this.v0.fromArray(e23.v0), this.v1.fromArray(e23.v1), this.v2.fromArray(e23.v2), this;
  }
}, Mi = class extends si {
  constructor(e23 = new W(), t2 = new W(), n2 = new W()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = `QuadraticBezierCurve3`, this.v0 = e23, this.v1 = t2, this.v2 = n2;
  }
  getPoint(e23, t2 = new W()) {
    let n2 = t2, r3 = this.v0, i2 = this.v1, a2 = this.v2;
    return n2.set(xi(e23, r3.x, i2.x, a2.x), xi(e23, r3.y, i2.y, a2.y), xi(e23, r3.z, i2.z, a2.z)), n2;
  }
  copy(e23) {
    return super.copy(e23), this.v0.copy(e23.v0), this.v1.copy(e23.v1), this.v2.copy(e23.v2), this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.v0 = this.v0.toArray(), e23.v1 = this.v1.toArray(), e23.v2 = this.v2.toArray(), e23;
  }
  fromJSON(e23) {
    return super.fromJSON(e23), this.v0.fromArray(e23.v0), this.v1.fromArray(e23.v1), this.v2.fromArray(e23.v2), this;
  }
}, Ni = Object.freeze({ __proto__: null, ArcCurve: li, CatmullRomCurve3: gi, CubicBezierCurve: Di, CubicBezierCurve3: Oi, EllipseCurve: ci, LineCurve: ki, LineCurve3: Ai, QuadraticBezierCurve: ji, QuadraticBezierCurve3: Mi, SplineCurve: class extends si {
  constructor(e23 = []) {
    super(), this.isSplineCurve = true, this.type = `SplineCurve`, this.points = e23;
  }
  getPoint(e23, t2 = new U()) {
    let n2 = t2, r3 = this.points, i2 = (r3.length - 1) * e23, a2 = Math.floor(i2), o2 = i2 - a2, s2 = r3[a2 === 0 ? a2 : a2 - 1], c2 = r3[a2], l2 = r3[a2 > r3.length - 2 ? r3.length - 1 : a2 + 1], u2 = r3[a2 > r3.length - 3 ? r3.length - 1 : a2 + 2];
    return n2.set(_i(o2, s2.x, c2.x, l2.x, u2.x), _i(o2, s2.y, c2.y, l2.y, u2.y)), n2;
  }
  copy(e23) {
    super.copy(e23), this.points = [];
    for (let t2 = 0, n2 = e23.points.length; t2 < n2; t2++) {
      let n3 = e23.points[t2];
      this.points.push(n3.clone());
    }
    return this;
  }
  toJSON() {
    let e23 = super.toJSON();
    e23.points = [];
    for (let t2 = 0, n2 = this.points.length; t2 < n2; t2++) {
      let n3 = this.points[t2];
      e23.points.push(n3.toArray());
    }
    return e23;
  }
  fromJSON(e23) {
    super.fromJSON(e23), this.points = [];
    for (let t2 = 0, n2 = e23.points.length; t2 < n2; t2++) {
      let n3 = e23.points[t2];
      this.points.push(new U().fromArray(n3));
    }
    return this;
  }
} }), Pi = class e14 extends oi {
  constructor(e23 = 1, t2 = 0) {
    let n2 = (1 + Math.sqrt(5)) / 2, r3 = [-1, n2, 0, 1, n2, 0, -1, -n2, 0, 1, -n2, 0, 0, -1, n2, 0, 1, n2, 0, -1, -n2, 0, 1, -n2, n2, 0, -1, n2, 0, 1, -n2, 0, -1, -n2, 0, 1];
    super(r3, [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1], e23, t2), this.type = `IcosahedronGeometry`, this.parameters = { radius: e23, detail: t2 };
  }
  static fromJSON(t2) {
    return new e14(t2.radius, t2.detail);
  }
}, Fi = class e15 extends oi {
  constructor(e23 = 1, t2 = 0) {
    super([1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2], e23, t2), this.type = `OctahedronGeometry`, this.parameters = { radius: e23, detail: t2 };
  }
  static fromJSON(t2) {
    return new e15(t2.radius, t2.detail);
  }
}, Ii = class e16 extends Rn {
  constructor(e23 = 1, t2 = 1, n2 = 1, r3 = 1) {
    super(), this.type = `PlaneGeometry`, this.parameters = { width: e23, height: t2, widthSegments: n2, heightSegments: r3 };
    let i2 = e23 / 2, a2 = t2 / 2, o2 = Math.floor(n2), s2 = Math.floor(r3), c2 = o2 + 1, l2 = s2 + 1, u2 = e23 / o2, d2 = t2 / s2, f2 = [], p2 = [], m2 = [], h2 = [];
    for (let e24 = 0; e24 < l2; e24++) {
      let t3 = e24 * d2 - a2;
      for (let n3 = 0; n3 < c2; n3++) {
        let r4 = n3 * u2 - i2;
        p2.push(r4, -t3, 0), m2.push(0, 0, 1), h2.push(n3 / o2), h2.push(1 - e24 / s2);
      }
    }
    for (let e24 = 0; e24 < s2; e24++) for (let t3 = 0; t3 < o2; t3++) {
      let n3 = t3 + c2 * e24, r4 = t3 + c2 * (e24 + 1), i3 = t3 + 1 + c2 * (e24 + 1), a3 = t3 + 1 + c2 * e24;
      f2.push(n3, r4, a3), f2.push(r4, i3, a3);
    }
    this.setIndex(f2), this.setAttribute(`position`, new Z(p2, 3)), this.setAttribute(`normal`, new Z(m2, 3)), this.setAttribute(`uv`, new Z(h2, 2));
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  static fromJSON(t2) {
    return new e16(t2.width, t2.height, t2.widthSegments, t2.heightSegments);
  }
}, Li = class e17 extends Rn {
  constructor(e23 = 1, t2 = 32, n2 = 16, r3 = 0, i2 = Math.PI * 2, a2 = 0, o2 = Math.PI) {
    super(), this.type = `SphereGeometry`, this.parameters = { radius: e23, widthSegments: t2, heightSegments: n2, phiStart: r3, phiLength: i2, thetaStart: a2, thetaLength: o2 }, t2 = Math.max(3, Math.floor(t2)), n2 = Math.max(2, Math.floor(n2));
    let s2 = Math.min(a2 + o2, Math.PI), c2 = 0, l2 = [], u2 = new W(), d2 = new W(), f2 = [], p2 = [], m2 = [], h2 = [];
    for (let f3 = 0; f3 <= n2; f3++) {
      let g2 = [], _2 = f3 / n2, v2 = a2 + _2 * o2, y2 = e23 * Math.cos(v2), b2 = Math.sqrt(e23 * e23 - y2 * y2), x2 = 0;
      f3 === 0 && a2 === 0 ? x2 = 0.5 / t2 : f3 === n2 && s2 === Math.PI && (x2 = -0.5 / t2);
      for (let e24 = 0; e24 <= t2; e24++) {
        let n3 = e24 / t2, a3 = r3 + n3 * i2;
        u2.x = -b2 * Math.cos(a3), u2.y = y2, u2.z = b2 * Math.sin(a3), p2.push(u2.x, u2.y, u2.z), d2.copy(u2).normalize(), m2.push(d2.x, d2.y, d2.z), h2.push(n3 + x2, 1 - _2), g2.push(c2++);
      }
      l2.push(g2);
    }
    for (let e24 = 0; e24 < n2; e24++) for (let r4 = 0; r4 < t2; r4++) {
      let t3 = l2[e24][r4 + 1], i3 = l2[e24][r4], o3 = l2[e24 + 1][r4], c3 = l2[e24 + 1][r4 + 1];
      (e24 !== 0 || a2 > 0) && f2.push(t3, i3, c3), (e24 !== n2 - 1 || s2 < Math.PI) && f2.push(i3, o3, c3);
    }
    this.setIndex(f2), this.setAttribute(`position`, new Z(p2, 3)), this.setAttribute(`normal`, new Z(m2, 3)), this.setAttribute(`uv`, new Z(h2, 2));
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  static fromJSON(t2) {
    return new e17(t2.radius, t2.widthSegments, t2.heightSegments, t2.phiStart, t2.phiLength, t2.thetaStart, t2.thetaLength);
  }
}, Ri = class e18 extends Rn {
  constructor(e23 = 1, t2 = 0.4, n2 = 12, r3 = 48, i2 = Math.PI * 2, a2 = 0, o2 = Math.PI * 2) {
    super(), this.type = `TorusGeometry`, this.parameters = { radius: e23, tube: t2, radialSegments: n2, tubularSegments: r3, arc: i2, thetaStart: a2, thetaLength: o2 }, n2 = Math.floor(n2), r3 = Math.floor(r3);
    let s2 = [], c2 = [], l2 = [], u2 = [], d2 = new W(), f2 = new W(), p2 = new W();
    for (let s3 = 0; s3 <= n2; s3++) {
      let m2 = a2 + s3 / n2 * o2;
      for (let a3 = 0; a3 <= r3; a3++) {
        let o3 = a3 / r3 * i2;
        f2.x = (e23 + t2 * Math.cos(m2)) * Math.cos(o3), f2.y = (e23 + t2 * Math.cos(m2)) * Math.sin(o3), f2.z = t2 * Math.sin(m2), c2.push(f2.x, f2.y, f2.z), d2.x = e23 * Math.cos(o3), d2.y = e23 * Math.sin(o3), p2.subVectors(f2, d2).normalize(), l2.push(p2.x, p2.y, p2.z), u2.push(a3 / r3), u2.push(s3 / n2);
      }
    }
    for (let e24 = 1; e24 <= n2; e24++) for (let t3 = 1; t3 <= r3; t3++) {
      let n3 = (r3 + 1) * e24 + t3 - 1, i3 = (r3 + 1) * (e24 - 1) + t3 - 1, a3 = (r3 + 1) * (e24 - 1) + t3, o3 = (r3 + 1) * e24 + t3;
      s2.push(n3, i3, o3), s2.push(i3, a3, o3);
    }
    this.setIndex(s2), this.setAttribute(`position`, new Z(c2, 3)), this.setAttribute(`normal`, new Z(l2, 3)), this.setAttribute(`uv`, new Z(u2, 2));
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  static fromJSON(t2) {
    return new e18(t2.radius, t2.tube, t2.radialSegments, t2.tubularSegments, t2.arc, t2.thetaStart, t2.thetaLength);
  }
}, zi = class e19 extends Rn {
  constructor(e23 = new Mi(new W(-1, -1, 0), new W(-1, 1, 0), new W(1, 1, 0)), t2 = 64, n2 = 1, r3 = 8, i2 = false) {
    super(), this.type = `TubeGeometry`, this.parameters = { path: e23, tubularSegments: t2, radius: n2, radialSegments: r3, closed: i2 };
    let a2 = e23.computeFrenetFrames(t2, i2);
    this.tangents = a2.tangents, this.normals = a2.normals, this.binormals = a2.binormals;
    let o2 = new W(), s2 = new W(), c2 = new U(), l2 = new W(), u2 = [], d2 = [], f2 = [], p2 = [];
    m2(), this.setIndex(p2), this.setAttribute(`position`, new Z(u2, 3)), this.setAttribute(`normal`, new Z(d2, 3)), this.setAttribute(`uv`, new Z(f2, 2));
    function m2() {
      for (let e24 = 0; e24 < t2; e24++) h2(e24);
      h2(i2 === false ? t2 : 0), _2(), g2();
    }
    function h2(i3) {
      l2 = e23.getPointAt(i3 / t2, l2);
      let c3 = a2.normals[i3], f3 = a2.binormals[i3];
      for (let e24 = 0; e24 <= r3; e24++) {
        let t3 = e24 / r3 * Math.PI * 2, i4 = Math.sin(t3), a3 = -Math.cos(t3);
        s2.x = a3 * c3.x + i4 * f3.x, s2.y = a3 * c3.y + i4 * f3.y, s2.z = a3 * c3.z + i4 * f3.z, s2.normalize(), d2.push(s2.x, s2.y, s2.z), o2.x = l2.x + n2 * s2.x, o2.y = l2.y + n2 * s2.y, o2.z = l2.z + n2 * s2.z, u2.push(o2.x, o2.y, o2.z);
      }
    }
    function g2() {
      for (let e24 = 1; e24 <= t2; e24++) for (let t3 = 1; t3 <= r3; t3++) {
        let n3 = (r3 + 1) * (e24 - 1) + (t3 - 1), i3 = (r3 + 1) * e24 + (t3 - 1), a3 = (r3 + 1) * e24 + t3, o3 = (r3 + 1) * (e24 - 1) + t3;
        p2.push(n3, i3, o3), p2.push(i3, a3, o3);
      }
    }
    function _2() {
      for (let e24 = 0; e24 <= t2; e24++) for (let n3 = 0; n3 <= r3; n3++) c2.x = e24 / t2, c2.y = n3 / r3, f2.push(c2.x, c2.y);
    }
  }
  copy(e23) {
    return super.copy(e23), this.parameters = Object.assign({}, e23.parameters), this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.path = this.parameters.path.toJSON(), e23;
  }
  static fromJSON(t2) {
    return new e19(new Ni[t2.path.type]().fromJSON(t2.path), t2.tubularSegments, t2.radius, t2.radialSegments, t2.closed);
  }
}, Bi = class extends Jn {
  constructor(e23) {
    super(), this.isShadowMaterial = true, this.type = `ShadowMaterial`, this.color = new X(0), this.transparent = true, this.fog = true, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.color.copy(e23.color), this.fog = e23.fog, this;
  }
};
function Vi(e23) {
  let t2 = {};
  for (let n2 in e23) {
    t2[n2] = {};
    for (let r3 in e23[n2]) {
      let i2 = e23[n2][r3];
      if (Ui(i2)) i2.isRenderTargetTexture ? (R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`), t2[n2][r3] = null) : t2[n2][r3] = i2.clone();
      else if (Array.isArray(i2)) {
        if (Ui(i2[0])) {
          let e24 = [];
          for (let t3 = 0, n3 = i2.length; t3 < n3; t3++) e24[t3] = i2[t3].clone();
          t2[n2][r3] = e24;
        } else t2[n2][r3] = i2.slice();
      } else t2[n2][r3] = i2;
    }
  }
  return t2;
}
function Hi(e23) {
  let t2 = {};
  for (let n2 = 0; n2 < e23.length; n2++) {
    let r3 = Vi(e23[n2]);
    for (let e24 in r3) t2[e24] = r3[e24];
  }
  return t2;
}
function Ui(e23) {
  return e23 && (e23.isColor || e23.isMatrix3 || e23.isMatrix4 || e23.isVector2 || e23.isVector3 || e23.isVector4 || e23.isTexture || e23.isQuaternion);
}
function Wi(e23) {
  let t2 = [];
  for (let n2 = 0; n2 < e23.length; n2++) t2.push(e23[n2].clone());
  return t2;
}
function Gi(e23) {
  let t2 = e23.getRenderTarget();
  return t2 === null ? e23.outputColorSpace : t2.isXRRenderTarget === true ? t2.texture.colorSpace : J.workingColorSpace;
}
var Ki = { clone: Vi, merge: Hi }, qi = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Ji = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, Yi = class extends Jn {
  constructor(e23) {
    super(), this.isShaderMaterial = true, this.type = `ShaderMaterial`, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = qi, this.fragmentShader = Ji, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e23 !== void 0 && this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.fragmentShader = e23.fragmentShader, this.vertexShader = e23.vertexShader, this.uniforms = Vi(e23.uniforms), this.uniformsGroups = Wi(e23.uniformsGroups), this.defines = Object.assign({}, e23.defines), this.wireframe = e23.wireframe, this.wireframeLinewidth = e23.wireframeLinewidth, this.fog = e23.fog, this.lights = e23.lights, this.clipping = e23.clipping, this.extensions = Object.assign({}, e23.extensions), this.glslVersion = e23.glslVersion, this.defaultAttributeValues = Object.assign({}, e23.defaultAttributeValues), this.index0AttributeName = e23.index0AttributeName, this.uniformsNeedUpdate = e23.uniformsNeedUpdate, this;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    t2.glslVersion = this.glslVersion, t2.uniforms = {};
    for (let n3 in this.uniforms) {
      let r3 = this.uniforms[n3].value;
      r3 && r3.isTexture ? t2.uniforms[n3] = { type: `t`, value: r3.toJSON(e23).uuid } : r3 && r3.isColor ? t2.uniforms[n3] = { type: `c`, value: r3.getHex() } : r3 && r3.isVector2 ? t2.uniforms[n3] = { type: `v2`, value: r3.toArray() } : r3 && r3.isVector3 ? t2.uniforms[n3] = { type: `v3`, value: r3.toArray() } : r3 && r3.isVector4 ? t2.uniforms[n3] = { type: `v4`, value: r3.toArray() } : r3 && r3.isMatrix3 ? t2.uniforms[n3] = { type: `m3`, value: r3.toArray() } : r3 && r3.isMatrix4 ? t2.uniforms[n3] = { type: `m4`, value: r3.toArray() } : t2.uniforms[n3] = { value: r3 };
    }
    Object.keys(this.defines).length > 0 && (t2.defines = this.defines), t2.vertexShader = this.vertexShader, t2.fragmentShader = this.fragmentShader, t2.lights = this.lights, t2.clipping = this.clipping;
    let n2 = {};
    for (let e24 in this.extensions) this.extensions[e24] === true && (n2[e24] = true);
    return Object.keys(n2).length > 0 && (t2.extensions = n2), t2;
  }
  fromJSON(e23, t2) {
    if (super.fromJSON(e23, t2), e23.uniforms !== void 0) for (let n2 in e23.uniforms) {
      let r3 = e23.uniforms[n2];
      switch (this.uniforms[n2] = {}, r3.type) {
        case `t`:
          this.uniforms[n2].value = t2[r3.value] || null;
          break;
        case `c`:
          this.uniforms[n2].value = new X().setHex(r3.value);
          break;
        case `v2`:
          this.uniforms[n2].value = new U().fromArray(r3.value);
          break;
        case `v3`:
          this.uniforms[n2].value = new W().fromArray(r3.value);
          break;
        case `v4`:
          this.uniforms[n2].value = new $e().fromArray(r3.value);
          break;
        case `m3`:
          this.uniforms[n2].value = new q().fromArray(r3.value);
          break;
        case `m4`:
          this.uniforms[n2].value = new Y().fromArray(r3.value);
          break;
        default:
          this.uniforms[n2].value = r3.value;
      }
    }
    if (e23.defines !== void 0 && (this.defines = e23.defines), e23.vertexShader !== void 0 && (this.vertexShader = e23.vertexShader), e23.fragmentShader !== void 0 && (this.fragmentShader = e23.fragmentShader), e23.glslVersion !== void 0 && (this.glslVersion = e23.glslVersion), e23.extensions !== void 0) for (let t3 in e23.extensions) this.extensions[t3] = e23.extensions[t3];
    return e23.lights !== void 0 && (this.lights = e23.lights), e23.clipping !== void 0 && (this.clipping = e23.clipping), this;
  }
}, Xi = class extends Yi {
  constructor(e23) {
    super(e23), this.isRawShaderMaterial = true, this.type = `RawShaderMaterial`;
  }
}, Zi = class extends Jn {
  constructor(e23) {
    super(), this.isMeshStandardMaterial = true, this.type = `MeshStandardMaterial`, this.defines = { STANDARD: `` }, this.color = new X(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new X(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new U(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new pt(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = `round`, this.wireframeLinejoin = `round`, this.flatShading = false, this.fog = true, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.defines = { STANDARD: `` }, this.color.copy(e23.color), this.roughness = e23.roughness, this.metalness = e23.metalness, this.map = e23.map, this.lightMap = e23.lightMap, this.lightMapIntensity = e23.lightMapIntensity, this.aoMap = e23.aoMap, this.aoMapIntensity = e23.aoMapIntensity, this.emissive.copy(e23.emissive), this.emissiveMap = e23.emissiveMap, this.emissiveIntensity = e23.emissiveIntensity, this.bumpMap = e23.bumpMap, this.bumpScale = e23.bumpScale, this.normalMap = e23.normalMap, this.normalMapType = e23.normalMapType, this.normalScale.copy(e23.normalScale), this.displacementMap = e23.displacementMap, this.displacementScale = e23.displacementScale, this.displacementBias = e23.displacementBias, this.roughnessMap = e23.roughnessMap, this.metalnessMap = e23.metalnessMap, this.alphaMap = e23.alphaMap, this.envMap = e23.envMap, this.envMapRotation.copy(e23.envMapRotation), this.envMapIntensity = e23.envMapIntensity, this.wireframe = e23.wireframe, this.wireframeLinewidth = e23.wireframeLinewidth, this.wireframeLinecap = e23.wireframeLinecap, this.wireframeLinejoin = e23.wireframeLinejoin, this.flatShading = e23.flatShading, this.fog = e23.fog, this;
  }
}, Qi = class extends Jn {
  constructor(e23) {
    super(), this.isMeshPhongMaterial = true, this.type = `MeshPhongMaterial`, this.color = new X(16777215), this.specular = new X(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new X(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new U(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new pt(), this.combine = 0, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = `round`, this.wireframeLinejoin = `round`, this.flatShading = false, this.fog = true, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.color.copy(e23.color), this.specular.copy(e23.specular), this.shininess = e23.shininess, this.map = e23.map, this.lightMap = e23.lightMap, this.lightMapIntensity = e23.lightMapIntensity, this.aoMap = e23.aoMap, this.aoMapIntensity = e23.aoMapIntensity, this.emissive.copy(e23.emissive), this.emissiveMap = e23.emissiveMap, this.emissiveIntensity = e23.emissiveIntensity, this.bumpMap = e23.bumpMap, this.bumpScale = e23.bumpScale, this.normalMap = e23.normalMap, this.normalMapType = e23.normalMapType, this.normalScale.copy(e23.normalScale), this.displacementMap = e23.displacementMap, this.displacementScale = e23.displacementScale, this.displacementBias = e23.displacementBias, this.specularMap = e23.specularMap, this.alphaMap = e23.alphaMap, this.envMap = e23.envMap, this.envMapRotation.copy(e23.envMapRotation), this.combine = e23.combine, this.reflectivity = e23.reflectivity, this.envMapIntensity = e23.envMapIntensity, this.refractionRatio = e23.refractionRatio, this.wireframe = e23.wireframe, this.wireframeLinewidth = e23.wireframeLinewidth, this.wireframeLinecap = e23.wireframeLinecap, this.wireframeLinejoin = e23.wireframeLinejoin, this.flatShading = e23.flatShading, this.fog = e23.fog, this;
  }
}, $i = class extends Jn {
  constructor(e23) {
    super(), this.isMeshLambertMaterial = true, this.type = `MeshLambertMaterial`, this.color = new X(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new X(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new U(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new pt(), this.combine = 0, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = `round`, this.wireframeLinejoin = `round`, this.flatShading = false, this.fog = true, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.color.copy(e23.color), this.map = e23.map, this.lightMap = e23.lightMap, this.lightMapIntensity = e23.lightMapIntensity, this.aoMap = e23.aoMap, this.aoMapIntensity = e23.aoMapIntensity, this.emissive.copy(e23.emissive), this.emissiveMap = e23.emissiveMap, this.emissiveIntensity = e23.emissiveIntensity, this.bumpMap = e23.bumpMap, this.bumpScale = e23.bumpScale, this.normalMap = e23.normalMap, this.normalMapType = e23.normalMapType, this.normalScale.copy(e23.normalScale), this.displacementMap = e23.displacementMap, this.displacementScale = e23.displacementScale, this.displacementBias = e23.displacementBias, this.specularMap = e23.specularMap, this.alphaMap = e23.alphaMap, this.envMap = e23.envMap, this.envMapRotation.copy(e23.envMapRotation), this.combine = e23.combine, this.reflectivity = e23.reflectivity, this.envMapIntensity = e23.envMapIntensity, this.refractionRatio = e23.refractionRatio, this.wireframe = e23.wireframe, this.wireframeLinewidth = e23.wireframeLinewidth, this.wireframeLinecap = e23.wireframeLinecap, this.wireframeLinejoin = e23.wireframeLinejoin, this.flatShading = e23.flatShading, this.fog = e23.fog, this;
  }
}, ea = class extends Jn {
  constructor(e23) {
    super(), this.isMeshDepthMaterial = true, this.type = `MeshDepthMaterial`, this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.depthPacking = e23.depthPacking, this.map = e23.map, this.alphaMap = e23.alphaMap, this.displacementMap = e23.displacementMap, this.displacementScale = e23.displacementScale, this.displacementBias = e23.displacementBias, this.wireframe = e23.wireframe, this.wireframeLinewidth = e23.wireframeLinewidth, this;
  }
}, ta = class extends Jn {
  constructor(e23) {
    super(), this.isMeshDistanceMaterial = true, this.type = `MeshDistanceMaterial`, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e23);
  }
  copy(e23) {
    return super.copy(e23), this.map = e23.map, this.alphaMap = e23.alphaMap, this.displacementMap = e23.displacementMap, this.displacementScale = e23.displacementScale, this.displacementBias = e23.displacementBias, this;
  }
};
function na(e23, t2) {
  return !e23 || e23.constructor === t2 ? e23 : typeof t2.BYTES_PER_ELEMENT == `number` ? new t2(e23) : Array.prototype.slice.call(e23);
}
function ra(e23) {
  return e23 !== void 0 && e23.inTangents !== void 0 && e23.outTangents !== void 0;
}
var ia = class {
  constructor(e23, t2, n2, r3) {
    this.parameterPositions = e23, this._cachedIndex = 0, this.resultBuffer = r3 === void 0 ? new t2.constructor(n2) : r3, this.sampleValues = t2, this.valueSize = n2, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e23) {
    let t2 = this.parameterPositions, n2 = this._cachedIndex, r3 = t2[n2], i2 = t2[n2 - 1];
    e: {
      t: {
        let a2;
        n: {
          r: if (!(e23 < r3)) {
            for (let a3 = n2 + 2; ; ) {
              if (r3 === void 0) {
                if (e23 < i2) break r;
                return n2 = t2.length, this._cachedIndex = n2, this.copySampleValue_(n2 - 1);
              }
              if (n2 === a3) break;
              if (i2 = r3, r3 = t2[++n2], e23 < r3) break t;
            }
            a2 = t2.length;
            break n;
          }
          if (!(e23 >= i2)) {
            let o2 = t2[1];
            e23 < o2 && (n2 = 2, i2 = o2);
            for (let a3 = n2 - 2; ; ) {
              if (i2 === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n2 === a3) break;
              if (r3 = i2, i2 = t2[--n2 - 1], e23 >= i2) break t;
            }
            a2 = n2, n2 = 0;
            break n;
          }
          break e;
        }
        for (; n2 < a2; ) {
          let r4 = n2 + a2 >>> 1;
          e23 < t2[r4] ? a2 = r4 : n2 = r4 + 1;
        }
        if (r3 = t2[n2], i2 = t2[n2 - 1], i2 === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (r3 === void 0) return n2 = t2.length, this._cachedIndex = n2, this.copySampleValue_(n2 - 1);
      }
      this._cachedIndex = n2, this.intervalChanged_(n2, i2, r3);
    }
    return this.interpolate_(n2, i2, e23, r3);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e23) {
    let t2 = this.resultBuffer, n2 = this.sampleValues, r3 = this.valueSize, i2 = e23 * r3;
    for (let e24 = 0; e24 !== r3; ++e24) t2[e24] = n2[i2 + e24];
    return t2;
  }
  interpolate_() {
    throw Error(`THREE.Interpolant: Call to abstract method.`);
  }
  intervalChanged_() {
  }
}, aa = class extends ia {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: E, endingEnd: E };
  }
  intervalChanged_(e23, t2, n2) {
    let r3 = this.parameterPositions, i2 = e23 - 2, a2 = e23 + 1, o2 = r3[i2], s2 = r3[a2];
    if (o2 === void 0) switch (this.getSettings_().endingStart) {
      case D:
        i2 = e23, o2 = 2 * t2 - n2;
        break;
      case O:
        i2 = r3.length - 2, o2 = t2 + r3[i2] - r3[i2 + 1];
        break;
      default:
        i2 = e23, o2 = n2;
    }
    if (s2 === void 0) switch (this.getSettings_().endingEnd) {
      case D:
        a2 = e23, s2 = 2 * n2 - t2;
        break;
      case O:
        a2 = 1, s2 = n2 + r3[1] - r3[0];
        break;
      default:
        a2 = e23 - 1, s2 = t2;
    }
    let c2 = (n2 - t2) * 0.5, l2 = this.valueSize;
    this._weightPrev = c2 / (t2 - o2), this._weightNext = c2 / (s2 - n2), this._offsetPrev = i2 * l2, this._offsetNext = a2 * l2;
  }
  interpolate_(e23, t2, n2, r3) {
    let i2 = this.resultBuffer, a2 = this.sampleValues, o2 = this.valueSize, s2 = e23 * o2, c2 = s2 - o2, l2 = this._offsetPrev, u2 = this._offsetNext, d2 = this._weightPrev, f2 = this._weightNext, p2 = (n2 - t2) / (r3 - t2), m2 = p2 * p2, h2 = m2 * p2, g2 = -d2 * h2 + 2 * d2 * m2 - d2 * p2, _2 = (1 + d2) * h2 + (-1.5 - 2 * d2) * m2 + (-0.5 + d2) * p2 + 1, v2 = (-1 - f2) * h2 + (1.5 + f2) * m2 + 0.5 * p2, y2 = f2 * h2 - f2 * m2;
    for (let e24 = 0; e24 !== o2; ++e24) i2[e24] = g2 * a2[l2 + e24] + _2 * a2[c2 + e24] + v2 * a2[s2 + e24] + y2 * a2[u2 + e24];
    return i2;
  }
}, oa = class extends ia {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3);
  }
  interpolate_(e23, t2, n2, r3) {
    let i2 = this.resultBuffer, a2 = this.sampleValues, o2 = this.valueSize, s2 = e23 * o2, c2 = s2 - o2, l2 = (n2 - t2) / (r3 - t2), u2 = 1 - l2;
    for (let e24 = 0; e24 !== o2; ++e24) i2[e24] = a2[c2 + e24] * u2 + a2[s2 + e24] * l2;
    return i2;
  }
}, sa = class extends ia {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3);
  }
  interpolate_(e23) {
    return this.copySampleValue_(e23 - 1);
  }
}, ca = class extends ia {
  interpolate_(e23, t2, n2, r3) {
    let i2 = this.resultBuffer, a2 = this.sampleValues, o2 = this.valueSize, s2 = e23 * o2, c2 = s2 - o2, l2 = this.inTangents, u2 = this.outTangents;
    if (!l2 || !u2) {
      let e24 = (n2 - t2) / (r3 - t2), l3 = 1 - e24;
      for (let t3 = 0; t3 !== o2; ++t3) i2[t3] = a2[c2 + t3] * l3 + a2[s2 + t3] * e24;
      return i2;
    }
    let d2 = o2 * 2, f2 = e23 - 1;
    for (let p2 = 0; p2 !== o2; ++p2) {
      let o3 = a2[c2 + p2], m2 = a2[s2 + p2], h2 = f2 * d2 + p2 * 2, g2 = u2[h2], _2 = u2[h2 + 1], v2 = e23 * d2 + p2 * 2, y2 = l2[v2], b2 = l2[v2 + 1], x2 = da(n2, t2, g2, y2, r3);
      i2[p2] = la(x2, o3, _2, b2, m2);
    }
    return i2;
  }
};
function la(e23, t2, n2, r3, i2) {
  let a2 = 1 - e23;
  return a2 * a2 * a2 * t2 + 3 * a2 * a2 * e23 * n2 + 3 * a2 * e23 * e23 * r3 + e23 * e23 * e23 * i2;
}
function ua(e23, t2, n2, r3, i2) {
  let a2 = 1 - e23;
  return 3 * a2 * a2 * (n2 - t2) + 6 * a2 * e23 * (r3 - n2) + 3 * e23 * e23 * (i2 - r3);
}
function da(e23, t2, n2, r3, i2) {
  let a2 = (e23 - t2) / (i2 - t2);
  for (let o2 = 0; o2 < 8; o2++) {
    let o3 = la(a2, t2, n2, r3, i2) - e23;
    if (Math.abs(o3) < 1e-10) break;
    let s2 = ua(a2, t2, n2, r3, i2);
    if (Math.abs(s2) < 1e-10) break;
    a2 = Math.max(0, Math.min(1, a2 - o3 / s2));
  }
  return a2;
}
var fa = class {
  constructor(e23, t2, n2, r3) {
    if (e23 === void 0) throw Error(`THREE.KeyframeTrack: track name is undefined`);
    if (t2 === void 0 || t2.length === 0) throw Error(`THREE.KeyframeTrack: no keyframes in track named ` + e23);
    this.name = e23, this.times = na(t2, this.TimeBufferType), this.values = na(n2, this.ValueBufferType), this.setInterpolation(r3 || this.DefaultInterpolation);
  }
  static toJSON(e23) {
    let t2 = e23.constructor, n2;
    if (t2.toJSON !== this.toJSON) n2 = t2.toJSON(e23);
    else {
      n2 = { name: e23.name, times: na(e23.times, Array), values: na(e23.values, Array) };
      let t3 = e23.getInterpolation();
      t3 !== e23.DefaultInterpolation && (n2.interpolation = t3), ra(e23.settings) && (n2.settings = { inTangents: na(e23.settings.inTangents, Array), outTangents: na(e23.settings.outTangents, Array) });
    }
    return n2.type = e23.ValueTypeName, n2;
  }
  InterpolantFactoryMethodDiscrete(e23) {
    return new sa(this.times, this.values, this.getValueSize(), e23);
  }
  InterpolantFactoryMethodLinear(e23) {
    return new oa(this.times, this.values, this.getValueSize(), e23);
  }
  InterpolantFactoryMethodSmooth(e23) {
    return new aa(this.times, this.values, this.getValueSize(), e23);
  }
  InterpolantFactoryMethodBezier(e23) {
    let t2 = new ca(this.times, this.values, this.getValueSize(), e23);
    return this.settings && (t2.inTangents = this.settings.inTangents, t2.outTangents = this.settings.outTangents), t2;
  }
  setInterpolation(e23) {
    let t2;
    switch (e23) {
      case S:
        t2 = this.InterpolantFactoryMethodDiscrete;
        break;
      case C:
        t2 = this.InterpolantFactoryMethodLinear;
        break;
      case w:
        t2 = this.InterpolantFactoryMethodSmooth;
        break;
      case T:
        t2 = this.InterpolantFactoryMethodBezier;
    }
    if (t2 === void 0) {
      let t3 = `unsupported interpolation for ` + this.ValueTypeName + ` keyframe track named ` + this.name;
      if (this.createInterpolant === void 0) {
        if (e23 !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw Error(t3);
      }
      return R(`KeyframeTrack:`, t3), this;
    }
    return this.createInterpolant = t2, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return S;
      case this.InterpolantFactoryMethodLinear:
        return C;
      case this.InterpolantFactoryMethodSmooth:
        return w;
      case this.InterpolantFactoryMethodBezier:
        return T;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e23) {
    if (e23 !== 0) {
      let t2 = this.times;
      for (let n2 = 0, r3 = t2.length; n2 !== r3; ++n2) t2[n2] += e23;
      ra(this.settings) && (pa(this.settings.inTangents, e23), pa(this.settings.outTangents, e23));
    }
    return this;
  }
  scale(e23) {
    if (e23 !== 1) {
      let t2 = this.times;
      for (let n2 = 0, r3 = t2.length; n2 !== r3; ++n2) t2[n2] *= e23;
      ra(this.settings) && (ma(this.settings.inTangents, e23), ma(this.settings.outTangents, e23));
    }
    return this;
  }
  trim(e23, t2) {
    let n2 = this.times, r3 = n2.length, i2 = 0, a2 = r3 - 1;
    for (; i2 !== r3 && n2[i2] < e23; ) ++i2;
    for (; a2 !== -1 && n2[a2] > t2; ) --a2;
    if (++a2, i2 !== 0 || a2 !== r3) {
      i2 >= a2 && (a2 = Math.max(a2, 1), i2 = a2 - 1);
      let e24 = this.getValueSize();
      this.times = n2.slice(i2, a2), this.values = this.values.slice(i2 * e24, a2 * e24);
    }
    return this;
  }
  validate() {
    let e23 = true, t2 = this.getValueSize();
    t2 - Math.floor(t2) !== 0 && (z(`KeyframeTrack: Invalid value size in track.`, this), e23 = false);
    let n2 = this.times, r3 = this.values, i2 = n2.length;
    i2 === 0 && (z(`KeyframeTrack: Track is empty.`, this), e23 = false);
    let a2 = null;
    for (let t3 = 0; t3 !== i2; t3++) {
      let r4 = n2[t3];
      if (typeof r4 == `number` && isNaN(r4)) {
        z(`KeyframeTrack: Time is not a valid number.`, this, t3, r4), e23 = false;
        break;
      }
      if (a2 !== null && a2 > r4) {
        z(`KeyframeTrack: Out of order keys.`, this, t3, r4, a2), e23 = false;
        break;
      }
      a2 = r4;
    }
    if (r3 !== void 0 && re(r3)) for (let t3 = 0, n3 = r3.length; t3 !== n3; ++t3) {
      let n4 = r3[t3];
      if (isNaN(n4)) {
        z(`KeyframeTrack: Value is not a valid number.`, this, t3, n4), e23 = false;
        break;
      }
    }
    return e23;
  }
  optimize() {
    let e23 = this.times.slice(), t2 = this.values.slice(), n2 = this.getValueSize(), r3 = this.getInterpolation() === w, i2 = e23.length - 1, a2 = 1;
    for (let o2 = 1; o2 < i2; ++o2) {
      let i3 = false, s2 = e23[o2];
      if (s2 !== e23[o2 + 1] && (o2 !== 1 || s2 !== e23[0])) {
        if (r3) i3 = true;
        else {
          let e24 = o2 * n2, r4 = e24 - n2, a3 = e24 + n2;
          for (let o3 = 0; o3 !== n2; ++o3) {
            let n3 = t2[e24 + o3];
            if (n3 !== t2[r4 + o3] || n3 !== t2[a3 + o3]) {
              i3 = true;
              break;
            }
          }
        }
      }
      if (i3) {
        if (o2 !== a2) {
          e23[a2] = e23[o2];
          let r4 = o2 * n2, i4 = a2 * n2;
          for (let e24 = 0; e24 !== n2; ++e24) t2[i4 + e24] = t2[r4 + e24];
        }
        ++a2;
      }
    }
    if (i2 > 0) {
      e23[a2] = e23[i2];
      for (let e24 = i2 * n2, r4 = a2 * n2, o2 = 0; o2 !== n2; ++o2) t2[r4 + o2] = t2[e24 + o2];
      ++a2;
    }
    return a2 === e23.length ? (this.times = e23, this.values = t2) : (this.times = e23.slice(0, a2), this.values = t2.slice(0, a2 * n2)), this;
  }
  clone() {
    let e23 = this.times.slice(), t2 = this.values.slice(), n2 = new this.constructor(this.name, e23, t2);
    return n2.createInterpolant = this.createInterpolant, ra(this.settings) && (n2.settings = { inTangents: this.settings.inTangents.slice(), outTangents: this.settings.outTangents.slice() }), n2;
  }
};
function pa(e23, t2) {
  for (let n2 = 0, r3 = e23.length; n2 !== r3; n2 += 2) e23[n2] += t2;
}
function ma(e23, t2) {
  for (let n2 = 0, r3 = e23.length; n2 !== r3; n2 += 2) e23[n2] *= t2;
}
fa.prototype.ValueTypeName = ``, fa.prototype.TimeBufferType = Float32Array, fa.prototype.ValueBufferType = Float32Array, fa.prototype.DefaultInterpolation = C;
var ha = class extends fa {
  constructor(e23, t2, n2) {
    super(e23, t2, n2);
  }
};
ha.prototype.ValueTypeName = `bool`, ha.prototype.ValueBufferType = Array, ha.prototype.DefaultInterpolation = S, ha.prototype.InterpolantFactoryMethodLinear = void 0, ha.prototype.InterpolantFactoryMethodSmooth = void 0;
var ga = class extends fa {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3);
  }
};
ga.prototype.ValueTypeName = `color`;
var _a = class extends fa {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3);
  }
};
_a.prototype.ValueTypeName = `number`;
var va = class extends ia {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3);
  }
  interpolate_(e23, t2, n2, r3) {
    let i2 = this.resultBuffer, a2 = this.sampleValues, o2 = this.valueSize, s2 = (n2 - t2) / (r3 - t2), c2 = e23 * o2;
    for (let e24 = c2 + o2; c2 !== e24; c2 += 4) Re.slerpFlat(i2, 0, a2, c2 - o2, a2, c2, s2);
    return i2;
  }
}, ya = class extends fa {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3);
  }
  InterpolantFactoryMethodLinear(e23) {
    return new va(this.times, this.values, this.getValueSize(), e23);
  }
};
ya.prototype.ValueTypeName = `quaternion`, ya.prototype.InterpolantFactoryMethodSmooth = void 0;
var ba = class extends fa {
  constructor(e23, t2, n2) {
    super(e23, t2, n2);
  }
};
ba.prototype.ValueTypeName = `string`, ba.prototype.ValueBufferType = Array, ba.prototype.DefaultInterpolation = S, ba.prototype.InterpolantFactoryMethodLinear = void 0, ba.prototype.InterpolantFactoryMethodSmooth = void 0;
var xa = class extends fa {
  constructor(e23, t2, n2, r3) {
    super(e23, t2, n2, r3);
  }
};
xa.prototype.ValueTypeName = `vector`;
var Sa = { enabled: false, files: {}, add: function(e23, t2) {
  this.enabled !== false && (Ca(e23) || (this.files[e23] = t2));
}, get: function(e23) {
  if (this.enabled !== false && !Ca(e23)) return this.files[e23];
}, remove: function(e23) {
  delete this.files[e23];
}, clear: function() {
  this.files = {};
} };
function Ca(e23) {
  try {
    let t2 = e23.slice(e23.indexOf(`:`) + 1);
    return new URL(t2).protocol === `blob:`;
  } catch {
    return false;
  }
}
var wa = new class {
  constructor(e23, t2, n2) {
    let r3 = this, i2 = false, a2 = 0, o2 = 0, s2, c2 = [];
    this.onStart = void 0, this.onLoad = e23, this.onProgress = t2, this.onError = n2, this._abortController = null, this.itemStart = function(e24) {
      o2++, i2 === false && r3.onStart !== void 0 && r3.onStart(e24, a2, o2), i2 = true;
    }, this.itemEnd = function(e24) {
      a2++, r3.onProgress !== void 0 && r3.onProgress(e24, a2, o2), a2 === o2 && (i2 = false, r3.onLoad !== void 0 && r3.onLoad());
    }, this.itemError = function(e24) {
      r3.onError !== void 0 && r3.onError(e24);
    }, this.resolveURL = function(e24) {
      return e24 = e24.normalize(`NFC`), s2 ? s2(e24) : e24;
    }, this.setURLModifier = function(e24) {
      return s2 = e24, this;
    }, this.addHandler = function(e24, t3) {
      return c2.push(e24, t3), this;
    }, this.removeHandler = function(e24) {
      let t3 = c2.indexOf(e24);
      return t3 !== -1 && c2.splice(t3, 2), this;
    }, this.getHandler = function(e24) {
      for (let t3 = 0, n3 = c2.length; t3 < n3; t3 += 2) {
        let n4 = c2[t3], r4 = c2[t3 + 1];
        if (n4.global && (n4.lastIndex = 0), n4.test(e24)) return r4;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this._abortController = null, this;
    };
  }
  get abortController() {
    return this._abortController ||= new AbortController(), this._abortController;
  }
}(), Ta = class {
  constructor(e23) {
    this.manager = e23 === void 0 ? wa : e23, this.crossOrigin = `anonymous`, this.withCredentials = false, this.path = ``, this.resourcePath = ``, this.requestHeader = {}, this.priority = `auto`, this.cache = `default`, typeof __THREE_DEVTOOLS__ < `u` && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`, { detail: this }));
  }
  load() {
  }
  loadAsync(e23, t2) {
    let n2 = this;
    return new Promise(function(r3, i2) {
      n2.load(e23, r3, t2, i2);
    });
  }
  parse() {
  }
  setCrossOrigin(e23) {
    return this.crossOrigin = e23, this;
  }
  setWithCredentials(e23) {
    return this.withCredentials = e23, this;
  }
  setPath(e23) {
    return this.path = e23, this;
  }
  setResourcePath(e23) {
    return this.resourcePath = e23, this;
  }
  setRequestHeader(e23) {
    return this.requestHeader = e23, this;
  }
  setPriority(e23) {
    return this.priority = e23, this;
  }
  setCache(e23) {
    return this.cache = e23, this;
  }
  abort() {
    return this;
  }
};
Ta.DEFAULT_MATERIAL_NAME = `__DEFAULT`;
var Ea = /* @__PURE__ */ new WeakMap(), Da = class extends Ta {
  constructor(e23) {
    super(e23);
  }
  load(e23, t2, n2, r3) {
    this.path !== void 0 && (e23 = this.path + e23), e23 = this.manager.resolveURL(e23);
    let i2 = this, a2 = Sa.get(`image:${e23}`);
    if (a2 !== void 0) {
      if (a2.complete === true) i2.manager.itemStart(e23), setTimeout(function() {
        t2 && t2(a2), i2.manager.itemEnd(e23);
      }, 0);
      else {
        let e24 = Ea.get(a2);
        e24 === void 0 && (e24 = [], Ea.set(a2, e24)), e24.push({ onLoad: t2, onError: r3 });
      }
      return a2;
    }
    let o2 = ie(`img`);
    function s2() {
      l2(), t2 && t2(this);
      let n3 = Ea.get(this) || [];
      for (let e24 = 0; e24 < n3.length; e24++) {
        let t3 = n3[e24];
        t3.onLoad && t3.onLoad(this);
      }
      Ea.delete(this), i2.manager.itemEnd(e23);
    }
    function c2(t3) {
      l2(), r3 && r3(t3), Sa.remove(`image:${e23}`);
      let n3 = Ea.get(this) || [];
      for (let e24 = 0; e24 < n3.length; e24++) {
        let r4 = n3[e24];
        r4.onError && r4.onError(t3);
      }
      Ea.delete(this), i2.manager.itemError(e23), i2.manager.itemEnd(e23);
    }
    function l2() {
      o2.removeEventListener(`load`, s2, false), o2.removeEventListener(`error`, c2, false);
    }
    return o2.addEventListener(`load`, s2, false), o2.addEventListener(`error`, c2, false), e23.slice(0, 5) !== `data:` && this.crossOrigin !== void 0 && (o2.crossOrigin = this.crossOrigin), Sa.add(`image:${e23}`, o2), i2.manager.itemStart(e23), o2.fetchPriority = this.priority, o2.src = e23, o2;
  }
}, Oa = class extends Ta {
  constructor(e23) {
    super(e23);
  }
  load(e23, t2, n2, r3) {
    let i2 = new Qe(), a2 = new Da(this.manager);
    return a2.setPriority(this.priority), a2.setCache(this.cache), a2.setCrossOrigin(this.crossOrigin), a2.setPath(this.path), a2.load(e23, function(e24) {
      i2.image = e24, i2.needsUpdate = true, t2 !== void 0 && t2(i2);
    }, n2, r3), i2;
  }
}, ka = class extends At {
  static registerNode(e23) {
    this.prototype._lightNode = e23;
  }
  constructor(e23, t2 = 1) {
    super(), this.isLight = true, this.type = `Light`, this.color = new X(e23), this.intensity = t2;
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.color.copy(e23.color), this.intensity = e23.intensity, this;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.object.color = this.color.getHex(), t2.object.intensity = this.intensity, t2;
  }
}, Aa = class extends ka {
  constructor(e23, t2, n2) {
    super(e23, n2), this.isHemisphereLight = true, this.type = `HemisphereLight`, this.position.copy(At.DEFAULT_UP), this.updateMatrix(), this.groundColor = new X(t2);
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.groundColor.copy(e23.groundColor), this;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.object.groundColor = this.groundColor.getHex(), t2;
  }
}, ja = new Y(), Ma = new W(), Na = new W(), Pa = class {
  constructor(e23) {
    this.camera = e23, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new U(512, 512), this.mapType = o, this.map = null, this.mapPass = null, this.matrix = new Y(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Hr(), this._frameExtents = new U(1, 1), this._viewportCount = 1, this._viewports = [new $e(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getCamera() {
    return this.camera;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e23) {
    let t2 = this.camera;
    Ma.setFromMatrixPosition(e23.matrixWorld), t2.position.copy(Ma), Na.setFromMatrixPosition(e23.target.matrixWorld), t2.lookAt(Na), t2.updateMatrixWorld(), this._updateMatrix(t2, this.matrix, this._frustum);
  }
  _updateMatrix(e23, t2, n2, r3) {
    ja.multiplyMatrices(e23.projectionMatrix, e23.matrixWorldInverse), n2.setFromProjectionMatrix(ja, e23.coordinateSystem, e23.reversedDepth);
    let i2 = this._frameExtents, a2 = r3 ? r3.z / i2.x : 1, o2 = r3 ? r3.w / i2.y : 1, s2 = r3 ? r3.x / i2.x : 0, c2 = r3 ? r3.y / i2.y : 0;
    e23.coordinateSystem === 2001 || e23.reversedDepth ? t2.set(0.5 * a2, 0, 0, 0.5 * a2 + s2, 0, 0.5 * o2, 0, 0.5 * o2 + c2, 0, 0, 1, 0, 0, 0, 0, 1) : t2.set(0.5 * a2, 0, 0, 0.5 * a2 + s2, 0, 0.5 * o2, 0, 0.5 * o2 + c2, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t2.multiply(ja);
  }
  getViewport(e23) {
    return this._viewports[e23];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e23) {
    return this.camera = e23.camera.clone(), this.intensity = e23.intensity, this.bias = e23.bias, this.radius = e23.radius, this.autoUpdate = e23.autoUpdate, this.needsUpdate = e23.needsUpdate, this.normalBias = e23.normalBias, this.blurSamples = e23.blurSamples, this.mapSize.copy(e23.mapSize), this.mapType = e23.mapType, this.biasNode = e23.biasNode, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let e23 = {};
    return e23.intensity = this.intensity, e23.bias = this.bias, e23.normalBias = this.normalBias, e23.radius = this.radius, e23.blurSamples = this.blurSamples, e23.mapSize = this.mapSize.toArray(), e23.mapType = this.mapType, e23.camera = this.camera.toJSON(false).object, delete e23.camera.matrix, e23;
  }
}, Fa = new W(), Ia = new Re(), La = new W(), Ra = class extends At {
  constructor() {
    super(), this.isCamera = true, this.type = `Camera`, this.matrixWorldInverse = new Y(), this.projectionMatrix = new Y(), this.projectionMatrixInverse = new Y(), this.coordinateSystem = ne, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.matrixWorldInverse.copy(e23.matrixWorldInverse), this.projectionMatrix.copy(e23.projectionMatrix), this.projectionMatrixInverse.copy(e23.projectionMatrixInverse), this.coordinateSystem = e23.coordinateSystem, this;
  }
  getWorldDirection(e23) {
    return super.getWorldDirection(e23).negate();
  }
  updateMatrixWorld(e23) {
    super.updateMatrixWorld(e23), this.matrixWorld.decompose(Fa, Ia, La), La.x === 1 && La.y === 1 && La.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Fa, Ia, La.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e23, t2, n2 = false) {
    super.updateWorldMatrix(e23, t2, n2), this.matrixWorld.decompose(Fa, Ia, La), La.x === 1 && La.y === 1 && La.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Fa, Ia, La.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, za = new W(), Ba = new U(), Va = new U(), Ha = class extends Ra {
  constructor(e23 = 50, t2 = 1, n2 = 0.1, r3 = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = `PerspectiveCamera`, this.fov = e23, this.zoom = 1, this.near = n2, this.far = r3, this.focus = 10, this.aspect = t2, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.fov = e23.fov, this.zoom = e23.zoom, this.near = e23.near, this.far = e23.far, this.focus = e23.focus, this.aspect = e23.aspect, this.view = e23.view === null ? null : Object.assign({}, e23.view), this.filmGauge = e23.filmGauge, this.filmOffset = e23.filmOffset, this;
  }
  setFocalLength(e23) {
    let t2 = 0.5 * this.getFilmHeight() / e23;
    this.fov = he * 2 * Math.atan(t2), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e23 = Math.tan(me * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e23;
  }
  getEffectiveFOV() {
    return he * 2 * Math.atan(Math.tan(me * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e23, t2, n2) {
    za.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t2.set(za.x, za.y).multiplyScalar(-e23 / za.z), za.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n2.set(za.x, za.y).multiplyScalar(-e23 / za.z);
  }
  getViewSize(e23, t2) {
    return this.getViewBounds(e23, Ba, Va), t2.subVectors(Va, Ba);
  }
  setViewOffset(e23, t2, n2, r3, i2, a2) {
    this.aspect = e23 / t2, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e23, this.view.fullHeight = t2, this.view.offsetX = n2, this.view.offsetY = r3, this.view.width = i2, this.view.height = a2, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e23 = this.near, t2 = e23 * Math.tan(me * 0.5 * this.fov) / this.zoom, n2 = 2 * t2, r3 = this.aspect * n2, i2 = -0.5 * r3, a2 = this.view;
    if (this.view !== null && this.view.enabled) {
      let e24 = a2.fullWidth, o3 = a2.fullHeight;
      i2 += a2.offsetX * r3 / e24, t2 -= a2.offsetY * n2 / o3, r3 *= a2.width / e24, n2 *= a2.height / o3;
    }
    let o2 = this.filmOffset;
    o2 !== 0 && (i2 += e23 * o2 / this.getFilmWidth()), this.projectionMatrix.makePerspective(i2, i2 + r3, t2, t2 - n2, e23, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.object.fov = this.fov, t2.object.zoom = this.zoom, t2.object.near = this.near, t2.object.far = this.far, t2.object.focus = this.focus, t2.object.aspect = this.aspect, this.view !== null && (t2.object.view = Object.assign({}, this.view)), t2.object.filmGauge = this.filmGauge, t2.object.filmOffset = this.filmOffset, t2;
  }
}, Ua = class extends Pa {
  constructor() {
    super(new Ha(90, 1, 0.5, 500)), this.isPointLightShadow = true;
  }
}, Wa = class extends ka {
  constructor(e23, t2, n2 = 0, r3 = 2) {
    super(e23, t2), this.isPointLight = true, this.type = `PointLight`, this.distance = n2, this.decay = r3, this.shadow = new Ua();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e23) {
    this.intensity = e23 / (4 * Math.PI);
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.distance = e23.distance, this.decay = e23.decay, this.shadow = e23.shadow.clone(), this;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.object.distance = this.distance, t2.object.decay = this.decay, t2.object.shadow = this.shadow.toJSON(), t2;
  }
}, Ga = class extends Ra {
  constructor(e23 = -1, t2 = 1, n2 = 1, r3 = -1, i2 = 0.1, a2 = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = `OrthographicCamera`, this.zoom = 1, this.view = null, this.left = e23, this.right = t2, this.top = n2, this.bottom = r3, this.near = i2, this.far = a2, this.updateProjectionMatrix();
  }
  copy(e23, t2) {
    return super.copy(e23, t2), this.left = e23.left, this.right = e23.right, this.top = e23.top, this.bottom = e23.bottom, this.near = e23.near, this.far = e23.far, this.zoom = e23.zoom, this.view = e23.view === null ? null : Object.assign({}, e23.view), this;
  }
  setViewOffset(e23, t2, n2, r3, i2, a2) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e23, this.view.fullHeight = t2, this.view.offsetX = n2, this.view.offsetY = r3, this.view.width = i2, this.view.height = a2, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e23 = (this.right - this.left) / (2 * this.zoom), t2 = (this.top - this.bottom) / (2 * this.zoom), n2 = (this.right + this.left) / 2, r3 = (this.top + this.bottom) / 2, i2 = n2 - e23, a2 = n2 + e23, o2 = r3 + t2, s2 = r3 - t2;
    if (this.view !== null && this.view.enabled) {
      let e24 = (this.right - this.left) / this.view.fullWidth / this.zoom, t3 = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      i2 += e24 * this.view.offsetX, a2 = i2 + e24 * this.view.width, o2 -= t3 * this.view.offsetY, s2 = o2 - t3 * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(i2, a2, o2, s2, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.object.zoom = this.zoom, t2.object.left = this.left, t2.object.right = this.right, t2.object.top = this.top, t2.object.bottom = this.bottom, t2.object.near = this.near, t2.object.far = this.far, this.view !== null && (t2.object.view = Object.assign({}, this.view)), t2;
  }
}, Ka = class extends Pa {
  constructor() {
    super(new Ga(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, qa = class extends ka {
  constructor(e23, t2) {
    super(e23, t2), this.isDirectionalLight = true, this.type = `DirectionalLight`, this.position.copy(At.DEFAULT_UP), this.updateMatrix(), this.target = new At(), this.shadow = new Ka();
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e23) {
    return super.copy(e23), this.target = e23.target.clone(), this.shadow = e23.shadow.clone(), this;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.object.shadow = this.shadow.toJSON(), t2.object.target = this.target.uuid, t2;
  }
}, Ja = class extends Rn {
  constructor() {
    super(), this.isInstancedBufferGeometry = true, this.type = `InstancedBufferGeometry`, this.instanceCount = 1 / 0;
  }
  copy(e23) {
    return super.copy(e23), this.instanceCount = e23.instanceCount, this;
  }
  toJSON() {
    let e23 = super.toJSON();
    return e23.instanceCount = this.instanceCount, e23.isInstancedBufferGeometry = true, e23;
  }
}, Ya = -90, Xa = 1, Za = class extends At {
  constructor(e23, t2, n2) {
    super(), this.type = `CubeCamera`, this.renderTarget = n2, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let r3 = new Ha(Ya, Xa, e23, t2);
    r3.layers = this.layers, this.add(r3);
    let i2 = new Ha(Ya, Xa, e23, t2);
    i2.layers = this.layers, this.add(i2);
    let a2 = new Ha(Ya, Xa, e23, t2);
    a2.layers = this.layers, this.add(a2);
    let o2 = new Ha(Ya, Xa, e23, t2);
    o2.layers = this.layers, this.add(o2);
    let s2 = new Ha(Ya, Xa, e23, t2);
    s2.layers = this.layers, this.add(s2);
    let c2 = new Ha(Ya, Xa, e23, t2);
    c2.layers = this.layers, this.add(c2);
  }
  updateCoordinateSystem() {
    let e23 = this.coordinateSystem, t2 = this.children.concat(), [n2, r3, i2, a2, o2, s2] = t2;
    for (let e24 of t2) this.remove(e24);
    if (e23 === 2e3) n2.up.set(0, 1, 0), n2.lookAt(1, 0, 0), r3.up.set(0, 1, 0), r3.lookAt(-1, 0, 0), i2.up.set(0, 0, -1), i2.lookAt(0, 1, 0), a2.up.set(0, 0, 1), a2.lookAt(0, -1, 0), o2.up.set(0, 1, 0), o2.lookAt(0, 0, 1), s2.up.set(0, 1, 0), s2.lookAt(0, 0, -1);
    else if (e23 === 2001) n2.up.set(0, -1, 0), n2.lookAt(-1, 0, 0), r3.up.set(0, -1, 0), r3.lookAt(1, 0, 0), i2.up.set(0, 0, 1), i2.lookAt(0, 1, 0), a2.up.set(0, 0, -1), a2.lookAt(0, -1, 0), o2.up.set(0, -1, 0), o2.lookAt(0, 0, 1), s2.up.set(0, -1, 0), s2.lookAt(0, 0, -1);
    else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: ` + e23);
    for (let e24 of t2) this.add(e24), e24.updateMatrixWorld();
  }
  update(e23, t2) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n2, activeMipmapLevel: r3 } = this;
    this.coordinateSystem !== e23.coordinateSystem && (this.coordinateSystem = e23.coordinateSystem, this.updateCoordinateSystem());
    let [i2, a2, o2, s2, c2, l2] = this.children, u2 = e23.getRenderTarget(), d2 = e23.getActiveCubeFace(), f2 = e23.getActiveMipmapLevel(), p2 = e23.xr.enabled;
    e23.xr.enabled = false;
    let m2 = n2.texture.mipmapsAutoUpdate;
    n2.texture.mipmapsAutoUpdate = false;
    let h2 = false;
    h2 = e23.isWebGLRenderer === true ? e23.state.buffers.depth.getReversed() : e23.reversedDepthBuffer, e23.setRenderTarget(n2, 0, r3), h2 && e23.autoClear === false && e23.clearDepth(), e23.render(t2, i2), e23.setRenderTarget(n2, 1, r3), h2 && e23.autoClear === false && e23.clearDepth(), e23.render(t2, a2), e23.setRenderTarget(n2, 2, r3), h2 && e23.autoClear === false && e23.clearDepth(), e23.render(t2, o2), e23.setRenderTarget(n2, 3, r3), h2 && e23.autoClear === false && e23.clearDepth(), e23.render(t2, s2), e23.setRenderTarget(n2, 4, r3), h2 && e23.autoClear === false && e23.clearDepth(), e23.render(t2, c2), n2.texture.mipmapsAutoUpdate = m2, e23.setRenderTarget(n2, 5, r3), h2 && e23.autoClear === false && e23.clearDepth(), e23.render(t2, l2), e23.setRenderTarget(u2, d2, f2), e23.xr.enabled = p2, n2.texture.needsPMREMUpdate = true;
  }
}, Qa = class extends Ha {
  constructor(e23 = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e23, this.perCameraFrustumCulled = false;
  }
}, $a = `\\[\\]\\.:\\/`, eo = RegExp(`[\\[\\]\\.:\\/]`, `g`), to = `[^\\[\\]\\.:\\/]`, no = `[^` + $a.replace(`\\.`, ``) + `]`, ro = `((?:WC+[\\/:])*)`.replace(`WC`, to), io = `(WCOD+)?`.replace(`WCOD`, no), ao = `(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`, to), oo = `\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`, to), so = RegExp(`^` + ro + io + ao + oo + `$`), co = [`material`, `materials`, `bones`, `map`], lo = class {
  constructor(e23, t2, n2) {
    let r3 = n2 || uo.parseTrackName(t2);
    this._targetGroup = e23, this._bindings = e23.subscribe_(t2, r3);
  }
  getValue(e23, t2) {
    this.bind();
    let n2 = this._targetGroup.nCachedObjects_, r3 = this._bindings[n2];
    r3 !== void 0 && r3.getValue(e23, t2);
  }
  setValue(e23, t2) {
    let n2 = this._bindings;
    for (let r3 = this._targetGroup.nCachedObjects_, i2 = n2.length; r3 !== i2; ++r3) n2[r3].setValue(e23, t2);
  }
  bind() {
    let e23 = this._bindings;
    for (let t2 = this._targetGroup.nCachedObjects_, n2 = e23.length; t2 !== n2; ++t2) e23[t2].bind();
  }
  unbind() {
    let e23 = this._bindings;
    for (let t2 = this._targetGroup.nCachedObjects_, n2 = e23.length; t2 !== n2; ++t2) e23[t2].unbind();
  }
}, uo = class e20 {
  constructor(t2, n2, r3) {
    this.path = n2, this.parsedPath = r3 || e20.parseTrackName(n2), this.node = e20.findNode(t2, this.parsedPath.nodeName), this.rootNode = t2, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(t2, n2, r3) {
    return t2 && t2.isAnimationObjectGroup ? new e20.Composite(t2, n2, r3) : new e20(t2, n2, r3);
  }
  static sanitizeNodeName(e23) {
    return e23.replace(/\s/g, `_`).replace(eo, ``);
  }
  static parseTrackName(e23) {
    let t2 = so.exec(e23);
    if (t2 === null) throw Error(`THREE.PropertyBinding: Cannot parse trackName: ` + e23);
    let n2 = { nodeName: t2[2], objectName: t2[3], objectIndex: t2[4], propertyName: t2[5], propertyIndex: t2[6] }, r3 = n2.nodeName && n2.nodeName.lastIndexOf(`.`);
    if (r3 !== void 0 && r3 !== -1) {
      let e24 = n2.nodeName.substring(r3 + 1);
      co.indexOf(e24) !== -1 && (n2.nodeName = n2.nodeName.substring(0, r3), n2.objectName = e24);
    }
    if (n2.propertyName === null || n2.propertyName.length === 0) throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: ` + e23);
    return n2;
  }
  static findNode(e23, t2) {
    if (t2 === void 0 || t2 === `` || t2 === `.` || t2 === -1 || t2 === e23.name || t2 === e23.uuid) return e23;
    if (e23.skeleton) {
      let n2 = e23.skeleton.getBoneByName(t2);
      if (n2 !== void 0) return n2;
    }
    if (e23.children) {
      let n2 = function(e24) {
        for (let r4 = 0; r4 < e24.length; r4++) {
          let i2 = e24[r4];
          if (i2.name === t2 || i2.uuid === t2) return i2;
          let a2 = n2(i2.children);
          if (a2) return a2;
        }
        return null;
      }, r3 = n2(e23.children);
      if (r3) return r3;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(e23, t2) {
    e23[t2] = this.targetObject[this.propertyName];
  }
  _getValue_array(e23, t2) {
    let n2 = this.resolvedProperty;
    for (let r3 = 0, i2 = n2.length; r3 !== i2; ++r3) e23[t2++] = n2[r3];
  }
  _getValue_arrayElement(e23, t2) {
    e23[t2] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e23, t2) {
    this.resolvedProperty.toArray(e23, t2);
  }
  _setValue_direct(e23, t2) {
    this.targetObject[this.propertyName] = e23[t2];
  }
  _setValue_direct_setNeedsUpdate(e23, t2) {
    this.targetObject[this.propertyName] = e23[t2], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e23, t2) {
    this.targetObject[this.propertyName] = e23[t2], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(e23, t2) {
    let n2 = this.resolvedProperty;
    for (let r3 = 0, i2 = n2.length; r3 !== i2; ++r3) n2[r3] = e23[t2++];
  }
  _setValue_array_setNeedsUpdate(e23, t2) {
    let n2 = this.resolvedProperty;
    for (let r3 = 0, i2 = n2.length; r3 !== i2; ++r3) n2[r3] = e23[t2++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e23, t2) {
    let n2 = this.resolvedProperty;
    for (let r3 = 0, i2 = n2.length; r3 !== i2; ++r3) n2[r3] = e23[t2++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(e23, t2) {
    this.resolvedProperty[this.propertyIndex] = e23[t2];
  }
  _setValue_arrayElement_setNeedsUpdate(e23, t2) {
    this.resolvedProperty[this.propertyIndex] = e23[t2], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e23, t2) {
    this.resolvedProperty[this.propertyIndex] = e23[t2], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(e23, t2) {
    this.resolvedProperty.fromArray(e23, t2);
  }
  _setValue_fromArray_setNeedsUpdate(e23, t2) {
    this.resolvedProperty.fromArray(e23, t2), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e23, t2) {
    this.resolvedProperty.fromArray(e23, t2), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(e23, t2) {
    this.bind(), this.getValue(e23, t2);
  }
  _setValue_unbound(e23, t2) {
    this.bind(), this.setValue(e23, t2);
  }
  bind() {
    let t2 = this.node, n2 = this.parsedPath, r3 = n2.objectName, i2 = n2.propertyName, a2 = n2.propertyIndex;
    if (t2 || (t2 = e20.findNode(this.rootNode, n2.nodeName), this.node = t2), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t2) {
      R(`PropertyBinding: No target node found for track: ` + this.path + `.`);
      return;
    }
    if (r3) {
      let e23 = n2.objectIndex;
      switch (r3) {
        case `materials`:
          if (!t2.material) {
            z(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
            return;
          }
          if (!t2.material.materials) {
            z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`, this);
            return;
          }
          t2 = t2.material.materials;
          break;
        case `bones`:
          if (!t2.skeleton) {
            z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`, this);
            return;
          }
          t2 = t2.skeleton.bones;
          for (let n3 = 0; n3 < t2.length; n3++) if (t2[n3].name === e23) {
            e23 = n3;
            break;
          }
          break;
        case `map`:
          if (`map` in t2) {
            t2 = t2.map;
            break;
          }
          if (!t2.material) {
            z(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
            return;
          }
          if (!t2.material.map) {
            z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`, this);
            return;
          }
          t2 = t2.material.map;
          break;
        default:
          if (t2[r3] === void 0) {
            z(`PropertyBinding: Can not bind to objectName of node undefined.`, this);
            return;
          }
          t2 = t2[r3];
      }
      if (e23 !== void 0) {
        if (t2[e23] === void 0) {
          z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`, this, t2);
          return;
        }
        t2 = t2[e23];
      }
    }
    let o2 = t2[i2];
    if (o2 === void 0) {
      z(`PropertyBinding: Trying to update property for track: ` + n2.nodeName + `.` + i2 + ` but it wasn't found.`, t2);
      return;
    }
    let s2 = this.Versioning.None;
    this.targetObject = t2, t2.isMaterial === true ? s2 = this.Versioning.NeedsUpdate : t2.isObject3D === true && (s2 = this.Versioning.MatrixWorldNeedsUpdate);
    let c2 = this.BindingType.Direct;
    if (a2 !== void 0) {
      if (i2 === `morphTargetInfluences`) {
        if (!t2.geometry) {
          z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`, this);
          return;
        }
        if (!t2.geometry.morphAttributes) {
          z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`, this);
          return;
        }
        t2.morphTargetDictionary[a2] !== void 0 && (a2 = t2.morphTargetDictionary[a2]);
      }
      c2 = this.BindingType.ArrayElement, this.resolvedProperty = o2, this.propertyIndex = a2;
    } else o2.fromArray !== void 0 && o2.toArray !== void 0 ? (c2 = this.BindingType.HasFromToArray, this.resolvedProperty = o2) : Array.isArray(o2) ? (c2 = this.BindingType.EntireArray, this.resolvedProperty = o2) : this.propertyName = i2;
    this.getValue = this.GetterByBindingType[c2], this.setValue = this.SetterByBindingTypeAndVersioning[c2][s2];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
uo.Composite = lo, uo.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }, uo.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }, uo.prototype.GetterByBindingType = [uo.prototype._getValue_direct, uo.prototype._getValue_array, uo.prototype._getValue_arrayElement, uo.prototype._getValue_toArray], uo.prototype.SetterByBindingTypeAndVersioning = [[uo.prototype._setValue_direct, uo.prototype._setValue_direct_setNeedsUpdate, uo.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [uo.prototype._setValue_array, uo.prototype._setValue_array_setNeedsUpdate, uo.prototype._setValue_array_setMatrixWorldNeedsUpdate], [uo.prototype._setValue_arrayElement, uo.prototype._setValue_arrayElement_setNeedsUpdate, uo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [uo.prototype._setValue_fromArray, uo.prototype._setValue_fromArray_setNeedsUpdate, uo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var fo = class e21 {
  constructor(e23) {
    this.value = e23;
  }
  clone() {
    return new e21(this.value.clone === void 0 ? this.value : this.value.clone());
  }
}, po = class extends zn {
  constructor(e23, t2, n2 = 1) {
    super(e23, t2), this.isInstancedInterleavedBuffer = true, this.meshPerAttribute = n2;
  }
  copy(e23) {
    return super.copy(e23), this.meshPerAttribute = e23.meshPerAttribute, this;
  }
  clone(e23) {
    let t2 = super.clone(e23);
    return t2.meshPerAttribute = this.meshPerAttribute, t2;
  }
  toJSON(e23) {
    let t2 = super.toJSON(e23);
    return t2.isInstancedInterleavedBuffer = true, t2.meshPerAttribute = this.meshPerAttribute, t2;
  }
};
(class {
  static {
    this.prototype.isMatrix2 = true;
  }
  constructor(e23, t2, n2, r3) {
    this.elements = [1, 0, 0, 1], e23 !== void 0 && this.set(e23, t2, n2, r3);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(e23, t2 = 0) {
    for (let n2 = 0; n2 < 4; n2++) this.elements[n2] = e23[n2 + t2];
    return this;
  }
  set(e23, t2, n2, r3) {
    let i2 = this.elements;
    return i2[0] = e23, i2[2] = t2, i2[1] = n2, i2[3] = r3, this;
  }
});
function mo(e23, t2, n2, r3) {
  let i2 = ho(r3);
  switch (n2) {
    case 1021:
      return e23 * t2;
    case _:
    case v:
      return e23 * t2 / i2.components * i2.byteLength;
    case y:
    case b:
      return e23 * t2 * 2 / i2.components * i2.byteLength;
    case 1022:
      return e23 * t2 * 3 / i2.components * i2.byteLength;
    case m:
    case x:
      return e23 * t2 * 4 / i2.components * i2.byteLength;
    case 33776:
    case 33777:
      return Math.floor((e23 + 3) / 4) * Math.floor((t2 + 3) / 4) * 8;
    case 33778:
    case 33779:
      return Math.floor((e23 + 3) / 4) * Math.floor((t2 + 3) / 4) * 16;
    case 35841:
    case 35843:
      return Math.max(e23, 16) * Math.max(t2, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(e23, 8) * Math.max(t2, 8) / 2;
    case 36196:
    case 37492:
    case 37488:
    case 37489:
      return Math.floor((e23 + 3) / 4) * Math.floor((t2 + 3) / 4) * 8;
    case 37496:
    case 37490:
    case 37491:
    case 37808:
      return Math.floor((e23 + 3) / 4) * Math.floor((t2 + 3) / 4) * 16;
    case 37809:
      return Math.floor((e23 + 4) / 5) * Math.floor((t2 + 3) / 4) * 16;
    case 37810:
      return Math.floor((e23 + 4) / 5) * Math.floor((t2 + 4) / 5) * 16;
    case 37811:
      return Math.floor((e23 + 5) / 6) * Math.floor((t2 + 4) / 5) * 16;
    case 37812:
      return Math.floor((e23 + 5) / 6) * Math.floor((t2 + 5) / 6) * 16;
    case 37813:
      return Math.floor((e23 + 7) / 8) * Math.floor((t2 + 4) / 5) * 16;
    case 37814:
      return Math.floor((e23 + 7) / 8) * Math.floor((t2 + 5) / 6) * 16;
    case 37815:
      return Math.floor((e23 + 7) / 8) * Math.floor((t2 + 7) / 8) * 16;
    case 37816:
      return Math.floor((e23 + 9) / 10) * Math.floor((t2 + 4) / 5) * 16;
    case 37817:
      return Math.floor((e23 + 9) / 10) * Math.floor((t2 + 5) / 6) * 16;
    case 37818:
      return Math.floor((e23 + 9) / 10) * Math.floor((t2 + 7) / 8) * 16;
    case 37819:
      return Math.floor((e23 + 9) / 10) * Math.floor((t2 + 9) / 10) * 16;
    case 37820:
      return Math.floor((e23 + 11) / 12) * Math.floor((t2 + 9) / 10) * 16;
    case 37821:
      return Math.floor((e23 + 11) / 12) * Math.floor((t2 + 11) / 12) * 16;
    case 36492:
    case 36494:
    case 36495:
      return Math.ceil(e23 / 4) * Math.ceil(t2 / 4) * 16;
    case 36283:
    case 36284:
      return Math.ceil(e23 / 4) * Math.ceil(t2 / 4) * 8;
    case 36285:
    case 36286:
      return Math.ceil(e23 / 4) * Math.ceil(t2 / 4) * 16;
  }
  throw Error(`Unable to determine texture byte length for ${n2} format.`);
}
function ho(e23) {
  switch (e23) {
    case o:
    case 1010:
      return { byteLength: 1, components: 1 };
    case s:
    case 1011:
    case u:
      return { byteLength: 2, components: 1 };
    case d:
    case f:
      return { byteLength: 2, components: 4 };
    case c:
    case 1013:
    case l:
      return { byteLength: 4, components: 1 };
    case 35902:
    case 35899:
      return { byteLength: 4, components: 3 };
  }
  throw Error(`THREE.TextureUtils: Unknown texture type ${e23}.`);
}
typeof __THREE_DEVTOOLS__ < `u` && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`, { detail: { revision: `187` } })), typeof window < `u` && (window.__THREE__ ? R(`WARNING: Multiple instances of Three.js being imported.`) : window.__THREE__ = `187`);
function go() {
  let e23 = null, t2 = false, n2 = null, r3 = null;
  function i2(t3, a2) {
    r3 = e23.requestAnimationFrame(i2), n2(t3, a2);
  }
  return { start: function() {
    t2 !== true && n2 !== null && e23 !== null && (r3 = e23.requestAnimationFrame(i2), t2 = true);
  }, stop: function() {
    e23 !== null && e23.cancelAnimationFrame(r3), t2 = false;
  }, setAnimationLoop: function(e24) {
    n2 = e24;
  }, setContext: function(t3) {
    e23 = t3;
  } };
}
function _o(e23) {
  let t2 = /* @__PURE__ */ new WeakMap();
  function n2(t3, n3) {
    let r4 = t3.array, i3 = t3.usage, a3 = r4.byteLength, o3 = e23.createBuffer();
    e23.bindBuffer(n3, o3), e23.bufferData(n3, r4, i3), t3.onUploadCallback();
    let s2;
    if (r4 instanceof Float32Array) s2 = e23.FLOAT;
    else if (typeof Float16Array < `u` && r4 instanceof Float16Array) s2 = e23.HALF_FLOAT;
    else if (r4 instanceof Uint16Array) s2 = t3.isFloat16BufferAttribute ? e23.HALF_FLOAT : e23.UNSIGNED_SHORT;
    else if (r4 instanceof Int16Array) s2 = e23.SHORT;
    else if (r4 instanceof Uint32Array) s2 = e23.UNSIGNED_INT;
    else if (r4 instanceof Int32Array) s2 = e23.INT;
    else if (r4 instanceof Int8Array) s2 = e23.BYTE;
    else if (r4 instanceof Uint8Array) s2 = e23.UNSIGNED_BYTE;
    else if (r4 instanceof Uint8ClampedArray) s2 = e23.UNSIGNED_BYTE;
    else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: ` + r4);
    return { buffer: o3, type: s2, bytesPerElement: r4.BYTES_PER_ELEMENT, version: t3.version, size: a3 };
  }
  function r3(t3, n3, r4) {
    let i3 = n3.array, a3 = n3.updateRanges;
    if (e23.bindBuffer(r4, t3), a3.length === 0) e23.bufferSubData(r4, 0, i3);
    else {
      a3.sort((e24, t5) => e24.start - t5.start);
      let t4 = 0;
      for (let e24 = 1; e24 < a3.length; e24++) {
        let n4 = a3[t4], r5 = a3[e24];
        r5.start <= n4.start + n4.count + 1 ? n4.count = Math.max(n4.count, r5.start + r5.count - n4.start) : (++t4, a3[t4] = r5);
      }
      a3.length = t4 + 1;
      for (let t5 = 0, n4 = a3.length; t5 < n4; t5++) {
        let n5 = a3[t5];
        e23.bufferSubData(r4, n5.start * i3.BYTES_PER_ELEMENT, i3, n5.start, n5.count);
      }
      n3.clearUpdateRanges();
    }
    n3.onUploadCallback();
  }
  function i2(e24) {
    return e24.isInterleavedBufferAttribute && (e24 = e24.data), t2.get(e24);
  }
  function a2(n3) {
    n3.isInterleavedBufferAttribute && (n3 = n3.data);
    let r4 = t2.get(n3);
    r4 && (e23.deleteBuffer(r4.buffer), t2.delete(n3));
  }
  function o2(e24, i3) {
    if (e24.isInterleavedBufferAttribute && (e24 = e24.data), e24.isGLBufferAttribute) {
      let n3 = t2.get(e24);
      (!n3 || n3.version < e24.version) && t2.set(e24, { buffer: e24.buffer, type: e24.type, bytesPerElement: e24.elementSize, version: e24.version });
      return;
    }
    let a3 = t2.get(e24);
    if (a3 === void 0) t2.set(e24, n2(e24, i3));
    else if (a3.version < e24.version) {
      if (a3.size !== e24.array.byteLength) throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);
      r3(a3.buffer, e24, i3), a3.version = e24.version;
    }
  }
  return { get: i2, remove: a2, update: o2 };
}
var Q = { alphahash_fragment: `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, alphahash_pars_fragment: `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, alphamap_fragment: `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, alphamap_pars_fragment: `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, alphatest_fragment: `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, alphatest_pars_fragment: `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, aomap_fragment: `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, aomap_pars_fragment: `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, batching_pars_vertex: `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, batching_vertex: `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, begin_vertex: `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, beginnormal_vertex: `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, bsdfs: `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, iridescence_fragment: `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, bumpmap_pars_fragment: `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, clipping_planes_fragment: `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, clipping_planes_pars_fragment: `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, clipping_planes_pars_vertex: `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, clipping_planes_vertex: `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, color_fragment: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, color_pars_fragment: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, color_pars_vertex: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, color_vertex: `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, common: `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, defaultnormal_vertex: `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, displacementmap_pars_vertex: `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, displacementmap_vertex: `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, emissivemap_fragment: `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, emissivemap_pars_fragment: `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, colorspace_fragment: `gl_FragColor = linearToOutputTexel( gl_FragColor );`, colorspace_pars_fragment: `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, envmap_fragment: `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, envmap_common_pars_fragment: `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`, envmap_pars_fragment: `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, envmap_pars_vertex: `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, envmap_physical_pars_fragment: `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`, envmap_vertex: `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, fog_vertex: `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, fog_pars_vertex: `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, fog_fragment: `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, fog_pars_fragment: `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, gradientmap_pars_fragment: `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, lightmap_pars_fragment: `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, lights_lambert_fragment: `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, lights_lambert_pars_fragment: `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, lights_pars_begin: `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`, lights_toon_fragment: `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, lights_toon_pars_fragment: `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, lights_phong_fragment: `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, lights_phong_pars_fragment: `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, lights_physical_fragment: `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, lights_physical_pars_fragment: `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, lights_fragment_begin: `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, lights_fragment_maps: `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, lights_fragment_end: `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, lightprobes_pars_fragment: `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, logdepthbuf_fragment: `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, logdepthbuf_pars_fragment: `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, logdepthbuf_pars_vertex: `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, logdepthbuf_vertex: `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, map_fragment: `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, map_pars_fragment: `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, map_particle_fragment: `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, map_particle_pars_fragment: `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, metalnessmap_fragment: `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, metalnessmap_pars_fragment: `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, morphinstance_vertex: `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, morphcolor_vertex: `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, morphnormal_vertex: `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, morphtarget_pars_vertex: `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, morphtarget_vertex: `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, normal_fragment_begin: `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, normal_fragment_maps: `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, normal_pars_fragment: `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, normal_pars_vertex: `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, normal_vertex: `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, normalmap_pars_fragment: `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, clearcoat_normal_fragment_begin: `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, clearcoat_normal_fragment_maps: `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, clearcoat_pars_fragment: `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, iridescence_pars_fragment: `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, opaque_fragment: `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, packing: `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, premultiplied_alpha_fragment: `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, project_vertex: `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, dithering_fragment: `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, dithering_pars_fragment: `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, roughnessmap_fragment: `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, roughnessmap_pars_fragment: `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, shadowmap_pars_fragment: `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, shadowmap_pars_vertex: `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, shadowmap_vertex: `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, shadowmask_pars_fragment: `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, skinbase_vertex: `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, skinning_pars_vertex: `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, skinning_vertex: `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, skinnormal_vertex: `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, specularmap_fragment: `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, specularmap_pars_fragment: `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, tonemapping_fragment: `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, tonemapping_pars_fragment: `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, transmission_fragment: `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, transmission_pars_fragment: `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, uv_pars_fragment: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, uv_pars_vertex: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, uv_vertex: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, worldpos_vertex: `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, background_vert: `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, background_frag: `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, backgroundCube_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, backgroundCube_frag: `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, cube_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, cube_frag: `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, depth_vert: `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, depth_frag: `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, distance_vert: `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, distance_frag: `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, equirect_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, equirect_frag: `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, linedashed_vert: `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, linedashed_frag: `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, meshbasic_vert: `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, meshbasic_frag: `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, meshlambert_vert: `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, meshlambert_frag: `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, meshmatcap_vert: `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, meshmatcap_frag: `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, meshnormal_vert: `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, meshnormal_frag: `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, meshphong_vert: `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, meshphong_frag: `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, meshphysical_vert: `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, meshphysical_frag: `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, meshtoon_vert: `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, meshtoon_frag: `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, points_vert: `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, points_frag: `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, shadow_vert: `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, shadow_frag: `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, sprite_vert: `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, sprite_frag: `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}` }, $ = { common: { diffuse: { value: new X(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new q() }, alphaMap: { value: null }, alphaMapTransform: { value: new q() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new q() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new q() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new q() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new q() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new q() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new q() }, normalScale: { value: new U(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new q() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new q() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new q() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new q() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new X(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] } }, points: { diffuse: { value: new X(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new q() }, alphaTest: { value: 0 }, uvTransform: { value: new q() } }, sprite: { diffuse: { value: new X(16777215) }, opacity: { value: 1 }, center: { value: new U(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new q() }, alphaMap: { value: null }, alphaMapTransform: { value: new q() }, alphaTest: { value: 0 } } }, vo = { basic: { uniforms: Hi([$.common, $.specularmap, $.envmap, $.aomap, $.lightmap, $.fog]), vertexShader: Q.meshbasic_vert, fragmentShader: Q.meshbasic_frag }, lambert: { uniforms: Hi([$.common, $.specularmap, $.envmap, $.aomap, $.lightmap, $.emissivemap, $.bumpmap, $.normalmap, $.displacementmap, $.fog, $.lights, { emissive: { value: new X(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Q.meshlambert_vert, fragmentShader: Q.meshlambert_frag }, phong: { uniforms: Hi([$.common, $.specularmap, $.envmap, $.aomap, $.lightmap, $.emissivemap, $.bumpmap, $.normalmap, $.displacementmap, $.fog, $.lights, { emissive: { value: new X(0) }, specular: { value: new X(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Q.meshphong_vert, fragmentShader: Q.meshphong_frag }, standard: { uniforms: Hi([$.common, $.envmap, $.aomap, $.lightmap, $.emissivemap, $.bumpmap, $.normalmap, $.displacementmap, $.roughnessmap, $.metalnessmap, $.fog, $.lights, { emissive: { value: new X(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Q.meshphysical_vert, fragmentShader: Q.meshphysical_frag }, toon: { uniforms: Hi([$.common, $.aomap, $.lightmap, $.emissivemap, $.bumpmap, $.normalmap, $.displacementmap, $.gradientmap, $.fog, $.lights, { emissive: { value: new X(0) } }]), vertexShader: Q.meshtoon_vert, fragmentShader: Q.meshtoon_frag }, matcap: { uniforms: Hi([$.common, $.bumpmap, $.normalmap, $.displacementmap, $.fog, { matcap: { value: null } }]), vertexShader: Q.meshmatcap_vert, fragmentShader: Q.meshmatcap_frag }, points: { uniforms: Hi([$.points, $.fog]), vertexShader: Q.points_vert, fragmentShader: Q.points_frag }, dashed: { uniforms: Hi([$.common, $.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Q.linedashed_vert, fragmentShader: Q.linedashed_frag }, depth: { uniforms: Hi([$.common, $.displacementmap]), vertexShader: Q.depth_vert, fragmentShader: Q.depth_frag }, normal: { uniforms: Hi([$.common, $.bumpmap, $.normalmap, $.displacementmap, { opacity: { value: 1 } }]), vertexShader: Q.meshnormal_vert, fragmentShader: Q.meshnormal_frag }, sprite: { uniforms: Hi([$.sprite, $.fog]), vertexShader: Q.sprite_vert, fragmentShader: Q.sprite_frag }, background: { uniforms: { uvTransform: { value: new q() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Q.background_vert, fragmentShader: Q.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new q() } }, vertexShader: Q.backgroundCube_vert, fragmentShader: Q.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Q.cube_vert, fragmentShader: Q.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Q.equirect_vert, fragmentShader: Q.equirect_frag }, distance: { uniforms: Hi([$.common, $.displacementmap, { referencePosition: { value: new W() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Q.distance_vert, fragmentShader: Q.distance_frag }, shadow: { uniforms: Hi([$.lights, $.fog, { color: { value: new X(0) }, opacity: { value: 1 } }]), vertexShader: Q.shadow_vert, fragmentShader: Q.shadow_frag } };
vo.physical = { uniforms: Hi([vo.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new q() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new q() }, clearcoatNormalScale: { value: new U(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new q() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new q() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new q() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new q() }, sheen: { value: 0 }, sheenColor: { value: new X(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new q() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new q() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new q() }, transmissionSamplerSize: { value: new U() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new q() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new X(0) }, specularColor: { value: new X(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new q() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new q() }, anisotropyVector: { value: new U() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new q() } }]), vertexShader: Q.meshphysical_vert, fragmentShader: Q.meshphysical_frag };
var yo = { r: 0, b: 0, g: 0 }, bo = new Y(), xo = new q();
xo.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function So(e23, t2, n2, r3, i2, a2) {
  let o2 = new X(0), s2 = i2 === true ? 0 : 1, c2, l2, u2 = null, d2 = 0, f2 = null;
  function p2(e24) {
    let n3 = e24.isScene === true ? e24.background : null;
    if (n3 && n3.isTexture) {
      let r4 = e24.backgroundBlurriness > 0;
      n3 = t2.get(n3, r4);
    }
    return n3;
  }
  function m2(t3) {
    let r4 = false, i3 = p2(t3);
    i3 === null ? g2(o2, s2) : i3 && i3.isColor && (g2(i3, 1), r4 = true);
    let c3 = e23.xr.getEnvironmentBlendMode();
    c3 === `additive` ? n2.buffers.color.setClear(0, 0, 0, 1, a2) : c3 === `alpha-blend` && n2.buffers.color.setClear(0, 0, 0, 0, a2), (e23.autoClear || r4) && (n2.buffers.depth.setTest(true), n2.buffers.depth.setMask(true), n2.buffers.color.setMask(true), e23.clear(e23.autoClearColor, e23.autoClearDepth, e23.autoClearStencil));
  }
  function h2(t3, n3) {
    let i3 = p2(n3);
    i3 && i3.isCubeTexture ? (l2 === void 0 && (l2 = new fr(new ri(1, 1, 1), new Yi({ name: `BackgroundCubeMaterial`, uniforms: Vi(vo.backgroundCube.uniforms), vertexShader: vo.backgroundCube.vertexShader, fragmentShader: vo.backgroundCube.fragmentShader, side: 1, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), l2.geometry.deleteAttribute(`normal`), l2.geometry.deleteAttribute(`uv`), l2.onBeforeRender = function(e24, t4, n4) {
      this.matrixWorld.copyPosition(n4.matrixWorld);
    }, Object.defineProperty(l2.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), r3.update(l2)), l2.material.uniforms.envMap.value = i3, l2.material.uniforms.backgroundBlurriness.value = n3.backgroundBlurriness, l2.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, l2.material.uniforms.backgroundRotation.value.setFromMatrix4(bo.makeRotationFromEuler(n3.backgroundRotation)).transpose(), i3.isRenderTargetTexture === false && l2.material.uniforms.backgroundRotation.value.premultiply(xo), l2.material.toneMapped = J.getTransfer(i3.colorSpace) !== N, (u2 !== i3 || d2 !== i3.version || f2 !== e23.toneMapping) && (l2.material.needsUpdate = true, u2 = i3, d2 = i3.version, f2 = e23.toneMapping), l2.layers.enableAll(), t3.unshift(l2, l2.geometry, l2.material, 0, 0, null)) : i3 && i3.isTexture && (c2 === void 0 && (c2 = new fr(new Ii(2, 2), new Yi({ name: `BackgroundMaterial`, uniforms: Vi(vo.background.uniforms), vertexShader: vo.background.vertexShader, fragmentShader: vo.background.fragmentShader, side: 0, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c2.geometry.deleteAttribute(`normal`), Object.defineProperty(c2.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), r3.update(c2)), c2.material.uniforms.t2D.value = i3, c2.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, c2.material.toneMapped = J.getTransfer(i3.colorSpace) !== N, i3.matrixAutoUpdate === true && i3.updateMatrix(), c2.material.uniforms.uvTransform.value.copy(i3.matrix), (u2 !== i3 || d2 !== i3.version || f2 !== e23.toneMapping) && (c2.material.needsUpdate = true, u2 = i3, d2 = i3.version, f2 = e23.toneMapping), c2.layers.enableAll(), t3.unshift(c2, c2.geometry, c2.material, 0, 0, null));
  }
  function g2(t3, r4) {
    t3.getRGB(yo, Gi(e23)), n2.buffers.color.setClear(yo.r, yo.g, yo.b, r4, a2);
  }
  function _2() {
    l2 !== void 0 && (l2.geometry.dispose(), l2.material.dispose(), l2 = void 0), c2 !== void 0 && (c2.geometry.dispose(), c2.material.dispose(), c2 = void 0);
  }
  return { getClearColor: function() {
    return o2;
  }, setClearColor: function(e24, t3 = 1) {
    o2.set(e24), s2 = t3, g2(o2, s2);
  }, getClearAlpha: function() {
    return s2;
  }, setClearAlpha: function(e24) {
    s2 = e24, g2(o2, s2);
  }, render: m2, addToRenderList: h2, dispose: _2 };
}
function Co(e23, t2) {
  let n2 = e23.getParameter(e23.MAX_VERTEX_ATTRIBS), r3 = {}, i2 = f2(null), a2 = i2, o2 = false;
  function s2(n3, r4, i3, s3, c3) {
    let u3 = false, f3 = d2(n3, s3, i3, r4);
    a2 !== f3 && (a2 = f3, l2(a2.object)), u3 = p2(n3, s3, i3, c3), u3 && m2(n3, s3, i3, c3), c3 !== null && t2.update(c3, e23.ELEMENT_ARRAY_BUFFER), (u3 || o2) && (o2 = false, b2(n3, r4, i3, s3), c3 !== null && e23.bindBuffer(e23.ELEMENT_ARRAY_BUFFER, t2.get(c3).buffer));
  }
  function c2() {
    return e23.createVertexArray();
  }
  function l2(t3) {
    return e23.bindVertexArray(t3);
  }
  function u2(t3) {
    return e23.deleteVertexArray(t3);
  }
  function d2(e24, t3, n3, i3) {
    let a3 = i3.wireframe === true, o3 = r3[t3.id];
    o3 === void 0 && (o3 = {}, r3[t3.id] = o3);
    let s3 = e24.isInstancedMesh === true ? e24.id : 0, l3 = o3[s3];
    l3 === void 0 && (l3 = {}, o3[s3] = l3);
    let u3 = l3[n3.id];
    u3 === void 0 && (u3 = {}, l3[n3.id] = u3);
    let d3 = u3[a3];
    return d3 === void 0 && (d3 = f2(c2()), u3[a3] = d3), d3;
  }
  function f2(e24) {
    let t3 = [], r4 = [], i3 = [];
    for (let e25 = 0; e25 < n2; e25++) t3[e25] = 0, r4[e25] = 0, i3[e25] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: t3, enabledAttributes: r4, attributeDivisors: i3, object: e24, attributes: {}, index: null };
  }
  function p2(e24, t3, n3, r4) {
    let i3 = a2.attributes, o3 = t3.attributes, s3 = 0, c3 = n3.getAttributes();
    for (let t4 in c3) if (c3[t4].location >= 0) {
      let n4 = i3[t4], r5 = o3[t4];
      if (r5 === void 0 && (t4 === `instanceMatrix` && e24.instanceMatrix && (r5 = e24.instanceMatrix), t4 === `instanceColor` && e24.instanceColor && (r5 = e24.instanceColor)), n4 === void 0 || n4.attribute !== r5 || r5 && n4.data !== r5.data) return true;
      s3++;
    }
    return a2.attributesNum !== s3 || a2.index !== r4;
  }
  function m2(e24, t3, n3, r4) {
    let i3 = {}, o3 = t3.attributes, s3 = 0, c3 = n3.getAttributes();
    for (let t4 in c3) if (c3[t4].location >= 0) {
      let n4 = o3[t4];
      n4 === void 0 && (t4 === `instanceMatrix` && e24.instanceMatrix && (n4 = e24.instanceMatrix), t4 === `instanceColor` && e24.instanceColor && (n4 = e24.instanceColor));
      let r5 = {};
      r5.attribute = n4, n4 && n4.data && (r5.data = n4.data), i3[t4] = r5, s3++;
    }
    a2.attributes = i3, a2.attributesNum = s3, a2.index = r4;
  }
  function h2() {
    let e24 = a2.newAttributes;
    for (let t3 = 0, n3 = e24.length; t3 < n3; t3++) e24[t3] = 0;
  }
  function g2(e24) {
    _2(e24, 0);
  }
  function _2(t3, n3) {
    let r4 = a2.newAttributes, i3 = a2.enabledAttributes, o3 = a2.attributeDivisors;
    r4[t3] = 1, i3[t3] === 0 && (e23.enableVertexAttribArray(t3), i3[t3] = 1), o3[t3] !== n3 && (e23.vertexAttribDivisor(t3, n3), o3[t3] = n3);
  }
  function v2() {
    let t3 = a2.newAttributes, n3 = a2.enabledAttributes;
    for (let r4 = 0, i3 = n3.length; r4 < i3; r4++) n3[r4] !== t3[r4] && (e23.disableVertexAttribArray(r4), n3[r4] = 0);
  }
  function y2(t3, n3, r4, i3, a3, o3, s3) {
    s3 === true ? e23.vertexAttribIPointer(t3, n3, r4, a3, o3) : e23.vertexAttribPointer(t3, n3, r4, i3, a3, o3);
  }
  function b2(n3, r4, i3, a3) {
    h2();
    let o3 = a3.attributes, s3 = i3.getAttributes(), c3 = r4.defaultAttributeValues;
    for (let r5 in s3) {
      let i4 = s3[r5];
      if (i4.location >= 0) {
        let s4 = o3[r5];
        if (s4 === void 0 && (r5 === `instanceMatrix` && n3.instanceMatrix && (s4 = n3.instanceMatrix), r5 === `instanceColor` && n3.instanceColor && (s4 = n3.instanceColor)), s4 !== void 0) {
          let r6 = s4.normalized, o4 = s4.itemSize, c4 = t2.get(s4);
          if (c4 === void 0) continue;
          let l3 = c4.buffer, u3 = c4.type, d3 = c4.bytesPerElement, f3 = u3 === e23.INT || u3 === e23.UNSIGNED_INT || s4.gpuType === 1013;
          if (s4.isInterleavedBufferAttribute) {
            let t3 = s4.data, c5 = t3.isInterleavedBuffer === true ? t3.stride : t3.itemSize, p3 = s4.offset;
            if (t3.isInstancedInterleavedBuffer || t3.isInstancedBufferAttribute) {
              for (let e24 = 0; e24 < i4.locationSize; e24++) _2(i4.location + e24, t3.meshPerAttribute);
              n3.isInstancedMesh !== true && a3._maxInstanceCount === void 0 && (a3._maxInstanceCount = t3.meshPerAttribute * t3.count);
            } else for (let e24 = 0; e24 < i4.locationSize; e24++) g2(i4.location + e24);
            e23.bindBuffer(e23.ARRAY_BUFFER, l3);
            for (let e24 = 0; e24 < i4.locationSize; e24++) y2(i4.location + e24, o4 / i4.locationSize, u3, r6, c5 * d3, (p3 + o4 / i4.locationSize * e24) * d3, f3);
          } else {
            if (s4.isInstancedBufferAttribute) {
              for (let e24 = 0; e24 < i4.locationSize; e24++) _2(i4.location + e24, s4.meshPerAttribute);
              n3.isInstancedMesh !== true && a3._maxInstanceCount === void 0 && (a3._maxInstanceCount = s4.meshPerAttribute * s4.count);
            } else for (let e24 = 0; e24 < i4.locationSize; e24++) g2(i4.location + e24);
            e23.bindBuffer(e23.ARRAY_BUFFER, l3);
            for (let e24 = 0; e24 < i4.locationSize; e24++) y2(i4.location + e24, o4 / i4.locationSize, u3, r6, o4 * d3, o4 / i4.locationSize * e24 * d3, f3);
          }
        } else if (c3 !== void 0) {
          let t3 = c3[r5];
          if (t3 !== void 0) switch (t3.length) {
            case 2:
              e23.vertexAttrib2fv(i4.location, t3);
              break;
            case 3:
              e23.vertexAttrib3fv(i4.location, t3);
              break;
            case 4:
              e23.vertexAttrib4fv(i4.location, t3);
              break;
            default:
              e23.vertexAttrib1fv(i4.location, t3);
          }
        }
      }
    }
    v2();
  }
  function x2() {
    T2();
    for (let e24 in r3) {
      let t3 = r3[e24];
      for (let e25 in t3) {
        let n3 = t3[e25];
        for (let e26 in n3) {
          let t4 = n3[e26];
          for (let e27 in t4) u2(t4[e27].object), delete t4[e27];
          delete n3[e26];
        }
      }
      delete r3[e24];
    }
  }
  function S2(e24) {
    if (r3[e24.id] === void 0) return;
    let t3 = r3[e24.id];
    for (let e25 in t3) {
      let n3 = t3[e25];
      for (let e26 in n3) {
        let t4 = n3[e26];
        for (let e27 in t4) u2(t4[e27].object), delete t4[e27];
        delete n3[e26];
      }
    }
    delete r3[e24.id];
  }
  function C2(e24) {
    for (let t3 in r3) {
      let n3 = r3[t3];
      for (let t4 in n3) {
        let r4 = n3[t4];
        if (r4[e24.id] === void 0) continue;
        let i3 = r4[e24.id];
        for (let e25 in i3) u2(i3[e25].object), delete i3[e25];
        delete r4[e24.id];
      }
    }
  }
  function w2(e24) {
    for (let t3 in r3) {
      let n3 = r3[t3], i3 = e24.isInstancedMesh === true ? e24.id : 0, a3 = n3[i3];
      if (a3 !== void 0) {
        for (let e25 in a3) {
          let t4 = a3[e25];
          for (let e26 in t4) u2(t4[e26].object), delete t4[e26];
          delete a3[e25];
        }
        delete n3[i3], Object.keys(n3).length === 0 && delete r3[t3];
      }
    }
  }
  function T2() {
    E2(), o2 = true, a2 !== i2 && (a2 = i2, l2(a2.object));
  }
  function E2() {
    i2.geometry = null, i2.program = null, i2.wireframe = false;
  }
  return { setup: s2, reset: T2, resetDefaultState: E2, dispose: x2, releaseStatesOfGeometry: S2, releaseStatesOfObject: w2, releaseStatesOfProgram: C2, initAttributes: h2, enableAttribute: g2, disableUnusedAttributes: v2 };
}
function wo(e23, t2, n2) {
  let r3;
  this.setMode = function(e24) {
    r3 = e24;
  }, this.render = function(t3, i2) {
    e23.drawArrays(r3, t3, i2), n2.update(i2, r3, 1);
  }, this.renderInstances = function(t3, i2, a2) {
    a2 !== 0 && (e23.drawArraysInstanced(r3, t3, i2, a2), n2.update(i2, r3, a2));
  }, this.renderMultiDraw = function(e24, i2, a2) {
    if (a2 === 0) return;
    t2.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r3, e24, 0, i2, 0, a2);
    let o2 = 0;
    for (let e25 = 0; e25 < a2; e25++) o2 += i2[e25];
    n2.update(o2, r3, 1);
  };
}
function To(e23, t2, n2, r3) {
  let i2;
  function a2() {
    if (i2 !== void 0) return i2;
    if (t2.has(`EXT_texture_filter_anisotropic`) === true) {
      let n3 = t2.get(`EXT_texture_filter_anisotropic`);
      i2 = e23.getParameter(n3.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else i2 = 0;
    return i2;
  }
  function o2(t3) {
    return t3 === 1023 || r3.convert(t3) === e23.getParameter(e23.IMPLEMENTATION_COLOR_READ_FORMAT);
  }
  function s2(n3) {
    let i3 = n3 === 1016 && (t2.has(`EXT_color_buffer_half_float`) || t2.has(`EXT_color_buffer_float`));
    return !(n3 !== 1009 && n3 !== 1015 && !i3 && r3.convert(n3) !== e23.getParameter(e23.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function c2(t3) {
    if (t3 === `highp`) {
      if (e23.getShaderPrecisionFormat(e23.VERTEX_SHADER, e23.HIGH_FLOAT).precision > 0 && e23.getShaderPrecisionFormat(e23.FRAGMENT_SHADER, e23.HIGH_FLOAT).precision > 0) return `highp`;
      t3 = `mediump`;
    }
    return t3 === `mediump` && e23.getShaderPrecisionFormat(e23.VERTEX_SHADER, e23.MEDIUM_FLOAT).precision > 0 && e23.getShaderPrecisionFormat(e23.FRAGMENT_SHADER, e23.MEDIUM_FLOAT).precision > 0 ? `mediump` : `lowp`;
  }
  let l2 = n2.precision === void 0 ? `highp` : n2.precision, u2 = c2(l2);
  u2 !== l2 && (R(`WebGLRenderer:`, l2, `not supported, using`, u2, `instead.`), l2 = u2);
  let d2 = n2.reversedDepthBuffer === true && t2.has(`EXT_clip_control`), f2 = n2.logarithmicDepthBuffer === true && d2 === false;
  n2.reversedDepthBuffer === true && d2 === false && R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`), n2.logarithmicDepthBuffer === true && d2 === true && R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);
  let p2 = e23.getParameter(e23.MAX_TEXTURE_IMAGE_UNITS), m2 = e23.getParameter(e23.MAX_VERTEX_TEXTURE_IMAGE_UNITS), h2 = e23.getParameter(e23.MAX_TEXTURE_SIZE), g2 = e23.getParameter(e23.MAX_CUBE_MAP_TEXTURE_SIZE), _2 = e23.getParameter(e23.MAX_VERTEX_ATTRIBS), v2 = e23.getParameter(e23.MAX_VERTEX_UNIFORM_VECTORS), y2 = e23.getParameter(e23.MAX_VARYING_VECTORS), b2 = e23.getParameter(e23.MAX_FRAGMENT_UNIFORM_VECTORS), x2 = e23.getParameter(e23.MAX_SAMPLES), S2 = e23.getParameter(e23.SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: a2, getMaxPrecision: c2, textureFormatReadable: o2, textureTypeReadable: s2, precision: l2, logarithmicDepthBuffer: f2, reversedDepthBuffer: d2, maxTextures: p2, maxVertexTextures: m2, maxTextureSize: h2, maxCubemapSize: g2, maxAttributes: _2, maxVertexUniforms: v2, maxVaryings: y2, maxFragmentUniforms: b2, maxSamples: x2, samples: S2 };
}
function Eo(e23) {
  let t2 = this, n2 = null, r3 = 0, i2 = false, a2 = false, o2 = new Kn(), s2 = new q(), c2 = { value: null, needsUpdate: false };
  this.uniform = c2, this.numPlanes = 0, this.numIntersection = 0, this.init = function(e24, t3) {
    let n3 = e24.length !== 0 || t3 || r3 !== 0 || i2;
    return i2 = t3, r3 = e24.length, n3;
  }, this.beginShadows = function() {
    a2 = true, u2(null);
  }, this.endShadows = function() {
    a2 = false;
  }, this.setGlobalState = function(e24, t3) {
    n2 = u2(e24, t3, 0);
  }, this.setState = function(t3, o3, s3) {
    let d2 = t3.clippingPlanes, f2 = t3.clipIntersection, p2 = t3.clipShadows, m2 = e23.get(t3);
    if (!i2 || d2 === null || d2.length === 0 || a2 && !p2) a2 ? u2(null) : l2();
    else {
      let e24 = a2 ? 0 : r3, t4 = e24 * 4, i3 = m2.clippingState || null;
      c2.value = i3, i3 = u2(d2, o3, t4, s3);
      for (let e25 = 0; e25 !== t4; ++e25) i3[e25] = n2[e25];
      m2.clippingState = i3, this.numIntersection = f2 ? this.numPlanes : 0, this.numPlanes += e24;
    }
  };
  function l2() {
    c2.value !== n2 && (c2.value = n2, c2.needsUpdate = r3 > 0), t2.numPlanes = r3, t2.numIntersection = 0;
  }
  function u2(e24, n3, r4, i3) {
    let a3 = e24 === null ? 0 : e24.length, l3 = null;
    if (a3 !== 0) {
      if (l3 = c2.value, i3 !== true || l3 === null) {
        let t3 = r4 + a3 * 4, i4 = n3.matrixWorldInverse;
        s2.getNormalMatrix(i4), (l3 === null || l3.length < t3) && (l3 = new Float32Array(t3));
        for (let t4 = 0, n4 = r4; t4 !== a3; ++t4, n4 += 4) o2.copy(e24[t4]).applyMatrix4(i4, s2), o2.normal.toArray(l3, n4), l3[n4 + 3] = o2.constant;
      }
      c2.value = l3, c2.needsUpdate = true;
    }
    return t2.numPlanes = a3, t2.numIntersection = 0, l3;
  }
}
var Do = class extends tt {
  constructor(e23 = 1, t2 = {}) {
    super(e23, e23, t2), this.isWebGLCubeRenderTarget = true;
    let n2 = { width: e23, height: e23, depth: 1 }, r3 = [n2, n2, n2, n2, n2, n2];
    this.texture = new Qr(r3), this._setTextureOptions(t2), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e23, t2) {
    this.texture.type = t2.type, this.texture.colorSpace = t2.colorSpace, this.texture.generateMipmaps = t2.generateMipmaps, this.texture.minFilter = t2.minFilter, this.texture.magFilter = t2.magFilter;
    let n2 = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, r3 = new ri(5, 5, 5), a2 = new Yi({ name: `CubemapFromEquirect`, uniforms: Vi(n2.uniforms), vertexShader: n2.vertexShader, fragmentShader: n2.fragmentShader, side: 1, blending: 0 });
    a2.uniforms.tEquirect.value = t2;
    let o2 = new fr(r3, a2), s2 = t2.minFilter;
    return t2.minFilter === 1008 && (t2.minFilter = i), new Za(1, 10, this).update(e23, o2), t2.minFilter = s2, o2.geometry.dispose(), o2.material.dispose(), this;
  }
  clear(e23, t2 = true, n2 = true, r3 = true) {
    let i2 = e23.getRenderTarget();
    for (let i3 = 0; i3 < 6; i3++) e23.setRenderTarget(this, i3), e23.clear(t2, n2, r3);
    e23.setRenderTarget(i2);
  }
}, Oo = 256, ko = 3, Ao = 20, jo = 256, Mo = 16, No = 3, Po = new W(), Fo = new X(), Io = class e22 {
  constructor(e23) {
    this._renderer = e23, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new Za(1, 10, null), this._boxMesh = new fr(new ri(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(e23, t2 = 0, n2 = 0.1, r3 = 100, i2 = {}) {
    let { size: a2 = 256, position: o2 = Po } = i2, s2 = this._renderer;
    this._setSize(a2);
    let c2 = this._allocateTarget(), l2 = this._getSourceTarget(true);
    t2 > 0 && (l2.texture.mipmapsAutoUpdate = false);
    let u2 = s2.autoClear, d2 = s2.autoClearColor, f2 = s2.autoClearDepth, p2 = s2.autoClearStencil, m2 = e23.background;
    s2.autoClear = true, s2.autoClearColor = true, s2.autoClearDepth = true, s2.autoClearStencil = true, m2 === null && (e23.background = s2.getClearColor(Fo));
    let h2 = new Za(n2, r3, l2);
    return h2.position.copy(o2), h2.update(s2, e23), s2.autoClear = u2, s2.autoClearColor = d2, s2.autoClearDepth = f2, s2.autoClearStencil = p2, e23.background = m2, t2 > 0 && (l2.texture.mipmapsAutoUpdate = true, this._blur(c2, t2)), this._applyPMREM(c2), c2;
  }
  fromEquirectangular(e23, t2 = null) {
    return this._fromTexture(e23, t2);
  }
  fromCubemap(e23, t2 = null) {
    return this._fromTexture(e23, t2);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Uo(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Ho(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  static lodToRoughness(e23, t2) {
    return t2 > 0 ? 1 - Math.sqrt(1 - e23 / t2) : 0;
  }
  _setSize(e23) {
    this._cubeSize = Math.max(Oo, Ne(e23));
  }
  _fromTexture(e23, t2) {
    e23.mapping === 301 || e23.mapping === 302 ? this._setSize(e23.image.length === 0 ? Oo : e23.image[0].width || e23.image[0].image.width) : this._setSize(e23.image.width / 4);
    let n2 = t2 || this._allocateTarget();
    return this._textureToCubemap(e23), this._applyPMREM(n2), n2;
  }
  _allocateTarget() {
    let e23 = this._cubeSize, t2 = Lo(e23, false, false), n2 = Math.log2(e23) - ko;
    for (let r3 = 0; r3 <= n2; r3++) t2.texture.mipmaps.push({ width: e23 >> r3, height: e23 >> r3 });
    return t2.texture.name = `PMREM`, t2.texture.isPMREMTexture = true, t2;
  }
  _getSourceTarget(e23 = false) {
    let t2 = this._cubeSize, n2 = this._sourceTarget;
    return (n2 === null || n2.width !== t2 || e23 && n2.depthBuffer === false) && (n2 !== null && n2.dispose(), this._sourceTarget = Lo(t2, true, e23)), this._sourceTarget;
  }
  _compileMaterial(e23) {
    this._boxMesh.material = e23, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
  _renderCube(e23, t2, n2) {
    let r3 = this._boxMesh, i2 = this._cubeCamera;
    r3.material = n2, i2.renderTarget = e23, i2.activeMipmapLevel = t2;
    let a2 = e23.width >> t2;
    e23.viewport.set(0, 0, a2, a2), i2.update(this._renderer, r3), e23.viewport.set(0, 0, e23.width, e23.height);
  }
  _textureToCubemap(e23) {
    let t2;
    e23.mapping === 301 || e23.mapping === 302 ? (this._cubemapMaterial === null && (this._cubemapMaterial = Uo()), t2 = this._cubemapMaterial, t2.uniforms.flipEnvMap.value = e23.isRenderTargetTexture === false ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = Ho()), t2 = this._equirectMaterial), t2.uniforms.envMap.value = e23, this._renderCube(this._getSourceTarget(), 0, t2);
  }
  _applyPMREM(t2) {
    this._ggxMaterial === null && (this._ggxMaterial = zo(), this._integrationMaterial = Bo());
    let n2 = this._cubeSize, r3 = t2.texture.mipmaps.length - 1, i2 = this._ggxMaterial.uniforms;
    i2.envMap.value = this._sourceTarget.texture;
    let a2 = this._integrationMaterial.uniforms;
    a2.envMap.value = this._sourceTarget.texture, a2.sourceLod.value = Math.log2(n2 / Mo);
    for (let o2 = 0; o2 <= r3; o2++) {
      let s2 = e22.lodToRoughness(o2, r3);
      if (o2 > r3 - No) a2.roughness.value = s2, this._renderCube(t2, o2, this._integrationMaterial);
      else {
        let e23 = s2 > 0 ? Math.log2(n2) + 0.5 * Math.log2(6 / (jo * s2 ** 4)) + 0.5 : 0;
        i2.roughness.value = s2, i2.lodBias.value = e23, this._renderCube(t2, o2, this._ggxMaterial);
      }
    }
  }
  _blur(e23, t2) {
    this._blurMaterial === null && (this._blurMaterial = Vo());
    let n2 = this._blurMaterial, r3 = n2.uniforms, i2 = this._sourceTarget;
    r3.sigma.value = Math.min(t2, Math.PI) / Math.SQRT2, r3.envMap.value = i2.texture, this._renderCube(e23, 0, n2), r3.envMap.value = e23.texture, this._renderCube(i2, 0, n2);
  }
};
function Lo(e23, t2, n2) {
  return new Do(e23, { minFilter: a, generateMipmaps: t2, type: u, colorSpace: j, depthBuffer: n2 });
}
function Ro(e23, t2, n2) {
  return new Yi({ name: e23, uniforms: t2, vertexShader: Q.cube_vert, fragmentShader: n2, side: 1, blending: 0, depthTest: false, depthWrite: false });
}
function zo() {
  return Ro(`PMREMGGXConvolution`, { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${jo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Bo() {
  return Ro(`PMREMGGXIntegration`, { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Mo } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Vo() {
  return Ro(`PMREMSphericalGaussianBlur`, { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${Ao}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function Ho() {
  return Ro(`PMREMEquirectangularToCubemap`, { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function Uo() {
  return Ro(`PMREMCubemapToCubemap`, { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`);
}
function Wo(e23) {
  let t2 = /* @__PURE__ */ new WeakMap(), n2 = /* @__PURE__ */ new WeakMap(), r3 = null;
  function i2(e24, t3 = false) {
    return e24 == null ? null : t3 ? o2(e24) : a2(e24);
  }
  function a2(n3) {
    if (n3 && n3.isTexture) {
      let r4 = n3.mapping;
      if (r4 === 303 || r4 === 304) {
        if (t2.has(n3)) return s2(t2.get(n3).texture, n3.mapping);
        {
          let r5 = n3.image;
          if (r5 && r5.height > 0) {
            let i3 = new Do(r5.height);
            return i3.fromEquirectangularTexture(e23, n3), t2.set(n3, i3), n3.addEventListener(`dispose`, l2), s2(i3.texture, n3.mapping);
          }
          return null;
        }
      }
    }
    return n3;
  }
  function o2(t3) {
    if (t3 && t3.isTexture && t3.isPMREMTexture !== true) {
      let i3 = t3.mapping, a3 = i3 === 303 || i3 === 304, o3 = i3 === 301 || i3 === 302;
      if (a3 || o3) {
        let i4 = n2.get(t3), s3 = i4 === void 0 ? 0 : i4.texture.pmremVersion;
        if (t3.isRenderTargetTexture && t3.pmremVersion !== s3) return r3 === null && (r3 = new Io(e23)), i4 = a3 ? r3.fromEquirectangular(t3, i4) : r3.fromCubemap(t3, i4), i4.texture.pmremVersion = t3.pmremVersion, n2.set(t3, i4), i4.texture;
        if (i4 !== void 0) return i4.texture;
        {
          let s4 = t3.image;
          return a3 && s4 && s4.height > 0 || o3 && s4 && c2(s4) ? (r3 === null && (r3 = new Io(e23)), i4 = a3 ? r3.fromEquirectangular(t3) : r3.fromCubemap(t3), i4.texture.pmremVersion = t3.pmremVersion, n2.set(t3, i4), t3.addEventListener(`dispose`, u2), i4.texture) : null;
        }
      }
    }
    return t3;
  }
  function s2(e24, t3) {
    return t3 === 303 ? e24.mapping = 301 : t3 === 304 && (e24.mapping = 302), e24;
  }
  function c2(e24) {
    let t3 = 0;
    for (let n3 = 0; n3 < 6; n3++) e24[n3] !== void 0 && t3++;
    return t3 === 6;
  }
  function l2(e24) {
    let n3 = e24.target;
    n3.removeEventListener(`dispose`, l2);
    let r4 = t2.get(n3);
    r4 !== void 0 && (t2.delete(n3), r4.dispose());
  }
  function u2(e24) {
    let t3 = e24.target;
    t3.removeEventListener(`dispose`, u2);
    let r4 = n2.get(t3);
    r4 !== void 0 && (n2.delete(t3), r4.dispose());
  }
  function d2() {
    t2 = /* @__PURE__ */ new WeakMap(), n2 = /* @__PURE__ */ new WeakMap(), r3 !== null && (r3.dispose(), r3 = null);
  }
  return { get: i2, dispose: d2 };
}
function Go(e23) {
  let t2 = {};
  function n2(n3) {
    if (t2[n3] !== void 0) return t2[n3];
    let r3 = e23.getExtension(n3);
    return t2[n3] = r3, r3;
  }
  return { has: function(e24) {
    return n2(e24) !== null;
  }, init: function() {
    n2(`EXT_color_buffer_float`), n2(`WEBGL_clip_cull_distance`), n2(`OES_texture_float_linear`), n2(`EXT_color_buffer_half_float`), n2(`WEBGL_multisampled_render_to_texture`), n2(`WEBGL_render_shared_exponent`);
  }, get: function(e24) {
    let t3 = n2(e24);
    return t3 === null && le(`WebGLRenderer: ` + e24 + ` extension not supported.`), t3;
  } };
}
function Ko(e23, t2, n2, r3) {
  let i2 = {}, a2 = /* @__PURE__ */ new WeakMap(), o2 = new FinalizationRegistry((e24) => delete i2[e24]);
  function s2(e24) {
    c2(e24.target);
  }
  function c2(e24) {
    e24.index !== null && t2.remove(e24.index);
    for (let n3 in e24.attributes) t2.remove(e24.attributes[n3]);
    e24.removeEventListener(`dispose`, s2), delete i2[e24.id], o2.unregister(e24);
    let c3 = a2.get(e24);
    c3 && (t2.remove(c3), a2.delete(e24)), r3.releaseStatesOfGeometry(e24), e24.isInstancedBufferGeometry === true && delete e24._maxInstanceCount, n2.memory.geometries--;
  }
  function l2(e24, t3) {
    return i2[t3.id] === void 0 && (t3.addEventListener(`dispose`, s2), i2[t3.id] = new WeakRef(t3), o2.register(t3, t3.id, t3), n2.memory.geometries++), t3;
  }
  function u2(n3) {
    let r4 = n3.attributes;
    for (let n4 in r4) t2.update(r4[n4], e23.ARRAY_BUFFER);
  }
  function d2(e24) {
    let n3 = e24.index, r4 = e24.attributes.position, i3 = 0;
    if (r4 === void 0) return;
    let o3 = n3 === null ? r4.array.length / 3 - 1 : n3.array.length, s3 = new (r4.count >= 65535 ? En : Tn)(Math.ceil(o3 / 3) * 6, 1), c3 = s3.array;
    if (n3 !== null) {
      let e25 = n3.array;
      i3 = n3.version;
      for (let t3 = 0, n4 = 0; t3 < o3; t3 += 3) {
        let r5 = e25[t3 + 0], i4 = e25[t3 + 1], a3 = e25[t3 + 2];
        c3[n4++] = r5, c3[n4++] = i4, c3[n4++] = i4, c3[n4++] = a3, c3[n4++] = a3, c3[n4++] = r5;
      }
    } else {
      i3 = r4.version;
      for (let e25 = 0, t3 = 0; e25 < o3; e25 += 3) {
        let n4 = e25 + 0, r5 = e25 + 1, i4 = e25 + 2;
        c3[t3++] = n4, c3[t3++] = r5, c3[t3++] = r5, c3[t3++] = i4, c3[t3++] = i4, c3[t3++] = n4;
      }
    }
    s3.version = i3;
    let l3 = a2.get(e24);
    l3 && t2.remove(l3), a2.set(e24, s3);
  }
  function f2(e24) {
    let t3 = a2.get(e24);
    if (t3) {
      let n3 = e24.index;
      n3 !== null && t3.version < n3.version && d2(e24);
    } else d2(e24);
    return a2.get(e24);
  }
  function p2() {
    for (let e24 in i2) {
      let t3 = i2[e24].deref();
      t3 !== void 0 && c2(t3);
    }
  }
  return { get: l2, update: u2, getWireframeAttribute: f2, dispose: p2 };
}
function qo(e23, t2, n2) {
  let r3, i2, a2;
  this.setMode = function(e24) {
    r3 = e24;
  }, this.setIndex = function(e24) {
    i2 = e24.type, a2 = e24.bytesPerElement;
  }, this.render = function(t3, o2) {
    e23.drawElements(r3, o2, i2, t3 * a2), n2.update(o2, r3, 1);
  }, this.renderInstances = function(t3, o2, s2) {
    s2 !== 0 && (e23.drawElementsInstanced(r3, o2, i2, t3 * a2, s2), n2.update(o2, r3, s2));
  }, this.renderMultiDraw = function(e24, a3, o2) {
    if (o2 === 0) return;
    t2.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r3, a3, 0, i2, e24, 0, o2);
    let s2 = 0;
    for (let e25 = 0; e25 < o2; e25++) s2 += a3[e25];
    n2.update(s2, r3, 1);
  };
}
function Jo(e23) {
  let t2 = { geometries: 0, textures: 0 }, n2 = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function r3(t3, r4, i3) {
    switch (n2.calls++, r4) {
      case e23.TRIANGLES:
        n2.triangles += t3 / 3 * i3;
        break;
      case e23.LINES:
        n2.lines += t3 / 2 * i3;
        break;
      case e23.LINE_STRIP:
        n2.lines += i3 * (t3 - 1);
        break;
      case e23.LINE_LOOP:
        n2.lines += i3 * t3;
        break;
      case e23.POINTS:
        n2.points += i3 * t3;
        break;
      default:
        z(`WebGLInfo: Unknown draw mode:`, r4);
    }
  }
  function i2() {
    n2.calls = 0, n2.triangles = 0, n2.points = 0, n2.lines = 0;
  }
  return { memory: t2, render: n2, programs: null, autoReset: true, reset: i2, update: r3 };
}
function Yo(e23, t2, n2) {
  let r3 = /* @__PURE__ */ new WeakMap(), i2 = new $e();
  function a2(a3, o2, s2) {
    let c2 = a3.morphTargetInfluences, u2 = o2.morphAttributes.position || o2.morphAttributes.normal || o2.morphAttributes.color, d2 = u2 === void 0 ? 0 : u2.length, f2 = r3.get(o2);
    if (f2 === void 0 || f2.count !== d2) {
      let y2 = function() {
        _2.dispose(), r3.delete(o2), o2.removeEventListener(`dispose`, y2);
      };
      f2 !== void 0 && f2.texture.dispose();
      let e24 = o2.morphAttributes.position !== void 0, n3 = o2.morphAttributes.normal !== void 0, a4 = o2.morphAttributes.color !== void 0, s3 = o2.morphAttributes.position || [], c3 = o2.morphAttributes.normal || [], u3 = o2.morphAttributes.color || [], p2 = 0;
      e24 === true && (p2 = 1), n3 === true && (p2 = 2), a4 === true && (p2 = 3);
      let m2 = o2.attributes.position.count * p2, h2 = 1;
      m2 > t2.maxTextureSize && (h2 = Math.ceil(m2 / t2.maxTextureSize), m2 = t2.maxTextureSize);
      let g2 = new Float32Array(m2 * h2 * 4 * d2), _2 = new nt(g2, m2, h2, d2);
      _2.type = l, _2.needsUpdate = true;
      let v2 = p2 * 4;
      for (let t3 = 0; t3 < d2; t3++) {
        let r4 = s3[t3], o3 = c3[t3], l2 = u3[t3], d3 = m2 * h2 * 4 * t3;
        for (let t4 = 0; t4 < r4.count; t4++) {
          let s4 = t4 * v2;
          e24 === true && (i2.fromBufferAttribute(r4, t4), g2[d3 + s4 + 0] = i2.x, g2[d3 + s4 + 1] = i2.y, g2[d3 + s4 + 2] = i2.z, g2[d3 + s4 + 3] = 0), n3 === true && (i2.fromBufferAttribute(o3, t4), g2[d3 + s4 + 4] = i2.x, g2[d3 + s4 + 5] = i2.y, g2[d3 + s4 + 6] = i2.z, g2[d3 + s4 + 7] = 0), a4 === true && (i2.fromBufferAttribute(l2, t4), g2[d3 + s4 + 8] = i2.x, g2[d3 + s4 + 9] = i2.y, g2[d3 + s4 + 10] = i2.z, g2[d3 + s4 + 11] = l2.itemSize === 4 ? i2.w : 1);
        }
      }
      f2 = { count: d2, texture: _2, size: new U(m2, h2) }, r3.set(o2, f2);
      o2.addEventListener(`dispose`, y2);
    }
    if (a3.isInstancedMesh === true && a3.morphTexture !== null) s2.getUniforms().setValue(e23, `morphTexture`, a3.morphTexture, n2);
    else {
      let t3 = 0;
      for (let e24 = 0; e24 < c2.length; e24++) t3 += c2[e24];
      let n3 = o2.morphTargetsRelative ? 1 : 1 - t3;
      s2.getUniforms().setValue(e23, `morphTargetBaseInfluence`, n3), s2.getUniforms().setValue(e23, `morphTargetInfluences`, c2);
    }
    s2.getUniforms().setValue(e23, `morphTargetsTexture`, f2.texture, n2), s2.getUniforms().setValue(e23, `morphTargetsTextureSize`, f2.size);
  }
  return { update: a2 };
}
function Xo(e23, t2, n2, r3, i2) {
  let a2 = /* @__PURE__ */ new WeakMap();
  function o2(r4) {
    let o3 = i2.render.frame, s3 = r4.geometry, l2 = t2.get(r4, s3);
    if (a2.get(l2) !== o3 && (t2.update(l2), a2.set(l2, o3)), r4.isInstancedMesh && (r4.hasEventListener(`dispose`, c2) === false && r4.addEventListener(`dispose`, c2), a2.get(r4) !== o3 && (n2.update(r4.instanceMatrix, e23.ARRAY_BUFFER), r4.instanceColor !== null && n2.update(r4.instanceColor, e23.ARRAY_BUFFER), a2.set(r4, o3))), r4.isSkinnedMesh) {
      let e24 = r4.skeleton;
      a2.get(e24) !== o3 && (e24.update(), a2.set(e24, o3));
    }
    return l2;
  }
  function s2() {
    a2 = /* @__PURE__ */ new WeakMap();
  }
  function c2(e24) {
    let t3 = e24.target;
    t3.removeEventListener(`dispose`, c2), r3.releaseStatesOfObject(t3), n2.remove(t3.instanceMatrix), t3.instanceColor !== null && n2.remove(t3.instanceColor);
  }
  return { update: o2, dispose: s2 };
}
var Zo = { 1: `LINEAR_TONE_MAPPING`, 2: `REINHARD_TONE_MAPPING`, 3: `CINEON_TONE_MAPPING`, 4: `ACES_FILMIC_TONE_MAPPING`, 6: `AGX_TONE_MAPPING`, 7: `NEUTRAL_TONE_MAPPING`, 5: `CUSTOM_TONE_MAPPING` };
function Qo(e23, t2, n2, r3, i2, a2) {
  let o2 = new tt(t2, n2, { type: e23, depthBuffer: i2, stencilBuffer: a2, samples: r3 ? 4 : 0, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, resolveDepthBuffer: false, resolveStencilBuffer: false }), s2 = null, c2 = null, l2 = null, d2 = new Rn();
  d2.setAttribute(`position`, new Z([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), d2.setAttribute(`uv`, new Z([0, 2, 0, 0, 2, 0], 2));
  let f2 = new Xi({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), m2 = new fr(d2, f2), h2 = new Ga(-1, 1, 1, -1, 0, 1), _2 = null, v2 = null, y2 = false, b2, x2 = null, S2 = [], C2 = false;
  this.setSize = function(e24, t3) {
    o2.setSize(e24, t3), s2 !== null && s2.setSize(e24, t3), c2 !== null && c2.setSize(e24, t3);
    for (let n3 = 0; n3 < S2.length; n3++) {
      let r4 = S2[n3];
      r4.setSize && r4.setSize(e24, t3);
    }
  }, this.setEffects = function(e24) {
    S2 = e24, C2 = S2.length > 0 && S2[0].isRenderPass === true;
    let t3 = o2.width, n3 = o2.height;
    S2.length > 0 && s2 === null && (s2 = new tt(t3, n3, { type: u, depthBuffer: false, stencilBuffer: false }), c2 = new tt(t3, n3, { type: u, depthBuffer: false, stencilBuffer: false }));
    let r4 = i2 === true && S2.some((e25) => e25.needsDepthTexture === true);
    r4 !== (o2.depthTexture !== null) && (r4 === true && l2 === null && (l2 = new ei(t3, n3), a2 === true && (l2.format = g, l2.type = p)), o2.dispose(), o2.depthTexture = r4 ? l2 : null, o2.resolveDepthBuffer = r4, o2.storeMultisampledDepthBuffer = r4);
    for (let e25 = 0; e25 < S2.length; e25++) {
      let i3 = S2[e25];
      i3.setSize && i3.setSize(t3, n3), r4 && i3.needsDepthTexture === true && i3.setDepthTexture && i3.setDepthTexture(l2);
    }
  }, this.begin = function(e24, t3) {
    if (y2 || e24.toneMapping === 0 && S2.length === 0) return false;
    if (x2 = t3, t3 !== null) {
      let e25 = t3.width, n3 = t3.height;
      (o2.width !== e25 || o2.height !== n3) && this.setSize(e25, n3);
    }
    return C2 === false && e24.setRenderTarget(o2), b2 = e24.toneMapping, e24.toneMapping = 0, true;
  }, this.hasRenderPass = function() {
    return C2;
  }, this.end = function(e24, t3) {
    e24.toneMapping = b2, y2 = true;
    let n3 = o2, r4 = s2;
    for (let i3 = 0; i3 < S2.length; i3++) {
      let a3 = S2[i3];
      a3.enabled !== false && (a3.render(e24, r4, n3, t3), a3.needsSwap !== false && (n3 = r4, r4 = r4 === s2 ? c2 : s2));
    }
    if (_2 !== e24.outputColorSpace || v2 !== e24.toneMapping) {
      _2 = e24.outputColorSpace, v2 = e24.toneMapping, f2.defines = {}, J.getTransfer(_2) === `srgb` && (f2.defines.SRGB_TRANSFER = ``);
      let t4 = Zo[v2];
      t4 && (f2.defines[t4] = ``), f2.needsUpdate = true;
    }
    f2.uniforms.tDiffuse.value = n3.texture, e24.setRenderTarget(x2), e24.render(m2, h2), x2 = null, y2 = false;
  }, this.isCompositing = function() {
    return y2;
  }, this.dispose = function() {
    o2.dispose(), s2 !== null && s2.dispose(), c2 !== null && c2.dispose(), d2.dispose(), f2.dispose();
  };
}
var $o = new Qe(), es = new ei(1, 1), ts = new ti(1), ns = new nt(), rs = new rt(), is = new Qr(), as = [], os = [], ss = new Float32Array(16), cs = new Float32Array(9), ls = new Float32Array(4);
function us(e23, t2, n2) {
  let r3 = e23[0];
  if (r3 <= 0 || r3 > 0) return e23;
  let i2 = t2 * n2, a2 = as[i2];
  if (a2 === void 0 && (a2 = new Float32Array(i2), as[i2] = a2), t2 !== 0) {
    r3.toArray(a2, 0);
    for (let r4 = 1, i3 = 0; r4 !== t2; ++r4) i3 += n2, e23[r4].toArray(a2, i3);
  }
  return a2;
}
function ds(e23, t2) {
  if (e23.length !== t2.length) return false;
  for (let n2 = 0, r3 = e23.length; n2 < r3; n2++) if (e23[n2] !== t2[n2]) return false;
  return true;
}
function fs(e23, t2) {
  for (let n2 = 0, r3 = t2.length; n2 < r3; n2++) e23[n2] = t2[n2];
}
function ps(e23, t2) {
  let n2 = os[t2];
  n2 === void 0 && (n2 = new Int32Array(t2), os[t2] = n2);
  for (let r3 = 0; r3 !== t2; ++r3) n2[r3] = e23.allocateTextureUnit();
  return n2;
}
function ms(e23, t2) {
  let n2 = this.cache;
  n2[0] !== t2 && (e23.uniform1f(this.addr, t2), n2[0] = t2);
}
function hs(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y) && (e23.uniform2f(this.addr, t2.x, t2.y), n2[0] = t2.x, n2[1] = t2.y);
  else {
    if (ds(n2, t2)) return;
    e23.uniform2fv(this.addr, t2), fs(n2, t2);
  }
}
function gs(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y || n2[2] !== t2.z) && (e23.uniform3f(this.addr, t2.x, t2.y, t2.z), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z);
  else if (t2.r !== void 0) (n2[0] !== t2.r || n2[1] !== t2.g || n2[2] !== t2.b) && (e23.uniform3f(this.addr, t2.r, t2.g, t2.b), n2[0] = t2.r, n2[1] = t2.g, n2[2] = t2.b);
  else {
    if (ds(n2, t2)) return;
    e23.uniform3fv(this.addr, t2), fs(n2, t2);
  }
}
function _s(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y || n2[2] !== t2.z || n2[3] !== t2.w) && (e23.uniform4f(this.addr, t2.x, t2.y, t2.z, t2.w), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z, n2[3] = t2.w);
  else {
    if (ds(n2, t2)) return;
    e23.uniform4fv(this.addr, t2), fs(n2, t2);
  }
}
function vs(e23, t2) {
  let n2 = this.cache, r3 = t2.elements;
  if (r3 === void 0) {
    if (ds(n2, t2)) return;
    e23.uniformMatrix2fv(this.addr, false, t2), fs(n2, t2);
  } else {
    if (ds(n2, r3)) return;
    ls.set(r3), e23.uniformMatrix2fv(this.addr, false, ls), fs(n2, r3);
  }
}
function ys(e23, t2) {
  let n2 = this.cache, r3 = t2.elements;
  if (r3 === void 0) {
    if (ds(n2, t2)) return;
    e23.uniformMatrix3fv(this.addr, false, t2), fs(n2, t2);
  } else {
    if (ds(n2, r3)) return;
    cs.set(r3), e23.uniformMatrix3fv(this.addr, false, cs), fs(n2, r3);
  }
}
function bs(e23, t2) {
  let n2 = this.cache, r3 = t2.elements;
  if (r3 === void 0) {
    if (ds(n2, t2)) return;
    e23.uniformMatrix4fv(this.addr, false, t2), fs(n2, t2);
  } else {
    if (ds(n2, r3)) return;
    ss.set(r3), e23.uniformMatrix4fv(this.addr, false, ss), fs(n2, r3);
  }
}
function xs(e23, t2) {
  let n2 = this.cache;
  n2[0] !== t2 && (e23.uniform1i(this.addr, t2), n2[0] = t2);
}
function Ss(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y) && (e23.uniform2i(this.addr, t2.x, t2.y), n2[0] = t2.x, n2[1] = t2.y);
  else {
    if (ds(n2, t2)) return;
    e23.uniform2iv(this.addr, t2), fs(n2, t2);
  }
}
function Cs(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y || n2[2] !== t2.z) && (e23.uniform3i(this.addr, t2.x, t2.y, t2.z), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z);
  else {
    if (ds(n2, t2)) return;
    e23.uniform3iv(this.addr, t2), fs(n2, t2);
  }
}
function ws(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y || n2[2] !== t2.z || n2[3] !== t2.w) && (e23.uniform4i(this.addr, t2.x, t2.y, t2.z, t2.w), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z, n2[3] = t2.w);
  else {
    if (ds(n2, t2)) return;
    e23.uniform4iv(this.addr, t2), fs(n2, t2);
  }
}
function Ts(e23, t2) {
  let n2 = this.cache;
  n2[0] !== t2 && (e23.uniform1ui(this.addr, t2), n2[0] = t2);
}
function Es(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y) && (e23.uniform2ui(this.addr, t2.x, t2.y), n2[0] = t2.x, n2[1] = t2.y);
  else {
    if (ds(n2, t2)) return;
    e23.uniform2uiv(this.addr, t2), fs(n2, t2);
  }
}
function Ds(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y || n2[2] !== t2.z) && (e23.uniform3ui(this.addr, t2.x, t2.y, t2.z), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z);
  else {
    if (ds(n2, t2)) return;
    e23.uniform3uiv(this.addr, t2), fs(n2, t2);
  }
}
function Os(e23, t2) {
  let n2 = this.cache;
  if (t2.x !== void 0) (n2[0] !== t2.x || n2[1] !== t2.y || n2[2] !== t2.z || n2[3] !== t2.w) && (e23.uniform4ui(this.addr, t2.x, t2.y, t2.z, t2.w), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z, n2[3] = t2.w);
  else {
    if (ds(n2, t2)) return;
    e23.uniform4uiv(this.addr, t2), fs(n2, t2);
  }
}
function ks(e23) {
  return e23.version === 0 && (e23.compareFunction = 519, e23.needsUpdate = true), e23;
}
function As(e23, t2, n2) {
  let r3 = this.cache, i2 = n2.allocateTextureUnit();
  r3[0] !== i2 && (e23.uniform1i(this.addr, i2), r3[0] = i2);
  let a2;
  a2 = this.type === e23.SAMPLER_2D_SHADOW ? ks(es) : $o, n2.setTexture2D(t2 || a2, i2);
}
function js(e23, t2, n2) {
  let r3 = this.cache, i2 = n2.allocateTextureUnit();
  r3[0] !== i2 && (e23.uniform1i(this.addr, i2), r3[0] = i2), n2.setTexture3D(t2 || rs, i2);
}
function Ms(e23, t2, n2) {
  let r3 = this.cache, i2 = n2.allocateTextureUnit();
  r3[0] !== i2 && (e23.uniform1i(this.addr, i2), r3[0] = i2);
  let a2;
  a2 = this.type === e23.SAMPLER_CUBE_SHADOW ? ks(ts) : is, n2.setTextureCube(t2 || a2, i2);
}
function Ns(e23, t2, n2) {
  let r3 = this.cache, i2 = n2.allocateTextureUnit();
  r3[0] !== i2 && (e23.uniform1i(this.addr, i2), r3[0] = i2), n2.setTexture2DArray(t2 || ns, i2);
}
function Ps(e23) {
  switch (e23) {
    case 5126:
      return ms;
    case 35664:
      return hs;
    case 35665:
      return gs;
    case 35666:
      return _s;
    case 35674:
      return vs;
    case 35675:
      return ys;
    case 35676:
      return bs;
    case 5124:
    case 35670:
      return xs;
    case 35667:
    case 35671:
      return Ss;
    case 35668:
    case 35672:
      return Cs;
    case 35669:
    case 35673:
      return ws;
    case 5125:
      return Ts;
    case 36294:
      return Es;
    case 36295:
      return Ds;
    case 36296:
      return Os;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return As;
    case 35679:
    case 36299:
    case 36307:
      return js;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Ms;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Ns;
  }
}
function Fs(e23, t2) {
  e23.uniform1fv(this.addr, t2);
}
function Is(e23, t2) {
  let n2 = us(t2, this.size, 2);
  e23.uniform2fv(this.addr, n2);
}
function Ls(e23, t2) {
  let n2 = us(t2, this.size, 3);
  e23.uniform3fv(this.addr, n2);
}
function Rs(e23, t2) {
  let n2 = us(t2, this.size, 4);
  e23.uniform4fv(this.addr, n2);
}
function zs(e23, t2) {
  let n2 = us(t2, this.size, 4);
  e23.uniformMatrix2fv(this.addr, false, n2);
}
function Bs(e23, t2) {
  let n2 = us(t2, this.size, 9);
  e23.uniformMatrix3fv(this.addr, false, n2);
}
function Vs(e23, t2) {
  let n2 = us(t2, this.size, 16);
  e23.uniformMatrix4fv(this.addr, false, n2);
}
function Hs(e23, t2) {
  e23.uniform1iv(this.addr, t2);
}
function Us(e23, t2) {
  e23.uniform2iv(this.addr, t2);
}
function Ws(e23, t2) {
  e23.uniform3iv(this.addr, t2);
}
function Gs(e23, t2) {
  e23.uniform4iv(this.addr, t2);
}
function Ks(e23, t2) {
  e23.uniform1uiv(this.addr, t2);
}
function qs(e23, t2) {
  e23.uniform2uiv(this.addr, t2);
}
function Js(e23, t2) {
  e23.uniform3uiv(this.addr, t2);
}
function Ys(e23, t2) {
  e23.uniform4uiv(this.addr, t2);
}
function Xs(e23, t2, n2) {
  let r3 = this.cache, i2 = t2.length, a2 = ps(n2, i2);
  ds(r3, a2) || (e23.uniform1iv(this.addr, a2), fs(r3, a2));
  let o2;
  o2 = this.type === e23.SAMPLER_2D_SHADOW ? ks(es) : $o;
  for (let e24 = 0; e24 !== i2; ++e24) n2.setTexture2D(t2[e24] || o2, a2[e24]);
}
function Zs(e23, t2, n2) {
  let r3 = this.cache, i2 = t2.length, a2 = ps(n2, i2);
  ds(r3, a2) || (e23.uniform1iv(this.addr, a2), fs(r3, a2));
  for (let e24 = 0; e24 !== i2; ++e24) n2.setTexture3D(t2[e24] || rs, a2[e24]);
}
function Qs(e23, t2, n2) {
  let r3 = this.cache, i2 = t2.length, a2 = ps(n2, i2);
  ds(r3, a2) || (e23.uniform1iv(this.addr, a2), fs(r3, a2));
  let o2;
  o2 = this.type === e23.SAMPLER_CUBE_SHADOW ? ks(ts) : is;
  for (let e24 = 0; e24 !== i2; ++e24) n2.setTextureCube(t2[e24] || o2, a2[e24]);
}
function $s(e23, t2, n2) {
  let r3 = this.cache, i2 = t2.length, a2 = ps(n2, i2);
  ds(r3, a2) || (e23.uniform1iv(this.addr, a2), fs(r3, a2));
  for (let e24 = 0; e24 !== i2; ++e24) n2.setTexture2DArray(t2[e24] || ns, a2[e24]);
}
function ec(e23) {
  switch (e23) {
    case 5126:
      return Fs;
    case 35664:
      return Is;
    case 35665:
      return Ls;
    case 35666:
      return Rs;
    case 35674:
      return zs;
    case 35675:
      return Bs;
    case 35676:
      return Vs;
    case 5124:
    case 35670:
      return Hs;
    case 35667:
    case 35671:
      return Us;
    case 35668:
    case 35672:
      return Ws;
    case 35669:
    case 35673:
      return Gs;
    case 5125:
      return Ks;
    case 36294:
      return qs;
    case 36295:
      return Js;
    case 36296:
      return Ys;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Xs;
    case 35679:
    case 36299:
    case 36307:
      return Zs;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Qs;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return $s;
  }
}
var tc = class {
  constructor(e23, t2, n2) {
    this.id = e23, this.addr = n2, this.cache = [], this.type = t2.type, this.setValue = Ps(t2.type);
  }
}, nc = class {
  constructor(e23, t2, n2) {
    this.id = e23, this.addr = n2, this.cache = [], this.type = t2.type, this.size = t2.size, this.setValue = ec(t2.type);
  }
}, rc = class {
  constructor(e23) {
    this.id = e23, this.seq = [], this.map = {};
  }
  setValue(e23, t2, n2) {
    let r3 = this.seq;
    for (let i2 = 0, a2 = r3.length; i2 !== a2; ++i2) {
      let a3 = r3[i2];
      a3.setValue(e23, t2[a3.id], n2);
    }
  }
}, ic = /(\w+)(\])?(\[|\.)?/g;
function ac(e23, t2) {
  e23.seq.push(t2), e23.map[t2.id] = t2;
}
function oc(e23, t2, n2) {
  let r3 = e23.name, i2 = r3.length;
  for (ic.lastIndex = 0; ; ) {
    let a2 = ic.exec(r3), o2 = ic.lastIndex, s2 = a2[1], c2 = a2[2] === `]`, l2 = a2[3];
    if (c2 && (s2 |= 0), l2 === void 0 || l2 === `[` && o2 + 2 === i2) {
      ac(n2, l2 === void 0 ? new tc(s2, e23, t2) : new nc(s2, e23, t2));
      break;
    }
    {
      let e24 = n2.map[s2];
      e24 === void 0 && (e24 = new rc(s2), ac(n2, e24)), n2 = e24;
    }
  }
}
var sc = class {
  constructor(e23, t2) {
    this.seq = [], this.map = {};
    let n2 = e23.getProgramParameter(t2, e23.ACTIVE_UNIFORMS);
    for (let r4 = 0; r4 < n2; ++r4) {
      let n3 = e23.getActiveUniform(t2, r4);
      oc(n3, e23.getUniformLocation(t2, n3.name), this);
    }
    let r3 = [], i2 = [];
    for (let t3 of this.seq) t3.type === e23.SAMPLER_2D_SHADOW || t3.type === e23.SAMPLER_CUBE_SHADOW || t3.type === e23.SAMPLER_2D_ARRAY_SHADOW ? r3.push(t3) : i2.push(t3);
    r3.length > 0 && (this.seq = r3.concat(i2));
  }
  setValue(e23, t2, n2, r3) {
    let i2 = this.map[t2];
    i2 !== void 0 && i2.setValue(e23, n2, r3);
  }
  setOptional(e23, t2, n2) {
    let r3 = t2[n2];
    r3 !== void 0 && this.setValue(e23, n2, r3);
  }
  static upload(e23, t2, n2, r3) {
    for (let i2 = 0, a2 = t2.length; i2 !== a2; ++i2) {
      let a3 = t2[i2], o2 = n2[a3.id];
      o2.needsUpdate !== false && a3.setValue(e23, o2.value, r3);
    }
  }
  static seqWithValue(e23, t2) {
    let n2 = [];
    for (let r3 = 0, i2 = e23.length; r3 !== i2; ++r3) {
      let i3 = e23[r3];
      i3.id in t2 && n2.push(i3);
    }
    return n2;
  }
};
function cc(e23, t2, n2) {
  let r3 = e23.createShader(t2);
  return e23.shaderSource(r3, n2), e23.compileShader(r3), r3;
}
var lc = 37297, uc = 0;
function dc(e23, t2) {
  let n2 = e23.split(`
`), r3 = [], i2 = Math.max(t2 - 6, 0), a2 = Math.min(t2 + 6, n2.length);
  for (let e24 = i2; e24 < a2; e24++) {
    let i3 = e24 + 1;
    r3.push(`${i3 === t2 ? `>` : ` `} ${i3}: ${n2[e24]}`);
  }
  return r3.join(`
`);
}
var fc = new q();
function pc(e23) {
  J._getMatrix(fc, J.workingColorSpace, e23);
  let t2 = `mat3( ${fc.elements.map((e24) => e24.toFixed(4))} )`;
  switch (J.getTransfer(e23)) {
    case M:
      return [t2, `LinearTransferOETF`];
    case N:
      return [t2, `sRGBTransferOETF`];
    default:
      return R(`WebGLProgram: Unsupported color space: `, e23), [t2, `LinearTransferOETF`];
  }
}
function mc(e23, t2, n2) {
  let r3 = e23.getShaderParameter(t2, e23.COMPILE_STATUS), i2 = (e23.getShaderInfoLog(t2) || ``).trim();
  if (r3 && i2 === ``) return ``;
  let a2 = /ERROR: 0:(\d+)/.exec(i2);
  if (a2) {
    let r4 = parseInt(a2[1]);
    return n2.toUpperCase() + `

` + i2 + `

` + dc(e23.getShaderSource(t2), r4);
  }
  return i2;
}
function hc(e23, t2) {
  let n2 = pc(t2);
  return [`vec4 ${e23}( vec4 value ) {`, `	return ${n2[1]}( vec4( ${n2[0]} * value.rgb, value.a ) );`, `}`].join(`
`);
}
var gc = { 1: `Linear`, 2: `Reinhard`, 3: `Cineon`, 4: `ACESFilmic`, 6: `AgX`, 7: `Neutral`, 5: `Custom` };
function _c(e23, t2) {
  let n2 = gc[t2];
  return n2 === void 0 ? (R(`WebGLProgram: Unsupported toneMapping:`, t2), `vec3 ` + e23 + `( vec3 color ) { return LinearToneMapping( color ); }`) : `vec3 ` + e23 + `( vec3 color ) { return ` + n2 + `ToneMapping( color ); }`;
}
var vc = new W();
function yc() {
  return J.getLuminanceCoefficients(vc), [`float luminance( const in vec3 rgb ) {`, `	const vec3 weights = vec3( ${vc.x.toFixed(4)}, ${vc.y.toFixed(4)}, ${vc.z.toFixed(4)} );`, `	return dot( weights, rgb );`, `}`].join(`
`);
}
function bc(e23) {
  return [e23.extensionClipCullDistance ? `#extension GL_ANGLE_clip_cull_distance : require` : ``, e23.extensionMultiDraw ? `#extension GL_ANGLE_multi_draw : require` : ``].filter(Cc).join(`
`);
}
function xc(e23) {
  let t2 = [];
  for (let n2 in e23) {
    let r3 = e23[n2];
    r3 !== false && t2.push(`#define ` + n2 + ` ` + r3);
  }
  return t2.join(`
`);
}
function Sc(e23, t2) {
  let n2 = {}, r3 = e23.getProgramParameter(t2, e23.ACTIVE_ATTRIBUTES);
  for (let i2 = 0; i2 < r3; i2++) {
    let r4 = e23.getActiveAttrib(t2, i2), a2 = r4.name, o2 = 1;
    r4.type === e23.FLOAT_MAT2 && (o2 = 2), r4.type === e23.FLOAT_MAT3 && (o2 = 3), r4.type === e23.FLOAT_MAT4 && (o2 = 4), n2[a2] = { type: r4.type, location: e23.getAttribLocation(t2, a2), locationSize: o2 };
  }
  return n2;
}
function Cc(e23) {
  return e23 !== ``;
}
function wc(e23, t2) {
  let n2 = t2.numSpotLightShadows + t2.numSpotLightMaps - t2.numSpotLightShadowsWithMaps;
  return e23.replace(/NUM_SUN_LIGHTS/g, t2.numSunLights).replace(/NUM_DIR_LIGHTS/g, t2.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t2.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t2.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n2).replace(/NUM_RECT_AREA_LIGHTS/g, t2.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t2.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t2.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, t2.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, t2.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t2.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t2.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t2.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, t2.numLightProbeGrids);
}
function Tc(e23, t2) {
  return e23.replace(/NUM_CLIPPING_PLANES/g, t2.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t2.numClippingPlanes - t2.numClipIntersection);
}
var Ec = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Dc(e23) {
  return e23.replace(Ec, Oc);
}
function Oc(e23, t2) {
  let n2 = Q[t2];
  if (n2 === void 0) throw Error(`THREE.WebGLProgram: Can not resolve #include <` + t2 + `>`);
  return Dc(n2);
}
var kc = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Ac(e23) {
  return e23.replace(kc, jc);
}
function jc(e23, t2, n2, r3) {
  let i2 = ``;
  for (let e24 = parseInt(t2); e24 < parseInt(n2); e24++) i2 += r3.replace(/\[\s*i\s*\]/g, `[ ` + e24 + ` ]`).replace(/UNROLLED_LOOP_INDEX/g, e24);
  return i2;
}
function Mc(e23) {
  let t2 = `precision ${e23.precision} float;
	precision ${e23.precision} int;
	precision ${e23.precision} sampler2D;
	precision ${e23.precision} samplerCube;
	precision ${e23.precision} sampler3D;
	precision ${e23.precision} sampler2DArray;
	precision ${e23.precision} sampler2DShadow;
	precision ${e23.precision} samplerCubeShadow;
	precision ${e23.precision} sampler2DArrayShadow;
	precision ${e23.precision} isampler2D;
	precision ${e23.precision} isampler3D;
	precision ${e23.precision} isamplerCube;
	precision ${e23.precision} isampler2DArray;
	precision ${e23.precision} usampler2D;
	precision ${e23.precision} usampler3D;
	precision ${e23.precision} usamplerCube;
	precision ${e23.precision} usampler2DArray;
	`;
  return e23.precision === `highp` ? t2 += `
#define HIGH_PRECISION` : e23.precision === `mediump` ? t2 += `
#define MEDIUM_PRECISION` : e23.precision === `lowp` && (t2 += `
#define LOW_PRECISION`), t2;
}
var Nc = { 1: `SHADOWMAP_TYPE_PCF`, 3: `SHADOWMAP_TYPE_VSM` };
function Pc(e23) {
  return Nc[e23.shadowMapType] || `SHADOWMAP_TYPE_BASIC`;
}
var Fc = { 302: `ENVMAP_MODE_REFRACTION` };
function Ic(e23) {
  return e23.envMap === false ? `ENVMAP_MODE_REFLECTION` : Fc[e23.envMapMode] || `ENVMAP_MODE_REFLECTION`;
}
var Lc = { 0: `ENVMAP_BLENDING_MULTIPLY`, 1: `ENVMAP_BLENDING_MIX`, 2: `ENVMAP_BLENDING_ADD` };
function Rc(e23) {
  return e23.envMap === false ? `ENVMAP_BLENDING_NONE` : Lc[e23.combine] || `ENVMAP_BLENDING_NONE`;
}
function zc(e23, t2, n2, r3) {
  let i2 = e23.getContext(), a2 = n2.defines, o2 = n2.vertexShader, s2 = n2.fragmentShader, c2 = Pc(n2), l2 = n2.envMapPMREM === true ? `ENVMAP_TYPE_PMREM` : `ENVMAP_TYPE_CUBE`, u2 = Ic(n2), d2 = Rc(n2), f2 = bc(n2), p2 = xc(a2), m2 = i2.createProgram(), h2, g2, _2 = n2.glslVersion ? `#version ` + n2.glslVersion + `
` : ``;
  n2.isRawShaderMaterial ? (h2 = [`#define SHADER_TYPE ` + n2.shaderType, `#define SHADER_NAME ` + n2.shaderName, p2].filter(Cc).join(`
`), h2.length > 0 && (h2 += `
`), g2 = [`#define SHADER_TYPE ` + n2.shaderType, `#define SHADER_NAME ` + n2.shaderName, p2].filter(Cc).join(`
`), g2.length > 0 && (g2 += `
`)) : (h2 = [Mc(n2), `#define SHADER_TYPE ` + n2.shaderType, `#define SHADER_NAME ` + n2.shaderName, p2, n2.extensionClipCullDistance ? `#define USE_CLIP_DISTANCE` : ``, n2.batching ? `#define USE_BATCHING` : ``, n2.batchingColor ? `#define USE_BATCHING_COLOR` : ``, n2.instancing ? `#define USE_INSTANCING` : ``, n2.instancingColor ? `#define USE_INSTANCING_COLOR` : ``, n2.instancingMorph ? `#define USE_INSTANCING_MORPH` : ``, n2.useFog && n2.fog ? `#define USE_FOG` : ``, n2.useFog && n2.fogExp2 ? `#define FOG_EXP2` : ``, n2.map ? `#define USE_MAP` : ``, n2.envMap ? `#define USE_ENVMAP` : ``, n2.envMap ? `#define ` + u2 : ``, n2.lightMap ? `#define USE_LIGHTMAP` : ``, n2.aoMap ? `#define USE_AOMAP` : ``, n2.bumpMap ? `#define USE_BUMPMAP` : ``, n2.normalMap ? `#define USE_NORMALMAP` : ``, n2.normalMapObjectSpace ? `#define USE_NORMALMAP_OBJECTSPACE` : ``, n2.normalMapTangentSpace ? `#define USE_NORMALMAP_TANGENTSPACE` : ``, n2.displacementMap ? `#define USE_DISPLACEMENTMAP` : ``, n2.emissiveMap ? `#define USE_EMISSIVEMAP` : ``, n2.anisotropy ? `#define USE_ANISOTROPY` : ``, n2.anisotropyMap ? `#define USE_ANISOTROPYMAP` : ``, n2.clearcoatMap ? `#define USE_CLEARCOATMAP` : ``, n2.clearcoatRoughnessMap ? `#define USE_CLEARCOAT_ROUGHNESSMAP` : ``, n2.clearcoatNormalMap ? `#define USE_CLEARCOAT_NORMALMAP` : ``, n2.diffuseRoughnessMap ? `#define USE_DIFFUSE_ROUGHNESSMAP` : ``, n2.iridescenceMap ? `#define USE_IRIDESCENCEMAP` : ``, n2.iridescenceThicknessMap ? `#define USE_IRIDESCENCE_THICKNESSMAP` : ``, n2.specularMap ? `#define USE_SPECULARMAP` : ``, n2.specularColorMap ? `#define USE_SPECULAR_COLORMAP` : ``, n2.specularIntensityMap ? `#define USE_SPECULAR_INTENSITYMAP` : ``, n2.roughnessMap ? `#define USE_ROUGHNESSMAP` : ``, n2.metalnessMap ? `#define USE_METALNESSMAP` : ``, n2.alphaMap ? `#define USE_ALPHAMAP` : ``, n2.alphaHash ? `#define USE_ALPHAHASH` : ``, n2.transmission ? `#define USE_TRANSMISSION` : ``, n2.transmissionMap ? `#define USE_TRANSMISSIONMAP` : ``, n2.thicknessMap ? `#define USE_THICKNESSMAP` : ``, n2.sheenColorMap ? `#define USE_SHEEN_COLORMAP` : ``, n2.sheenRoughnessMap ? `#define USE_SHEEN_ROUGHNESSMAP` : ``, n2.mapUv ? `#define MAP_UV ` + n2.mapUv : ``, n2.alphaMapUv ? `#define ALPHAMAP_UV ` + n2.alphaMapUv : ``, n2.lightMapUv ? `#define LIGHTMAP_UV ` + n2.lightMapUv : ``, n2.aoMapUv ? `#define AOMAP_UV ` + n2.aoMapUv : ``, n2.emissiveMapUv ? `#define EMISSIVEMAP_UV ` + n2.emissiveMapUv : ``, n2.bumpMapUv ? `#define BUMPMAP_UV ` + n2.bumpMapUv : ``, n2.normalMapUv ? `#define NORMALMAP_UV ` + n2.normalMapUv : ``, n2.displacementMapUv ? `#define DISPLACEMENTMAP_UV ` + n2.displacementMapUv : ``, n2.metalnessMapUv ? `#define METALNESSMAP_UV ` + n2.metalnessMapUv : ``, n2.roughnessMapUv ? `#define ROUGHNESSMAP_UV ` + n2.roughnessMapUv : ``, n2.anisotropyMapUv ? `#define ANISOTROPYMAP_UV ` + n2.anisotropyMapUv : ``, n2.clearcoatMapUv ? `#define CLEARCOATMAP_UV ` + n2.clearcoatMapUv : ``, n2.clearcoatNormalMapUv ? `#define CLEARCOAT_NORMALMAP_UV ` + n2.clearcoatNormalMapUv : ``, n2.clearcoatRoughnessMapUv ? `#define CLEARCOAT_ROUGHNESSMAP_UV ` + n2.clearcoatRoughnessMapUv : ``, n2.diffuseRoughnessMapUv ? `#define DIFFUSE_ROUGHNESSMAP_UV ` + n2.diffuseRoughnessMapUv : ``, n2.iridescenceMapUv ? `#define IRIDESCENCEMAP_UV ` + n2.iridescenceMapUv : ``, n2.iridescenceThicknessMapUv ? `#define IRIDESCENCE_THICKNESSMAP_UV ` + n2.iridescenceThicknessMapUv : ``, n2.sheenColorMapUv ? `#define SHEEN_COLORMAP_UV ` + n2.sheenColorMapUv : ``, n2.sheenRoughnessMapUv ? `#define SHEEN_ROUGHNESSMAP_UV ` + n2.sheenRoughnessMapUv : ``, n2.specularMapUv ? `#define SPECULARMAP_UV ` + n2.specularMapUv : ``, n2.specularColorMapUv ? `#define SPECULAR_COLORMAP_UV ` + n2.specularColorMapUv : ``, n2.specularIntensityMapUv ? `#define SPECULAR_INTENSITYMAP_UV ` + n2.specularIntensityMapUv : ``, n2.transmissionMapUv ? `#define TRANSMISSIONMAP_UV ` + n2.transmissionMapUv : ``, n2.thicknessMapUv ? `#define THICKNESSMAP_UV ` + n2.thicknessMapUv : ``, n2.vertexTangents && n2.flatShading === false ? `#define USE_TANGENT` : ``, n2.vertexNormals ? `#define HAS_NORMAL` : ``, n2.vertexColors ? `#define USE_COLOR` : ``, n2.vertexAlphas ? `#define USE_COLOR_ALPHA` : ``, n2.vertexUv1s ? `#define USE_UV1` : ``, n2.vertexUv2s ? `#define USE_UV2` : ``, n2.vertexUv3s ? `#define USE_UV3` : ``, n2.pointsUvs ? `#define USE_POINTS_UV` : ``, n2.flatShading ? `#define FLAT_SHADED` : ``, n2.skinning ? `#define USE_SKINNING` : ``, n2.morphTargets ? `#define USE_MORPHTARGETS` : ``, n2.morphNormals && n2.flatShading === false ? `#define USE_MORPHNORMALS` : ``, n2.morphColors ? `#define USE_MORPHCOLORS` : ``, n2.morphTargetsCount > 0 ? `#define MORPHTARGETS_TEXTURE_STRIDE ` + n2.morphTextureStride : ``, n2.morphTargetsCount > 0 ? `#define MORPHTARGETS_COUNT ` + n2.morphTargetsCount : ``, n2.doubleSided ? `#define DOUBLE_SIDED` : ``, n2.flipSided ? `#define FLIP_SIDED` : ``, n2.shadowMapEnabled ? `#define USE_SHADOWMAP` : ``, n2.shadowMapEnabled ? `#define ` + c2 : ``, n2.sizeAttenuation ? `#define USE_SIZEATTENUATION` : ``, n2.numLightProbes > 0 ? `#define USE_LIGHT_PROBES` : ``, n2.logarithmicDepthBuffer ? `#define USE_LOGARITHMIC_DEPTH_BUFFER` : ``, n2.reversedDepthBuffer ? `#define USE_REVERSED_DEPTH_BUFFER` : ``, `uniform mat4 modelMatrix;`, `uniform mat4 modelViewMatrix;`, `uniform mat4 projectionMatrix;`, `uniform mat4 viewMatrix;`, `uniform mat3 normalMatrix;`, `uniform vec3 cameraPosition;`, `uniform bool isOrthographic;`, `#ifdef USE_INSTANCING`, `	attribute mat4 instanceMatrix;`, `#endif`, `#ifdef USE_INSTANCING_COLOR`, `	attribute vec3 instanceColor;`, `#endif`, `#ifdef USE_INSTANCING_MORPH`, `	uniform sampler2D morphTexture;`, `#endif`, `attribute vec3 position;`, `attribute vec3 normal;`, `attribute vec2 uv;`, `#ifdef USE_UV1`, `	attribute vec2 uv1;`, `#endif`, `#ifdef USE_UV2`, `	attribute vec2 uv2;`, `#endif`, `#ifdef USE_UV3`, `	attribute vec2 uv3;`, `#endif`, `#ifdef USE_TANGENT`, `	attribute vec4 tangent;`, `#endif`, `#if defined( USE_COLOR_ALPHA )`, `	attribute vec4 color;`, `#elif defined( USE_COLOR )`, `	attribute vec3 color;`, `#endif`, `#ifdef USE_SKINNING`, `	attribute vec4 skinIndex;`, `	attribute vec4 skinWeight;`, `#endif`, `
`].filter(Cc).join(`
`), g2 = [Mc(n2), `#define SHADER_TYPE ` + n2.shaderType, `#define SHADER_NAME ` + n2.shaderName, p2, n2.useFog && n2.fog ? `#define USE_FOG` : ``, n2.useFog && n2.fogExp2 ? `#define FOG_EXP2` : ``, n2.alphaToCoverage ? `#define ALPHA_TO_COVERAGE` : ``, n2.map ? `#define USE_MAP` : ``, n2.matcap ? `#define USE_MATCAP` : ``, n2.envMap ? `#define USE_ENVMAP` : ``, n2.envMap ? `#define ` + l2 : ``, n2.envMap ? `#define ` + u2 : ``, n2.envMap ? `#define ` + d2 : ``, n2.envMapPMREM ? `#define ENVMAP_MAX_LOD ` + n2.envMapMaxLod + `.0` : ``, n2.envMapPMREM ? `#define ENVMAP_SIZE ` + n2.envMapSize + `.0` : ``, n2.lightMap ? `#define USE_LIGHTMAP` : ``, n2.aoMap ? `#define USE_AOMAP` : ``, n2.bumpMap ? `#define USE_BUMPMAP` : ``, n2.normalMap ? `#define USE_NORMALMAP` : ``, n2.normalMapObjectSpace ? `#define USE_NORMALMAP_OBJECTSPACE` : ``, n2.normalMapTangentSpace ? `#define USE_NORMALMAP_TANGENTSPACE` : ``, n2.packedNormalMap ? `#define USE_PACKED_NORMALMAP` : ``, n2.emissiveMap ? `#define USE_EMISSIVEMAP` : ``, n2.anisotropy ? `#define USE_ANISOTROPY` : ``, n2.anisotropyMap ? `#define USE_ANISOTROPYMAP` : ``, n2.clearcoat ? `#define USE_CLEARCOAT` : ``, n2.clearcoatMap ? `#define USE_CLEARCOATMAP` : ``, n2.clearcoatRoughnessMap ? `#define USE_CLEARCOAT_ROUGHNESSMAP` : ``, n2.clearcoatNormalMap ? `#define USE_CLEARCOAT_NORMALMAP` : ``, n2.diffuseRoughness ? `#define USE_DIFFUSE_ROUGHNESS` : ``, n2.diffuseRoughnessMap ? `#define USE_DIFFUSE_ROUGHNESSMAP` : ``, n2.dispersion ? `#define USE_DISPERSION` : ``, n2.retroreflection ? `#define USE_RETROREFLECTION` : ``, n2.iridescence ? `#define USE_IRIDESCENCE` : ``, n2.iridescenceMap ? `#define USE_IRIDESCENCEMAP` : ``, n2.iridescenceThicknessMap ? `#define USE_IRIDESCENCE_THICKNESSMAP` : ``, n2.specularMap ? `#define USE_SPECULARMAP` : ``, n2.specularColorMap ? `#define USE_SPECULAR_COLORMAP` : ``, n2.specularIntensityMap ? `#define USE_SPECULAR_INTENSITYMAP` : ``, n2.roughnessMap ? `#define USE_ROUGHNESSMAP` : ``, n2.metalnessMap ? `#define USE_METALNESSMAP` : ``, n2.alphaMap ? `#define USE_ALPHAMAP` : ``, n2.alphaTest ? `#define USE_ALPHATEST` : ``, n2.alphaHash ? `#define USE_ALPHAHASH` : ``, n2.sheen ? `#define USE_SHEEN` : ``, n2.sheenColorMap ? `#define USE_SHEEN_COLORMAP` : ``, n2.sheenRoughnessMap ? `#define USE_SHEEN_ROUGHNESSMAP` : ``, n2.transmission ? `#define USE_TRANSMISSION` : ``, n2.transmissionMap ? `#define USE_TRANSMISSIONMAP` : ``, n2.thicknessMap ? `#define USE_THICKNESSMAP` : ``, n2.vertexTangents && n2.flatShading === false ? `#define USE_TANGENT` : ``, n2.vertexColors || n2.instancingColor ? `#define USE_COLOR` : ``, n2.vertexAlphas || n2.batchingColor ? `#define USE_COLOR_ALPHA` : ``, n2.vertexUv1s ? `#define USE_UV1` : ``, n2.vertexUv2s ? `#define USE_UV2` : ``, n2.vertexUv3s ? `#define USE_UV3` : ``, n2.pointsUvs ? `#define USE_POINTS_UV` : ``, n2.gradientMap ? `#define USE_GRADIENTMAP` : ``, n2.flatShading ? `#define FLAT_SHADED` : ``, n2.doubleSided ? `#define DOUBLE_SIDED` : ``, n2.flipSided ? `#define FLIP_SIDED` : ``, n2.shadowMapEnabled ? `#define USE_SHADOWMAP` : ``, n2.shadowMapEnabled ? `#define ` + c2 : ``, n2.premultipliedAlpha ? `#define PREMULTIPLIED_ALPHA` : ``, n2.numLightProbes > 0 ? `#define USE_LIGHT_PROBES` : ``, n2.decodeVideoTexture ? `#define DECODE_VIDEO_TEXTURE` : ``, n2.decodeVideoTextureEmissive ? `#define DECODE_VIDEO_TEXTURE_EMISSIVE` : ``, n2.logarithmicDepthBuffer ? `#define USE_LOGARITHMIC_DEPTH_BUFFER` : ``, n2.reversedDepthBuffer ? `#define USE_REVERSED_DEPTH_BUFFER` : ``, `uniform mat4 viewMatrix;`, `uniform vec3 cameraPosition;`, `uniform bool isOrthographic;`, n2.toneMapping === 0 ? `` : `#define TONE_MAPPING`, n2.toneMapping === 0 ? `` : Q.tonemapping_pars_fragment, n2.toneMapping === 0 ? `` : _c(`toneMapping`, n2.toneMapping), n2.dithering ? `#define DITHERING` : ``, n2.opaque ? `#define OPAQUE` : ``, Q.colorspace_pars_fragment, hc(`linearToOutputTexel`, n2.outputColorSpace), yc(), n2.useDepthPacking ? `#define DEPTH_PACKING ` + n2.depthPacking : ``, `
`].filter(Cc).join(`
`)), o2 = Dc(o2), o2 = wc(o2, n2), o2 = Tc(o2, n2), s2 = Dc(s2), s2 = wc(s2, n2), s2 = Tc(s2, n2), o2 = Ac(o2), s2 = Ac(s2), n2.isRawShaderMaterial !== true && (_2 = `#version 300 es
`, h2 = [f2, `#define attribute in`, `#define varying out`, `#define texture2D texture`].join(`
`) + `
` + h2, g2 = [`#define varying in`, n2.glslVersion === `300 es` ? `` : `layout(location = 0) out highp vec4 pc_fragColor;`, n2.glslVersion === `300 es` ? `` : `#define gl_FragColor pc_fragColor`, `#define gl_FragDepthEXT gl_FragDepth`, `#define texture2D texture`, `#define textureCube texture`, `#define texture2DProj textureProj`, `#define texture2DLodEXT textureLod`, `#define texture2DProjLodEXT textureProjLod`, `#define textureCubeLodEXT textureLod`, `#define texture2DGradEXT textureGrad`, `#define texture2DProjGradEXT textureProjGrad`, `#define textureCubeGradEXT textureGrad`].join(`
`) + `
` + g2);
  let v2 = _2 + h2 + o2, y2 = _2 + g2 + s2, b2 = cc(i2, i2.VERTEX_SHADER, v2), x2 = cc(i2, i2.FRAGMENT_SHADER, y2);
  i2.attachShader(m2, b2), i2.attachShader(m2, x2), n2.index0AttributeName === void 0 ? n2.hasPositionAttribute === true && i2.bindAttribLocation(m2, 0, `position`) : i2.bindAttribLocation(m2, 0, n2.index0AttributeName), i2.linkProgram(m2);
  function S2(t3) {
    if (e23.debug.checkShaderErrors) {
      let n3 = i2.getProgramInfoLog(m2) || ``, r4 = i2.getShaderInfoLog(b2) || ``, a3 = i2.getShaderInfoLog(x2) || ``, o3 = n3.trim(), s3 = r4.trim(), c3 = a3.trim(), l3 = true, u3 = true;
      if (i2.getProgramParameter(m2, i2.LINK_STATUS) === false) {
        if (l3 = false, typeof e23.debug.onShaderError == `function`) e23.debug.onShaderError(i2, m2, b2, x2);
        else {
          let e24 = mc(i2, b2, `vertex`), n4 = mc(i2, x2, `fragment`);
          z(`WebGLProgram: Shader Error ` + i2.getError() + ` - VALIDATE_STATUS ` + i2.getProgramParameter(m2, i2.VALIDATE_STATUS) + `

Material Name: ` + t3.name + `
Material Type: ` + t3.type + `

Program Info Log: ` + o3 + `
` + e24 + `
` + n4);
        }
      } else o3 === `` ? (s3 === `` || c3 === ``) && (u3 = false) : R(`WebGLProgram: Program Info Log:`, o3);
      u3 && (t3.diagnostics = { runnable: l3, programLog: o3, vertexShader: { log: s3, prefix: h2 }, fragmentShader: { log: c3, prefix: g2 } });
    }
    i2.deleteShader(b2), i2.deleteShader(x2), C2 = new sc(i2, m2), w2 = Sc(i2, m2);
  }
  let C2;
  this.getUniforms = function() {
    return C2 === void 0 && S2(this), C2;
  };
  let w2;
  this.getAttributes = function() {
    return w2 === void 0 && S2(this), w2;
  };
  let T2 = n2.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return T2 === false && (T2 = i2.getProgramParameter(m2, lc)), T2;
  }, this.destroy = function() {
    r3.releaseStatesOfProgram(this), i2.deleteProgram(m2), this.program = void 0;
  }, this.type = n2.shaderType, this.name = n2.shaderName, this.id = uc++, this.cacheKey = t2, this.usedTimes = 1, this.program = m2, this.vertexShader = b2, this.fragmentShader = x2, this;
}
var Bc = 0, Vc = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e23, t2, n2) {
    let r3 = this._getShaderCacheForMaterial(e23);
    return r3.has(t2) === false && (r3.add(t2), t2.usedTimes++), r3.has(n2) === false && (r3.add(n2), n2.usedTimes++), this;
  }
  remove(e23) {
    let t2 = this.materialCache.get(e23);
    for (let e24 of t2) e24.usedTimes--, e24.usedTimes === 0 && this.shaderCache.delete(e24.code);
    return this.materialCache.delete(e23), this;
  }
  getVertexShaderStage(e23) {
    return this._getShaderStage(e23.vertexShader);
  }
  getFragmentShaderStage(e23) {
    return this._getShaderStage(e23.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e23) {
    let t2 = this.materialCache, n2 = t2.get(e23);
    return n2 === void 0 && (n2 = /* @__PURE__ */ new Set(), t2.set(e23, n2)), n2;
  }
  _getShaderStage(e23) {
    let t2 = this.shaderCache, n2 = t2.get(e23);
    return n2 === void 0 && (n2 = new Hc(e23), t2.set(e23, n2)), n2;
  }
}, Hc = class {
  constructor(e23) {
    this.id = Bc++, this.code = e23, this.usedTimes = 0;
  }
};
function Uc(e23) {
  return e23 === 1030 || e23 === 37490 || e23 === 36285;
}
function Wc(e23, t2, n2, r3, i2, a2) {
  let o2 = new mt(), s2 = new Vc(), c2 = /* @__PURE__ */ new Set(), l2 = [], u2 = /* @__PURE__ */ new Map(), d2 = r3.logarithmicDepthBuffer, f2 = { MeshDepthMaterial: `depth`, MeshDistanceMaterial: `distance`, MeshNormalMaterial: `normal`, MeshBasicMaterial: `basic`, MeshLambertMaterial: `lambert`, MeshPhongMaterial: `phong`, MeshToonMaterial: `toon`, MeshStandardMaterial: `physical`, MeshPhysicalMaterial: `physical`, MeshMatcapMaterial: `matcap`, LineBasicMaterial: `basic`, LineDashedMaterial: `dashed`, PointsMaterial: `points`, ShadowMaterial: `shadow`, SpriteMaterial: `sprite` };
  function p2(e24) {
    return c2.add(e24), e24 === 0 ? `uv` : `uv${e24}`;
  }
  function m2(i3, o3, l3, u3, m3, h3) {
    let g3 = u3.fog, _3 = m3.geometry, v3 = i3.isMeshStandardMaterial || i3.isMeshLambertMaterial || i3.isMeshPhongMaterial ? u3.environment : null, y3 = i3.isMeshStandardMaterial || i3.isMeshLambertMaterial && !i3.envMap || i3.isMeshPhongMaterial && !i3.envMap, b3 = t2.get(i3.envMap || v3, y3), x3 = f2[i3.type], S3 = r3.precision;
    i3.precision !== null && (S3 = r3.getMaxPrecision(i3.precision), S3 !== i3.precision && R(`WebGLProgram.getParameters:`, i3.precision, `not supported, using`, S3, `instead.`));
    let C2 = _3.morphAttributes.position || _3.morphAttributes.normal || _3.morphAttributes.color, w2 = C2 === void 0 ? 0 : C2.length, T2 = 0;
    _3.morphAttributes.position !== void 0 && (T2 = 1), _3.morphAttributes.normal !== void 0 && (T2 = 2), _3.morphAttributes.color !== void 0 && (T2 = 3);
    let E2, D2, O2, k2;
    if (x3) {
      let e24 = vo[x3];
      E2 = e24.vertexShader, D2 = e24.fragmentShader;
    } else {
      E2 = i3.vertexShader, D2 = i3.fragmentShader;
      let e24 = s2.getVertexShaderStage(i3), t3 = s2.getFragmentShaderStage(i3);
      s2.update(i3, e24, t3), O2 = e24.id, k2 = t3.id;
    }
    let A2 = e23.getRenderTarget(), j2 = e23.state.buffers.depth.getReversed(), M2 = m3.isInstancedMesh === true, N2 = m3.isBatchedMesh === true, P2 = !!i3.map, ee2 = !!i3.matcap, F2 = !!b3, I2 = F2 && b3.isPMREMTexture === true, te2 = !!i3.aoMap, ne2 = !!i3.lightMap, L2 = !!i3.bumpMap && i3.wireframe === false, re2 = !!i3.normalMap, ie2 = !!i3.displacementMap, ae2 = !!i3.emissiveMap, oe2 = !!i3.metalnessMap, se2 = !!i3.roughnessMap, ce2 = i3.anisotropy > 0, z2 = i3.clearcoat > 0, le2 = i3.diffuseRoughness > 0, ue2 = i3.dispersion > 0, de2 = i3.retroreflectivity > 0, fe2 = i3.iridescence > 0, B2 = i3.sheen > 0, pe2 = i3.transmission > 0, me2 = ce2 && !!i3.anisotropyMap, he2 = z2 && !!i3.clearcoatMap, ge2 = z2 && !!i3.clearcoatNormalMap, V2 = z2 && !!i3.clearcoatRoughnessMap, _e2 = le2 && !!i3.diffuseRoughnessMap, ve2 = fe2 && !!i3.iridescenceMap, ye2 = fe2 && !!i3.iridescenceThicknessMap, be2 = B2 && !!i3.sheenColorMap, xe2 = B2 && !!i3.sheenRoughnessMap, Se2 = !!i3.specularMap, Ce2 = !!i3.specularColorMap, we2 = !!i3.specularIntensityMap, Te2 = pe2 && !!i3.transmissionMap, Ee2 = pe2 && !!i3.thicknessMap, De2 = !!i3.gradientMap, Oe2 = !!i3.alphaMap, ke2 = i3.alphaTest > 0, Ae2 = !!i3.alphaHash, je2 = !!i3.extensions, Me2 = 0;
    i3.toneMapped && (A2 === null || A2.isXRRenderTarget === true) && (Me2 = e23.toneMapping);
    let Ne2 = I2 ? b3.isCompressedCubeTexture ? b3.image[0].mipmaps : b3.mipmaps : null, Pe2 = { shaderID: x3, shaderType: i3.type, shaderName: i3.name, vertexShader: E2, fragmentShader: D2, defines: i3.defines, customVertexShaderID: O2, customFragmentShaderID: k2, isRawShaderMaterial: i3.isRawShaderMaterial === true, glslVersion: i3.glslVersion, precision: S3, batching: N2, batchingColor: N2 && m3._colorsTexture !== null, instancing: M2, instancingColor: M2 && m3.instanceColor !== null, instancingMorph: M2 && m3.morphTexture !== null, outputColorSpace: A2 === null ? e23.outputColorSpace : A2.isXRRenderTarget === true ? A2.texture.colorSpace : J.workingColorSpace, alphaToCoverage: !!i3.alphaToCoverage, map: P2, matcap: ee2, envMap: F2, envMapMode: F2 && b3.mapping, envMapPMREM: I2, envMapMaxLod: I2 ? Ne2.length - 1 : null, envMapSize: I2 ? Ne2[0].width : null, aoMap: te2, lightMap: ne2, bumpMap: L2, normalMap: re2, displacementMap: ie2, emissiveMap: ae2, normalMapObjectSpace: re2 && i3.normalMapType === 1, normalMapTangentSpace: re2 && i3.normalMapType === 0, packedNormalMap: re2 && i3.normalMapType === 0 && Uc(i3.normalMap.format), metalnessMap: oe2, roughnessMap: se2, anisotropy: ce2, anisotropyMap: me2, clearcoat: z2, clearcoatMap: he2, clearcoatNormalMap: ge2, clearcoatRoughnessMap: V2, diffuseRoughness: le2, diffuseRoughnessMap: _e2, dispersion: ue2, retroreflection: de2, iridescence: fe2, iridescenceMap: ve2, iridescenceThicknessMap: ye2, sheen: B2, sheenColorMap: be2, sheenRoughnessMap: xe2, specularMap: Se2, specularColorMap: Ce2, specularIntensityMap: we2, transmission: pe2, transmissionMap: Te2, thicknessMap: Ee2, gradientMap: De2, opaque: i3.transparent === false && i3.blending === 1 && i3.alphaToCoverage === false, alphaMap: Oe2, alphaTest: ke2, alphaHash: Ae2, combine: i3.combine, mapUv: P2 && p2(i3.map.channel), aoMapUv: te2 && p2(i3.aoMap.channel), lightMapUv: ne2 && p2(i3.lightMap.channel), bumpMapUv: L2 && p2(i3.bumpMap.channel), normalMapUv: re2 && p2(i3.normalMap.channel), displacementMapUv: ie2 && p2(i3.displacementMap.channel), emissiveMapUv: ae2 && p2(i3.emissiveMap.channel), metalnessMapUv: oe2 && p2(i3.metalnessMap.channel), roughnessMapUv: se2 && p2(i3.roughnessMap.channel), anisotropyMapUv: me2 && p2(i3.anisotropyMap.channel), clearcoatMapUv: he2 && p2(i3.clearcoatMap.channel), clearcoatNormalMapUv: ge2 && p2(i3.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: V2 && p2(i3.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: _e2 && p2(i3.diffuseRoughnessMap.channel), iridescenceMapUv: ve2 && p2(i3.iridescenceMap.channel), iridescenceThicknessMapUv: ye2 && p2(i3.iridescenceThicknessMap.channel), sheenColorMapUv: be2 && p2(i3.sheenColorMap.channel), sheenRoughnessMapUv: xe2 && p2(i3.sheenRoughnessMap.channel), specularMapUv: Se2 && p2(i3.specularMap.channel), specularColorMapUv: Ce2 && p2(i3.specularColorMap.channel), specularIntensityMapUv: we2 && p2(i3.specularIntensityMap.channel), transmissionMapUv: Te2 && p2(i3.transmissionMap.channel), thicknessMapUv: Ee2 && p2(i3.thicknessMap.channel), alphaMapUv: Oe2 && p2(i3.alphaMap.channel), vertexTangents: !!_3.attributes.tangent && (re2 || ce2), vertexNormals: !!_3.attributes.normal, vertexColors: i3.vertexColors, vertexAlphas: i3.vertexColors === true && !!_3.attributes.color && _3.attributes.color.itemSize === 4, pointsUvs: m3.isPoints === true && !!_3.attributes.uv && (P2 || Oe2), fog: !!g3, useFog: i3.fog === true, fogExp2: !!g3 && g3.isFogExp2, flatShading: i3.wireframe === false && (i3.flatShading === true || _3.attributes.normal === void 0 && re2 === false && (i3.isMeshLambertMaterial || i3.isMeshPhongMaterial || i3.isMeshStandardMaterial || i3.isMeshPhysicalMaterial)), sizeAttenuation: i3.sizeAttenuation === true, logarithmicDepthBuffer: d2, reversedDepthBuffer: j2, skinning: m3.isSkinnedMesh === true, hasPositionAttribute: _3.attributes.position !== void 0, morphTargets: _3.morphAttributes.position !== void 0, morphNormals: _3.morphAttributes.normal !== void 0, morphColors: _3.morphAttributes.color !== void 0, morphTargetsCount: w2, morphTextureStride: T2, numSunLights: o3.sun.length, numDirLights: o3.directional.length, numPointLights: o3.point.length, numSpotLights: o3.spot.length, numSpotLightMaps: o3.spotLightMap.length, numRectAreaLights: o3.rectArea.length, numHemiLights: o3.hemi.length, numSunLightShadows: o3.sunShadowMap.length, numDirLightShadows: o3.directionalShadowMap.length, numPointLightShadows: o3.pointShadowMap.length, numSpotLightShadows: o3.spotShadowMap.length, numSpotLightShadowsWithMaps: o3.numSpotLightShadowsWithMaps, numLightProbes: o3.numLightProbes, numLightProbeGrids: h3.filter((e24) => e24.texture !== null).length, numClippingPlanes: a2.numPlanes, numClipIntersection: a2.numIntersection, dithering: i3.dithering, shadowMapEnabled: e23.shadowMap.enabled && l3.length > 0, shadowMapType: e23.shadowMap.type, toneMapping: Me2, decodeVideoTexture: P2 && i3.map.isVideoTexture === true && J.getTransfer(i3.map.colorSpace) === `srgb`, decodeVideoTextureEmissive: ae2 && i3.emissiveMap.isVideoTexture === true && J.getTransfer(i3.emissiveMap.colorSpace) === `srgb`, premultipliedAlpha: i3.premultipliedAlpha, doubleSided: i3.side === 2, flipSided: i3.side === 1, useDepthPacking: i3.depthPacking >= 0, depthPacking: i3.depthPacking || 0, index0AttributeName: i3.index0AttributeName, extensionClipCullDistance: je2 && i3.extensions.clipCullDistance === true && n2.has(`WEBGL_clip_cull_distance`), extensionMultiDraw: (je2 && i3.extensions.multiDraw === true || N2) && n2.has(`WEBGL_multi_draw`), rendererExtensionParallelShaderCompile: n2.has(`KHR_parallel_shader_compile`), customProgramCacheKey: i3.customProgramCacheKey() };
    return Pe2.vertexUv1s = c2.has(1), Pe2.vertexUv2s = c2.has(2), Pe2.vertexUv3s = c2.has(3), c2.clear(), Pe2;
  }
  function h2(t3) {
    let n3 = [];
    if (t3.shaderID ? n3.push(t3.shaderID) : (n3.push(t3.customVertexShaderID), n3.push(t3.customFragmentShaderID)), t3.defines !== void 0) for (let e24 in t3.defines) n3.push(e24), n3.push(t3.defines[e24]);
    return t3.isRawShaderMaterial === false && (g2(n3, t3), _2(n3, t3), n3.push(e23.outputColorSpace)), n3.push(t3.customProgramCacheKey), n3.join();
  }
  function g2(e24, t3) {
    e24.push(t3.precision), e24.push(t3.outputColorSpace), e24.push(t3.envMapMode), e24.push(t3.envMapPMREM), e24.push(t3.envMapMaxLod), e24.push(t3.envMapSize), e24.push(t3.mapUv), e24.push(t3.alphaMapUv), e24.push(t3.lightMapUv), e24.push(t3.aoMapUv), e24.push(t3.bumpMapUv), e24.push(t3.normalMapUv), e24.push(t3.displacementMapUv), e24.push(t3.emissiveMapUv), e24.push(t3.metalnessMapUv), e24.push(t3.roughnessMapUv), e24.push(t3.anisotropyMapUv), e24.push(t3.clearcoatMapUv), e24.push(t3.clearcoatNormalMapUv), e24.push(t3.clearcoatRoughnessMapUv), e24.push(t3.diffuseRoughnessMapUv), e24.push(t3.iridescenceMapUv), e24.push(t3.iridescenceThicknessMapUv), e24.push(t3.sheenColorMapUv), e24.push(t3.sheenRoughnessMapUv), e24.push(t3.specularMapUv), e24.push(t3.specularColorMapUv), e24.push(t3.specularIntensityMapUv), e24.push(t3.transmissionMapUv), e24.push(t3.thicknessMapUv), e24.push(t3.combine), e24.push(t3.fogExp2), e24.push(t3.sizeAttenuation), e24.push(t3.morphTargetsCount), e24.push(t3.numSunLights), e24.push(t3.numDirLights), e24.push(t3.numPointLights), e24.push(t3.numSpotLights), e24.push(t3.numSpotLightMaps), e24.push(t3.numHemiLights), e24.push(t3.numRectAreaLights), e24.push(t3.numSunLightShadows), e24.push(t3.numDirLightShadows), e24.push(t3.numPointLightShadows), e24.push(t3.numSpotLightShadows), e24.push(t3.numSpotLightShadowsWithMaps), e24.push(t3.numLightProbes), e24.push(t3.numLightProbeGrids), e24.push(t3.shadowMapType), e24.push(t3.toneMapping), e24.push(t3.numClippingPlanes), e24.push(t3.numClipIntersection), e24.push(t3.depthPacking);
  }
  function _2(e24, t3) {
    o2.disableAll(), t3.instancing && o2.enable(0), t3.instancingColor && o2.enable(1), t3.instancingMorph && o2.enable(2), t3.matcap && o2.enable(3), t3.envMap && o2.enable(4), t3.normalMapObjectSpace && o2.enable(5), t3.normalMapTangentSpace && o2.enable(6), t3.clearcoat && o2.enable(7), t3.iridescence && o2.enable(8), t3.alphaTest && o2.enable(9), t3.vertexColors && o2.enable(10), t3.vertexAlphas && o2.enable(11), t3.vertexUv1s && o2.enable(12), t3.vertexUv2s && o2.enable(13), t3.vertexUv3s && o2.enable(14), t3.vertexTangents && o2.enable(15), t3.anisotropy && o2.enable(16), t3.alphaHash && o2.enable(17), t3.batching && o2.enable(18), t3.dispersion && o2.enable(19), t3.retroreflection && o2.enable(24), t3.diffuseRoughness && o2.enable(25), t3.batchingColor && o2.enable(20), t3.gradientMap && o2.enable(21), t3.packedNormalMap && o2.enable(22), t3.vertexNormals && o2.enable(23), e24.push(o2.mask), o2.disableAll(), t3.fog && o2.enable(0), t3.useFog && o2.enable(1), t3.flatShading && o2.enable(2), t3.logarithmicDepthBuffer && o2.enable(3), t3.reversedDepthBuffer && o2.enable(4), t3.skinning && o2.enable(5), t3.morphTargets && o2.enable(6), t3.morphNormals && o2.enable(7), t3.morphColors && o2.enable(8), t3.premultipliedAlpha && o2.enable(9), t3.shadowMapEnabled && o2.enable(10), t3.doubleSided && o2.enable(11), t3.flipSided && o2.enable(12), t3.useDepthPacking && o2.enable(13), t3.dithering && o2.enable(14), t3.transmission && o2.enable(15), t3.sheen && o2.enable(16), t3.opaque && o2.enable(17), t3.pointsUvs && o2.enable(18), t3.decodeVideoTexture && o2.enable(19), t3.decodeVideoTextureEmissive && o2.enable(20), t3.alphaToCoverage && o2.enable(21), t3.numLightProbeGrids > 0 && o2.enable(22), t3.hasPositionAttribute && o2.enable(23), e24.push(o2.mask);
  }
  function v2(e24) {
    let t3 = f2[e24.type], n3;
    if (t3) {
      let e25 = vo[t3];
      n3 = Ki.clone(e25.uniforms);
    } else n3 = e24.uniforms;
    return n3;
  }
  function y2(t3, n3) {
    let r4 = u2.get(n3);
    return r4 === void 0 ? (r4 = new zc(e23, n3, t3, i2), l2.push(r4), u2.set(n3, r4)) : ++r4.usedTimes, r4;
  }
  function b2(e24) {
    if (--e24.usedTimes === 0) {
      let t3 = l2.indexOf(e24);
      l2[t3] = l2[l2.length - 1], l2.pop(), u2.delete(e24.cacheKey), e24.destroy();
    }
  }
  function x2(e24) {
    s2.remove(e24);
  }
  function S2() {
    s2.dispose();
  }
  return { getParameters: m2, getProgramCacheKey: h2, getUniforms: v2, acquireProgram: y2, releaseProgram: b2, releaseShaderCache: x2, programs: l2, dispose: S2 };
}
function Gc() {
  let e23 = /* @__PURE__ */ new WeakMap();
  function t2(t3) {
    return e23.has(t3);
  }
  function n2(t3) {
    let n3 = e23.get(t3);
    return n3 === void 0 && (n3 = {}, e23.set(t3, n3)), n3;
  }
  function r3(t3) {
    e23.delete(t3);
  }
  function i2(t3, n3, r4) {
    e23.get(t3)[n3] = r4;
  }
  function a2() {
    e23 = /* @__PURE__ */ new WeakMap();
  }
  return { has: t2, get: n2, remove: r3, update: i2, dispose: a2 };
}
function Kc(e23, t2) {
  return e23.groupOrder === t2.groupOrder ? e23.renderOrder === t2.renderOrder ? e23.material.id === t2.material.id ? e23.materialVariant === t2.materialVariant ? e23.z === t2.z ? e23.id - t2.id : e23.z - t2.z : e23.materialVariant - t2.materialVariant : e23.material.id - t2.material.id : e23.renderOrder - t2.renderOrder : e23.groupOrder - t2.groupOrder;
}
function qc(e23, t2) {
  return e23.groupOrder === t2.groupOrder ? e23.renderOrder === t2.renderOrder ? e23.z === t2.z ? e23.id - t2.id : t2.z - e23.z : e23.renderOrder - t2.renderOrder : e23.groupOrder - t2.groupOrder;
}
function Jc() {
  let e23 = [], t2 = 0, n2 = [], r3 = [], i2 = [];
  function a2() {
    t2 = 0, n2.length = 0, r3.length = 0, i2.length = 0;
  }
  function o2(e24) {
    let t3 = 0;
    return e24.isInstancedMesh && (t3 += 2), e24.isSkinnedMesh && (t3 += 1), t3;
  }
  function s2(n3, r4, i3, a3, s3, c3) {
    let l3 = e23[t2];
    return l3 === void 0 ? (l3 = { id: n3.id, object: n3, geometry: r4, material: i3, materialVariant: o2(n3), groupOrder: a3, renderOrder: n3.renderOrder, z: s3, group: c3 }, e23[t2] = l3) : (l3.id = n3.id, l3.object = n3, l3.geometry = r4, l3.material = i3, l3.materialVariant = o2(n3), l3.groupOrder = a3, l3.renderOrder = n3.renderOrder, l3.z = s3, l3.group = c3), t2++, l3;
  }
  function c2(e24, t3, a3, o3, c3, l3, u3) {
    u3.reversedDepth === true && (c3 = -c3);
    let d3 = s2(e24, t3, a3, o3, c3, l3);
    a3.transmission > 0 ? r3.push(d3) : a3.transparent === true ? i2.push(d3) : n2.push(d3);
  }
  function l2(e24, t3, a3, o3, c3, l3) {
    let u3 = s2(e24, t3, a3, o3, c3, l3);
    a3.transmission > 0 ? r3.unshift(u3) : a3.transparent === true ? i2.unshift(u3) : n2.unshift(u3);
  }
  function u2(e24, t3) {
    n2.length > 1 && n2.sort(e24 || Kc), r3.length > 1 && r3.sort(t3 || qc), i2.length > 1 && i2.sort(t3 || qc);
  }
  function d2() {
    for (let n3 = t2, r4 = e23.length; n3 < r4; n3++) {
      let t3 = e23[n3];
      if (t3.id === null) break;
      t3.id = null, t3.object = null, t3.geometry = null, t3.material = null, t3.group = null;
    }
  }
  return { opaque: n2, transmissive: r3, transparent: i2, init: a2, push: c2, unshift: l2, finish: d2, sort: u2 };
}
function Yc() {
  let e23 = /* @__PURE__ */ new WeakMap();
  function t2(t3, n3) {
    let r3 = e23.get(t3), i2;
    return r3 === void 0 ? (i2 = new Jc(), e23.set(t3, [i2])) : n3 >= r3.length ? (i2 = new Jc(), r3.push(i2)) : i2 = r3[n3], i2;
  }
  function n2() {
    e23 = /* @__PURE__ */ new WeakMap();
  }
  return { get: t2, dispose: n2 };
}
function Xc() {
  let e23 = {};
  return { get: function(t2) {
    if (e23[t2.id] !== void 0) return e23[t2.id];
    let n2;
    switch (t2.type) {
      case `SunLight`:
      case `DirectionalLight`:
        n2 = { direction: new W(), color: new X() };
        break;
      case `SpotLight`:
        n2 = { position: new W(), direction: new W(), color: new X(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case `PointLight`:
        n2 = { position: new W(), color: new X(), distance: 0, decay: 0 };
        break;
      case `HemisphereLight`:
        n2 = { direction: new W(), skyColor: new X(), groundColor: new X() };
        break;
      case `RectAreaLight`:
        n2 = { color: new X(), position: new W(), halfWidth: new W(), halfHeight: new W() };
    }
    return e23[t2.id] = n2, n2;
  } };
}
function Zc() {
  let e23 = {};
  return { get: function(t2) {
    if (e23[t2.id] !== void 0) return e23[t2.id];
    let n2;
    switch (t2.type) {
      case `SunLight`:
      case `DirectionalLight`:
      case `SpotLight`:
        n2 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new U() };
        break;
      case `PointLight`:
        n2 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new U(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
    }
    return e23[t2.id] = n2, n2;
  } };
}
var Qc = 0;
function $c(e23, t2) {
  return (t2.castShadow ? 2 : 0) - (e23.castShadow ? 2 : 0) + +!!t2.map - !!e23.map;
}
function el(e23) {
  let t2 = new Xc(), n2 = Zc(), r3 = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let e24 = 0; e24 < 9; e24++) r3.probe.push(new W());
  let i2 = new W(), a2 = new Y(), o2 = new Y();
  function s2(i3) {
    let a3 = 0, o3 = 0, s3 = 0;
    for (let e24 = 0; e24 < 9; e24++) r3.probe[e24].set(0, 0, 0);
    let c3 = 0, l2 = 0, u2 = 0, d2 = 0, f2 = 0, p2 = 0, m2 = 0, h2 = 0, g2 = 0, _2 = 0, v2 = 0, y2 = 0, b2 = 0, x2 = 0;
    i3.sort($c);
    for (let e24 = 0, S3 = i3.length; e24 < S3; e24++) {
      let S4 = i3[e24], C2 = S4.color, w2 = S4.intensity, T2 = S4.distance, E2 = null;
      if (S4.shadow && S4.shadow.map && (E2 = S4.shadow.map.texture.format === 1030 ? S4.shadow.map.texture : S4.shadow.map.depthTexture || S4.shadow.map.texture), S4.isAmbientLight) a3 += C2.r * w2, o3 += C2.g * w2, s3 += C2.b * w2;
      else if (S4.isLightProbe) {
        for (let e25 = 0; e25 < 9; e25++) r3.probe[e25].addScaledVector(S4.sh.coefficients[e25], w2);
        x2++;
      } else if (S4.isSunLight) {
        let e25 = t2.get(S4);
        if (e25.color.copy(S4.color).multiplyScalar(S4.intensity), S4.castShadow) {
          let e26 = S4.shadow, t3 = n2.get(S4);
          t3.shadowIntensity = e26.intensity, t3.shadowBias = e26.bias, t3.shadowNormalBias = e26.normalBias, t3.shadowRadius = e26.radius, t3.shadowMapSize.copy(e26.mapSize).multiply(e26.getFrameExtents()), r3.sunShadow[l2] = t3, r3.sunShadowMap[l2] = E2;
          let i4 = e26.getViewportCount();
          for (let t4 = 0; t4 < i4; t4++) r3.sunShadowMatrix[u2 + t4] = e26.getMatrix(t4), r3.sunShadowCascade[u2 + t4] = e26._cascadeData[t4];
          u2 += i4, l2++;
        }
        r3.sun[c3] = e25, c3++;
      } else if (S4.isDirectionalLight) {
        let e25 = t2.get(S4);
        if (e25.color.copy(S4.color).multiplyScalar(S4.intensity), S4.castShadow) {
          let e26 = S4.shadow, t3 = n2.get(S4);
          t3.shadowIntensity = e26.intensity, t3.shadowBias = e26.bias, t3.shadowNormalBias = e26.normalBias, t3.shadowRadius = e26.radius, t3.shadowMapSize = e26.mapSize, r3.directionalShadow[d2] = t3, r3.directionalShadowMap[d2] = E2, r3.directionalShadowMatrix[d2] = S4.shadow.matrix, g2++;
        }
        r3.directional[d2] = e25, d2++;
      } else if (S4.isSpotLight) {
        let e25 = t2.get(S4);
        e25.position.setFromMatrixPosition(S4.matrixWorld), e25.color.copy(C2).multiplyScalar(w2), e25.distance = T2, e25.coneCos = Math.cos(S4.angle), e25.penumbraCos = Math.cos(S4.angle * (1 - S4.penumbra)), e25.decay = S4.decay, r3.spot[p2] = e25;
        let i4 = S4.shadow;
        if (S4.map && (r3.spotLightMap[y2] = S4.map, y2++, i4.updateMatrices(S4), S4.castShadow && b2++), r3.spotLightMatrix[p2] = i4.matrix, S4.castShadow) {
          let e26 = n2.get(S4);
          e26.shadowIntensity = i4.intensity, e26.shadowBias = i4.bias, e26.shadowNormalBias = i4.normalBias, e26.shadowRadius = i4.radius, e26.shadowMapSize = i4.mapSize, r3.spotShadow[p2] = e26, r3.spotShadowMap[p2] = E2, v2++;
        }
        p2++;
      } else if (S4.isRectAreaLight) {
        let e25 = t2.get(S4);
        e25.color.copy(C2).multiplyScalar(w2), e25.halfWidth.set(S4.width * 0.5, 0, 0), e25.halfHeight.set(0, S4.height * 0.5, 0), r3.rectArea[m2] = e25, m2++;
      } else if (S4.isPointLight) {
        let e25 = t2.get(S4);
        if (e25.color.copy(S4.color).multiplyScalar(S4.intensity), e25.distance = S4.distance, e25.decay = S4.decay, S4.castShadow) {
          let e26 = S4.shadow, t3 = n2.get(S4);
          t3.shadowIntensity = e26.intensity, t3.shadowBias = e26.bias, t3.shadowNormalBias = e26.normalBias, t3.shadowRadius = e26.radius, t3.shadowMapSize = e26.mapSize, t3.shadowCameraNear = e26.camera.near, t3.shadowCameraFar = e26.camera.far, r3.pointShadow[f2] = t3, r3.pointShadowMap[f2] = E2, r3.pointShadowMatrix[f2] = S4.shadow.matrix, _2++;
        }
        r3.point[f2] = e25, f2++;
      } else if (S4.isHemisphereLight) {
        let e25 = t2.get(S4);
        e25.skyColor.copy(S4.color).multiplyScalar(w2), e25.groundColor.copy(S4.groundColor).multiplyScalar(w2), r3.hemi[h2] = e25, h2++;
      }
    }
    m2 > 0 && (e23.has(`OES_texture_float_linear`) === true ? (r3.rectAreaLTC1 = $.LTC_FLOAT_1, r3.rectAreaLTC2 = $.LTC_FLOAT_2) : (r3.rectAreaLTC1 = $.LTC_HALF_1, r3.rectAreaLTC2 = $.LTC_HALF_2)), r3.ambient[0] = a3, r3.ambient[1] = o3, r3.ambient[2] = s3;
    let S2 = r3.hash;
    (S2.sunLength !== c3 || S2.directionalLength !== d2 || S2.pointLength !== f2 || S2.spotLength !== p2 || S2.rectAreaLength !== m2 || S2.hemiLength !== h2 || S2.numSunShadows !== l2 || S2.numDirectionalShadows !== g2 || S2.numPointShadows !== _2 || S2.numSpotShadows !== v2 || S2.numSpotMaps !== y2 || S2.numLightProbes !== x2) && (r3.sun.length = c3, r3.directional.length = d2, r3.spot.length = p2, r3.rectArea.length = m2, r3.point.length = f2, r3.hemi.length = h2, r3.sunShadow.length = l2, r3.sunShadowMap.length = l2, r3.sunShadowMatrix.length = u2, r3.sunShadowCascade.length = u2, r3.directionalShadow.length = g2, r3.directionalShadowMap.length = g2, r3.directionalShadowMatrix.length = g2, r3.pointShadow.length = _2, r3.pointShadowMap.length = _2, r3.pointShadowMatrix.length = _2, r3.spotShadow.length = v2, r3.spotShadowMap.length = v2, r3.spotLightMatrix.length = v2 + y2 - b2, r3.spotLightMap.length = y2, r3.numSpotLightShadowsWithMaps = b2, r3.numLightProbes = x2, S2.sunLength = c3, S2.directionalLength = d2, S2.pointLength = f2, S2.spotLength = p2, S2.rectAreaLength = m2, S2.hemiLength = h2, S2.numSunShadows = l2, S2.numDirectionalShadows = g2, S2.numPointShadows = _2, S2.numSpotShadows = v2, S2.numSpotMaps = y2, S2.numLightProbes = x2, r3.version = Qc++);
  }
  function c2(e24, t3) {
    let n3 = 0, s3 = 0, c3 = 0, l2 = 0, u2 = 0, d2 = 0, f2 = t3.matrixWorldInverse;
    for (let t4 = 0, p2 = e24.length; t4 < p2; t4++) {
      let p3 = e24[t4];
      if (p3.isSunLight) {
        let e25 = r3.sun[n3];
        e25.direction.setFromMatrixPosition(p3.matrixWorld), e25.direction.transformDirection(f2), n3++;
      } else if (p3.isDirectionalLight) {
        let e25 = r3.directional[s3];
        e25.direction.setFromMatrixPosition(p3.matrixWorld), i2.setFromMatrixPosition(p3.target.matrixWorld), e25.direction.sub(i2), e25.direction.transformDirection(f2), s3++;
      } else if (p3.isSpotLight) {
        let e25 = r3.spot[l2];
        e25.position.setFromMatrixPosition(p3.matrixWorld), e25.position.applyMatrix4(f2), e25.direction.setFromMatrixPosition(p3.matrixWorld), i2.setFromMatrixPosition(p3.target.matrixWorld), e25.direction.sub(i2), e25.direction.transformDirection(f2), l2++;
      } else if (p3.isRectAreaLight) {
        let e25 = r3.rectArea[u2];
        e25.position.setFromMatrixPosition(p3.matrixWorld), e25.position.applyMatrix4(f2), o2.identity(), a2.copy(p3.matrixWorld), a2.premultiply(f2), o2.extractRotation(a2), e25.halfWidth.set(p3.width * 0.5, 0, 0), e25.halfHeight.set(0, p3.height * 0.5, 0), e25.halfWidth.applyMatrix4(o2), e25.halfHeight.applyMatrix4(o2), u2++;
      } else if (p3.isPointLight) {
        let e25 = r3.point[c3];
        e25.position.setFromMatrixPosition(p3.matrixWorld), e25.position.applyMatrix4(f2), c3++;
      } else if (p3.isHemisphereLight) {
        let e25 = r3.hemi[d2];
        e25.direction.setFromMatrixPosition(p3.matrixWorld), e25.direction.transformDirection(f2), d2++;
      }
    }
  }
  return { setup: s2, setupView: c2, state: r3 };
}
function tl(e23) {
  let t2 = new el(e23), n2 = [], r3 = [], i2 = [];
  function a2(e24) {
    u2.camera = e24, n2.length = 0, r3.length = 0, i2.length = 0;
  }
  function o2(e24) {
    e24.isLightProbeGrid ? i2.push(e24) : n2.push(e24);
  }
  function s2(e24) {
    r3.push(e24);
  }
  function c2() {
    t2.setup(n2), i2.sort((e24, t3) => e24.priority - t3.priority || e24.id - t3.id);
  }
  function l2(e24) {
    t2.setupView(n2, e24);
  }
  let u2 = { lightsArray: n2, shadowsArray: r3, lightProbeGridArray: i2, camera: null, lights: t2, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: a2, state: u2, setupLights: c2, setupLightsView: l2, pushLight: o2, pushShadow: s2 };
}
function nl(e23) {
  let t2 = /* @__PURE__ */ new WeakMap();
  function n2(n3, r4 = 0) {
    let i2 = t2.get(n3), a2;
    return i2 === void 0 ? (a2 = new tl(e23), t2.set(n3, [a2])) : r4 >= i2.length ? (a2 = new tl(e23), i2.push(a2)) : a2 = i2[r4], a2;
  }
  function r3() {
    t2 = /* @__PURE__ */ new WeakMap();
  }
  return { get: n2, dispose: r3 };
}
var rl = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, il = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, al = [new W(1, 0, 0), new W(-1, 0, 0), new W(0, 1, 0), new W(0, -1, 0), new W(0, 0, 1), new W(0, 0, -1)], ol = [new W(0, -1, 0), new W(0, -1, 0), new W(0, 0, 1), new W(0, 0, -1), new W(0, -1, 0), new W(0, -1, 0)], sl = new Y(), cl = new W(), ll = new W();
function ul(e23, t2, n2) {
  let a2 = new Hr(), o2 = new U(), s2 = new U(), d2 = new $e(), f2 = new ea(), p2 = new ta(), m2 = {}, g2 = n2.maxTextureSize, _2 = { 0: 1, 1: 0, 2: 2 }, v2 = new Yi({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new U() }, radius: { value: 4 } }, vertexShader: rl, fragmentShader: il }), b2 = v2.clone();
  b2.defines.HORIZONTAL_PASS = 1;
  let x2 = new Rn();
  x2.setAttribute(`position`, new wn(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let S2 = new fr(x2, v2), C2 = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = 1;
  let w2 = this.type;
  this.render = function(t3, n3, f3) {
    if (C2.enabled === false || C2.autoUpdate === false && C2.needsUpdate === false || t3.length === 0) return;
    this.type === 2 && (R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`), this.type = 1);
    let p3 = e23.getRenderTarget(), m3 = e23.getActiveCubeFace(), _3 = e23.getActiveMipmapLevel(), v3 = e23.state;
    v3.setBlending(0), v3.buffers.depth.getReversed() === true ? v3.buffers.color.setClear(0, 0, 0, 0) : v3.buffers.color.setClear(1, 1, 1, 1), v3.buffers.depth.setTest(true), v3.setScissorTest(false);
    let b3 = w2 !== this.type;
    b3 && n3.traverse(function(e24) {
      e24.material && (Array.isArray(e24.material) ? e24.material.forEach((e25) => e25.needsUpdate = true) : e24.material.needsUpdate = true);
    });
    for (let p4 = 0, m4 = t3.length; p4 < m4; p4++) {
      let m5 = t3[p4], _4 = m5.shadow;
      if (_4 === void 0) {
        R(`WebGLShadowMap:`, m5, `has no shadow.`);
        continue;
      }
      if (_4.autoUpdate === false && _4.needsUpdate === false) continue;
      o2.copy(_4.mapSize);
      let x3 = _4.getFrameExtents();
      o2.multiply(x3), s2.copy(_4.mapSize), (o2.x > g2 || o2.y > g2) && (o2.x > g2 && (s2.x = Math.floor(g2 / x3.x), o2.x = s2.x * x3.x, _4.mapSize.x = s2.x), o2.y > g2 && (s2.y = Math.floor(g2 / x3.y), o2.y = s2.y * x3.y, _4.mapSize.y = s2.y));
      let S3 = e23.state.buffers.depth.getReversed();
      if (_4.camera._reversedDepth = S3, _4.map === null || b3 === true) {
        if (_4.map !== null && (_4.map.depthTexture !== null && (_4.map.depthTexture.dispose(), _4.map.depthTexture = null), _4.map.dispose()), this.type === 3) {
          if (m5.isPointLight) {
            R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);
            continue;
          }
          _4.map = new tt(o2.x, o2.y, { format: y, type: u, minFilter: i, magFilter: i, generateMipmaps: false }), _4.map.texture.name = m5.name + `.shadowMap`, _4.map.depthTexture = new ei(o2.x, o2.y, l), _4.map.depthTexture.name = m5.name + `.shadowMapDepth`, _4.map.depthTexture.format = h, _4.map.depthTexture.compareFunction = null, _4.map.depthTexture.minFilter = r, _4.map.depthTexture.magFilter = r;
        } else m5.isPointLight ? (_4.map = new Do(o2.x), _4.map.depthTexture = new ti(o2.x, c)) : (_4.map = new tt(o2.x, o2.y), _4.map.depthTexture = new ei(o2.x, o2.y, c)), _4.map.depthTexture.name = m5.name + `.shadowMap`, _4.map.depthTexture.format = h, this.type === 1 ? (_4.map.depthTexture.compareFunction = S3 ? 518 : 515, _4.map.depthTexture.minFilter = i, _4.map.depthTexture.magFilter = i) : (_4.map.depthTexture.compareFunction = null, _4.map.depthTexture.minFilter = r, _4.map.depthTexture.magFilter = r);
        _4.camera.updateProjectionMatrix();
      }
      _4.map.isWebGLCubeRenderTarget !== true && (_4.map.width !== o2.x || _4.map.height !== o2.y) && _4.map.setSize(o2.x, o2.y);
      let C3 = _4.map.isWebGLCubeRenderTarget ? 6 : _4.getViewportCount();
      m5.isPointLight !== true && _4.updateMatrices(m5, f3);
      let w3 = _4.camera.layers.mask & 4294967294 ? _4.camera.layers : f3.layers;
      for (let t4 = 0; t4 < C3; t4++) {
        let r3 = _4.getCamera(t4);
        if (m5.isPointLight) {
          let e24 = _4.camera, n4 = _4.matrix, r4 = m5.distance || e24.far;
          r4 !== e24.far && (e24.far = r4, e24.updateProjectionMatrix()), cl.setFromMatrixPosition(m5.matrixWorld), e24.position.copy(cl), ll.copy(e24.position), ll.add(al[t4]), e24.up.copy(ol[t4]), e24.lookAt(ll), e24.updateMatrixWorld(), n4.makeTranslation(-cl.x, -cl.y, -cl.z), sl.multiplyMatrices(e24.projectionMatrix, e24.matrixWorldInverse), _4._frustum.setFromProjectionMatrix(sl, e24.coordinateSystem, e24.reversedDepth);
        }
        if (_4.map.isWebGLCubeRenderTarget) e23.setRenderTarget(_4.map, t4), e23.clear();
        else {
          t4 === 0 && (e23.setRenderTarget(_4.map), e23.clear());
          let n4 = _4.getViewport(t4);
          d2.set(s2.x * n4.x, s2.y * n4.y, s2.x * n4.z, s2.y * n4.w), v3.viewport(d2);
        }
        a2 = _4.getFrustum(t4), D2(n3, f3, r3, m5, w3, this.type);
      }
      _4.isPointLightShadow !== true && this.type === 3 && T2(_4, f3), _4.needsUpdate = false;
    }
    w2 = this.type, C2.needsUpdate = false, e23.setRenderTarget(p3, m3, _3);
  };
  function T2(n3, r3) {
    let i2 = t2.update(S2);
    v2.defines.VSM_SAMPLES !== n3.blurSamples && (v2.defines.VSM_SAMPLES = n3.blurSamples, b2.defines.VSM_SAMPLES = n3.blurSamples, v2.needsUpdate = true, b2.needsUpdate = true), n3.mapPass === null ? n3.mapPass = new tt(o2.x, o2.y, { format: y, type: u }) : (n3.mapPass.width !== n3.map.width || n3.mapPass.height !== n3.map.height) && n3.mapPass.setSize(n3.map.width, n3.map.height), v2.uniforms.shadow_pass.value = n3.map.depthTexture, v2.uniforms.resolution.value.set(n3.map.width, n3.map.height), v2.uniforms.radius.value = n3.radius, e23.setRenderTarget(n3.mapPass), e23.clear(), e23.renderBufferDirect(r3, null, i2, v2, S2, null), b2.uniforms.shadow_pass.value = n3.mapPass.texture, b2.uniforms.resolution.value.set(n3.map.width, n3.map.height), b2.uniforms.radius.value = n3.radius, e23.setRenderTarget(n3.map), e23.clear(), e23.renderBufferDirect(r3, null, i2, b2, S2, null);
  }
  function E2(t3, n3, r3, i2) {
    let a3 = null, o3 = r3.isPointLight === true ? t3.customDistanceMaterial : t3.customDepthMaterial;
    if (o3 !== void 0) a3 = o3;
    else if (a3 = r3.isPointLight === true ? p2 : f2, e23.localClippingEnabled && n3.clipShadows === true && Array.isArray(n3.clippingPlanes) && n3.clippingPlanes.length !== 0 || n3.displacementMap && n3.displacementScale !== 0 || n3.alphaMap && n3.alphaTest > 0 || n3.map && n3.alphaTest > 0 || n3.alphaToCoverage === true) {
      let e24 = a3.uuid, t4 = n3.uuid, r4 = m2[e24];
      r4 === void 0 && (r4 = {}, m2[e24] = r4);
      let i3 = r4[t4];
      i3 === void 0 && (i3 = a3.clone(), r4[t4] = i3, n3.addEventListener(`dispose`, O2)), a3 = i3;
    }
    if (a3.visible = n3.visible, a3.wireframe = n3.wireframe, i2 === 3 ? a3.side = n3.shadowSide === null ? n3.side : n3.shadowSide : a3.side = n3.shadowSide === null ? _2[n3.side] : n3.shadowSide, a3.alphaMap = n3.alphaMap, a3.alphaTest = n3.alphaToCoverage === true ? 0.5 : n3.alphaTest, a3.map = n3.map, a3.clipShadows = n3.clipShadows, a3.clippingPlanes = n3.clippingPlanes, a3.clipIntersection = n3.clipIntersection, a3.displacementMap = n3.displacementMap, a3.displacementScale = n3.displacementScale, a3.displacementBias = n3.displacementBias, a3.wireframeLinewidth = n3.wireframeLinewidth, a3.linewidth = n3.linewidth, r3.isPointLight === true && a3.isMeshDistanceMaterial === true) {
      let t4 = e23.properties.get(a3);
      t4.light = r3;
    }
    return a3;
  }
  function D2(n3, r3, i2, o3, s3, c2) {
    if (n3.visible === false) return;
    if (n3.layers.test(s3) && (n3.isMesh || n3.isLine || n3.isPoints) && (n3.castShadow || n3.receiveShadow && c2 === 3) && (!n3.frustumCulled || n3.intersectsFrustum(a2))) {
      n3.modelViewMatrix.multiplyMatrices(i2.matrixWorldInverse, n3.matrixWorld);
      let a3 = t2.update(n3), s4 = n3.material;
      if (Array.isArray(s4)) {
        let t3 = a3.groups;
        for (let l3 = 0, u2 = t3.length; l3 < u2; l3++) {
          let u3 = t3[l3], d3 = s4[u3.materialIndex];
          if (d3 && d3.visible) {
            let t4 = E2(n3, d3, o3, c2);
            n3.onBeforeShadow(e23, n3, r3, i2, a3, t4, u3), e23.renderBufferDirect(i2, null, a3, t4, n3, u3), n3.onAfterShadow(e23, n3, r3, i2, a3, t4, u3);
          }
        }
      } else if (s4.visible) {
        let t3 = E2(n3, s4, o3, c2);
        n3.onBeforeShadow(e23, n3, r3, i2, a3, t3, null), e23.renderBufferDirect(i2, null, a3, t3, n3, null), n3.onAfterShadow(e23, n3, r3, i2, a3, t3, null);
      }
    }
    let l2 = n3.children;
    for (let e24 = 0, t3 = l2.length; e24 < t3; e24++) D2(l2[e24], r3, i2, o3, s3, c2);
  }
  function O2(e24) {
    e24.target.removeEventListener(`dispose`, O2);
    for (let t3 in m2) {
      let n3 = m2[t3], r3 = e24.target.uuid;
      r3 in n3 && (n3[r3].dispose(), delete n3[r3]);
    }
  }
}
function dl(e23, t2) {
  function n2() {
    let t3 = false, n3 = new $e(), r4 = null, i3 = new $e(0, 0, 0, 0);
    return { setMask: function(n4) {
      r4 !== n4 && !t3 && (e23.colorMask(n4, n4, n4, n4), r4 = n4);
    }, setLocked: function(e24) {
      t3 = e24;
    }, setClear: function(t4, r5, a3, o3, s3) {
      s3 === true && (t4 *= o3, r5 *= o3, a3 *= o3), n3.set(t4, r5, a3, o3), i3.equals(n3) === false && (e23.clearColor(t4, r5, a3, o3), i3.copy(n3));
    }, reset: function() {
      t3 = false, r4 = null, i3.set(-1, 0, 0, 0);
    } };
  }
  function r3() {
    let n3 = false, r4 = false, i3 = null, a3 = null, o3 = null;
    return { setReversed: function(e24) {
      if (r4 !== e24) {
        let n4 = t2.get(`EXT_clip_control`);
        e24 ? n4.clipControlEXT(n4.LOWER_LEFT_EXT, n4.ZERO_TO_ONE_EXT) : n4.clipControlEXT(n4.LOWER_LEFT_EXT, n4.NEGATIVE_ONE_TO_ONE_EXT), r4 = e24;
        let i4 = o3;
        o3 = null, this.setClear(i4);
      }
    }, getReversed: function() {
      return r4;
    }, setTest: function(t3) {
      t3 ? oe2(e23.DEPTH_TEST) : se2(e23.DEPTH_TEST);
    }, setMask: function(t3) {
      i3 !== t3 && !n3 && (e23.depthMask(t3), i3 = t3);
    }, setFunc: function(t3) {
      if (r4 && (t3 = de[t3]), a3 !== t3) {
        switch (t3) {
          case 0:
            e23.depthFunc(e23.NEVER);
            break;
          case 1:
            e23.depthFunc(e23.ALWAYS);
            break;
          case 2:
            e23.depthFunc(e23.LESS);
            break;
          case 3:
            e23.depthFunc(e23.LEQUAL);
            break;
          case 4:
            e23.depthFunc(e23.EQUAL);
            break;
          case 5:
            e23.depthFunc(e23.GEQUAL);
            break;
          case 6:
            e23.depthFunc(e23.GREATER);
            break;
          case 7:
            e23.depthFunc(e23.NOTEQUAL);
            break;
          default:
            e23.depthFunc(e23.LEQUAL);
        }
        a3 = t3;
      }
    }, setLocked: function(e24) {
      n3 = e24;
    }, setClear: function(t3) {
      o3 !== t3 && (o3 = t3, r4 && (t3 = 1 - t3), e23.clearDepth(t3));
    }, reset: function() {
      n3 = false, i3 = null, a3 = null, o3 = null, r4 = false;
    } };
  }
  function i2() {
    let t3 = false, n3 = null, r4 = null, i3 = null, a3 = null, o3 = null, s3 = null, c3 = null, l3 = null;
    return { setTest: function(n4) {
      t3 || (n4 ? oe2(e23.STENCIL_TEST) : se2(e23.STENCIL_TEST));
    }, setMask: function(r5) {
      n3 !== r5 && !t3 && (e23.stencilMask(r5), n3 = r5);
    }, setFunc: function(t4, n4, o4) {
      (r4 !== t4 || i3 !== n4 || a3 !== o4) && (e23.stencilFunc(t4, n4, o4), r4 = t4, i3 = n4, a3 = o4);
    }, setOp: function(t4, n4, r5) {
      (o3 !== t4 || s3 !== n4 || c3 !== r5) && (e23.stencilOp(t4, n4, r5), o3 = t4, s3 = n4, c3 = r5);
    }, setLocked: function(e24) {
      t3 = e24;
    }, setClear: function(t4) {
      l3 !== t4 && (e23.clearStencil(t4), l3 = t4);
    }, reset: function() {
      t3 = false, n3 = null, r4 = null, i3 = null, a3 = null, o3 = null, s3 = null, c3 = null, l3 = null;
    } };
  }
  let a2 = new n2(), o2 = new r3(), s2 = new i2(), c2 = {}, l2 = /* @__PURE__ */ new WeakMap(), u2 = {}, d2 = {}, f2 = {}, p2 = /* @__PURE__ */ new WeakMap(), m2 = [], h2 = null, g2 = false, _2 = null, v2 = null, y2 = null, b2 = null, x2 = null, S2 = null, C2 = null, w2 = new X(0, 0, 0), T2 = 0, E2 = false, D2 = null, O2 = null, k2 = null, A2 = null, j2 = null, M2 = e23.getParameter(e23.MAX_COMBINED_TEXTURE_IMAGE_UNITS), N2 = false, P2 = 0, ee2 = e23.getParameter(e23.VERSION);
  ee2.indexOf(`WebGL`) === -1 ? ee2.indexOf(`OpenGL ES`) !== -1 && (P2 = parseFloat(/^OpenGL ES (\d)/.exec(ee2)[1]), N2 = P2 >= 2) : (P2 = parseFloat(/^WebGL (\d)/.exec(ee2)[1]), N2 = P2 >= 1);
  let F2 = null, I2 = {}, te2 = e23.getParameter(e23.SCISSOR_BOX), ne2 = e23.getParameter(e23.VIEWPORT), L2 = new $e().fromArray(te2), re2 = new $e().fromArray(ne2);
  function ie2(t3, n3, r4, i3) {
    let a3 = new Uint8Array(4), o3 = e23.createTexture();
    e23.bindTexture(t3, o3), e23.texParameteri(t3, e23.TEXTURE_MIN_FILTER, e23.NEAREST), e23.texParameteri(t3, e23.TEXTURE_MAG_FILTER, e23.NEAREST);
    for (let o4 = 0; o4 < r4; o4++) t3 === e23.TEXTURE_3D || t3 === e23.TEXTURE_2D_ARRAY ? e23.texImage3D(n3, 0, e23.RGBA, 1, 1, i3, 0, e23.RGBA, e23.UNSIGNED_BYTE, a3) : e23.texImage2D(n3 + o4, 0, e23.RGBA, 1, 1, 0, e23.RGBA, e23.UNSIGNED_BYTE, a3);
    return o3;
  }
  let ae2 = {};
  ae2[e23.TEXTURE_2D] = ie2(e23.TEXTURE_2D, e23.TEXTURE_2D, 1), ae2[e23.TEXTURE_CUBE_MAP] = ie2(e23.TEXTURE_CUBE_MAP, e23.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ae2[e23.TEXTURE_2D_ARRAY] = ie2(e23.TEXTURE_2D_ARRAY, e23.TEXTURE_2D_ARRAY, 1, 1), ae2[e23.TEXTURE_3D] = ie2(e23.TEXTURE_3D, e23.TEXTURE_3D, 1, 1), a2.setClear(0, 0, 0, 1), o2.setClear(1), s2.setClear(0), oe2(e23.DEPTH_TEST), o2.setFunc(3), me2(false), he2(1), oe2(e23.CULL_FACE), B2(0);
  function oe2(t3) {
    u2[t3] !== true && (e23.enable(t3), u2[t3] = true);
  }
  function se2(t3) {
    u2[t3] !== false && (e23.disable(t3), u2[t3] = false);
  }
  function ce2(t3, n3) {
    return f2[t3] !== n3 && (e23.bindFramebuffer(t3, n3), f2[t3] = n3, t3 === e23.DRAW_FRAMEBUFFER && (f2[e23.FRAMEBUFFER] = n3), t3 === e23.FRAMEBUFFER && (f2[e23.DRAW_FRAMEBUFFER] = n3), true);
  }
  function R2(t3, n3) {
    let r4 = m2, i3 = false;
    if (t3) {
      r4 = p2.get(n3), r4 === void 0 && (r4 = [], p2.set(n3, r4));
      let a3 = t3.textures;
      if (r4.length !== a3.length || r4[0] !== e23.COLOR_ATTACHMENT0) {
        for (let t4 = 0, n4 = a3.length; t4 < n4; t4++) r4[t4] = e23.COLOR_ATTACHMENT0 + t4;
        r4.length = a3.length, i3 = true;
      }
    } else r4[0] !== e23.BACK && (r4[0] = e23.BACK, i3 = true);
    i3 && e23.drawBuffers(r4);
  }
  function le2(t3) {
    return h2 !== t3 && (e23.useProgram(t3), h2 = t3, true);
  }
  let ue2 = { 100: e23.FUNC_ADD, 101: e23.FUNC_SUBTRACT, 102: e23.FUNC_REVERSE_SUBTRACT };
  ue2[103] = e23.MIN, ue2[104] = e23.MAX;
  let fe2 = { 200: e23.ZERO, 201: e23.ONE, 202: e23.SRC_COLOR, 204: e23.SRC_ALPHA, 210: e23.SRC_ALPHA_SATURATE, 208: e23.DST_COLOR, 206: e23.DST_ALPHA, 203: e23.ONE_MINUS_SRC_COLOR, 205: e23.ONE_MINUS_SRC_ALPHA, 209: e23.ONE_MINUS_DST_COLOR, 207: e23.ONE_MINUS_DST_ALPHA, 211: e23.CONSTANT_COLOR, 212: e23.ONE_MINUS_CONSTANT_COLOR, 213: e23.CONSTANT_ALPHA, 214: e23.ONE_MINUS_CONSTANT_ALPHA };
  function B2(t3, n3, r4, i3, a3, o3, s3, c3, l3, u3) {
    if (t3 === 0) g2 === true && (se2(e23.BLEND), g2 = false);
    else if (g2 === false && (oe2(e23.BLEND), g2 = true), t3 !== 5) {
      if (t3 !== _2 || u3 !== E2) {
        if ((v2 !== 100 || x2 !== 100) && (e23.blendEquation(e23.FUNC_ADD), v2 = 100, x2 = 100), u3) switch (t3) {
          case 1:
            e23.blendFuncSeparate(e23.ONE, e23.ONE_MINUS_SRC_ALPHA, e23.ONE, e23.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            e23.blendFunc(e23.ONE, e23.ONE);
            break;
          case 3:
            e23.blendFuncSeparate(e23.ZERO, e23.ONE_MINUS_SRC_COLOR, e23.ZERO, e23.ONE);
            break;
          case 4:
            e23.blendFuncSeparate(e23.DST_COLOR, e23.ONE_MINUS_SRC_ALPHA, e23.ZERO, e23.ONE);
            break;
          default:
            z(`WebGLState: Invalid blending: `, t3);
        }
        else switch (t3) {
          case 1:
            e23.blendFuncSeparate(e23.SRC_ALPHA, e23.ONE_MINUS_SRC_ALPHA, e23.ONE, e23.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            e23.blendFuncSeparate(e23.SRC_ALPHA, e23.ONE, e23.ONE, e23.ONE);
            break;
          case 3:
            z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);
            break;
          case 4:
            z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);
            break;
          default:
            z(`WebGLState: Invalid blending: `, t3);
        }
        y2 = null, b2 = null, S2 = null, C2 = null, w2.set(0, 0, 0), T2 = 0, _2 = t3, E2 = u3;
      }
    } else a3 ||= n3, o3 ||= r4, s3 ||= i3, (n3 !== v2 || a3 !== x2) && (e23.blendEquationSeparate(ue2[n3], ue2[a3]), v2 = n3, x2 = a3), (r4 !== y2 || i3 !== b2 || o3 !== S2 || s3 !== C2) && (e23.blendFuncSeparate(fe2[r4], fe2[i3], fe2[o3], fe2[s3]), y2 = r4, b2 = i3, S2 = o3, C2 = s3), (c3.equals(w2) === false || l3 !== T2) && (e23.blendColor(c3.r, c3.g, c3.b, l3), w2.copy(c3), T2 = l3), _2 = t3, E2 = false;
  }
  function pe2(t3, n3) {
    t3.side === 2 ? se2(e23.CULL_FACE) : oe2(e23.CULL_FACE);
    let r4 = t3.side === 1;
    n3 && (r4 = !r4), me2(r4), t3.blending === 1 && t3.transparent === false ? B2(0) : B2(t3.blending, t3.blendEquation, t3.blendSrc, t3.blendDst, t3.blendEquationAlpha, t3.blendSrcAlpha, t3.blendDstAlpha, t3.blendColor, t3.blendAlpha, t3.premultipliedAlpha), o2.setFunc(t3.depthFunc), o2.setTest(t3.depthTest), o2.setMask(t3.depthWrite), a2.setMask(t3.colorWrite);
    let i3 = t3.stencilWrite;
    s2.setTest(i3), i3 && (s2.setMask(t3.stencilWriteMask), s2.setFunc(t3.stencilFunc, t3.stencilRef, t3.stencilFuncMask), s2.setOp(t3.stencilFail, t3.stencilZFail, t3.stencilZPass)), V2(t3.polygonOffset, t3.polygonOffsetFactor, t3.polygonOffsetUnits), t3.alphaToCoverage === true ? oe2(e23.SAMPLE_ALPHA_TO_COVERAGE) : se2(e23.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function me2(t3) {
    D2 !== t3 && (t3 ? e23.frontFace(e23.CW) : e23.frontFace(e23.CCW), D2 = t3);
  }
  function he2(t3) {
    t3 === 0 ? se2(e23.CULL_FACE) : (oe2(e23.CULL_FACE), t3 !== O2 && (t3 === 1 ? e23.cullFace(e23.BACK) : t3 === 2 ? e23.cullFace(e23.FRONT) : e23.cullFace(e23.FRONT_AND_BACK))), O2 = t3;
  }
  function ge2(t3) {
    t3 !== k2 && (N2 && e23.lineWidth(t3), k2 = t3);
  }
  function V2(t3, n3, r4) {
    t3 ? (oe2(e23.POLYGON_OFFSET_FILL), (A2 !== n3 || j2 !== r4) && (A2 = n3, j2 = r4, o2.getReversed() && (n3 = -n3, r4 = -r4), e23.polygonOffset(n3, r4))) : se2(e23.POLYGON_OFFSET_FILL);
  }
  function _e2(t3) {
    t3 ? oe2(e23.SCISSOR_TEST) : se2(e23.SCISSOR_TEST);
  }
  function ve2(t3) {
    t3 === void 0 && (t3 = e23.TEXTURE0 + M2 - 1), F2 !== t3 && (e23.activeTexture(t3), F2 = t3);
  }
  function ye2(t3, n3, r4) {
    r4 === void 0 && (r4 = F2 === null ? e23.TEXTURE0 + M2 - 1 : F2);
    let i3 = I2[r4];
    i3 === void 0 && (i3 = { type: void 0, texture: void 0 }, I2[r4] = i3), (i3.type !== t3 || i3.texture !== n3) && (F2 !== r4 && (e23.activeTexture(r4), F2 = r4), e23.bindTexture(t3, n3 || ae2[t3]), i3.type = t3, i3.texture = n3);
  }
  function be2() {
    let t3 = I2[F2];
    t3 !== void 0 && t3.type !== void 0 && (e23.bindTexture(t3.type, null), t3.type = void 0, t3.texture = void 0);
  }
  function xe2() {
    try {
      e23.compressedTexImage2D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function Se2() {
    try {
      e23.compressedTexImage3D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function Ce2() {
    try {
      e23.texSubImage2D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function we2() {
    try {
      e23.texSubImage3D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function Te2() {
    try {
      e23.compressedTexSubImage2D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function Ee2() {
    try {
      e23.compressedTexSubImage3D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function De2() {
    try {
      e23.texStorage2D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function Oe2() {
    try {
      e23.texStorage3D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function ke2() {
    try {
      e23.texImage2D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function Ae2() {
    try {
      e23.texImage3D(...arguments);
    } catch (e24) {
      z(`WebGLState:`, e24);
    }
  }
  function je2(t3) {
    return d2[t3] === void 0 ? e23.getParameter(t3) : d2[t3];
  }
  function Me2(t3, n3) {
    d2[t3] !== n3 && (e23.pixelStorei(t3, n3), d2[t3] = n3);
  }
  function Ne2(t3) {
    L2.equals(t3) === false && (e23.scissor(t3.x, t3.y, t3.z, t3.w), L2.copy(t3));
  }
  function Pe2(t3) {
    re2.equals(t3) === false && (e23.viewport(t3.x, t3.y, t3.z, t3.w), re2.copy(t3));
  }
  function H2(t3, n3) {
    let r4 = l2.get(n3);
    r4 === void 0 && (r4 = /* @__PURE__ */ new WeakMap(), l2.set(n3, r4));
    let i3 = r4.get(t3);
    i3 === void 0 && (i3 = e23.getUniformBlockIndex(n3, t3.name), e23.uniformBlockBinding(n3, i3, i3), r4.set(t3, i3));
  }
  function Fe2(t3, n3, r4) {
    let i3 = l2.get(n3).get(t3);
    c2[i3] !== r4 && (e23.bindBufferBase(e23.UNIFORM_BUFFER, i3, r4), c2[i3] = r4);
  }
  function Ie2() {
    e23.disable(e23.BLEND), e23.disable(e23.CULL_FACE), e23.disable(e23.DEPTH_TEST), e23.disable(e23.POLYGON_OFFSET_FILL), e23.disable(e23.SCISSOR_TEST), e23.disable(e23.STENCIL_TEST), e23.disable(e23.SAMPLE_ALPHA_TO_COVERAGE), e23.blendEquation(e23.FUNC_ADD), e23.blendFunc(e23.ONE, e23.ZERO), e23.blendFuncSeparate(e23.ONE, e23.ZERO, e23.ONE, e23.ZERO), e23.blendColor(0, 0, 0, 0), e23.colorMask(true, true, true, true), e23.clearColor(0, 0, 0, 0), e23.depthMask(true), e23.depthFunc(e23.LESS), o2.setReversed(false), e23.clearDepth(1), e23.stencilMask(4294967295), e23.stencilFunc(e23.ALWAYS, 0, 4294967295), e23.stencilOp(e23.KEEP, e23.KEEP, e23.KEEP), e23.clearStencil(0), e23.cullFace(e23.BACK), e23.frontFace(e23.CCW), e23.polygonOffset(0, 0), e23.activeTexture(e23.TEXTURE0), e23.bindFramebuffer(e23.FRAMEBUFFER, null), e23.bindFramebuffer(e23.DRAW_FRAMEBUFFER, null), e23.bindFramebuffer(e23.READ_FRAMEBUFFER, null), e23.useProgram(null), e23.lineWidth(1), e23.scissor(0, 0, e23.canvas.width, e23.canvas.height), e23.viewport(0, 0, e23.canvas.width, e23.canvas.height), e23.pixelStorei(e23.PACK_ALIGNMENT, 4), e23.pixelStorei(e23.UNPACK_ALIGNMENT, 4), e23.pixelStorei(e23.UNPACK_FLIP_Y_WEBGL, false), e23.pixelStorei(e23.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e23.pixelStorei(e23.UNPACK_COLORSPACE_CONVERSION_WEBGL, e23.BROWSER_DEFAULT_WEBGL), e23.pixelStorei(e23.PACK_ROW_LENGTH, 0), e23.pixelStorei(e23.PACK_SKIP_PIXELS, 0), e23.pixelStorei(e23.PACK_SKIP_ROWS, 0), e23.pixelStorei(e23.UNPACK_ROW_LENGTH, 0), e23.pixelStorei(e23.UNPACK_IMAGE_HEIGHT, 0), e23.pixelStorei(e23.UNPACK_SKIP_PIXELS, 0), e23.pixelStorei(e23.UNPACK_SKIP_ROWS, 0), e23.pixelStorei(e23.UNPACK_SKIP_IMAGES, 0), u2 = {}, d2 = {}, F2 = null, I2 = {}, f2 = {}, c2 = {}, p2 = /* @__PURE__ */ new WeakMap(), m2 = [], h2 = null, g2 = false, _2 = null, v2 = null, y2 = null, b2 = null, x2 = null, S2 = null, C2 = null, w2 = new X(0, 0, 0), T2 = 0, E2 = false, D2 = null, O2 = null, k2 = null, A2 = null, j2 = null, L2.set(0, 0, e23.canvas.width, e23.canvas.height), re2.set(0, 0, e23.canvas.width, e23.canvas.height), a2.reset(), o2.reset(), s2.reset();
  }
  return { buffers: { color: a2, depth: o2, stencil: s2 }, enable: oe2, disable: se2, bindFramebuffer: ce2, drawBuffers: R2, useProgram: le2, setBlending: B2, setMaterial: pe2, setFlipSided: me2, setCullFace: he2, setLineWidth: ge2, setPolygonOffset: V2, setScissorTest: _e2, activeTexture: ve2, bindTexture: ye2, unbindTexture: be2, compressedTexImage2D: xe2, compressedTexImage3D: Se2, texImage2D: ke2, texImage3D: Ae2, pixelStorei: Me2, getParameter: je2, updateUBOMapping: H2, uniformBlockBinding: Fe2, texStorage2D: De2, texStorage3D: Oe2, texSubImage2D: Ce2, texSubImage3D: we2, compressedTexSubImage2D: Te2, compressedTexSubImage3D: Ee2, scissor: Ne2, viewport: Pe2, reset: Ie2 };
}
function fl(o2, s2, c2, l2, u2, d2, f2) {
  let p2 = s2.has(`WEBGL_multisampled_render_to_texture`) ? s2.get(`WEBGL_multisampled_render_to_texture`) : null, m2 = typeof navigator > `u` ? false : /OculusBrowser/g.test(navigator.userAgent), h2 = new U(), _2 = /* @__PURE__ */ new WeakMap(), v2 = /* @__PURE__ */ new Set(), y2, b2 = /* @__PURE__ */ new WeakMap(), x2 = /* @__PURE__ */ new Set(), S2 = new FinalizationRegistry((e23) => x2.delete(e23)), C2 = false;
  try {
    C2 = typeof OffscreenCanvas < `u` && new OffscreenCanvas(1, 1).getContext(`2d`) !== null;
  } catch {
  }
  function w2(e23, t2) {
    return C2 ? new OffscreenCanvas(e23, t2) : ie(`canvas`);
  }
  function T2(e23, t2, n2) {
    let r3 = 1, i2 = Te2(e23);
    if ((i2.width > n2 || i2.height > n2) && (r3 = n2 / Math.max(i2.width, i2.height)), r3 < 1) {
      if (typeof HTMLImageElement < `u` && e23 instanceof HTMLImageElement || typeof HTMLCanvasElement < `u` && e23 instanceof HTMLCanvasElement || typeof ImageBitmap < `u` && e23 instanceof ImageBitmap || typeof VideoFrame < `u` && e23 instanceof VideoFrame) {
        let n3 = Math.floor(r3 * i2.width), a2 = Math.floor(r3 * i2.height);
        y2 === void 0 && (y2 = w2(n3, a2));
        let o3 = t2 ? w2(n3, a2) : y2;
        return o3.width = n3, o3.height = a2, o3.getContext(`2d`).drawImage(e23, 0, 0, n3, a2), R(`WebGLRenderer: Texture has been resized from (` + i2.width + `x` + i2.height + `) to (` + n3 + `x` + a2 + `).`), o3;
      }
      return `data` in e23 && R(`WebGLRenderer: Image in DataTexture is too big (` + i2.width + `x` + i2.height + `).`), e23;
    }
    return e23;
  }
  function E2(e23) {
    return e23.generateMipmaps;
  }
  function D2(e23) {
    o2.generateMipmap(e23);
  }
  function O2(e23) {
    return e23.isWebGLCubeRenderTarget ? o2.TEXTURE_CUBE_MAP : e23.isWebGL3DRenderTarget ? o2.TEXTURE_3D : e23.isWebGLArrayRenderTarget || e23.isCompressedArrayTexture ? o2.TEXTURE_2D_ARRAY : o2.TEXTURE_2D;
  }
  function k2(e23, t2, n2, r3, i2, a2 = false) {
    if (e23 !== null) {
      if (o2[e23] !== void 0) return o2[e23];
      R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '` + e23 + `'`);
    }
    let c3;
    r3 && (c3 = s2.get(`EXT_texture_norm16`), c3 || R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));
    let l3 = t2;
    if (t2 === o2.RED && (n2 === o2.FLOAT && (l3 = o2.R32F), n2 === o2.HALF_FLOAT && (l3 = o2.R16F), n2 === o2.UNSIGNED_BYTE && (l3 = o2.R8), n2 === o2.UNSIGNED_SHORT && c3 && (l3 = c3.R16_EXT), n2 === o2.SHORT && c3 && (l3 = c3.R16_SNORM_EXT)), t2 === o2.RED_INTEGER && (n2 === o2.UNSIGNED_BYTE && (l3 = o2.R8UI), n2 === o2.UNSIGNED_SHORT && (l3 = o2.R16UI), n2 === o2.UNSIGNED_INT && (l3 = o2.R32UI), n2 === o2.BYTE && (l3 = o2.R8I), n2 === o2.SHORT && (l3 = o2.R16I), n2 === o2.INT && (l3 = o2.R32I)), t2 === o2.RG && (n2 === o2.FLOAT && (l3 = o2.RG32F), n2 === o2.HALF_FLOAT && (l3 = o2.RG16F), n2 === o2.UNSIGNED_BYTE && (l3 = o2.RG8), n2 === o2.UNSIGNED_SHORT && c3 && (l3 = c3.RG16_EXT), n2 === o2.SHORT && c3 && (l3 = c3.RG16_SNORM_EXT)), t2 === o2.RG_INTEGER && (n2 === o2.UNSIGNED_BYTE && (l3 = o2.RG8UI), n2 === o2.UNSIGNED_SHORT && (l3 = o2.RG16UI), n2 === o2.UNSIGNED_INT && (l3 = o2.RG32UI), n2 === o2.BYTE && (l3 = o2.RG8I), n2 === o2.SHORT && (l3 = o2.RG16I), n2 === o2.INT && (l3 = o2.RG32I)), t2 === o2.RGB_INTEGER && (n2 === o2.UNSIGNED_BYTE && (l3 = o2.RGB8UI), n2 === o2.UNSIGNED_SHORT && (l3 = o2.RGB16UI), n2 === o2.UNSIGNED_INT && (l3 = o2.RGB32UI), n2 === o2.BYTE && (l3 = o2.RGB8I), n2 === o2.SHORT && (l3 = o2.RGB16I), n2 === o2.INT && (l3 = o2.RGB32I)), t2 === o2.RGBA_INTEGER && (n2 === o2.UNSIGNED_BYTE && (l3 = o2.RGBA8UI), n2 === o2.UNSIGNED_SHORT && (l3 = o2.RGBA16UI), n2 === o2.UNSIGNED_INT && (l3 = o2.RGBA32UI), n2 === o2.BYTE && (l3 = o2.RGBA8I), n2 === o2.SHORT && (l3 = o2.RGBA16I), n2 === o2.INT && (l3 = o2.RGBA32I)), t2 === o2.RGB && (n2 === o2.UNSIGNED_SHORT && c3 && (l3 = c3.RGB16_EXT), n2 === o2.SHORT && c3 && (l3 = c3.RGB16_SNORM_EXT), n2 === o2.UNSIGNED_INT_5_9_9_9_REV && (l3 = o2.RGB9_E5), n2 === o2.UNSIGNED_INT_10F_11F_11F_REV && (l3 = o2.R11F_G11F_B10F)), t2 === o2.RGBA) {
      let e24 = a2 ? M : J.getTransfer(i2);
      n2 === o2.FLOAT && (l3 = o2.RGBA32F), n2 === o2.HALF_FLOAT && (l3 = o2.RGBA16F), n2 === o2.UNSIGNED_BYTE && (l3 = e24 === `srgb` ? o2.SRGB8_ALPHA8 : o2.RGBA8), n2 === o2.UNSIGNED_SHORT && c3 && (l3 = c3.RGBA16_EXT), n2 === o2.SHORT && c3 && (l3 = c3.RGBA16_SNORM_EXT), n2 === o2.UNSIGNED_SHORT_4_4_4_4 && (l3 = o2.RGBA4), n2 === o2.UNSIGNED_SHORT_5_5_5_1 && (l3 = o2.RGB5_A1);
    }
    return (l3 === o2.R16F || l3 === o2.R32F || l3 === o2.RG16F || l3 === o2.RG32F || l3 === o2.RGBA16F || l3 === o2.RGBA32F) && s2.get(`EXT_color_buffer_float`), l3;
  }
  function A2(e23, t2) {
    let n2;
    return e23 ? t2 === null || t2 === 1014 || t2 === 1020 ? n2 = o2.DEPTH24_STENCIL8 : t2 === 1015 ? n2 = o2.DEPTH32F_STENCIL8 : t2 === 1012 && (n2 = o2.DEPTH24_STENCIL8, R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)) : t2 === null || t2 === 1014 || t2 === 1020 ? n2 = o2.DEPTH_COMPONENT24 : t2 === 1015 ? n2 = o2.DEPTH_COMPONENT32F : t2 === 1012 && (n2 = o2.DEPTH_COMPONENT16), n2;
  }
  function j2(e23, t2) {
    return E2(e23) === true || e23.isFramebufferTexture && e23.minFilter !== 1003 && e23.minFilter !== 1006 ? Math.log2(Math.max(t2.width, t2.height)) + 1 : e23.mipmaps.length > 0 ? e23.mipmaps.length : e23.isCompressedTexture && Array.isArray(e23.image) ? t2.mipmaps.length : 1;
  }
  function N2(e23) {
    let t2 = new WeakRef(e23);
    l2.get(e23).__ref = t2, x2.add(t2), S2.register(e23, t2, t2);
  }
  function P2(e23) {
    let t2 = l2.get(e23).__ref;
    t2 !== void 0 && (x2.delete(t2), S2.unregister(t2));
  }
  function ee2(e23) {
    I2(e23.target);
  }
  function F2(e23) {
    te2(e23.target);
  }
  function I2(e23) {
    e23.removeEventListener(`dispose`, ee2), P2(e23), ne2(e23), e23.isVideoTexture && _2.delete(e23), e23.isHTMLTexture && v2.delete(e23);
  }
  function te2(e23) {
    e23.removeEventListener(`dispose`, F2), P2(e23), re2(e23);
  }
  function ne2(e23) {
    let t2 = l2.get(e23);
    if (t2.__webglInit === void 0) return;
    let n2 = e23.source, r3 = b2.get(n2);
    if (r3) {
      let i2 = r3[t2.__cacheKey];
      i2.usedTimes--, i2.usedTimes === 0 && L2(e23), Object.keys(r3).length === 0 && b2.delete(n2);
    }
    l2.remove(e23);
  }
  function L2(e23) {
    let t2 = l2.get(e23);
    o2.deleteTexture(t2.__webglTexture);
    let n2 = e23.source, r3 = b2.get(n2);
    delete r3[t2.__cacheKey], f2.memory.textures--;
  }
  function re2(e23) {
    let t2 = l2.get(e23);
    t2.__depthDisposeCallback && t2.__depthDisposeCallback();
    let n2 = e23.depthTexture;
    if (n2 && n2.renderTarget === e23 && I2(n2), e23.isWebGLCubeRenderTarget) for (let e24 = 0; e24 < 6; e24++) {
      if (Array.isArray(t2.__webglFramebuffer[e24])) for (let n3 = 0; n3 < t2.__webglFramebuffer[e24].length; n3++) o2.deleteFramebuffer(t2.__webglFramebuffer[e24][n3]);
      else o2.deleteFramebuffer(t2.__webglFramebuffer[e24]);
      t2.__webglDepthbuffer && o2.deleteRenderbuffer(t2.__webglDepthbuffer[e24]);
    }
    else {
      if (Array.isArray(t2.__webglFramebuffer)) for (let e24 = 0; e24 < t2.__webglFramebuffer.length; e24++) o2.deleteFramebuffer(t2.__webglFramebuffer[e24]);
      else o2.deleteFramebuffer(t2.__webglFramebuffer);
      if (t2.__webglDepthbuffer && o2.deleteRenderbuffer(t2.__webglDepthbuffer), t2.__webglMultisampledFramebuffer && o2.deleteFramebuffer(t2.__webglMultisampledFramebuffer), t2.__webglColorRenderbuffer) for (let e24 = 0; e24 < t2.__webglColorRenderbuffer.length; e24++) t2.__webglColorRenderbuffer[e24] && o2.deleteRenderbuffer(t2.__webglColorRenderbuffer[e24]);
      t2.__webglDepthRenderbuffer && o2.deleteRenderbuffer(t2.__webglDepthRenderbuffer);
    }
    let r3 = e23.textures;
    for (let e24 = 0, t3 = r3.length; e24 < t3; e24++) {
      let t4 = l2.get(r3[e24]);
      t4.__webglTexture && (o2.deleteTexture(t4.__webglTexture), f2.memory.textures--), l2.remove(r3[e24]);
    }
    l2.remove(e23);
  }
  let ae2 = 0;
  function oe2(e23) {
    let t2 = [];
    return t2.push(e23.wrapS), t2.push(e23.wrapT), t2.push(e23.wrapR || 0), t2.push(e23.magFilter), t2.push(e23.minFilter), t2.push(e23.anisotropy), t2.push(e23.internalFormat), t2.push(e23.format), t2.push(e23.type), t2.push(e23.generateMipmaps), t2.push(e23.mipmapsAutoUpdate), t2.push(e23.premultiplyAlpha), t2.push(e23.flipY), t2.push(e23.unpackAlignment), t2.push(e23.colorSpace), t2.join();
  }
  function se2(e23, t2) {
    let n2 = l2.get(e23);
    if (e23.isVideoTexture && Ce2(e23), e23.isRenderTargetTexture === false && e23.isExternalTexture !== true && e23.version > 0 && n2.__version !== e23.version) {
      let r3 = e23.image;
      if (r3 === null) R(`WebGLRenderer: Texture marked for update but no image data found.`);
      else if (r3.complete === false) R(`WebGLRenderer: Texture marked for update but image is incomplete`);
      else {
        he2(n2, e23, t2);
        return;
      }
    } else e23.isExternalTexture && (n2.__webglTexture = e23.sourceTexture ? e23.sourceTexture : null);
    c2.bindTexture(o2.TEXTURE_2D, n2.__webglTexture, o2.TEXTURE0 + t2);
  }
  function ce2(e23, t2) {
    let n2 = l2.get(e23);
    e23.version > 0 && n2.__version !== e23.version ? ge2(n2, e23, t2) : c2.bindTexture(o2.TEXTURE_CUBE_MAP, n2.__webglTexture, o2.TEXTURE0 + t2);
  }
  let le2 = { [e]: o2.REPEAT, [t]: o2.CLAMP_TO_EDGE, [n]: o2.MIRRORED_REPEAT }, ue2 = { [r]: o2.NEAREST, 1004: o2.NEAREST_MIPMAP_NEAREST, 1005: o2.NEAREST_MIPMAP_LINEAR, [i]: o2.LINEAR, 1007: o2.LINEAR_MIPMAP_NEAREST, [a]: o2.LINEAR_MIPMAP_LINEAR }, de2 = { 512: o2.NEVER, 519: o2.ALWAYS, 513: o2.LESS, 515: o2.LEQUAL, 514: o2.EQUAL, 518: o2.GEQUAL, 516: o2.GREATER, 517: o2.NOTEQUAL };
  function fe2(e23, t2) {
    if (t2.type === 1015 && s2.has(`OES_texture_float_linear`) === false && (t2.magFilter === 1006 || t2.magFilter === 1007 || t2.magFilter === 1005 || t2.magFilter === 1008 || t2.minFilter === 1006 || t2.minFilter === 1007 || t2.minFilter === 1005 || t2.minFilter === 1008) && R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`), o2.texParameteri(e23, o2.TEXTURE_WRAP_S, le2[t2.wrapS]), o2.texParameteri(e23, o2.TEXTURE_WRAP_T, le2[t2.wrapT]), (e23 === o2.TEXTURE_3D || e23 === o2.TEXTURE_2D_ARRAY) && o2.texParameteri(e23, o2.TEXTURE_WRAP_R, le2[t2.wrapR]), o2.texParameteri(e23, o2.TEXTURE_MAG_FILTER, ue2[t2.magFilter]), o2.texParameteri(e23, o2.TEXTURE_MIN_FILTER, ue2[t2.minFilter]), t2.compareFunction && (o2.texParameteri(e23, o2.TEXTURE_COMPARE_MODE, o2.COMPARE_REF_TO_TEXTURE), o2.texParameteri(e23, o2.TEXTURE_COMPARE_FUNC, de2[t2.compareFunction])), s2.has(`EXT_texture_filter_anisotropic`) === true) {
      if (t2.magFilter === 1003 || t2.minFilter !== 1005 && t2.minFilter !== 1008 || t2.type === 1015 && s2.has(`OES_texture_float_linear`) === false) return;
      if (t2.anisotropy > 1 || l2.get(t2).__currentAnisotropy) {
        let n2 = s2.get(`EXT_texture_filter_anisotropic`);
        o2.texParameterf(e23, n2.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(t2.anisotropy, u2.getMaxAnisotropy())), l2.get(t2).__currentAnisotropy = t2.anisotropy;
      }
    }
  }
  function B2(e23, t2) {
    let n2 = false;
    e23.__webglInit === void 0 && (e23.__webglInit = true, t2.addEventListener(`dispose`, ee2), N2(t2));
    let r3 = t2.source, i2 = b2.get(r3);
    i2 === void 0 && (i2 = {}, b2.set(r3, i2));
    let a2 = oe2(t2);
    if (a2 !== e23.__cacheKey) {
      i2[a2] === void 0 && (i2[a2] = { texture: o2.createTexture(), usedTimes: 0 }, f2.memory.textures++, n2 = true), i2[a2].usedTimes++;
      let r4 = i2[e23.__cacheKey];
      r4 !== void 0 && (i2[e23.__cacheKey].usedTimes--, r4.usedTimes === 0 && L2(t2)), e23.__cacheKey = a2, e23.__webglTexture = i2[a2].texture;
    }
    return n2;
  }
  function pe2(e23, t2, n2) {
    return Math.floor(Math.floor(e23 / n2) / t2);
  }
  function me2(e23, t2, n2, r3) {
    let i2 = e23.updateRanges;
    if (i2.length === 0) c2.texSubImage2D(o2.TEXTURE_2D, 0, 0, 0, t2.width, t2.height, n2, r3, t2.data);
    else {
      i2.sort((e24, t3) => e24.start - t3.start);
      let a2 = 0;
      for (let e24 = 1; e24 < i2.length; e24++) {
        let n3 = i2[a2], r4 = i2[e24], o3 = n3.start + n3.count, s4 = pe2(r4.start, t2.width, 4), c3 = pe2(n3.start, t2.width, 4);
        r4.start <= o3 + 1 && s4 === c3 && pe2(r4.start + r4.count - 1, t2.width, 4) === s4 ? n3.count = Math.max(n3.count, r4.start + r4.count - n3.start) : (++a2, i2[a2] = r4);
      }
      i2.length = a2 + 1;
      let s3 = c2.getParameter(o2.UNPACK_ROW_LENGTH), l3 = c2.getParameter(o2.UNPACK_SKIP_PIXELS), u3 = c2.getParameter(o2.UNPACK_SKIP_ROWS);
      c2.pixelStorei(o2.UNPACK_ROW_LENGTH, t2.width);
      for (let e24 = 0, a3 = i2.length; e24 < a3; e24++) {
        let a4 = i2[e24], s4 = Math.floor(a4.start / 4), l4 = Math.ceil(a4.count / 4), u4 = s4 % t2.width, d3 = Math.floor(s4 / t2.width), f3 = l4;
        c2.pixelStorei(o2.UNPACK_SKIP_PIXELS, u4), c2.pixelStorei(o2.UNPACK_SKIP_ROWS, d3), c2.texSubImage2D(o2.TEXTURE_2D, 0, u4, d3, f3, 1, n2, r3, t2.data);
      }
      e23.clearUpdateRanges(), c2.pixelStorei(o2.UNPACK_ROW_LENGTH, s3), c2.pixelStorei(o2.UNPACK_SKIP_PIXELS, l3), c2.pixelStorei(o2.UNPACK_SKIP_ROWS, u3);
    }
  }
  function he2(e23, t2, n2) {
    let r3 = o2.TEXTURE_2D;
    (t2.isDataArrayTexture || t2.isCompressedArrayTexture) && (r3 = o2.TEXTURE_2D_ARRAY), t2.isData3DTexture && (r3 = o2.TEXTURE_3D);
    let i2 = B2(e23, t2), a2 = t2.source;
    c2.bindTexture(r3, e23.__webglTexture, o2.TEXTURE0 + n2);
    let s3 = l2.get(a2);
    if (a2.version !== s3.__version || i2 === true) {
      if (c2.activeTexture(o2.TEXTURE0 + n2), !(typeof ImageBitmap < `u` && t2.image instanceof ImageBitmap)) {
        let e25 = J.getPrimaries(J.workingColorSpace), n3 = t2.colorSpace === `` ? null : J.getPrimaries(t2.colorSpace), r4 = t2.colorSpace === `` || e25 === n3 ? o2.NONE : o2.BROWSER_DEFAULT_WEBGL;
        c2.pixelStorei(o2.UNPACK_FLIP_Y_WEBGL, t2.flipY), c2.pixelStorei(o2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t2.premultiplyAlpha), c2.pixelStorei(o2.UNPACK_COLORSPACE_CONVERSION_WEBGL, r4);
      }
      c2.pixelStorei(o2.UNPACK_ALIGNMENT, t2.unpackAlignment);
      let e24 = T2(t2.image, false, u2.maxTextureSize);
      e24 = we2(t2, e24);
      let l3 = d2.convert(t2.format, t2.colorSpace), f3 = d2.convert(t2.type), p3 = k2(t2.internalFormat, l3, f3, t2.normalized, t2.colorSpace, t2.isVideoTexture);
      fe2(r3, t2);
      let m3, h3 = t2.mipmaps, _3 = t2.isVideoTexture !== true, y3 = s3.__version === void 0 || i2 === true, b3 = a2.dataReady, x3 = j2(t2, e24);
      if (t2.isDepthTexture) p3 = A2(t2.format === g, t2.type), y3 && (_3 ? c2.texStorage2D(o2.TEXTURE_2D, 1, p3, e24.width, e24.height) : c2.texImage2D(o2.TEXTURE_2D, 0, p3, e24.width, e24.height, 0, l3, f3, null));
      else if (t2.isDataTexture) {
        if (h3.length > 0) {
          _3 && y3 && c2.texStorage2D(o2.TEXTURE_2D, x3, p3, h3[0].width, h3[0].height);
          for (let e25 = 0, t3 = h3.length; e25 < t3; e25++) m3 = h3[e25], _3 ? b3 && c2.texSubImage2D(o2.TEXTURE_2D, e25, 0, 0, m3.width, m3.height, l3, f3, m3.data) : c2.texImage2D(o2.TEXTURE_2D, e25, p3, m3.width, m3.height, 0, l3, f3, m3.data);
          t2.generateMipmaps = false;
        } else _3 ? (y3 && c2.texStorage2D(o2.TEXTURE_2D, x3, p3, e24.width, e24.height), b3 && me2(t2, e24, l3, f3)) : c2.texImage2D(o2.TEXTURE_2D, 0, p3, e24.width, e24.height, 0, l3, f3, e24.data);
      } else if (t2.isCompressedTexture) {
        if (t2.isCompressedArrayTexture) {
          _3 && y3 && c2.texStorage3D(o2.TEXTURE_2D_ARRAY, x3, p3, h3[0].width, h3[0].height, e24.depth);
          for (let n3 = 0, r4 = h3.length; n3 < r4; n3++) if (m3 = h3[n3], t2.format !== 1023) {
            if (l3 !== null) {
              if (_3) {
                if (b3) {
                  if (t2.layerUpdates.size > 0) {
                    let e25 = mo(m3.width, m3.height, t2.format, t2.type);
                    for (let r5 of t2.layerUpdates) {
                      let t3 = m3.data.subarray(r5 * e25 / m3.data.BYTES_PER_ELEMENT, (r5 + 1) * e25 / m3.data.BYTES_PER_ELEMENT);
                      c2.compressedTexSubImage3D(o2.TEXTURE_2D_ARRAY, n3, 0, 0, r5, m3.width, m3.height, 1, l3, t3);
                    }
                  } else c2.compressedTexSubImage3D(o2.TEXTURE_2D_ARRAY, n3, 0, 0, 0, m3.width, m3.height, e24.depth, l3, m3.data);
                }
              } else c2.compressedTexImage3D(o2.TEXTURE_2D_ARRAY, n3, p3, m3.width, m3.height, e24.depth, 0, m3.data, 0, 0);
            } else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);
          } else _3 ? b3 && c2.texSubImage3D(o2.TEXTURE_2D_ARRAY, n3, 0, 0, 0, m3.width, m3.height, e24.depth, l3, f3, m3.data) : c2.texImage3D(o2.TEXTURE_2D_ARRAY, n3, p3, m3.width, m3.height, e24.depth, 0, l3, f3, m3.data);
          t2.layerUpdates.size > 0 && t2.clearLayerUpdates();
        } else {
          _3 && y3 && c2.texStorage2D(o2.TEXTURE_2D, x3, p3, h3[0].width, h3[0].height);
          for (let e25 = 0, n3 = h3.length; e25 < n3; e25++) m3 = h3[e25], t2.format === 1023 ? _3 ? b3 && c2.texSubImage2D(o2.TEXTURE_2D, e25, 0, 0, m3.width, m3.height, l3, f3, m3.data) : c2.texImage2D(o2.TEXTURE_2D, e25, p3, m3.width, m3.height, 0, l3, f3, m3.data) : l3 === null ? R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`) : _3 ? b3 && c2.compressedTexSubImage2D(o2.TEXTURE_2D, e25, 0, 0, m3.width, m3.height, l3, m3.data) : c2.compressedTexImage2D(o2.TEXTURE_2D, e25, p3, m3.width, m3.height, 0, m3.data);
        }
      } else if (t2.isDataArrayTexture) {
        if (_3) {
          if (y3 && c2.texStorage3D(o2.TEXTURE_2D_ARRAY, x3, p3, e24.width, e24.height, e24.depth), b3) {
            if (t2.layerUpdates.size > 0) {
              let n3 = mo(e24.width, e24.height, t2.format, t2.type);
              for (let r4 of t2.layerUpdates) {
                let t3 = e24.data.subarray(r4 * n3 / e24.data.BYTES_PER_ELEMENT, (r4 + 1) * n3 / e24.data.BYTES_PER_ELEMENT);
                c2.texSubImage3D(o2.TEXTURE_2D_ARRAY, 0, 0, 0, r4, e24.width, e24.height, 1, l3, f3, t3);
              }
              t2.clearLayerUpdates();
            } else c2.texSubImage3D(o2.TEXTURE_2D_ARRAY, 0, 0, 0, 0, e24.width, e24.height, e24.depth, l3, f3, e24.data);
          }
        } else c2.texImage3D(o2.TEXTURE_2D_ARRAY, 0, p3, e24.width, e24.height, e24.depth, 0, l3, f3, e24.data);
      } else if (t2.isData3DTexture) _3 ? (y3 && c2.texStorage3D(o2.TEXTURE_3D, x3, p3, e24.width, e24.height, e24.depth), b3 && c2.texSubImage3D(o2.TEXTURE_3D, 0, 0, 0, 0, e24.width, e24.height, e24.depth, l3, f3, e24.data)) : c2.texImage3D(o2.TEXTURE_3D, 0, p3, e24.width, e24.height, e24.depth, 0, l3, f3, e24.data);
      else if (t2.isFramebufferTexture) {
        if (y3) {
          if (_3) c2.texStorage2D(o2.TEXTURE_2D, x3, p3, e24.width, e24.height);
          else {
            let t3 = e24.width, n3 = e24.height;
            for (let e25 = 0; e25 < x3; e25++) c2.texImage2D(o2.TEXTURE_2D, e25, p3, t3, n3, 0, l3, f3, null), t3 >>= 1, n3 >>= 1;
          }
        }
      } else if (t2.isHTMLTexture) {
        if (`texElementImage2D` in o2) {
          let n3 = o2.canvas;
          if (n3.hasAttribute(`layoutsubtree`) || n3.setAttribute(`layoutsubtree`, `true`), e24.parentNode !== n3) {
            n3.appendChild(e24), v2.add(t2), n3.onpaint = (e25) => {
              let t3 = e25.changedElements;
              for (let e26 of v2) t3.includes(e26.image) && (e26.needsUpdate = true);
            }, n3.requestPaint();
            return;
          }
          if (o2.texElementImage2D.length === 3) o2.texElementImage2D(o2.TEXTURE_2D, o2.RGBA8, e24);
          else {
            let t3 = o2.RGBA, n4 = o2.RGBA, r4 = o2.UNSIGNED_BYTE;
            o2.texElementImage2D(o2.TEXTURE_2D, 0, t3, n4, r4, e24);
          }
          o2.texParameteri(o2.TEXTURE_2D, o2.TEXTURE_MIN_FILTER, o2.LINEAR), o2.texParameteri(o2.TEXTURE_2D, o2.TEXTURE_WRAP_S, o2.CLAMP_TO_EDGE), o2.texParameteri(o2.TEXTURE_2D, o2.TEXTURE_WRAP_T, o2.CLAMP_TO_EDGE);
        }
      } else if (h3.length > 0) {
        if (_3 && y3) {
          let e25 = Te2(h3[0]);
          c2.texStorage2D(o2.TEXTURE_2D, x3, p3, e25.width, e25.height);
        }
        for (let e25 = 0, t3 = h3.length; e25 < t3; e25++) m3 = h3[e25], _3 ? b3 && c2.texSubImage2D(o2.TEXTURE_2D, e25, 0, 0, l3, f3, m3) : c2.texImage2D(o2.TEXTURE_2D, e25, p3, l3, f3, m3);
        t2.generateMipmaps = false;
      } else if (_3) {
        if (y3) {
          let t3 = Te2(e24);
          c2.texStorage2D(o2.TEXTURE_2D, x3, p3, t3.width, t3.height);
        }
        b3 && c2.texSubImage2D(o2.TEXTURE_2D, 0, 0, 0, l3, f3, e24);
      } else c2.texImage2D(o2.TEXTURE_2D, 0, p3, l3, f3, e24);
      E2(t2) && t2.mipmapsAutoUpdate === true && D2(r3), s3.__version = a2.version, t2.onUpdate && t2.onUpdate(t2);
    }
    e23.__version = t2.version;
  }
  function ge2(e23, t2, n2) {
    if (t2.image.length !== 6) return;
    let r3 = B2(e23, t2), i2 = t2.source;
    c2.bindTexture(o2.TEXTURE_CUBE_MAP, e23.__webglTexture, o2.TEXTURE0 + n2);
    let a2 = l2.get(i2);
    if (i2.version !== a2.__version || r3 === true) {
      c2.activeTexture(o2.TEXTURE0 + n2);
      let e24 = J.getPrimaries(J.workingColorSpace), s3 = t2.colorSpace === `` ? null : J.getPrimaries(t2.colorSpace), l3 = t2.colorSpace === `` || e24 === s3 ? o2.NONE : o2.BROWSER_DEFAULT_WEBGL;
      c2.pixelStorei(o2.UNPACK_FLIP_Y_WEBGL, t2.flipY), c2.pixelStorei(o2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t2.premultiplyAlpha), c2.pixelStorei(o2.UNPACK_ALIGNMENT, t2.unpackAlignment), c2.pixelStorei(o2.UNPACK_COLORSPACE_CONVERSION_WEBGL, l3);
      let f3 = t2.isCompressedTexture || t2.image[0].isCompressedTexture, p3 = t2.image[0] && t2.image[0].isDataTexture, m3 = [];
      for (let e25 = 0; e25 < 6; e25++) !f3 && !p3 ? m3[e25] = T2(t2.image[e25], true, u2.maxCubemapSize) : m3[e25] = p3 ? t2.image[e25].image : t2.image[e25], m3[e25] = we2(t2, m3[e25]);
      let h3 = m3[0], _3 = d2.convert(t2.format, t2.colorSpace), v3 = d2.convert(t2.type), y3 = k2(t2.internalFormat, _3, v3, t2.normalized, t2.colorSpace), b3 = t2.isVideoTexture !== true, x3 = a2.__version === void 0 || r3 === true, S3 = i2.dataReady, C3 = j2(t2, h3);
      fe2(o2.TEXTURE_CUBE_MAP, t2);
      let w3;
      if (t2.isDepthTexture) {
        if (y3 = A2(t2.format === g, t2.type), x3) {
          if (b3) c2.texStorage2D(o2.TEXTURE_CUBE_MAP, 1, y3, h3.width, h3.height);
          else for (let e25 = 0; e25 < 6; e25++) c2.texImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, 0, y3, h3.width, h3.height, 0, _3, v3, null);
        }
      } else if (f3) {
        b3 && x3 && c2.texStorage2D(o2.TEXTURE_CUBE_MAP, C3, y3, h3.width, h3.height);
        for (let e25 = 0; e25 < 6; e25++) {
          w3 = m3[e25].mipmaps;
          for (let n3 = 0; n3 < w3.length; n3++) {
            let r4 = w3[n3];
            t2.format === 1023 ? b3 ? S3 && c2.texSubImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, n3, 0, 0, r4.width, r4.height, _3, v3, r4.data) : c2.texImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, n3, y3, r4.width, r4.height, 0, _3, v3, r4.data) : _3 === null ? R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`) : b3 ? S3 && c2.compressedTexSubImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, n3, 0, 0, r4.width, r4.height, _3, r4.data) : c2.compressedTexImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, n3, y3, r4.width, r4.height, 0, r4.data);
          }
        }
      } else {
        if (w3 = t2.mipmaps, b3 && x3) {
          w3.length > 0 && C3++;
          let e25 = Te2(m3[0]);
          c2.texStorage2D(o2.TEXTURE_CUBE_MAP, C3, y3, e25.width, e25.height);
        }
        for (let e25 = 0; e25 < 6; e25++) if (p3) {
          b3 ? S3 && c2.texSubImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, 0, 0, 0, m3[e25].width, m3[e25].height, _3, v3, m3[e25].data) : c2.texImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, 0, y3, m3[e25].width, m3[e25].height, 0, _3, v3, m3[e25].data);
          for (let t3 = 0; t3 < w3.length; t3++) {
            let n3 = w3[t3].image[e25].image;
            b3 ? S3 && c2.texSubImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, t3 + 1, 0, 0, n3.width, n3.height, _3, v3, n3.data) : c2.texImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, t3 + 1, y3, n3.width, n3.height, 0, _3, v3, n3.data);
          }
        } else {
          b3 ? S3 && c2.texSubImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, 0, 0, 0, _3, v3, m3[e25]) : c2.texImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, 0, y3, _3, v3, m3[e25]);
          for (let t3 = 0; t3 < w3.length; t3++) {
            let n3 = w3[t3];
            b3 ? S3 && c2.texSubImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, t3 + 1, 0, 0, _3, v3, n3.image[e25]) : c2.texImage2D(o2.TEXTURE_CUBE_MAP_POSITIVE_X + e25, t3 + 1, y3, _3, v3, n3.image[e25]);
          }
        }
      }
      E2(t2) && t2.mipmapsAutoUpdate === true && D2(o2.TEXTURE_CUBE_MAP), a2.__version = i2.version, t2.onUpdate && t2.onUpdate(t2);
    }
    e23.__version = t2.version;
  }
  function V2(e23, t2, n2, r3, i2, a2) {
    let s3 = d2.convert(n2.format, n2.colorSpace), u3 = d2.convert(n2.type), f3 = k2(n2.internalFormat, s3, u3, n2.normalized, n2.colorSpace), m3 = l2.get(t2), h3 = l2.get(n2);
    if (h3.__renderTarget = t2, !m3.__hasExternalTextures) {
      let e24 = Math.max(1, t2.width >> a2), n3 = Math.max(1, t2.height >> a2);
      i2 === o2.TEXTURE_3D || i2 === o2.TEXTURE_2D_ARRAY ? c2.texImage3D(i2, a2, f3, e24, n3, t2.depth, 0, s3, u3, null) : c2.texImage2D(i2, a2, f3, e24, n3, 0, s3, u3, null);
    }
    c2.bindFramebuffer(o2.FRAMEBUFFER, e23), Se2(t2) ? p2.framebufferTexture2DMultisampleEXT(o2.FRAMEBUFFER, r3, i2, h3.__webglTexture, 0, xe2(t2)) : (i2 === o2.TEXTURE_2D || i2 >= o2.TEXTURE_CUBE_MAP_POSITIVE_X && i2 <= o2.TEXTURE_CUBE_MAP_NEGATIVE_Z) && o2.framebufferTexture2D(o2.FRAMEBUFFER, r3, i2, h3.__webglTexture, a2), c2.bindFramebuffer(o2.FRAMEBUFFER, null);
  }
  function _e2(e23, t2, n2) {
    if (o2.bindRenderbuffer(o2.RENDERBUFFER, e23), t2.depthBuffer) {
      let r3 = t2.depthTexture, i2 = r3 && r3.isDepthTexture ? r3.type : null, a2 = A2(t2.stencilBuffer, i2), s3 = t2.stencilBuffer ? o2.DEPTH_STENCIL_ATTACHMENT : o2.DEPTH_ATTACHMENT;
      Se2(t2) ? p2.renderbufferStorageMultisampleEXT(o2.RENDERBUFFER, xe2(t2), a2, t2.width, t2.height) : n2 ? o2.renderbufferStorageMultisample(o2.RENDERBUFFER, xe2(t2), a2, t2.width, t2.height) : o2.renderbufferStorage(o2.RENDERBUFFER, a2, t2.width, t2.height), o2.framebufferRenderbuffer(o2.FRAMEBUFFER, s3, o2.RENDERBUFFER, e23);
    } else {
      let e24 = t2.textures;
      for (let r3 = 0; r3 < e24.length; r3++) {
        let i2 = e24[r3], a2 = d2.convert(i2.format, i2.colorSpace), s3 = d2.convert(i2.type), c3 = k2(i2.internalFormat, a2, s3, i2.normalized, i2.colorSpace);
        Se2(t2) ? p2.renderbufferStorageMultisampleEXT(o2.RENDERBUFFER, xe2(t2), c3, t2.width, t2.height) : n2 ? o2.renderbufferStorageMultisample(o2.RENDERBUFFER, xe2(t2), c3, t2.width, t2.height) : o2.renderbufferStorage(o2.RENDERBUFFER, c3, t2.width, t2.height);
      }
    }
    o2.bindRenderbuffer(o2.RENDERBUFFER, null);
  }
  function ve2(e23, t2, n2) {
    let r3 = t2.isWebGLCubeRenderTarget === true;
    if (c2.bindFramebuffer(o2.FRAMEBUFFER, e23), !(t2.depthTexture && t2.depthTexture.isDepthTexture)) throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);
    let i2 = l2.get(t2.depthTexture);
    i2.__renderTarget = t2;
    let a2 = r3 ? t2.depthTexture.image[0] : t2.depthTexture.image;
    i2.__webglTexture && a2.width === t2.width && a2.height === t2.height || (a2.width = t2.width, a2.height = t2.height, t2.depthTexture.needsUpdate = true), r3 ? ce2(t2.depthTexture, 0) : se2(t2.depthTexture, 0);
    let s3 = i2.__webglTexture, u3 = xe2(t2), d3 = r3 ? o2.TEXTURE_CUBE_MAP_POSITIVE_X + n2 : o2.TEXTURE_2D, f3 = t2.depthTexture.format === 1027 ? o2.DEPTH_STENCIL_ATTACHMENT : o2.DEPTH_ATTACHMENT;
    if (t2.depthTexture.format === 1026) Se2(t2) ? p2.framebufferTexture2DMultisampleEXT(o2.FRAMEBUFFER, f3, d3, s3, 0, u3) : o2.framebufferTexture2D(o2.FRAMEBUFFER, f3, d3, s3, 0);
    else if (t2.depthTexture.format === 1027) Se2(t2) ? p2.framebufferTexture2DMultisampleEXT(o2.FRAMEBUFFER, f3, d3, s3, 0, u3) : o2.framebufferTexture2D(o2.FRAMEBUFFER, f3, d3, s3, 0);
    else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`);
  }
  function ye2(e23) {
    let t2 = l2.get(e23), n2 = e23.isWebGLCubeRenderTarget === true;
    if (t2.__boundDepthTexture !== e23.depthTexture) {
      let n3 = e23.depthTexture;
      if (t2.__depthDisposeCallback && t2.__depthDisposeCallback(), n3) {
        let e24 = () => {
          delete t2.__boundDepthTexture, delete t2.__depthDisposeCallback, n3.removeEventListener(`dispose`, e24);
        };
        n3.addEventListener(`dispose`, e24), t2.__depthDisposeCallback = e24;
      }
      t2.__boundDepthTexture = n3;
    }
    if (e23.depthTexture && !t2.__autoAllocateDepthBuffer) {
      if (n2) for (let n3 = 0; n3 < 6; n3++) ve2(t2.__webglFramebuffer[n3], e23, n3);
      else e23.texture.mipmaps.length > 0 ? ve2(t2.__webglFramebuffer[0], e23, 0) : ve2(t2.__webglFramebuffer, e23, 0);
    } else if (n2) {
      t2.__webglDepthbuffer = [];
      for (let n3 = 0; n3 < 6; n3++) if (c2.bindFramebuffer(o2.FRAMEBUFFER, t2.__webglFramebuffer[n3]), t2.__webglDepthbuffer[n3] === void 0) t2.__webglDepthbuffer[n3] = o2.createRenderbuffer(), _e2(t2.__webglDepthbuffer[n3], e23, false);
      else {
        let r3 = e23.stencilBuffer ? o2.DEPTH_STENCIL_ATTACHMENT : o2.DEPTH_ATTACHMENT, i2 = t2.__webglDepthbuffer[n3];
        o2.bindRenderbuffer(o2.RENDERBUFFER, i2), o2.framebufferRenderbuffer(o2.FRAMEBUFFER, r3, o2.RENDERBUFFER, i2);
      }
    } else if (e23.texture.mipmaps.length > 0 ? c2.bindFramebuffer(o2.FRAMEBUFFER, t2.__webglFramebuffer[0]) : c2.bindFramebuffer(o2.FRAMEBUFFER, t2.__webglFramebuffer), t2.__webglDepthbuffer === void 0) t2.__webglDepthbuffer = o2.createRenderbuffer(), _e2(t2.__webglDepthbuffer, e23, false);
    else {
      let n3 = e23.stencilBuffer ? o2.DEPTH_STENCIL_ATTACHMENT : o2.DEPTH_ATTACHMENT, r3 = t2.__webglDepthbuffer;
      o2.bindRenderbuffer(o2.RENDERBUFFER, r3), o2.framebufferRenderbuffer(o2.FRAMEBUFFER, n3, o2.RENDERBUFFER, r3);
    }
    c2.bindFramebuffer(o2.FRAMEBUFFER, null);
  }
  let be2 = [];
  function xe2(e23) {
    return Math.min(u2.maxSamples, e23.samples);
  }
  function Se2(e23) {
    let t2 = l2.get(e23);
    return e23.samples > 0 && s2.has(`WEBGL_multisampled_render_to_texture`) === true && t2.__useRenderToTexture !== false;
  }
  function Ce2(e23) {
    let t2 = f2.render.frame;
    _2.get(e23) !== t2 && (_2.set(e23, t2), e23.update());
  }
  function we2(e23, t2) {
    let n2 = e23.colorSpace, r3 = e23.format, i2 = e23.type;
    return e23.isCompressedTexture === true || e23.isVideoTexture === true || n2 !== `srgb-linear` && n2 !== `` && (J.getTransfer(n2) === `srgb` ? (r3 !== 1023 || i2 !== 1009) && R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`) : z(`WebGLTextures: Unsupported texture color space:`, n2)), t2;
  }
  function Te2(e23) {
    return typeof HTMLImageElement < `u` && e23 instanceof HTMLImageElement ? (h2.width = e23.naturalWidth || e23.width, h2.height = e23.naturalHeight || e23.height) : typeof VideoFrame < `u` && e23 instanceof VideoFrame ? (h2.width = e23.displayWidth, h2.height = e23.displayHeight) : (h2.width = e23.width, h2.height = e23.height), h2;
  }
  this.allocateTextureUnit = function() {
    let e23 = ae2;
    return e23 >= u2.maxTextures && R(`WebGLTextures: Trying to use ` + (e23 + 1) + ` texture units while this GPU supports only ` + u2.maxTextures), ae2 += 1, e23;
  }, this.resetTextureUnits = function() {
    ae2 = 0;
  }, this.getTextureUnits = function() {
    return ae2;
  }, this.setTextureUnits = function(e23) {
    ae2 = e23;
  }, this.setTexture2D = se2, this.setTexture2DArray = function(e23, t2) {
    let n2 = l2.get(e23);
    e23.isRenderTargetTexture === false && e23.version > 0 && n2.__version !== e23.version ? he2(n2, e23, t2) : (e23.isExternalTexture && (n2.__webglTexture = e23.sourceTexture ? e23.sourceTexture : null), c2.bindTexture(o2.TEXTURE_2D_ARRAY, n2.__webglTexture, o2.TEXTURE0 + t2));
  }, this.setTexture3D = function(e23, t2) {
    let n2 = l2.get(e23);
    e23.isRenderTargetTexture === false && e23.version > 0 && n2.__version !== e23.version ? he2(n2, e23, t2) : c2.bindTexture(o2.TEXTURE_3D, n2.__webglTexture, o2.TEXTURE0 + t2);
  }, this.setTextureCube = ce2, this.rebindTextures = function(e23, t2, n2) {
    let r3 = l2.get(e23);
    t2 !== void 0 && V2(r3.__webglFramebuffer, e23, e23.texture, o2.COLOR_ATTACHMENT0, o2.TEXTURE_2D, 0), n2 !== void 0 && ye2(e23);
  }, this.setupRenderTarget = function(e23) {
    let t2 = e23.texture, n2 = l2.get(e23), r3 = l2.get(t2);
    e23.addEventListener(`dispose`, F2), N2(e23);
    let i2 = e23.textures, a2 = e23.isWebGLCubeRenderTarget === true, s3 = i2.length > 1;
    if (s3 || (r3.__webglTexture === void 0 && (r3.__webglTexture = o2.createTexture()), r3.__version = t2.version, f2.memory.textures++), a2) {
      n2.__webglFramebuffer = [];
      for (let e24 = 0; e24 < 6; e24++) if (t2.mipmaps.length > 0) {
        n2.__webglFramebuffer[e24] = [];
        for (let r4 = 0; r4 < t2.mipmaps.length; r4++) n2.__webglFramebuffer[e24][r4] = o2.createFramebuffer();
      } else n2.__webglFramebuffer[e24] = o2.createFramebuffer();
    } else {
      if (t2.mipmaps.length > 0) {
        n2.__webglFramebuffer = [];
        for (let e24 = 0; e24 < t2.mipmaps.length; e24++) n2.__webglFramebuffer[e24] = o2.createFramebuffer();
      } else n2.__webglFramebuffer = o2.createFramebuffer();
      if (s3) for (let e24 = 0, t3 = i2.length; e24 < t3; e24++) {
        let t4 = l2.get(i2[e24]);
        t4.__webglTexture === void 0 && (t4.__webglTexture = o2.createTexture(), f2.memory.textures++);
      }
      if (e23.samples > 0 && Se2(e23) === false) {
        n2.__webglMultisampledFramebuffer = o2.createFramebuffer(), n2.__webglColorRenderbuffer = [], c2.bindFramebuffer(o2.FRAMEBUFFER, n2.__webglMultisampledFramebuffer);
        for (let t3 = 0; t3 < i2.length; t3++) {
          let r4 = i2[t3];
          n2.__webglColorRenderbuffer[t3] = o2.createRenderbuffer(), o2.bindRenderbuffer(o2.RENDERBUFFER, n2.__webglColorRenderbuffer[t3]);
          let a3 = d2.convert(r4.format, r4.colorSpace), s4 = d2.convert(r4.type), c3 = k2(r4.internalFormat, a3, s4, r4.normalized, r4.colorSpace, e23.isXRRenderTarget === true), l3 = xe2(e23);
          o2.renderbufferStorageMultisample(o2.RENDERBUFFER, l3, c3, e23.width, e23.height), o2.framebufferRenderbuffer(o2.FRAMEBUFFER, o2.COLOR_ATTACHMENT0 + t3, o2.RENDERBUFFER, n2.__webglColorRenderbuffer[t3]);
        }
        o2.bindRenderbuffer(o2.RENDERBUFFER, null), e23.depthBuffer && (n2.__webglDepthRenderbuffer = o2.createRenderbuffer(), _e2(n2.__webglDepthRenderbuffer, e23, true)), c2.bindFramebuffer(o2.FRAMEBUFFER, null);
      }
    }
    if (a2) {
      c2.bindTexture(o2.TEXTURE_CUBE_MAP, r3.__webglTexture), fe2(o2.TEXTURE_CUBE_MAP, t2);
      for (let r4 = 0; r4 < 6; r4++) if (t2.mipmaps.length > 0) for (let i3 = 0; i3 < t2.mipmaps.length; i3++) V2(n2.__webglFramebuffer[r4][i3], e23, t2, o2.COLOR_ATTACHMENT0, o2.TEXTURE_CUBE_MAP_POSITIVE_X + r4, i3);
      else V2(n2.__webglFramebuffer[r4], e23, t2, o2.COLOR_ATTACHMENT0, o2.TEXTURE_CUBE_MAP_POSITIVE_X + r4, 0);
      E2(t2) ? D2(o2.TEXTURE_CUBE_MAP) : t2.mipmaps.length > 0 && o2.texParameteri(o2.TEXTURE_CUBE_MAP, o2.TEXTURE_MAX_LEVEL, t2.mipmaps.length - 1), c2.unbindTexture();
    } else if (s3) {
      for (let t3 = 0, r4 = i2.length; t3 < r4; t3++) {
        let r5 = i2[t3], a3 = l2.get(r5), s4 = o2.TEXTURE_2D;
        (e23.isWebGL3DRenderTarget || e23.isWebGLArrayRenderTarget) && (s4 = e23.isWebGL3DRenderTarget ? o2.TEXTURE_3D : o2.TEXTURE_2D_ARRAY), c2.bindTexture(s4, a3.__webglTexture), fe2(s4, r5), V2(n2.__webglFramebuffer, e23, r5, o2.COLOR_ATTACHMENT0 + t3, s4, 0), E2(r5) && D2(s4);
      }
      c2.unbindTexture();
    } else {
      let i3 = o2.TEXTURE_2D;
      if ((e23.isWebGL3DRenderTarget || e23.isWebGLArrayRenderTarget) && (i3 = e23.isWebGL3DRenderTarget ? o2.TEXTURE_3D : o2.TEXTURE_2D_ARRAY), c2.bindTexture(i3, r3.__webglTexture), fe2(i3, t2), t2.mipmaps.length > 0) for (let r4 = 0; r4 < t2.mipmaps.length; r4++) V2(n2.__webglFramebuffer[r4], e23, t2, o2.COLOR_ATTACHMENT0, i3, r4);
      else V2(n2.__webglFramebuffer, e23, t2, o2.COLOR_ATTACHMENT0, i3, 0);
      E2(t2) ? D2(i3) : t2.mipmaps.length > 0 && o2.texParameteri(i3, o2.TEXTURE_MAX_LEVEL, t2.mipmaps.length - 1), c2.unbindTexture();
    }
    e23.depthBuffer && ye2(e23);
  }, this.updateRenderTargetMipmap = function(e23) {
    let t2 = e23.textures;
    for (let n2 = 0, r3 = t2.length; n2 < r3; n2++) {
      let r4 = t2[n2];
      if (E2(r4) && r4.mipmapsAutoUpdate === true) {
        let t3 = O2(e23), n3 = l2.get(r4).__webglTexture;
        c2.bindTexture(t3, n3), D2(t3), c2.unbindTexture();
      }
    }
  }, this.updateMultisampleRenderTarget = function(e23) {
    if (e23.samples > 0) {
      if (Se2(e23) === false) {
        let t2 = e23.textures, n2 = e23.width, r3 = e23.height, i2 = o2.COLOR_BUFFER_BIT, a2 = e23.stencilBuffer ? o2.DEPTH_STENCIL_ATTACHMENT : o2.DEPTH_ATTACHMENT, s3 = l2.get(e23), u3 = t2.length > 1;
        if (u3) for (let e24 = 0; e24 < t2.length; e24++) c2.bindFramebuffer(o2.FRAMEBUFFER, s3.__webglMultisampledFramebuffer), o2.framebufferRenderbuffer(o2.FRAMEBUFFER, o2.COLOR_ATTACHMENT0 + e24, o2.RENDERBUFFER, null), c2.bindFramebuffer(o2.FRAMEBUFFER, s3.__webglFramebuffer), o2.framebufferTexture2D(o2.DRAW_FRAMEBUFFER, o2.COLOR_ATTACHMENT0 + e24, o2.TEXTURE_2D, null, 0);
        c2.bindFramebuffer(o2.READ_FRAMEBUFFER, s3.__webglMultisampledFramebuffer), e23.texture.mipmaps.length > 0 ? c2.bindFramebuffer(o2.DRAW_FRAMEBUFFER, s3.__webglFramebuffer[0]) : c2.bindFramebuffer(o2.DRAW_FRAMEBUFFER, s3.__webglFramebuffer);
        for (let c3 = 0; c3 < t2.length; c3++) {
          if (e23.resolveDepthBuffer && (e23.depthBuffer && (i2 |= o2.DEPTH_BUFFER_BIT), e23.stencilBuffer && e23.resolveStencilBuffer && (i2 |= o2.STENCIL_BUFFER_BIT)), u3) {
            o2.framebufferRenderbuffer(o2.READ_FRAMEBUFFER, o2.COLOR_ATTACHMENT0, o2.RENDERBUFFER, s3.__webglColorRenderbuffer[c3]);
            let e24 = l2.get(t2[c3]).__webglTexture;
            o2.framebufferTexture2D(o2.DRAW_FRAMEBUFFER, o2.COLOR_ATTACHMENT0, o2.TEXTURE_2D, e24, 0);
          }
          o2.blitFramebuffer(0, 0, n2, r3, 0, 0, n2, r3, i2, o2.NEAREST), m2 === true && (be2.length = 0, be2.push(o2.COLOR_ATTACHMENT0 + c3), e23.depthBuffer && e23.storeMultisampledDepthBuffer === false && be2.push(a2), o2.invalidateFramebuffer(o2.READ_FRAMEBUFFER, be2));
        }
        if (c2.bindFramebuffer(o2.READ_FRAMEBUFFER, null), c2.bindFramebuffer(o2.DRAW_FRAMEBUFFER, null), u3) for (let e24 = 0; e24 < t2.length; e24++) {
          c2.bindFramebuffer(o2.FRAMEBUFFER, s3.__webglMultisampledFramebuffer), o2.framebufferRenderbuffer(o2.FRAMEBUFFER, o2.COLOR_ATTACHMENT0 + e24, o2.RENDERBUFFER, s3.__webglColorRenderbuffer[e24]);
          let n3 = l2.get(t2[e24]).__webglTexture;
          c2.bindFramebuffer(o2.FRAMEBUFFER, s3.__webglFramebuffer), o2.framebufferTexture2D(o2.DRAW_FRAMEBUFFER, o2.COLOR_ATTACHMENT0 + e24, o2.TEXTURE_2D, n3, 0);
        }
        c2.bindFramebuffer(o2.DRAW_FRAMEBUFFER, s3.__webglMultisampledFramebuffer);
      } else if (e23.depthBuffer && e23.storeMultisampledDepthBuffer === false && m2) {
        let t2 = e23.stencilBuffer ? o2.DEPTH_STENCIL_ATTACHMENT : o2.DEPTH_ATTACHMENT;
        o2.invalidateFramebuffer(o2.DRAW_FRAMEBUFFER, [t2]);
      }
    }
  }, this.setupDepthRenderbuffer = ye2, this.setupFrameBufferTexture = V2, this.useMultisampledRTT = Se2, this.dispose = function() {
    for (let e23 of x2) {
      let t2 = e23.deref();
      t2 !== void 0 && (t2.isRenderTarget === true ? te2(t2) : I2(t2));
    }
    x2.clear(), v2.clear();
  };
}
function pl(e23, t2) {
  function n2(n3, r3 = ``) {
    let i2, a2 = J.getTransfer(r3);
    if (n3 === 1009) return e23.UNSIGNED_BYTE;
    if (n3 === 1017) return e23.UNSIGNED_SHORT_4_4_4_4;
    if (n3 === 1018) return e23.UNSIGNED_SHORT_5_5_5_1;
    if (n3 === 35902) return e23.UNSIGNED_INT_5_9_9_9_REV;
    if (n3 === 35899) return e23.UNSIGNED_INT_10F_11F_11F_REV;
    if (n3 === 1010) return e23.BYTE;
    if (n3 === 1011) return e23.SHORT;
    if (n3 === 1012) return e23.UNSIGNED_SHORT;
    if (n3 === 1013) return e23.INT;
    if (n3 === 1014) return e23.UNSIGNED_INT;
    if (n3 === 1015) return e23.FLOAT;
    if (n3 === 1016) return e23.HALF_FLOAT;
    if (n3 === 1021) return e23.ALPHA;
    if (n3 === 1022) return e23.RGB;
    if (n3 === 1023) return e23.RGBA;
    if (n3 === 1026) return e23.DEPTH_COMPONENT;
    if (n3 === 1027) return e23.DEPTH_STENCIL;
    if (n3 === 1028) return e23.RED;
    if (n3 === 1029) return e23.RED_INTEGER;
    if (n3 === 1030) return e23.RG;
    if (n3 === 1031) return e23.RG_INTEGER;
    if (n3 === 1033) return e23.RGBA_INTEGER;
    if (n3 === 33776 || n3 === 33777 || n3 === 33778 || n3 === 33779) {
      if (a2 === `srgb`) {
        if (i2 = t2.get(`WEBGL_compressed_texture_s3tc_srgb`), i2 !== null) {
          if (n3 === 33776) return i2.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n3 === 33777) return i2.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n3 === 33778) return i2.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n3 === 33779) return i2.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      } else if (i2 = t2.get(`WEBGL_compressed_texture_s3tc`), i2 !== null) {
        if (n3 === 33776) return i2.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n3 === 33777) return i2.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n3 === 33778) return i2.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n3 === 33779) return i2.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    }
    if (n3 === 35840 || n3 === 35841 || n3 === 35842 || n3 === 35843) {
      if (i2 = t2.get(`WEBGL_compressed_texture_pvrtc`), i2 !== null) {
        if (n3 === 35840) return i2.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n3 === 35841) return i2.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n3 === 35842) return i2.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n3 === 35843) return i2.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    }
    if (n3 === 36196 || n3 === 37492 || n3 === 37496 || n3 === 37488 || n3 === 37489 || n3 === 37490 || n3 === 37491) {
      if (i2 = t2.get(`WEBGL_compressed_texture_etc`), i2 !== null) {
        if (n3 === 36196 || n3 === 37492) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ETC2 : i2.COMPRESSED_RGB8_ETC2;
        if (n3 === 37496) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : i2.COMPRESSED_RGBA8_ETC2_EAC;
        if (n3 === 37488) return i2.COMPRESSED_R11_EAC;
        if (n3 === 37489) return i2.COMPRESSED_SIGNED_R11_EAC;
        if (n3 === 37490) return i2.COMPRESSED_RG11_EAC;
        if (n3 === 37491) return i2.COMPRESSED_SIGNED_RG11_EAC;
      } else return null;
    }
    if (n3 === 37808 || n3 === 37809 || n3 === 37810 || n3 === 37811 || n3 === 37812 || n3 === 37813 || n3 === 37814 || n3 === 37815 || n3 === 37816 || n3 === 37817 || n3 === 37818 || n3 === 37819 || n3 === 37820 || n3 === 37821) {
      if (i2 = t2.get(`WEBGL_compressed_texture_astc`), i2 !== null) {
        if (n3 === 37808) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : i2.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n3 === 37809) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : i2.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n3 === 37810) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : i2.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n3 === 37811) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : i2.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n3 === 37812) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : i2.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n3 === 37813) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : i2.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n3 === 37814) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : i2.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n3 === 37815) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : i2.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n3 === 37816) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : i2.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n3 === 37817) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : i2.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n3 === 37818) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : i2.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n3 === 37819) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : i2.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n3 === 37820) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : i2.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n3 === 37821) return a2 === `srgb` ? i2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : i2.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    }
    if (n3 === 36492 || n3 === 36494 || n3 === 36495) {
      if (i2 = t2.get(`EXT_texture_compression_bptc`), i2 !== null) {
        if (n3 === 36492) return a2 === `srgb` ? i2.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : i2.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n3 === 36494) return i2.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n3 === 36495) return i2.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    }
    if (n3 === 36283 || n3 === 36284 || n3 === 36285 || n3 === 36286) {
      if (i2 = t2.get(`EXT_texture_compression_rgtc`), i2 !== null) {
        if (n3 === 36283) return i2.COMPRESSED_RED_RGTC1_EXT;
        if (n3 === 36284) return i2.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n3 === 36285) return i2.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n3 === 36286) return i2.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    }
    return n3 === 1020 ? e23.UNSIGNED_INT_24_8 : e23[n3] === void 0 ? null : e23[n3];
  }
  return { convert: n2 };
}
var ml = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, hl = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, gl = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e23, t2) {
    if (this.texture === null) {
      let n2 = new ni(e23.texture);
      (e23.depthNear !== t2.depthNear || e23.depthFar !== t2.depthFar) && (this.depthNear = e23.depthNear, this.depthFar = e23.depthFar), this.texture = n2;
    }
  }
  getMesh(e23) {
    if (this.texture !== null && this.mesh === null) {
      let t2 = e23.cameras[0].viewport, n2 = new Yi({ vertexShader: ml, fragmentShader: hl, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t2.z }, depthHeight: { value: t2.w } } });
      this.mesh = new fr(new Ii(20, 20), n2);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, _l = class extends fe {
  constructor(e23, t2) {
    super();
    let n2 = this, r3 = null, i2 = 1, a2 = null, s2 = `local-floor`, l2 = 1, u2 = null, d2 = null, f2 = null, _2 = null, v2 = null, y2 = null, b2 = typeof XRWebGLBinding < `u`, x2 = new gl(), S2 = {}, C2 = t2.getContextAttributes(), w2 = null, T2 = null, E2 = [], D2 = [], O2 = new U(), k2 = null, A2 = null, j2 = new Ha();
    j2.viewport = new $e();
    let M2 = new Ha();
    M2.viewport = new $e();
    let N2 = [j2, M2], P2 = new Qa(), ee2 = null, F2 = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(e24) {
      let t3 = E2[e24];
      return t3 === void 0 && (t3 = new Nt(), E2[e24] = t3), t3.getTargetRaySpace();
    }, this.getControllerGrip = function(e24) {
      let t3 = E2[e24];
      return t3 === void 0 && (t3 = new Nt(), E2[e24] = t3), t3.getGripSpace();
    }, this.getHand = function(e24) {
      let t3 = E2[e24];
      return t3 === void 0 && (t3 = new Nt(), E2[e24] = t3), t3.getHandSpace();
    };
    function I2(e24) {
      let t3 = D2.indexOf(e24.inputSource);
      if (t3 === -1) return;
      let n3 = E2[t3];
      n3 !== void 0 && (n3.update(e24.inputSource, e24.frame, u2 || a2), n3.dispatchEvent({ type: e24.type, data: e24.inputSource }));
    }
    function te2() {
      r3.removeEventListener(`select`, I2), r3.removeEventListener(`selectstart`, I2), r3.removeEventListener(`selectend`, I2), r3.removeEventListener(`squeeze`, I2), r3.removeEventListener(`squeezestart`, I2), r3.removeEventListener(`squeezeend`, I2), r3.removeEventListener(`end`, te2), r3.removeEventListener(`inputsourceschange`, ne2);
      for (let e24 = 0; e24 < E2.length; e24++) {
        let t3 = D2[e24];
        t3 !== null && (D2[e24] = null, E2[e24].disconnect(t3));
      }
      ee2 = null, F2 = null, x2.reset();
      for (let e24 in S2) delete S2[e24];
      if (e23.setRenderTarget(w2), v2 = null, _2 = null, f2 = null, r3 = null, T2 = null, oe2.stop(), n2.isPresenting = false, e23.setPixelRatio(k2), e23.setSize(O2.width, O2.height, false), A2 !== null) {
        let e24 = A2.camera;
        e24.fov = A2.fov, e24.zoom = A2.zoom, e24.updateProjectionMatrix(), A2 = null;
      }
      n2.dispatchEvent({ type: `sessionend` });
    }
    this.setFramebufferScaleFactor = function(e24) {
      i2 = e24, n2.isPresenting === true && R(`WebXRManager: Cannot change framebuffer scale while presenting.`);
    }, this.setReferenceSpaceType = function(e24) {
      s2 = e24, n2.isPresenting === true && R(`WebXRManager: Cannot change reference space type while presenting.`);
    }, this.getReferenceSpace = function() {
      return u2 || a2;
    }, this.setReferenceSpace = function(e24) {
      u2 = e24;
    }, this.getBaseLayer = function() {
      return _2 === null ? v2 : _2;
    }, this.getBinding = function() {
      return f2 === null && b2 && (f2 = new XRWebGLBinding(r3, t2)), f2;
    }, this.getFrame = function() {
      return y2;
    }, this.getSession = function() {
      return r3;
    }, this.setSession = async function(d3) {
      if (r3 = d3, r3 !== null) {
        if (w2 = e23.getRenderTarget(), r3.addEventListener(`select`, I2), r3.addEventListener(`selectstart`, I2), r3.addEventListener(`selectend`, I2), r3.addEventListener(`squeeze`, I2), r3.addEventListener(`squeezestart`, I2), r3.addEventListener(`squeezeend`, I2), r3.addEventListener(`end`, te2), r3.addEventListener(`inputsourceschange`, ne2), C2.xrCompatible !== true && await t2.makeXRCompatible(), k2 = e23.getPixelRatio(), e23.getSize(O2), b2 && `createProjectionLayer` in XRWebGLBinding.prototype) {
          let n3 = null, a3 = null, s3 = null;
          C2.depth && (s3 = C2.stencil ? t2.DEPTH24_STENCIL8 : t2.DEPTH_COMPONENT24, n3 = C2.stencil ? g : h, a3 = C2.stencil ? p : c);
          let l3 = { colorFormat: t2.RGBA8, depthFormat: s3, scaleFactor: i2 };
          f2 = this.getBinding(), _2 = f2.createProjectionLayer(l3), r3.updateRenderState({ layers: [_2] }), e23.setPixelRatio(1), e23.setSize(_2.textureWidth, _2.textureHeight, false), T2 = new tt(_2.textureWidth, _2.textureHeight, { format: m, type: o, depthTexture: new ei(_2.textureWidth, _2.textureHeight, a3, void 0, void 0, void 0, void 0, void 0, void 0, n3), stencilBuffer: C2.stencil, colorSpace: e23.outputColorSpace, samples: C2.antialias ? 4 : 0, resolveDepthBuffer: _2.ignoreDepthValues === false, resolveStencilBuffer: _2.ignoreDepthValues === false, storeMultisampledDepthBuffer: _2.ignoreDepthValues === false, storeMultisampledStencilBuffer: _2.ignoreDepthValues === false });
        } else {
          let n3 = { antialias: C2.antialias, alpha: true, depth: C2.depth, stencil: C2.stencil, framebufferScaleFactor: i2 };
          v2 = new XRWebGLLayer(r3, t2, n3), r3.updateRenderState({ baseLayer: v2 }), e23.setPixelRatio(1), e23.setSize(v2.framebufferWidth, v2.framebufferHeight, false), T2 = new tt(v2.framebufferWidth, v2.framebufferHeight, { format: m, type: o, colorSpace: e23.outputColorSpace, stencilBuffer: C2.stencil, resolveDepthBuffer: v2.ignoreDepthValues === false, resolveStencilBuffer: v2.ignoreDepthValues === false, storeMultisampledDepthBuffer: v2.ignoreDepthValues === false, storeMultisampledStencilBuffer: v2.ignoreDepthValues === false });
        }
        T2.isXRRenderTarget = true, this.setFoveation(l2), u2 = null, a2 = await r3.requestReferenceSpace(s2), oe2.setContext(r3), oe2.start(), n2.isPresenting = true, n2.dispatchEvent({ type: `sessionstart` });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r3 !== null) return r3.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return x2.getDepthTexture();
    };
    function ne2(e24) {
      for (let t3 = 0; t3 < e24.removed.length; t3++) {
        let n3 = e24.removed[t3], r4 = D2.indexOf(n3);
        r4 >= 0 && (D2[r4] = null, E2[r4].disconnect(n3));
      }
      for (let t3 = 0; t3 < e24.added.length; t3++) {
        let n3 = e24.added[t3], r4 = D2.indexOf(n3);
        if (r4 === -1) {
          for (let e25 = 0; e25 < E2.length; e25++) if (e25 >= D2.length) {
            D2.push(n3), r4 = e25;
            break;
          } else if (D2[e25] === null) {
            D2[e25] = n3, r4 = e25;
            break;
          }
          if (r4 === -1) break;
        }
        let i3 = E2[r4];
        i3 && i3.connect(n3);
      }
    }
    function L2(e24, t3) {
      t3 === null ? e24.matrixWorld.copy(e24.matrix) : e24.matrixWorld.multiplyMatrices(t3.matrixWorld, e24.matrix), e24.matrixWorldInverse.copy(e24.matrixWorld).invert();
    }
    this.updateCamera = function(e24) {
      if (r3 === null) return;
      let t3 = e24.near, n3 = e24.far;
      x2.texture !== null && (x2.depthNear > 0 && (t3 = x2.depthNear), x2.depthFar > 0 && (n3 = x2.depthFar)), P2.near = M2.near = j2.near = t3, P2.far = M2.far = j2.far = n3, (ee2 !== P2.near || F2 !== P2.far) && (r3.updateRenderState({ depthNear: P2.near, depthFar: P2.far }), ee2 = P2.near, F2 = P2.far), P2.layers.mask = e24.layers.mask | 6, j2.layers.mask = P2.layers.mask & -5, M2.layers.mask = P2.layers.mask & -3;
      let i3 = e24.parent, a3 = P2.cameras;
      L2(P2, i3);
      for (let e25 = 0; e25 < a3.length; e25++) L2(a3[e25], i3);
      P2.projectionMatrix.copy(j2.projectionMatrix), P2.projectionMatrixInverse.copy(j2.projectionMatrixInverse), A2 === null && e24.isPerspectiveCamera && (A2 = { camera: e24, fov: e24.fov, zoom: e24.zoom }), re2(e24, P2, i3);
    };
    function re2(e24, t3, n3) {
      n3 === null ? e24.matrix.copy(t3.matrixWorld) : (e24.matrix.copy(n3.matrixWorld), e24.matrix.invert(), e24.matrix.multiply(t3.matrixWorld)), e24.matrix.decompose(e24.position, e24.quaternion, e24.scale), e24.updateMatrixWorld(true), e24.projectionMatrix.copy(t3.projectionMatrix), e24.projectionMatrixInverse.copy(t3.projectionMatrixInverse), e24.isPerspectiveCamera && (e24.fov = he * 2 * Math.atan(1 / e24.projectionMatrix.elements[5]), e24.zoom = 1);
    }
    this.getCamera = function() {
      return P2;
    }, this.getFoveation = function() {
      if (_2 !== null || v2 !== null) return l2;
    }, this.setFoveation = function(e24) {
      l2 = e24, _2 !== null && (_2.fixedFoveation = e24), v2 !== null && v2.fixedFoveation !== void 0 && (v2.fixedFoveation = e24);
    }, this.hasDepthSensing = function() {
      return x2.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return x2.getMesh(P2);
    }, this.getCameraTexture = function(e24) {
      return S2[e24];
    };
    let ie2 = null;
    function ae2(t3, i3) {
      if (d2 = i3.getViewerPose(u2 || a2), y2 = i3, d2 !== null) {
        let t4 = d2.views;
        v2 !== null && (e23.setRenderTargetFramebuffer(T2, v2.framebuffer), e23.setRenderTarget(T2));
        let i4 = false;
        t4.length !== P2.cameras.length && (P2.cameras.length = 0, i4 = true);
        for (let n3 = 0; n3 < t4.length; n3++) {
          let r4 = t4[n3], a4 = null;
          if (v2 !== null) a4 = v2.getViewport(r4);
          else {
            let t5 = f2.getViewSubImage(_2, r4);
            a4 = t5.viewport, n3 === 0 && (e23.setRenderTargetTextures(T2, t5.colorTexture, t5.depthStencilTexture), e23.setRenderTarget(T2));
          }
          let o2 = N2[n3];
          o2 === void 0 && (o2 = new Ha(), o2.layers.enable(n3), o2.viewport = new $e(), N2[n3] = o2), o2.matrix.fromArray(r4.transform.matrix), o2.matrix.decompose(o2.position, o2.quaternion, o2.scale), o2.projectionMatrix.fromArray(r4.projectionMatrix), o2.projectionMatrixInverse.copy(o2.projectionMatrix).invert(), o2.viewport.set(a4.x, a4.y, a4.width, a4.height), n3 === 0 && (P2.matrix.copy(o2.matrix), P2.matrix.decompose(P2.position, P2.quaternion, P2.scale)), i4 === true && P2.cameras.push(o2);
        }
        let a3 = r3.enabledFeatures;
        if (a3 && a3.includes(`depth-sensing`) && r3.depthUsage == `gpu-optimized` && b2) {
          f2 = n2.getBinding();
          let e24 = f2.getDepthInformation(t4[0]);
          e24 && e24.isValid && e24.texture && x2.init(e24, r3.renderState);
        }
        if (a3 && a3.includes(`camera-access`) && b2) {
          e23.state.unbindTexture(), f2 = n2.getBinding();
          for (let e24 = 0; e24 < t4.length; e24++) {
            let n3 = t4[e24].camera;
            if (n3) {
              let e25 = S2[n3];
              e25 || (e25 = new ni(), S2[n3] = e25);
              let t5 = f2.getCameraImage(n3);
              e25.sourceTexture = t5;
            }
          }
        }
      }
      for (let e24 = 0; e24 < E2.length; e24++) {
        let t4 = D2[e24], n3 = E2[e24];
        t4 !== null && n3 !== void 0 && n3.update(t4, i3, u2 || a2);
      }
      ie2 && ie2(t3, i3), i3.detectedPlanes && n2.dispatchEvent({ type: `planesdetected`, data: i3 }), y2 = null;
    }
    let oe2 = new go();
    oe2.setAnimationLoop(ae2), this.setAnimationLoop = function(e24) {
      ie2 = e24;
    }, this.dispose = function() {
    };
  }
}, vl = new Y(), yl = new q();
yl.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function bl(e23, t2) {
  function n2(e24, t3) {
    e24.matrixAutoUpdate === true && e24.updateMatrix(), t3.value.copy(e24.matrix);
  }
  function r3(t3, n3) {
    n3.color.getRGB(t3.fogColor.value, Gi(e23)), n3.isFog ? (t3.fogNear.value = n3.near, t3.fogFar.value = n3.far) : n3.isFogExp2 && (t3.fogDensity.value = n3.density);
  }
  function i2(e24, t3, n3, r4, i3) {
    t3.isNodeMaterial ? t3.uniformsNeedUpdate = false : t3.isMeshBasicMaterial ? a2(e24, t3) : t3.isMeshLambertMaterial ? (a2(e24, t3), t3.envMap && (e24.envMapIntensity.value = t3.envMapIntensity)) : t3.isMeshToonMaterial ? (a2(e24, t3), d2(e24, t3)) : t3.isMeshPhongMaterial ? (a2(e24, t3), u2(e24, t3), t3.envMap && (e24.envMapIntensity.value = t3.envMapIntensity)) : t3.isMeshStandardMaterial ? (a2(e24, t3), f2(e24, t3), t3.isMeshPhysicalMaterial && p2(e24, t3, i3)) : t3.isMeshMatcapMaterial ? (a2(e24, t3), m2(e24, t3)) : t3.isMeshDepthMaterial ? a2(e24, t3) : t3.isMeshDistanceMaterial ? (a2(e24, t3), h2(e24, t3)) : t3.isMeshNormalMaterial ? a2(e24, t3) : t3.isLineBasicMaterial ? (o2(e24, t3), t3.isLineDashedMaterial && s2(e24, t3)) : t3.isPointsMaterial ? c2(e24, t3, n3, r4) : t3.isSpriteMaterial ? l2(e24, t3) : t3.isShadowMaterial ? (e24.color.value.copy(t3.color), e24.opacity.value = t3.opacity) : t3.isShaderMaterial && (t3.uniformsNeedUpdate = false);
  }
  function a2(e24, r4) {
    e24.opacity.value = r4.opacity, r4.color && e24.diffuse.value.copy(r4.color), r4.emissive && e24.emissive.value.copy(r4.emissive).multiplyScalar(r4.emissiveIntensity), r4.map && (e24.map.value = r4.map, n2(r4.map, e24.mapTransform)), r4.alphaMap && (e24.alphaMap.value = r4.alphaMap, n2(r4.alphaMap, e24.alphaMapTransform)), r4.bumpMap && (e24.bumpMap.value = r4.bumpMap, n2(r4.bumpMap, e24.bumpMapTransform), e24.bumpScale.value = r4.bumpScale, r4.side === 1 && (e24.bumpScale.value *= -1)), r4.normalMap && (e24.normalMap.value = r4.normalMap, n2(r4.normalMap, e24.normalMapTransform), e24.normalScale.value.copy(r4.normalScale), r4.side === 1 && e24.normalScale.value.negate()), r4.displacementMap && (e24.displacementMap.value = r4.displacementMap, n2(r4.displacementMap, e24.displacementMapTransform), e24.displacementScale.value = r4.displacementScale, e24.displacementBias.value = r4.displacementBias), r4.emissiveMap && (e24.emissiveMap.value = r4.emissiveMap, n2(r4.emissiveMap, e24.emissiveMapTransform)), r4.specularMap && (e24.specularMap.value = r4.specularMap, n2(r4.specularMap, e24.specularMapTransform)), r4.alphaTest > 0 && (e24.alphaTest.value = r4.alphaTest);
    let i3 = t2.get(r4), a3 = i3.envMap, o3 = i3.envMapRotation;
    a3 && (e24.envMap.value = a3, e24.envMapRotation.value.setFromMatrix4(vl.makeRotationFromEuler(o3)).transpose(), a3.isCubeTexture && a3.isRenderTargetTexture === false && e24.envMapRotation.value.premultiply(yl), e24.reflectivity.value = r4.reflectivity, e24.ior.value = r4.ior, e24.refractionRatio.value = r4.refractionRatio), r4.lightMap && (e24.lightMap.value = r4.lightMap, e24.lightMapIntensity.value = r4.lightMapIntensity, n2(r4.lightMap, e24.lightMapTransform)), r4.aoMap && (e24.aoMap.value = r4.aoMap, e24.aoMapIntensity.value = r4.aoMapIntensity, n2(r4.aoMap, e24.aoMapTransform));
  }
  function o2(e24, t3) {
    e24.diffuse.value.copy(t3.color), e24.opacity.value = t3.opacity, t3.map && (e24.map.value = t3.map, n2(t3.map, e24.mapTransform));
  }
  function s2(e24, t3) {
    e24.dashSize.value = t3.dashSize, e24.totalSize.value = t3.dashSize + t3.gapSize, e24.scale.value = t3.scale;
  }
  function c2(e24, t3, r4, i3) {
    e24.diffuse.value.copy(t3.color), e24.opacity.value = t3.opacity, e24.size.value = t3.size * r4, e24.scale.value = i3 * 0.5, t3.map && (e24.map.value = t3.map, n2(t3.map, e24.uvTransform)), t3.alphaMap && (e24.alphaMap.value = t3.alphaMap, n2(t3.alphaMap, e24.alphaMapTransform)), t3.alphaTest > 0 && (e24.alphaTest.value = t3.alphaTest);
  }
  function l2(e24, t3) {
    e24.diffuse.value.copy(t3.color), e24.opacity.value = t3.opacity, e24.rotation.value = t3.rotation, t3.map && (e24.map.value = t3.map, n2(t3.map, e24.mapTransform)), t3.alphaMap && (e24.alphaMap.value = t3.alphaMap, n2(t3.alphaMap, e24.alphaMapTransform)), t3.alphaTest > 0 && (e24.alphaTest.value = t3.alphaTest);
  }
  function u2(e24, t3) {
    e24.specular.value.copy(t3.specular), e24.shininess.value = Math.max(t3.shininess, 1e-4);
  }
  function d2(e24, t3) {
    t3.gradientMap && (e24.gradientMap.value = t3.gradientMap);
  }
  function f2(e24, t3) {
    e24.metalness.value = t3.metalness, t3.metalnessMap && (e24.metalnessMap.value = t3.metalnessMap, n2(t3.metalnessMap, e24.metalnessMapTransform)), e24.roughness.value = t3.roughness, t3.roughnessMap && (e24.roughnessMap.value = t3.roughnessMap, n2(t3.roughnessMap, e24.roughnessMapTransform)), t3.envMap && (e24.envMapIntensity.value = t3.envMapIntensity);
  }
  function p2(e24, t3, r4) {
    e24.ior.value = t3.ior, t3.diffuseRoughness > 0 && (e24.diffuseRoughness.value = t3.diffuseRoughness, t3.diffuseRoughnessMap && (e24.diffuseRoughnessMap.value = t3.diffuseRoughnessMap, n2(t3.diffuseRoughnessMap, e24.diffuseRoughnessMapTransform))), t3.sheen > 0 && (e24.sheenColor.value.copy(t3.sheenColor).multiplyScalar(t3.sheen), e24.sheenRoughness.value = t3.sheenRoughness, t3.sheenColorMap && (e24.sheenColorMap.value = t3.sheenColorMap, n2(t3.sheenColorMap, e24.sheenColorMapTransform)), t3.sheenRoughnessMap && (e24.sheenRoughnessMap.value = t3.sheenRoughnessMap, n2(t3.sheenRoughnessMap, e24.sheenRoughnessMapTransform))), t3.clearcoat > 0 && (e24.clearcoat.value = t3.clearcoat, e24.clearcoatRoughness.value = t3.clearcoatRoughness, t3.clearcoatMap && (e24.clearcoatMap.value = t3.clearcoatMap, n2(t3.clearcoatMap, e24.clearcoatMapTransform)), t3.clearcoatRoughnessMap && (e24.clearcoatRoughnessMap.value = t3.clearcoatRoughnessMap, n2(t3.clearcoatRoughnessMap, e24.clearcoatRoughnessMapTransform)), t3.clearcoatNormalMap && (e24.clearcoatNormalMap.value = t3.clearcoatNormalMap, n2(t3.clearcoatNormalMap, e24.clearcoatNormalMapTransform), e24.clearcoatNormalScale.value.copy(t3.clearcoatNormalScale), t3.side === 1 && e24.clearcoatNormalScale.value.negate())), t3.dispersion > 0 && (e24.dispersion.value = t3.dispersion), t3.retroreflectivity > 0 && (e24.retroreflectivity.value = t3.retroreflectivity), t3.iridescence > 0 && (e24.iridescence.value = t3.iridescence, e24.iridescenceIOR.value = t3.iridescenceIOR, e24.iridescenceThicknessMinimum.value = t3.iridescenceThicknessMinimum, e24.iridescenceThicknessMaximum.value = t3.iridescenceThicknessMaximum, t3.iridescenceMap && (e24.iridescenceMap.value = t3.iridescenceMap, n2(t3.iridescenceMap, e24.iridescenceMapTransform)), t3.iridescenceThicknessMap && (e24.iridescenceThicknessMap.value = t3.iridescenceThicknessMap, n2(t3.iridescenceThicknessMap, e24.iridescenceThicknessMapTransform))), t3.transmission > 0 && (e24.transmission.value = t3.transmission, e24.transmissionSamplerMap.value = r4.texture, e24.transmissionSamplerSize.value.set(r4.width, r4.height), t3.transmissionMap && (e24.transmissionMap.value = t3.transmissionMap, n2(t3.transmissionMap, e24.transmissionMapTransform)), e24.thickness.value = t3.thickness, t3.thicknessMap && (e24.thicknessMap.value = t3.thicknessMap, n2(t3.thicknessMap, e24.thicknessMapTransform)), e24.attenuationDistance.value = t3.attenuationDistance, e24.attenuationColor.value.copy(t3.attenuationColor)), t3.anisotropy > 0 && (e24.anisotropyVector.value.set(t3.anisotropy * Math.cos(t3.anisotropyRotation), t3.anisotropy * Math.sin(t3.anisotropyRotation)), t3.anisotropyMap && (e24.anisotropyMap.value = t3.anisotropyMap, n2(t3.anisotropyMap, e24.anisotropyMapTransform))), e24.specularIntensity.value = t3.specularIntensity, e24.specularColor.value.copy(t3.specularColor), t3.specularColorMap && (e24.specularColorMap.value = t3.specularColorMap, n2(t3.specularColorMap, e24.specularColorMapTransform)), t3.specularIntensityMap && (e24.specularIntensityMap.value = t3.specularIntensityMap, n2(t3.specularIntensityMap, e24.specularIntensityMapTransform));
  }
  function m2(e24, t3) {
    t3.matcap && (e24.matcap.value = t3.matcap);
  }
  function h2(e24, n3) {
    let r4 = t2.get(n3).light;
    e24.referencePosition.value.setFromMatrixPosition(r4.matrixWorld), e24.nearDistance.value = r4.shadow.camera.near, e24.farDistance.value = r4.shadow.camera.far;
  }
  return { refreshFogUniforms: r3, refreshMaterialUniforms: i2 };
}
function xl(e23, t2, n2, r3) {
  let i2 = {}, a2 = {};
  function o2(e24, t3) {
    let n3 = t3.program;
    r3.uniformBlockBinding(e24, n3, i2[e24.id]);
  }
  function s2(e24, n3) {
    let o3 = i2[e24.id];
    o3 === void 0 && (m2(e24), o3 = c2(e24), i2[e24.id] = o3, e24.addEventListener(`dispose`, g2));
    let s3 = n3.program;
    r3.updateUBOMapping(e24, s3);
    let u3 = t2.render.frame;
    a2[e24.id] !== u3 && (l2(e24), a2[e24.id] = u3);
  }
  function c2(t3) {
    let n3 = e23.createBuffer(), r4 = t3.__size, i3 = t3.usage;
    return e23.bindBuffer(e23.UNIFORM_BUFFER, n3), e23.bufferData(e23.UNIFORM_BUFFER, r4, i3), e23.bindBuffer(e23.UNIFORM_BUFFER, null), n3;
  }
  function l2(t3) {
    let n3 = i2[t3.id], r4 = t3.uniforms, a3 = t3.__cache;
    e23.bindBuffer(e23.UNIFORM_BUFFER, n3);
    for (let e24 = 0, t4 = r4.length; e24 < t4; e24++) {
      let t5 = r4[e24];
      if (Array.isArray(t5)) for (let n4 = 0, r5 = t5.length; n4 < r5; n4++) u2(t5[n4], e24, n4, a3);
      else u2(t5, e24, 0, a3);
    }
    e23.bindBuffer(e23.UNIFORM_BUFFER, null);
  }
  function u2(t3, n3, r4, i3) {
    if (f2(t3, n3, r4, i3) === true) {
      let n4 = t3.__offset, r5 = t3.value;
      if (Array.isArray(r5)) {
        let e24 = 0;
        for (let n5 = 0; n5 < r5.length; n5++) {
          let i4 = r5[n5], a3 = h2(i4, true);
          d2(i4, t3.__data, e24), e24 += a3.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else d2(r5, t3.__data, 0);
      e23.bufferSubData(e23.UNIFORM_BUFFER, n4, t3.__data);
    }
  }
  function d2(e24, t3, n3) {
    typeof e24 == `number` || typeof e24 == `boolean` ? t3[n3] = e24 : e24.isMatrix3 ? (t3[n3] = e24.elements[0], t3[n3 + 1] = e24.elements[1], t3[n3 + 2] = e24.elements[2], t3[n3 + 3] = 0, t3[n3 + 4] = e24.elements[3], t3[n3 + 5] = e24.elements[4], t3[n3 + 6] = e24.elements[5], t3[n3 + 7] = 0, t3[n3 + 8] = e24.elements[6], t3[n3 + 9] = e24.elements[7], t3[n3 + 10] = e24.elements[8], t3[n3 + 11] = 0) : ArrayBuffer.isView(e24) ? t3.set(e24.subarray(0, t3.length - n3), n3) : e24.toArray(t3, n3);
  }
  function f2(e24, t3, n3, r4) {
    let i3 = e24.value, a3 = t3 + `_` + n3;
    if (Array.isArray(i3)) {
      r4[a3] === void 0 && (r4[a3] = []);
      let e25 = r4[a3], t4 = false;
      for (let n4 = 0; n4 < i3.length; n4++) p2(i3[n4], e25, n4) === true && (t4 = true);
      return t4;
    }
    return p2(i3, r4, a3);
  }
  function p2(e24, t3, n3) {
    if (t3[n3] === void 0) return t3[n3] = typeof e24 == `number` || typeof e24 == `boolean` ? e24 : ArrayBuffer.isView(e24) ? e24.slice() : e24.clone(), true;
    {
      let r4 = t3[n3];
      if (typeof e24 == `number` || typeof e24 == `boolean`) {
        if (r4 !== e24) return t3[n3] = e24, true;
      } else if (ArrayBuffer.isView(e24)) return true;
      else if (r4.equals(e24) === false) return r4.copy(e24), true;
    }
    return false;
  }
  function m2(e24) {
    let t3 = e24.uniforms, n3 = 0;
    for (let e25 = 0, r5 = t3.length; e25 < r5; e25++) {
      let r6 = Array.isArray(t3[e25]) ? t3[e25] : [t3[e25]];
      for (let i3 = 0, a3 = r6.length; i3 < a3; i3++) {
        let a4 = r6[i3], o3 = Array.isArray(a4.value) ? a4.value : [a4.value], s3 = Array.isArray(t3[e25]) || Array.isArray(a4.value), c3 = n3;
        for (let e26 = 0, t4 = o3.length; e26 < t4; e26++) {
          let t5 = h2(o3[e26], s3), r7 = n3 % 16, i4 = r7 % t5.boundary, a5 = r7 + i4;
          n3 += i4, a5 !== 0 && 16 - a5 < t5.storage && (n3 += 16 - a5), e26 === 0 && (c3 = n3), n3 += t5.storage;
        }
        a4.__data = new (a4.type === `int` ? Int32Array : a4.type === `uint` ? Uint32Array : Float32Array)((n3 - c3) / Float32Array.BYTES_PER_ELEMENT), a4.__offset = c3;
      }
    }
    let r4 = n3 % 16;
    return r4 > 0 && (n3 += 16 - r4), e24.__size = n3, e24.__cache = {}, this;
  }
  function h2(e24, t3) {
    let n3 = { boundary: 0, storage: 0 };
    return typeof e24 == `number` || typeof e24 == `boolean` ? (n3.boundary = 4, n3.storage = 4) : e24.isVector2 ? (n3.boundary = 8, n3.storage = 8) : e24.isVector3 || e24.isColor ? (n3.boundary = 16, n3.storage = 12) : e24.isVector4 ? (n3.boundary = 16, n3.storage = 16) : e24.isMatrix3 ? (n3.boundary = 16, n3.storage = 48) : e24.isMatrix4 ? (n3.boundary = 16, n3.storage = 64) : e24.isTexture ? R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`) : ArrayBuffer.isView(e24) ? (n3.boundary = 16, n3.storage = e24.byteLength) : R(`WebGLRenderer: Unsupported uniform value type.`, e24), t3 === true && (n3.boundary = 16, n3.storage = Math.ceil(n3.storage / 16) * 16), n3;
  }
  function g2(t3) {
    let n3 = t3.target;
    n3.removeEventListener(`dispose`, g2), e23.deleteBuffer(i2[n3.id]), delete i2[n3.id], delete a2[n3.id];
  }
  function _2() {
    for (let t3 in i2) e23.deleteBuffer(i2[t3]);
    i2 = {}, a2 = {};
  }
  return { bind: o2, update: s2, dispose: _2 };
}
var Sl = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]), Cl = null;
function wl() {
  return Cl === null && (Cl = new Er(Sl, 16, 16, y, u), Cl.name = `DFG_LUT`, Cl.minFilter = i, Cl.magFilter = i, Cl.wrapS = t, Cl.wrapT = t, Cl.generateMipmaps = false, Cl.needsUpdate = true), Cl;
}
var Tl = class {
  constructor(e23 = {}) {
    let { canvas: t2 = ae(), context: n2 = null, depth: r3 = true, stencil: i2 = false, alpha: l2 = false, antialias: m2 = false, premultipliedAlpha: h2 = true, preserveDrawingBuffer: g2 = false, powerPreference: _2 = `default`, failIfMajorPerformanceCaveat: y2 = false, reversedDepthBuffer: S2 = false, outputBufferType: C2 = o } = e23;
    this.isWebGLRenderer = true;
    let w2;
    if (n2 !== null) {
      if (typeof WebGLRenderingContext < `u` && n2 instanceof WebGLRenderingContext) throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);
      w2 = n2.getContextAttributes().alpha;
    } else w2 = l2;
    let T2 = C2, E2 = /* @__PURE__ */ new Set([x, b, v]), D2 = /* @__PURE__ */ new Set([o, c, s, p, d, f]), O2 = new Uint32Array(4), k2 = new Int32Array(4), j2 = { textures: [], min: [], max: [], resolution: [] }, M2 = null, N2 = null, P2 = [], ee2 = [], F2 = null;
    this.domElement = t2, this.debug = { checkShaderErrors: true, diagnostics: { keywords: false }, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    let I2 = this, te2 = false, L2 = null, re2 = null, ie2 = null, oe2 = null;
    this._outputColorSpace = A;
    let ce2 = 0, le2 = 0, de2 = null, fe2 = -1, B2 = null, pe2 = new $e(), me2 = new $e(), he2 = null, ge2 = new X(0), V2 = 0, _e2 = t2.width, ve2 = t2.height, ye2 = 1, be2 = null, xe2 = null, Se2 = new $e(0, 0, _e2, ve2), Ce2 = new $e(0, 0, _e2, ve2), we2 = false, Te2 = new Hr(), Ee2 = new Wr(), De2 = false, Oe2 = false, ke2 = new Y(), Ae2 = new W(), je2 = new $e(), Me2 = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, Ne2 = false;
    function Pe2() {
      return de2 === null ? ye2 : 1;
    }
    let H2 = n2;
    function Fe2(e24, n3) {
      return t2.getContext(e24, n3);
    }
    let Ie2, Le2, U2, Re2, G2, K2, q2, ze2, Be2, Ve2, He2, Ue2, We2, Ge2, Ke2, qe2, Je2, Ye2, Xe2, Ze2, Qe2, et2, nt2;
    try {
      let e24 = { alpha: true, depth: r3, stencil: i2, antialias: m2, premultipliedAlpha: h2, preserveDrawingBuffer: g2, powerPreference: _2, failIfMajorPerformanceCaveat: y2 };
      if (`setAttribute` in t2 && t2.setAttribute(`data-engine`, `three.js r187`), t2.addEventListener(`webglcontextlost`, at2, false), t2.addEventListener(`webglcontextrestored`, ot2, false), t2.addEventListener(`webglcontextcreationerror`, st2, false), H2 === null) {
        let t3 = `webgl2`;
        if (H2 = Fe2(t3, e24), H2 === null) throw Fe2(t3) ? Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`) : Error(`THREE.WebGLRenderer: Error creating WebGL context.`);
      }
      rt2();
    } catch (e24) {
      throw t2.removeEventListener(`webglcontextlost`, at2, false), t2.removeEventListener(`webglcontextrestored`, ot2, false), t2.removeEventListener(`webglcontextcreationerror`, st2, false), z(`WebGLRenderer: ` + e24.message), e24;
    }
    function rt2() {
      Ie2 = new Go(H2), Ie2.init(), Qe2 = new pl(H2, Ie2), Le2 = new To(H2, Ie2, e23, Qe2), U2 = new dl(H2, Ie2), Le2.reversedDepthBuffer && S2 && U2.buffers.depth.setReversed(true), re2 = H2.createFramebuffer(), ie2 = H2.createFramebuffer(), oe2 = H2.createFramebuffer(), Re2 = new Jo(H2), G2 = new Gc(), K2 = new fl(H2, Ie2, U2, G2, Le2, Qe2, Re2), q2 = new Wo(I2), ze2 = new _o(H2), et2 = new Co(H2, ze2), Be2 = new Ko(H2, ze2, Re2, et2), Ve2 = new Xo(H2, Be2, ze2, et2, Re2), Ye2 = new Yo(H2, Le2, K2), Ke2 = new Eo(G2), He2 = new Wc(I2, q2, Ie2, Le2, et2, Ke2), Ue2 = new bl(I2, G2), We2 = new Yc(), Ge2 = new nl(Ie2), Je2 = new So(I2, q2, U2, Ve2, w2, h2), qe2 = new ul(I2, Ve2, Le2), nt2 = new xl(H2, Re2, Le2, U2), Xe2 = new wo(H2, Ie2, Re2), Ze2 = new qo(H2, Ie2, Re2), Re2.programs = He2.programs, I2.capabilities = Le2, I2.extensions = Ie2, I2.properties = G2, I2.renderLists = We2, I2.shadowMap = qe2, I2.state = U2, I2.info = Re2;
    }
    T2 !== 1009 && (F2 = new Qo(T2, t2.width, t2.height, m2, r3, i2));
    let it2 = new _l(I2, H2);
    this.xr = it2, this.getContext = function() {
      return H2;
    }, this.getContextAttributes = function() {
      return H2.getContextAttributes();
    }, this.forceContextLoss = function() {
      let e24 = Ie2.get(`WEBGL_lose_context`);
      e24 && e24.loseContext();
    }, this.forceContextRestore = function() {
      let e24 = Ie2.get(`WEBGL_lose_context`);
      e24 && e24.restoreContext();
    }, this.getPixelRatio = function() {
      return ye2;
    }, this.setPixelRatio = function(e24) {
      e24 !== void 0 && (ye2 = e24, this.setSize(_e2, ve2, false));
    }, this.getSize = function(e24) {
      return e24.set(_e2, ve2);
    }, this.setSize = function(e24, n3, r4 = true) {
      it2.isPresenting ? R(`WebGLRenderer: Can't change size while VR device is presenting.`) : (_e2 = e24, ve2 = n3, t2.width = Math.floor(e24 * ye2), t2.height = Math.floor(n3 * ye2), r4 === true && (t2.style.width = e24 + `px`, t2.style.height = n3 + `px`), F2 !== null && F2.setSize(t2.width, t2.height), this.setViewport(0, 0, e24, n3));
    }, this.getDrawingBufferSize = function(e24) {
      return e24.set(_e2 * ye2, ve2 * ye2).floor();
    }, this.setDrawingBufferSize = function(e24, n3, r4) {
      _e2 = e24, ve2 = n3, ye2 = r4, t2.width = Math.floor(e24 * r4), t2.height = Math.floor(n3 * r4), this.setViewport(0, 0, e24, n3);
    }, this.setEffects = function(e24) {
      if (T2 === 1009) z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);
      else {
        if (e24) {
          for (let t3 = 0; t3 < e24.length; t3++) if (e24[t3].isOutputPass === true) {
            R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);
            break;
          }
        }
        F2.setEffects(e24 || []);
      }
    }, this.getCurrentViewport = function(e24) {
      return e24.copy(pe2);
    }, this.getViewport = function(e24) {
      return e24.copy(Se2);
    }, this.setViewport = function(e24, t3, n3, r4) {
      e24.isVector4 ? Se2.set(e24.x, e24.y, e24.z, e24.w) : Se2.set(e24, t3, n3, r4), U2.viewport(pe2.copy(Se2).multiplyScalar(Pe2()).round());
    }, this.getScissor = function(e24) {
      return e24.copy(Ce2);
    }, this.setScissor = function(e24, t3, n3, r4) {
      e24.isVector4 ? Ce2.set(e24.x, e24.y, e24.z, e24.w) : Ce2.set(e24, t3, n3, r4), U2.scissor(me2.copy(Ce2).multiplyScalar(Pe2()).round());
    }, this.getScissorTest = function() {
      return we2;
    }, this.setScissorTest = function(e24) {
      U2.setScissorTest(we2 = e24);
    }, this.setOpaqueSort = function(e24) {
      be2 = e24;
    }, this.setTransparentSort = function(e24) {
      xe2 = e24;
    }, this.getClearColor = function(e24) {
      return e24.copy(Je2.getClearColor());
    }, this.setClearColor = function() {
      Je2.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Je2.getClearAlpha();
    }, this.setClearAlpha = function() {
      Je2.setClearAlpha(...arguments);
    }, this.clear = function(e24 = true, t3 = true, n3 = true) {
      let r4 = 0;
      if (e24) {
        let e25 = false;
        if (de2 !== null) {
          let t4 = de2.texture.format;
          e25 = E2.has(t4);
        }
        if (e25) {
          let e26 = de2.texture.type, t4 = D2.has(e26), n4 = Je2.getClearColor(), r5 = Je2.getClearAlpha(), i3 = n4.r, a2 = n4.g, o2 = n4.b;
          t4 ? (O2[0] = i3, O2[1] = a2, O2[2] = o2, O2[3] = r5, H2.clearBufferuiv(H2.COLOR, 0, O2)) : (k2[0] = i3, k2[1] = a2, k2[2] = o2, k2[3] = r5, H2.clearBufferiv(H2.COLOR, 0, k2));
        } else r4 |= H2.COLOR_BUFFER_BIT;
      }
      t3 && (r4 |= H2.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), n3 && (r4 |= H2.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), r4 !== 0 && H2.clear(r4);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.setNodesHandler = function(e24) {
      e24.setRenderer(this), L2 = e24;
    }, this.dispose = function() {
      t2.removeEventListener(`webglcontextlost`, at2, false), t2.removeEventListener(`webglcontextrestored`, ot2, false), t2.removeEventListener(`webglcontextcreationerror`, st2, false), Je2.dispose(), We2.dispose(), Ge2.dispose(), K2.dispose(), G2.dispose(), q2.dispose(), Ve2.dispose(), Be2.dispose(), et2.dispose(), nt2.dispose(), He2.dispose(), it2.dispose(), it2.removeEventListener(`sessionstart`, mt2), it2.removeEventListener(`sessionend`, ht2), gt2.stop();
    };
    function at2(e24) {
      e24.preventDefault(), se(`WebGLRenderer: Context Lost.`), te2 = true;
    }
    function ot2() {
      se(`WebGLRenderer: Context Restored.`), te2 = false;
      let e24 = Re2.autoReset, t3 = qe2.enabled, n3 = qe2.autoUpdate, r4 = qe2.needsUpdate, i3 = qe2.type;
      rt2(), Re2.autoReset = e24, qe2.enabled = t3, qe2.autoUpdate = n3, qe2.needsUpdate = r4, qe2.type = i3;
    }
    function st2(e24) {
      z(`WebGLRenderer: A WebGL context could not be created. Reason: `, e24.statusMessage);
    }
    function ct2(e24) {
      let t3 = e24.target;
      t3.removeEventListener(`dispose`, ct2), lt2(t3);
    }
    function lt2(e24) {
      ut2(e24), G2.remove(e24);
    }
    function ut2(e24) {
      let t3 = G2.get(e24).programs;
      t3 !== void 0 && (t3.forEach(function(e25) {
        He2.releaseProgram(e25);
      }), e24.isShaderMaterial && He2.releaseShaderCache(e24));
    }
    this.renderBufferDirect = function(e24, t3, n3, r4, i3, a2) {
      t3 === null && (t3 = Me2);
      let o2 = i3.isMesh && i3.matrixWorld.determinantAffine() < 0, s2 = Dt2(e24, t3, n3, r4, i3);
      U2.setMaterial(r4, o2);
      let c2 = n3.index, l3 = 1;
      if (r4.wireframe === true) {
        if (c2 = Be2.getWireframeAttribute(n3), c2 === void 0) return;
        l3 = 2;
      }
      let u2 = n3.drawRange, d2 = n3.attributes.position, f2 = u2.start * l3, p2 = (u2.start + u2.count) * l3;
      a2 !== null && (f2 = Math.max(f2, a2.start * l3), p2 = Math.min(p2, (a2.start + a2.count) * l3)), c2 === null ? d2 != null && (f2 = Math.max(f2, 0), p2 = Math.min(p2, d2.count)) : (f2 = Math.max(f2, 0), p2 = Math.min(p2, c2.count));
      let m3 = p2 - f2;
      if (m3 < 0 || m3 === 1 / 0) return;
      et2.setup(i3, r4, s2, n3, c2);
      let h3, g3 = Xe2;
      if (c2 !== null && (h3 = ze2.get(c2), g3 = Ze2, g3.setIndex(h3)), i3.isMesh) r4.wireframe === true ? (U2.setLineWidth(r4.wireframeLinewidth * Pe2()), g3.setMode(H2.LINES)) : g3.setMode(H2.TRIANGLES);
      else if (i3.isLine) {
        let e25 = r4.linewidth;
        e25 === void 0 && (e25 = 1), U2.setLineWidth(e25 * Pe2()), i3.isLineSegments ? g3.setMode(H2.LINES) : i3.isLineLoop ? g3.setMode(H2.LINE_LOOP) : g3.setMode(H2.LINE_STRIP);
      } else i3.isPoints ? g3.setMode(H2.POINTS) : i3.isSprite && g3.setMode(H2.TRIANGLES);
      if (i3.isBatchedMesh) {
        if (Ie2.get(`WEBGL_multi_draw`)) g3.renderMultiDraw(i3._multiDrawStarts, i3._multiDrawCounts, i3._multiDrawCount);
        else {
          let e25 = i3._multiDrawStarts, t4 = i3._multiDrawCounts, n4 = i3._multiDrawCount, a3 = c2 ? ze2.get(c2).bytesPerElement : 1, o3 = G2.get(r4).currentProgram.getUniforms();
          for (let r5 = 0; r5 < n4; r5++) o3.setValue(H2, `_gl_DrawID`, r5), g3.render(e25[r5] / a3, t4[r5]);
        }
      } else if (i3.isInstancedMesh) g3.renderInstances(f2, m3, i3.count);
      else if (n3.isInstancedBufferGeometry) {
        let e25 = n3._maxInstanceCount === void 0 ? 1 / 0 : n3._maxInstanceCount, t4 = Math.min(n3.instanceCount, e25);
        g3.renderInstances(f2, m3, t4);
      } else g3.render(f2, m3);
    };
    function dt2(e24, t3, n3, r4) {
      L2 !== null && e24.isNodeMaterial && L2.setObject(r4, e24), De2 === true && Ke2.setState(e24, n3, false), e24.transparent === true && e24.side === 2 && e24.forceSinglePass === false ? (e24.side = 1, e24.needsUpdate = true, Ct2(e24, t3, r4), e24.side = 0, e24.needsUpdate = true, Ct2(e24, t3, r4), e24.side = 2) : Ct2(e24, t3, r4);
    }
    this.compile = function(e24, t3, n3 = null) {
      n3 === null && (n3 = e24), L2 !== null && L2.renderStart(e24, t3, n3), N2 = Ge2.get(n3), N2.init(t3), ee2.push(N2), n3.traverseVisible(function(e25) {
        e25.isLight && e25.layers.test(t3.layers) && (N2.pushLight(e25), e25.castShadow && N2.pushShadow(e25));
      }), e24 !== n3 && e24.traverseVisible(function(e25) {
        e25.isLight && e25.layers.test(t3.layers) && (N2.pushLight(e25), e25.castShadow && N2.pushShadow(e25));
      }), N2.setupLights(), L2 !== null && L2.updateLights(N2.state.lightsArray), Oe2 = this.localClippingEnabled, De2 = Ke2.init(this.clippingPlanes, Oe2), De2 === true && Ke2.setGlobalState(this.clippingPlanes, t3), L2 !== null && qe2.render(N2.state.shadowsArray, n3, t3);
      let r4 = /* @__PURE__ */ new Set();
      return e24.traverse(function(e25) {
        if (!(e25.isMesh || e25.isPoints || e25.isLine || e25.isSprite)) return;
        let i3 = e25.material;
        if (i3) {
          if (Array.isArray(i3)) for (let a2 = 0; a2 < i3.length; a2++) {
            let o2 = i3[a2];
            dt2(o2, n3, t3, e25), r4.add(o2);
          }
          else dt2(i3, n3, t3, e25), r4.add(i3);
        }
      }), N2 = ee2.pop(), L2 !== null && L2.renderEnd(), r4;
    }, this.compileAsync = function(e24, t3, n3 = null) {
      let r4 = this.compile(e24, t3, n3);
      return new Promise((t4) => {
        function n4() {
          r4.forEach(function(e25) {
            let t5 = G2.get(e25).currentProgram;
            (t5 === void 0 || t5.isReady()) && r4.delete(e25);
          }), r4.size === 0 ? t4(e24) : setTimeout(n4, 10);
        }
        Ie2.get(`KHR_parallel_shader_compile`) === null ? setTimeout(n4, 10) : n4();
      });
    };
    let ft2 = null;
    function pt2(e24) {
      ft2 && ft2(e24);
    }
    function mt2() {
      gt2.stop();
    }
    function ht2() {
      gt2.start();
    }
    let gt2 = new go();
    gt2.setAnimationLoop(pt2), typeof self < `u` && gt2.setContext(self), this.setAnimationLoop = function(e24) {
      ft2 = e24, it2.setAnimationLoop(e24), e24 === null ? gt2.stop() : gt2.start();
    }, it2.addEventListener(`sessionstart`, mt2), it2.addEventListener(`sessionend`, ht2), this.render = function(e24, t3) {
      if (t3 !== void 0 && t3.isCamera !== true) {
        z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);
        return;
      }
      if (te2 === true) return;
      L2 !== null && L2.renderStart(e24, t3);
      let n3 = it2.enabled === true && it2.isPresenting === true, r4 = F2 !== null && (de2 === null || n3) && F2.begin(I2, de2);
      if (e24.matrixWorldAutoUpdate === true && e24.updateMatrixWorld(), t3.parent === null && t3.matrixWorldAutoUpdate === true && t3.updateMatrixWorld(), it2.enabled === true && it2.isPresenting === true && (F2 === null || F2.isCompositing() === false) && (it2.cameraAutoUpdate === true && it2.updateCamera(t3), t3 = it2.getCamera()), e24.isScene === true && e24.onBeforeRender(I2, e24, t3, de2), N2 = Ge2.get(e24, ee2.length), N2.init(t3), N2.state.textureUnits = K2.getTextureUnits(), ee2.push(N2), ke2.multiplyMatrices(t3.projectionMatrix, t3.matrixWorldInverse), t3.isArrayCamera ? Ee2.setFromArrayCamera(t3) : Te2.setFromProjectionMatrix(ke2, ne, t3.reversedDepth), Oe2 = this.localClippingEnabled, De2 = Ke2.init(this.clippingPlanes, Oe2), M2 = We2.get(e24, P2.length), M2.init(), P2.push(M2), this.info.render.frame++, it2.enabled === true && it2.isPresenting === true) {
        let e25 = I2.xr.getDepthSensingMesh();
        e25 !== null && _t2(e25, t3, -1 / 0, I2.sortObjects);
      }
      _t2(e24, t3, 0, I2.sortObjects), M2.finish(), L2 !== null && L2.updateLights(N2.state.lightsArray), I2.sortObjects === true && M2.sort(be2, xe2), Ne2 = it2.enabled === false || it2.isPresenting === false || it2.hasDepthSensing() === false, Ne2 && Je2.addToRenderList(M2, e24), this.info.autoReset === true && this.info.reset(), De2 === true && Ke2.beginShadows();
      let i3 = N2.state.shadowsArray;
      if (qe2.render(i3, e24, t3), De2 === true && Ke2.endShadows(), (r4 && F2.hasRenderPass()) === false) {
        let n4 = M2.opaque, r5 = M2.transmissive;
        if (N2.setupLights(), t3.isArrayCamera) {
          let i4 = t3.cameras;
          if (r5.length > 0) for (let t4 = 0, a2 = i4.length; t4 < a2; t4++) yt2(n4, r5, e24, i4[t4]);
          Ne2 && Je2.render(e24);
          for (let t4 = 0, n5 = i4.length; t4 < n5; t4++) {
            let n6 = i4[t4];
            vt2(M2, e24, n6, n6.viewport);
          }
        } else r5.length > 0 && yt2(n4, r5, e24, t3), Ne2 && Je2.render(e24), vt2(M2, e24, t3);
      }
      de2 !== null && le2 === 0 && (K2.updateMultisampleRenderTarget(de2), K2.updateRenderTargetMipmap(de2)), r4 && F2.end(I2), e24.isScene === true && e24.onAfterRender(I2, e24, t3), et2.resetDefaultState(), fe2 = -1, B2 = null, ee2.pop(), ee2.length > 0 ? (N2 = ee2[ee2.length - 1], K2.setTextureUnits(N2.state.textureUnits), De2 === true && Ke2.setGlobalState(I2.clippingPlanes, N2.state.camera)) : N2 = null, P2.pop(), M2 = P2.length > 0 ? P2[P2.length - 1] : null, L2 !== null && L2.renderEnd();
    };
    function _t2(e24, t3, n3, r4) {
      if (e24.visible === false) return;
      if (e24.layers.test(t3.layers)) {
        if (e24.isGroup) n3 = e24.renderOrder;
        else if (e24.isLOD) e24.autoUpdate === true && e24.update(t3);
        else if (e24.isLight) N2.pushLight(e24), e24.castShadow && N2.pushShadow(e24);
        else if (e24.isSprite) {
          let i4 = t3.isArrayCamera ? Ee2 : Te2;
          if (!e24.frustumCulled || e24.intersectsFrustum(i4)) {
            r4 && je2.setFromMatrixPosition(e24.matrixWorld).applyMatrix4(ke2);
            let i5 = Ve2.update(e24), a2 = e24.material;
            a2.visible && M2.push(e24, i5, a2, n3, je2.z, null, t3);
          }
        } else if (e24.isMesh || e24.isLine || e24.isPoints) {
          let i4 = t3.isArrayCamera ? Ee2 : Te2;
          if (!e24.frustumCulled || e24.intersectsFrustum(i4)) {
            let i5 = Ve2.update(e24), a2 = e24.material;
            if (r4 && (e24.boundingSphere === void 0 ? (i5.boundingSphere === null && i5.computeBoundingSphere(), je2.copy(i5.boundingSphere.center)) : (e24.boundingSphere === null && e24.computeBoundingSphere(), je2.copy(e24.boundingSphere.center)), je2.applyMatrix4(e24.matrixWorld).applyMatrix4(ke2)), Array.isArray(a2)) {
              let r5 = i5.groups;
              for (let o2 = 0, s2 = r5.length; o2 < s2; o2++) {
                let s3 = r5[o2], c2 = a2[s3.materialIndex];
                c2 && c2.visible && M2.push(e24, i5, c2, n3, je2.z, s3, t3);
              }
            } else a2.visible && M2.push(e24, i5, a2, n3, je2.z, null, t3);
          }
        }
      }
      let i3 = e24.children;
      for (let e25 = 0, a2 = i3.length; e25 < a2; e25++) _t2(i3[e25], t3, n3, r4);
    }
    function vt2(e24, t3, n3, r4) {
      let { opaque: i3, transmissive: a2, transparent: o2 } = e24;
      N2.setupLightsView(n3), De2 === true && Ke2.setGlobalState(I2.clippingPlanes, n3), r4 && U2.viewport(pe2.copy(r4)), i3.length > 0 && bt2(i3, t3, n3), a2.length > 0 && bt2(a2, t3, n3), o2.length > 0 && bt2(o2, t3, n3), U2.buffers.depth.setTest(true), U2.buffers.depth.setMask(true), U2.buffers.color.setMask(true), U2.setPolygonOffset(false);
    }
    function yt2(e24, t3, n3, r4) {
      if ((n3.isScene === true ? n3.overrideMaterial : null) !== null) return;
      if (N2.state.transmissionRenderTarget[r4.id] === void 0) {
        let e25 = Ie2.has(`EXT_color_buffer_half_float`) || Ie2.has(`EXT_color_buffer_float`);
        N2.state.transmissionRenderTarget[r4.id] = new tt(1, 1, { generateMipmaps: true, type: e25 ? u : o, minFilter: a, samples: Math.max(4, Le2.samples), stencilBuffer: i2, resolveDepthBuffer: false, resolveStencilBuffer: false, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, colorSpace: J.workingColorSpace });
      }
      let s2 = N2.state.transmissionRenderTarget[r4.id], c2 = r4.viewport || pe2;
      s2.setSize(c2.z * I2.transmissionResolutionScale, c2.w * I2.transmissionResolutionScale);
      let l3 = I2.getRenderTarget(), d2 = I2.getActiveCubeFace(), f2 = I2.getActiveMipmapLevel();
      I2.setRenderTarget(s2), I2.getClearColor(ge2), V2 = I2.getClearAlpha(), V2 < 1 && I2.setClearColor(16777215, 0.5), I2.clear(), Ne2 && Je2.render(n3);
      let p2 = I2.toneMapping;
      I2.toneMapping = 0;
      let m3 = r4.viewport;
      if (r4.viewport !== void 0 && (r4.viewport = void 0), N2.setupLightsView(r4), De2 === true && Ke2.setGlobalState(I2.clippingPlanes, r4), bt2(e24, n3, r4), K2.updateMultisampleRenderTarget(s2), K2.updateRenderTargetMipmap(s2), Ie2.has(`WEBGL_multisampled_render_to_texture`) === false) {
        let e25 = false;
        for (let i3 = 0, a2 = t3.length; i3 < a2; i3++) {
          let { object: a3, geometry: o2, material: s3, group: c3 } = t3[i3];
          if (s3.side === 2 && a3.layers.test(r4.layers)) {
            let t4 = s3.side;
            s3.side = 1, s3.needsUpdate = true, xt2(a3, n3, r4, o2, s3, c3), s3.side = t4, s3.needsUpdate = true, e25 = true;
          }
        }
        e25 === true && (K2.updateMultisampleRenderTarget(s2), K2.updateRenderTargetMipmap(s2));
      }
      I2.setRenderTarget(l3, d2, f2), I2.setClearColor(ge2, V2), m3 !== void 0 && (r4.viewport = m3), I2.toneMapping = p2;
    }
    function bt2(e24, t3, n3) {
      let r4 = t3.isScene === true ? t3.overrideMaterial : null;
      for (let i3 = 0, a2 = e24.length; i3 < a2; i3++) {
        let a3 = e24[i3], { object: o2, geometry: s2, group: c2 } = a3, l3 = a3.material;
        l3.allowOverride === true && r4 !== null && (l3 = r4), o2.layers.test(n3.layers) && xt2(o2, t3, n3, s2, l3, c2);
      }
    }
    function xt2(e24, t3, n3, r4, i3, a2) {
      L2 !== null && i3.isNodeMaterial && L2.setObject(e24, i3), e24.onBeforeRender(I2, t3, n3, r4, i3, a2), e24.modelViewMatrix.multiplyMatrices(n3.matrixWorldInverse, e24.matrixWorld), e24.normalMatrix.getNormalMatrix(e24.modelViewMatrix), i3.onBeforeRender(I2, t3, n3, r4, e24, a2), i3.transparent === true && i3.side === 2 && i3.forceSinglePass === false ? (i3.side = 1, i3.needsUpdate = true, I2.renderBufferDirect(n3, t3, r4, i3, e24, a2), i3.side = 0, i3.needsUpdate = true, I2.renderBufferDirect(n3, t3, r4, i3, e24, a2), i3.side = 2) : I2.renderBufferDirect(n3, t3, r4, i3, e24, a2), e24.onAfterRender(I2, t3, n3, r4, i3, a2);
    }
    function St2(e24) {
      let t3 = 0;
      for (let n3 of e24) n3.texture !== null && t3++;
      return t3;
    }
    function Ct2(e24, t3, n3) {
      t3.isScene !== true && (t3 = Me2);
      let r4 = G2.get(e24), i3 = N2.state.lights, a2 = N2.state.shadowsArray, o2 = i3.state.version, s2 = He2.getParameters(e24, i3.state, a2, t3, n3, N2.state.lightProbeGridArray), c2 = He2.getProgramCacheKey(s2), l3 = r4.programs;
      r4.environment = e24.isMeshStandardMaterial || e24.isMeshLambertMaterial || e24.isMeshPhongMaterial ? t3.environment : null, r4.fog = t3.fog;
      let u2 = e24.isMeshStandardMaterial || e24.isMeshLambertMaterial && !e24.envMap || e24.isMeshPhongMaterial && !e24.envMap;
      r4.envMap = q2.get(e24.envMap || r4.environment, u2), r4.envMapRotation = r4.environment !== null && e24.envMap === null ? t3.environmentRotation : e24.envMapRotation, l3 === void 0 && (e24.addEventListener(`dispose`, ct2), l3 = /* @__PURE__ */ new Map(), r4.programs = l3, r4.programVariants = /* @__PURE__ */ new Map());
      let d2 = l3.get(c2);
      if (d2 !== void 0) {
        if (r4.currentProgram === d2 && r4.lightsStateVersion === o2) return Et2(e24, s2), d2;
      } else s2.uniforms = He2.getUniforms(e24), L2 !== null && e24.isNodeMaterial && L2.build(e24, n3, s2), e24.onBeforeCompile(s2, I2), d2 = He2.acquireProgram(s2, c2), l3.set(c2, d2), r4.uniforms = s2.uniforms;
      let f2 = r4.uniforms;
      return (!e24.isShaderMaterial && !e24.isRawShaderMaterial || e24.clipping === true) && (f2.clippingPlanes = Ke2.uniform), Et2(e24, s2), r4.needsLights = kt2(e24), r4.lightsStateVersion = o2, r4.needsLights && (f2.ambientLightColor.value = i3.state.ambient, f2.lightProbe.value = i3.state.probe, f2.sunLights.value = i3.state.sun, f2.sunLightShadows.value = i3.state.sunShadow, f2.directionalLights.value = i3.state.directional, f2.directionalLightShadows.value = i3.state.directionalShadow, f2.spotLights.value = i3.state.spot, f2.spotLightShadows.value = i3.state.spotShadow, f2.rectAreaLights.value = i3.state.rectArea, f2.ltc_1.value = i3.state.rectAreaLTC1, f2.ltc_2.value = i3.state.rectAreaLTC2, f2.pointLights.value = i3.state.point, f2.pointLightShadows.value = i3.state.pointShadow, f2.hemisphereLights.value = i3.state.hemi, f2.sunShadowMatrix.value = i3.state.sunShadowMatrix, f2.sunShadowCascade.value = i3.state.sunShadowCascade, f2.directionalShadowMatrix.value = i3.state.directionalShadowMatrix, f2.spotLightMatrix.value = i3.state.spotLightMatrix, f2.spotLightMap.value = i3.state.spotLightMap, f2.pointShadowMatrix.value = i3.state.pointShadowMatrix), r4.numLightProbeGrids = St2(N2.state.lightProbeGridArray), r4.currentProgram = d2, r4.uniformsList = null, d2;
    }
    function wt2(e24, t3, n3, r4, i3) {
      let a2 = G2.get(e24), o2 = a2.currentProgram.id + `,` + r4 + `,` + i3, s2 = a2.programVariants.get(o2);
      return s2 === void 0 ? (s2 = Ct2(e24, t3, n3), a2.programVariants.set(o2, s2)) : (a2.currentProgram = s2, a2.uniformsList = null, a2.outputColorSpace = r4, a2.toneMapping = i3), s2;
    }
    function Tt2(e24) {
      if (e24.uniformsList === null) {
        let t3 = e24.currentProgram.getUniforms();
        e24.uniformsList = sc.seqWithValue(t3.seq, e24.uniforms);
      }
      return e24.uniformsList;
    }
    function Et2(e24, t3) {
      let n3 = G2.get(e24);
      n3.outputColorSpace = t3.outputColorSpace, n3.batching = t3.batching, n3.batchingColor = t3.batchingColor, n3.instancing = t3.instancing, n3.instancingColor = t3.instancingColor, n3.instancingMorph = t3.instancingMorph, n3.skinning = t3.skinning, n3.morphTargets = t3.morphTargets, n3.morphNormals = t3.morphNormals, n3.morphColors = t3.morphColors, n3.morphTargetsCount = t3.morphTargetsCount, n3.numClippingPlanes = t3.numClippingPlanes, n3.numIntersection = t3.numClipIntersection, n3.vertexAlphas = t3.vertexAlphas, n3.vertexTangents = t3.vertexTangents, n3.toneMapping = t3.toneMapping;
    }
    function Dt2(e24, t3, n3, r4, i3) {
      t3.isScene !== true && (t3 = Me2), K2.resetTextureUnits();
      let a2 = t3.fog, o2 = r4.isMeshStandardMaterial || r4.isMeshLambertMaterial || r4.isMeshPhongMaterial ? t3.environment : null, s2 = de2 === null ? I2.outputColorSpace : de2.isXRRenderTarget === true ? de2.texture.colorSpace : J.workingColorSpace, c2 = r4.isMeshStandardMaterial || r4.isMeshLambertMaterial && !r4.envMap || r4.isMeshPhongMaterial && !r4.envMap, l3 = q2.get(r4.envMap || o2, c2), u2 = r4.vertexColors === true && !!n3.attributes.color && n3.attributes.color.itemSize === 4, d2 = !!n3.attributes.tangent && (!!r4.normalMap || r4.anisotropy > 0), f2 = !!n3.morphAttributes.position, p2 = !!n3.morphAttributes.normal, m3 = !!n3.morphAttributes.color, h3 = 0;
      r4.toneMapped && (de2 === null || de2.isXRRenderTarget === true) && (h3 = I2.toneMapping);
      let g3 = n3.morphAttributes.position || n3.morphAttributes.normal || n3.morphAttributes.color, _3 = g3 === void 0 ? 0 : g3.length, v2 = G2.get(r4), y3 = N2.state.lights;
      if (De2 === true && (Oe2 === true || e24 !== B2)) {
        let t4 = e24 === B2 && r4.id === fe2;
        Ke2.setState(r4, e24, t4);
      }
      let b2 = false, x2 = false;
      r4.version === v2.__version ? v2.needsLights && v2.lightsStateVersion !== y3.state.version || i3.isBatchedMesh && v2.batching === false || !i3.isBatchedMesh && v2.batching === true || i3.isBatchedMesh && v2.batchingColor === true && i3._colorsTexture === null || i3.isBatchedMesh && v2.batchingColor === false && i3._colorsTexture !== null || i3.isInstancedMesh && v2.instancing === false || !i3.isInstancedMesh && v2.instancing === true || i3.isSkinnedMesh && v2.skinning === false || !i3.isSkinnedMesh && v2.skinning === true || i3.isInstancedMesh && v2.instancingColor === true && i3.instanceColor === null || i3.isInstancedMesh && v2.instancingColor === false && i3.instanceColor !== null || i3.isInstancedMesh && v2.instancingMorph === true && i3.morphTexture === null || i3.isInstancedMesh && v2.instancingMorph === false && i3.morphTexture !== null ? b2 = true : v2.envMap === l3 ? r4.fog === true && v2.fog !== a2 || v2.numClippingPlanes !== void 0 && (v2.numClippingPlanes !== Ke2.numPlanes || v2.numIntersection !== Ke2.numIntersection) ? b2 = true : v2.vertexAlphas === u2 && v2.vertexTangents === d2 && v2.morphTargets === f2 && v2.morphNormals === p2 && v2.morphColors === m3 && v2.morphTargetsCount === _3 && v2.numLightProbeGrids === St2(N2.state.lightProbeGridArray) ? (v2.outputColorSpace !== s2 || v2.toneMapping !== h3) && (x2 = true) : b2 = true : b2 = true : (b2 = true, v2.__version = r4.version);
      let S3 = v2.currentProgram;
      (b2 === true || x2 === true) && (S3 = x2 === true ? wt2(r4, t3, i3, s2, h3) : Ct2(r4, t3, i3), L2 && r4.isNodeMaterial && L2.onUpdateProgram(r4, S3, v2));
      let C3 = false, w3 = false, T3 = false, E3 = S3.getUniforms(), D3 = v2.uniforms;
      if (U2.useProgram(S3.program) && (C3 = true, w3 = true, T3 = true), r4.id !== fe2 && (fe2 = r4.id, w3 = true), C3 || B2 !== e24) {
        U2.buffers.depth.getReversed() && e24.reversedDepth !== true && (e24._reversedDepth = true, e24.updateProjectionMatrix()), E3.setValue(H2, `projectionMatrix`, e24.projectionMatrix), E3.setValue(H2, `viewMatrix`, e24.matrixWorldInverse);
        let t4 = E3.map.cameraPosition;
        t4 !== void 0 && t4.setValue(H2, Ae2.setFromMatrixPosition(e24.matrixWorld)), Le2.logarithmicDepthBuffer && E3.setValue(H2, `logDepthBufFC`, 2 / (Math.log(e24.far + 1) / Math.LN2)), (r4.isMeshPhongMaterial || r4.isMeshToonMaterial || r4.isMeshLambertMaterial || r4.isMeshBasicMaterial || r4.isMeshStandardMaterial || r4.isShaderMaterial) && E3.setValue(H2, `isOrthographic`, e24.isOrthographicCamera === true), B2 !== e24 && (B2 = e24, w3 = true, T3 = true);
      }
      if (v2.needsLights && (y3.state.sunShadowMap.length > 0 && E3.setValue(H2, `sunShadowMap`, y3.state.sunShadowMap, K2), y3.state.directionalShadowMap.length > 0 && E3.setValue(H2, `directionalShadowMap`, y3.state.directionalShadowMap, K2), y3.state.spotShadowMap.length > 0 && E3.setValue(H2, `spotShadowMap`, y3.state.spotShadowMap, K2), y3.state.pointShadowMap.length > 0 && E3.setValue(H2, `pointShadowMap`, y3.state.pointShadowMap, K2)), i3.isSkinnedMesh) {
        E3.setOptional(H2, i3, `bindMatrix`), E3.setOptional(H2, i3, `bindMatrixInverse`);
        let e25 = i3.skeleton;
        e25 && (e25.boneTexture === null && e25.computeBoneTexture(), E3.setValue(H2, `boneTexture`, e25.boneTexture, K2));
      }
      i3.isBatchedMesh && (E3.setOptional(H2, i3, `batchingTexture`), E3.setValue(H2, `batchingTexture`, i3._matricesTexture, K2), E3.setOptional(H2, i3, `batchingIdTexture`), E3.setValue(H2, `batchingIdTexture`, i3._indirectTexture, K2), E3.setOptional(H2, i3, `batchingColorTexture`), i3._colorsTexture !== null && E3.setValue(H2, `batchingColorTexture`, i3._colorsTexture, K2));
      let O3 = n3.morphAttributes;
      if ((O3.position !== void 0 || O3.normal !== void 0 || O3.color !== void 0) && Ye2.update(i3, n3, S3), (w3 || v2.receiveShadow !== i3.receiveShadow) && (v2.receiveShadow = i3.receiveShadow, E3.setValue(H2, `receiveShadow`, i3.receiveShadow)), (r4.isMeshStandardMaterial || r4.isMeshLambertMaterial || r4.isMeshPhongMaterial) && r4.envMap === null && t3.environment !== null && (D3.envMapIntensity.value = t3.environmentIntensity), D3.dfgLUT !== void 0 && (D3.dfgLUT.value = wl()), w3) {
        if (E3.setValue(H2, `toneMappingExposure`, I2.toneMappingExposure), v2.needsLights && Ot2(D3, T3), a2 && r4.fog === true && Ue2.refreshFogUniforms(D3, a2), Ue2.refreshMaterialUniforms(D3, r4, ye2, ve2, N2.state.transmissionRenderTarget[e24.id]), v2.needsLights && v2.numLightProbeGrids > 0) {
          let e25 = j2, t4 = 0;
          for (let n4 of N2.state.lightProbeGridArray) n4.texture !== null && (e25.textures[t4] = n4.texture, e25.min[t4] = n4.boundingBox.min, e25.max[t4] = n4.boundingBox.max, e25.resolution[t4] = n4.resolution, t4++);
          for (let n4 in e25) e25[n4].length = t4;
          D3.probesSH.value = e25.textures, D3.probesMin.value = e25.min, D3.probesMax.value = e25.max, D3.probesResolution.value = e25.resolution;
        }
        sc.upload(H2, Tt2(v2), D3, K2);
      }
      if (r4.isShaderMaterial && r4.uniformsNeedUpdate === true && (sc.upload(H2, Tt2(v2), D3, K2), r4.uniformsNeedUpdate = false), r4.isSpriteMaterial && E3.setValue(H2, `center`, i3.center), E3.setValue(H2, `modelViewMatrix`, i3.modelViewMatrix), E3.setValue(H2, `normalMatrix`, i3.normalMatrix), E3.setValue(H2, `modelMatrix`, i3.matrixWorld), r4.uniformsGroups !== void 0) {
        let e25 = r4.uniformsGroups;
        for (let t4 = 0, n4 = e25.length; t4 < n4; t4++) {
          let n5 = e25[t4];
          nt2.update(n5, S3), nt2.bind(n5, S3);
        }
      }
      return S3;
    }
    function Ot2(e24, t3) {
      e24.ambientLightColor.needsUpdate = t3, e24.lightProbe.needsUpdate = t3, e24.sunLights.needsUpdate = t3, e24.sunLightShadows.needsUpdate = t3, e24.directionalLights.needsUpdate = t3, e24.directionalLightShadows.needsUpdate = t3, e24.pointLights.needsUpdate = t3, e24.pointLightShadows.needsUpdate = t3, e24.spotLights.needsUpdate = t3, e24.spotLightShadows.needsUpdate = t3, e24.rectAreaLights.needsUpdate = t3, e24.hemisphereLights.needsUpdate = t3;
    }
    function kt2(e24) {
      return e24.isMeshLambertMaterial || e24.isMeshToonMaterial || e24.isMeshPhongMaterial || e24.isMeshStandardMaterial || e24.isShadowMaterial || e24.isShaderMaterial && e24.lights === true;
    }
    this.getActiveCubeFace = function() {
      return ce2;
    }, this.getActiveMipmapLevel = function() {
      return le2;
    }, this.getRenderTarget = function() {
      return de2;
    }, this.setRenderTargetTextures = function(e24, t3, n3) {
      let r4 = G2.get(e24);
      r4.__autoAllocateDepthBuffer = e24.resolveDepthBuffer === false, r4.__autoAllocateDepthBuffer === false && (r4.__useRenderToTexture = false), G2.get(e24.texture).__webglTexture = t3, G2.get(e24.depthTexture).__webglTexture = r4.__autoAllocateDepthBuffer ? void 0 : n3, r4.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(e24, t3) {
      let n3 = G2.get(e24);
      n3.__webglFramebuffer = t3, n3.__useDefaultFramebuffer = t3 === void 0;
    }, this.setRenderTarget = function(e24, t3 = 0, n3 = 0) {
      de2 = e24, ce2 = t3, le2 = n3;
      let r4 = null, i3 = false, a2 = false;
      if (e24) {
        let o2 = G2.get(e24);
        if (o2.__useDefaultFramebuffer !== void 0) {
          U2.bindFramebuffer(H2.FRAMEBUFFER, o2.__webglFramebuffer), pe2.copy(e24.viewport), me2.copy(e24.scissor), he2 = e24.scissorTest, U2.viewport(pe2), U2.scissor(me2), U2.setScissorTest(he2), fe2 = -1;
          return;
        }
        if (o2.__webglFramebuffer === void 0) K2.setupRenderTarget(e24);
        else if (o2.__hasExternalTextures) K2.rebindTextures(e24, G2.get(e24.texture).__webglTexture, G2.get(e24.depthTexture).__webglTexture);
        else if (e24.depthBuffer) {
          let t4 = e24.depthTexture;
          if (o2.__boundDepthTexture !== t4) {
            if (t4 !== null && G2.has(t4) && (e24.width !== t4.image.width || e24.height !== t4.image.height)) throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);
            K2.setupDepthRenderbuffer(e24);
          }
        }
        let s2 = e24.texture;
        (s2.isData3DTexture || s2.isDataArrayTexture || s2.isCompressedArrayTexture) && (a2 = true);
        let c2 = G2.get(e24).__webglFramebuffer;
        e24.isWebGLCubeRenderTarget ? (r4 = Array.isArray(c2[t3]) ? c2[t3][n3] : c2[t3], i3 = true) : r4 = e24.samples > 0 && K2.useMultisampledRTT(e24) === false ? G2.get(e24).__webglMultisampledFramebuffer : Array.isArray(c2) ? c2[n3] : c2, pe2.copy(e24.viewport), me2.copy(e24.scissor), he2 = e24.scissorTest;
      } else pe2.copy(Se2).multiplyScalar(ye2).floor(), me2.copy(Ce2).multiplyScalar(ye2).floor(), he2 = we2;
      if (n3 !== 0 && (r4 = re2), U2.bindFramebuffer(H2.FRAMEBUFFER, r4) && U2.drawBuffers(e24, r4), U2.viewport(pe2), U2.scissor(me2), U2.setScissorTest(he2), i3) {
        let r5 = G2.get(e24.texture);
        H2.framebufferTexture2D(H2.FRAMEBUFFER, H2.COLOR_ATTACHMENT0, H2.TEXTURE_CUBE_MAP_POSITIVE_X + t3, r5.__webglTexture, n3);
      } else if (a2) {
        let r5 = t3;
        for (let t4 = 0; t4 < e24.textures.length; t4++) {
          let i4 = G2.get(e24.textures[t4]);
          H2.framebufferTextureLayer(H2.FRAMEBUFFER, H2.COLOR_ATTACHMENT0 + t4, i4.__webglTexture, n3, r5);
        }
      } else if (e24 !== null && n3 !== 0) {
        let t4 = G2.get(e24.texture);
        H2.framebufferTexture2D(H2.FRAMEBUFFER, H2.COLOR_ATTACHMENT0, H2.TEXTURE_2D, t4.__webglTexture, n3);
      }
      fe2 = -1;
    };
    function At2(e24) {
      let t3 = G2.get(e24);
      return (t3.__readFormat !== e24.format || t3.__readType !== e24.type) && (t3.__readFormat = e24.format, t3.__readType = e24.type, t3.__formatReadable = Le2.textureFormatReadable(e24.format), t3.__typeReadable = Le2.textureTypeReadable(e24.type)), t3;
    }
    this.readRenderTargetPixels = function(e24, t3, n3, r4, i3, a2, o2, s2 = 0) {
      if (!(e24 && e24.isWebGLRenderTarget)) {
        z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);
        return;
      }
      let c2 = G2.get(e24).__webglFramebuffer;
      if (e24.isWebGLCubeRenderTarget && o2 !== void 0 && (c2 = c2[o2], Array.isArray(c2) && (c2 = c2[0])), c2) {
        U2.bindFramebuffer(H2.FRAMEBUFFER, c2);
        try {
          let o3 = e24.textures[s2], c3 = o3.format, l3 = o3.type;
          e24.textures.length > 1 && H2.readBuffer(H2.COLOR_ATTACHMENT0 + s2);
          let u2 = At2(o3);
          if (u2.__formatReadable === false) {
            z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);
            return;
          }
          if (u2.__typeReadable === false) {
            z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);
            return;
          }
          t3 >= 0 && t3 <= e24.width - r4 && n3 >= 0 && n3 <= e24.height - i3 && H2.readPixels(t3, n3, r4, i3, Qe2.convert(c3), Qe2.convert(l3), a2);
        } finally {
          let e25 = de2 === null ? null : G2.get(de2).__webglFramebuffer;
          U2.bindFramebuffer(H2.FRAMEBUFFER, e25);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(e24, t3, n3, r4, i3, a2, o2, s2 = 0) {
      if (!(e24 && e24.isWebGLRenderTarget)) throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);
      let c2 = G2.get(e24).__webglFramebuffer;
      if (e24.isWebGLCubeRenderTarget && o2 !== void 0 && (c2 = c2[o2], Array.isArray(c2) && (c2 = c2[0])), c2) {
        if (t3 >= 0 && t3 <= e24.width - r4 && n3 >= 0 && n3 <= e24.height - i3) {
          U2.bindFramebuffer(H2.FRAMEBUFFER, c2);
          let o3 = e24.textures[s2], l3 = o3.format, u2 = o3.type;
          e24.textures.length > 1 && H2.readBuffer(H2.COLOR_ATTACHMENT0 + s2);
          let d2 = At2(o3);
          if (d2.__formatReadable === false) throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);
          if (d2.__typeReadable === false) throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);
          let f2 = H2.createBuffer();
          H2.bindBuffer(H2.PIXEL_PACK_BUFFER, f2), H2.bufferData(H2.PIXEL_PACK_BUFFER, a2.byteLength, H2.STREAM_READ), H2.readPixels(t3, n3, r4, i3, Qe2.convert(l3), Qe2.convert(u2), 0), H2.bindBuffer(H2.PIXEL_PACK_BUFFER, null);
          let p2 = de2 === null ? null : G2.get(de2).__webglFramebuffer;
          U2.bindFramebuffer(H2.FRAMEBUFFER, p2);
          let m3 = H2.fenceSync(H2.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return H2.flush(), await ue(H2, m3, 4), H2.bindBuffer(H2.PIXEL_PACK_BUFFER, f2), H2.getBufferSubData(H2.PIXEL_PACK_BUFFER, 0, a2), H2.bindBuffer(H2.PIXEL_PACK_BUFFER, null), H2.deleteBuffer(f2), H2.deleteSync(m3), a2;
        }
        throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`);
      }
    }, this.copyFramebufferToTexture = function(e24, t3 = null, n3 = 0) {
      let r4 = 2 ** -n3, i3 = Math.floor(e24.image.width * r4), a2 = Math.floor(e24.image.height * r4), o2 = t3 === null ? 0 : t3.x, s2 = t3 === null ? 0 : t3.y;
      K2.setTexture2D(e24, 0), H2.copyTexSubImage2D(H2.TEXTURE_2D, n3, 0, 0, o2, s2, i3, a2), U2.unbindTexture();
    }, this.copyTextureToTexture = function(e24, t3, n3 = null, r4 = null, i3 = 0, a2 = 0) {
      let o2, s2, c2, l3, u2, d2, f2, p2, m3, h3 = e24.isCompressedTexture ? e24.mipmaps[a2] : e24.image;
      if (n3 !== null) o2 = n3.max.x - n3.min.x, s2 = n3.max.y - n3.min.y, c2 = n3.isBox3 ? n3.max.z - n3.min.z : 1, l3 = n3.min.x, u2 = n3.min.y, d2 = n3.isBox3 ? n3.min.z : 0;
      else {
        let t4 = 2 ** -i3;
        o2 = Math.floor(h3.width * t4), s2 = Math.floor(h3.height * t4), c2 = e24.isDataArrayTexture ? h3.depth : e24.isData3DTexture ? Math.floor(h3.depth * t4) : 1, l3 = 0, u2 = 0, d2 = 0;
      }
      r4 === null ? (f2 = 0, p2 = 0, m3 = 0) : (f2 = r4.x, p2 = r4.y, m3 = r4.z);
      let g3 = Qe2.convert(t3.format), _3 = Qe2.convert(t3.type), v2;
      t3.isData3DTexture ? (K2.setTexture3D(t3, 0), v2 = H2.TEXTURE_3D) : t3.isDataArrayTexture || t3.isCompressedArrayTexture ? (K2.setTexture2DArray(t3, 0), v2 = H2.TEXTURE_2D_ARRAY) : (K2.setTexture2D(t3, 0), v2 = H2.TEXTURE_2D), U2.activeTexture(H2.TEXTURE0), U2.pixelStorei(H2.UNPACK_FLIP_Y_WEBGL, t3.flipY), U2.pixelStorei(H2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t3.premultiplyAlpha), U2.pixelStorei(H2.UNPACK_ALIGNMENT, t3.unpackAlignment);
      let y3 = U2.getParameter(H2.UNPACK_ROW_LENGTH), b2 = U2.getParameter(H2.UNPACK_IMAGE_HEIGHT), x2 = U2.getParameter(H2.UNPACK_SKIP_PIXELS), S3 = U2.getParameter(H2.UNPACK_SKIP_ROWS), C3 = U2.getParameter(H2.UNPACK_SKIP_IMAGES);
      U2.pixelStorei(H2.UNPACK_ROW_LENGTH, h3.width), U2.pixelStorei(H2.UNPACK_IMAGE_HEIGHT, h3.height), U2.pixelStorei(H2.UNPACK_SKIP_PIXELS, l3), U2.pixelStorei(H2.UNPACK_SKIP_ROWS, u2), U2.pixelStorei(H2.UNPACK_SKIP_IMAGES, d2);
      let w3 = e24.isDataArrayTexture || e24.isData3DTexture, T3 = t3.isDataArrayTexture || t3.isData3DTexture;
      if (e24.isDepthTexture) {
        let n4 = G2.get(e24), r5 = G2.get(t3), h4 = G2.get(n4.__renderTarget), g4 = G2.get(r5.__renderTarget);
        U2.bindFramebuffer(H2.READ_FRAMEBUFFER, h4.__webglFramebuffer), U2.bindFramebuffer(H2.DRAW_FRAMEBUFFER, g4.__webglFramebuffer);
        for (let n5 = 0; n5 < c2; n5++) w3 && (H2.framebufferTextureLayer(H2.READ_FRAMEBUFFER, H2.COLOR_ATTACHMENT0, G2.get(e24).__webglTexture, i3, d2 + n5), H2.framebufferTextureLayer(H2.DRAW_FRAMEBUFFER, H2.COLOR_ATTACHMENT0, G2.get(t3).__webglTexture, a2, m3 + n5)), H2.blitFramebuffer(l3, u2, l3 + o2, u2 + s2, f2, p2, f2 + o2, p2 + s2, H2.DEPTH_BUFFER_BIT, H2.NEAREST);
        U2.bindFramebuffer(H2.READ_FRAMEBUFFER, null), U2.bindFramebuffer(H2.DRAW_FRAMEBUFFER, null);
      } else if (i3 !== 0 || e24.isRenderTargetTexture || G2.has(e24)) {
        let n4 = G2.get(e24), r5 = G2.get(t3);
        U2.bindFramebuffer(H2.READ_FRAMEBUFFER, ie2), U2.bindFramebuffer(H2.DRAW_FRAMEBUFFER, oe2);
        for (let e25 = 0; e25 < c2; e25++) w3 ? H2.framebufferTextureLayer(H2.READ_FRAMEBUFFER, H2.COLOR_ATTACHMENT0, n4.__webglTexture, i3, d2 + e25) : H2.framebufferTexture2D(H2.READ_FRAMEBUFFER, H2.COLOR_ATTACHMENT0, H2.TEXTURE_2D, n4.__webglTexture, i3), T3 ? H2.framebufferTextureLayer(H2.DRAW_FRAMEBUFFER, H2.COLOR_ATTACHMENT0, r5.__webglTexture, a2, m3 + e25) : H2.framebufferTexture2D(H2.DRAW_FRAMEBUFFER, H2.COLOR_ATTACHMENT0, H2.TEXTURE_2D, r5.__webglTexture, a2), i3 === 0 ? T3 ? H2.copyTexSubImage3D(v2, a2, f2, p2, m3 + e25, l3, u2, o2, s2) : H2.copyTexSubImage2D(v2, a2, f2, p2, l3, u2, o2, s2) : H2.blitFramebuffer(l3, u2, l3 + o2, u2 + s2, f2, p2, f2 + o2, p2 + s2, H2.COLOR_BUFFER_BIT, H2.NEAREST);
        U2.bindFramebuffer(H2.READ_FRAMEBUFFER, null), U2.bindFramebuffer(H2.DRAW_FRAMEBUFFER, null);
      } else T3 ? e24.isDataTexture || e24.isData3DTexture ? H2.texSubImage3D(v2, a2, f2, p2, m3, o2, s2, c2, g3, _3, h3.data) : t3.isCompressedArrayTexture ? H2.compressedTexSubImage3D(v2, a2, f2, p2, m3, o2, s2, c2, g3, h3.data) : H2.texSubImage3D(v2, a2, f2, p2, m3, o2, s2, c2, g3, _3, h3) : e24.isDataTexture ? H2.texSubImage2D(H2.TEXTURE_2D, a2, f2, p2, o2, s2, g3, _3, h3.data) : e24.isCompressedTexture ? H2.compressedTexSubImage2D(H2.TEXTURE_2D, a2, f2, p2, h3.width, h3.height, g3, h3.data) : H2.texSubImage2D(H2.TEXTURE_2D, a2, f2, p2, o2, s2, g3, _3, h3);
      U2.pixelStorei(H2.UNPACK_ROW_LENGTH, y3), U2.pixelStorei(H2.UNPACK_IMAGE_HEIGHT, b2), U2.pixelStorei(H2.UNPACK_SKIP_PIXELS, x2), U2.pixelStorei(H2.UNPACK_SKIP_ROWS, S3), U2.pixelStorei(H2.UNPACK_SKIP_IMAGES, C3), a2 === 0 && t3.generateMipmaps === true && t3.mipmapsAutoUpdate === true && H2.generateMipmap(v2), U2.unbindTexture();
    }, this.initRenderTarget = function(e24) {
      G2.get(e24).__webglFramebuffer === void 0 && K2.setupRenderTarget(e24);
    }, this.initTexture = function(e24) {
      e24.isCubeTexture ? K2.setTextureCube(e24, 0) : e24.isData3DTexture ? K2.setTexture3D(e24, 0) : e24.isDataArrayTexture || e24.isCompressedArrayTexture ? K2.setTexture2DArray(e24, 0) : K2.setTexture2D(e24, 0), U2.unbindTexture();
    }, this.resetState = function() {
      ce2 = 0, le2 = 0, de2 = null, U2.reset(), et2.reset();
    }, typeof __THREE_DEVTOOLS__ < `u` && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`, { detail: this }));
  }
  get coordinateSystem() {
    return ne;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e23) {
    this._outputColorSpace = e23;
    let t2 = this.getContext();
    t2.drawingBufferColorSpace = J._getDrawingBufferColorSpace(e23), t2.unpackColorSpace = J._getUnpackColorSpace();
  }
};
export { Wa as $, po as A, fr as B, jt as C, W as Ct, F as D, Pi as E, i as F, Zi as G, ea as H, a as I, At as J, n as K, Le as L, zn as M, Hn as N, Ar as O, P, Ii as Q, q as R, Hr as S, U as St, Aa as T, tt as Tt, $i as U, er as V, Qi as W, Ga as X, Fi as Y, Ha as Z, qa as _, Ri as _t, wn as a, e as at, Z as b, o as bt, $r as c, zt as ct, X as d, kr as dt, Xr as et, ai as f, wr as ft, ei as g, Oa as gt, g as h, Qe as ht, ri as i, _ as it, Rr as j, Ja as k, gi as l, Yi as lt, bn as m, Li as mt, Tr as n, k as nt, Rn as o, ee as ot, Er as p, An as pt, r as q, en as r, m as rt, Ra as s, A as st, Tl as t, Re as tt, ii as u, Bi as ut, te as v, zi as vt, u as w, $e as wt, l as x, p as xt, pt as y, fo as yt, Y as z };
