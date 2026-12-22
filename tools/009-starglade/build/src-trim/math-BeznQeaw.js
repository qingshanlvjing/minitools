var e = (e2, t2, n2) => e2 < t2 ? t2 : e2 > n2 ? n2 : e2, t = (e2, t2, n2) => e2 + (t2 - e2) * n2, n = (t2, n2, r2) => {
  let i2 = e((r2 - t2) / (n2 - t2), 0, 1);
  return i2 * i2 * (3 - 2 * i2);
};
function r(e2) {
  let t2 = e2 >>> 0, n2 = () => {
    t2 = t2 + 1831565813 >>> 0;
    let e3 = t2;
    return e3 = Math.imul(e3 ^ e3 >>> 15, e3 | 1), e3 ^= e3 + Math.imul(e3 ^ e3 >>> 7, e3 | 61), ((e3 ^ e3 >>> 14) >>> 0) / 4294967296;
  };
  return { get state() {
    return t2;
  }, set state(value) {
    t2 = value >>> 0;
  }, next: n2, range: (e3, t3) => e3 + (t3 - e3) * n2(), int: (e3) => Math.floor(n2() * e3), pick: (e3) => e3[Math.floor(n2() * e3.length)] };
}
function i(e2, t2 = [1, 1, 1]) {
  if (Array.isArray(e2)) {
    let t3 = e2.some((e3) => e3 > 1) ? 255 : 1;
    return [(e2[0] ?? 0) / t3, (e2[1] ?? 0) / t3, (e2[2] ?? 0) / t3];
  }
  if (typeof e2 != `string`) return t2;
  let n2 = e2.trim().replace(`#`, ``);
  if ((n2.length === 3 || n2.length === 4) && (n2 = n2.slice(0, 3).split(``).map((e3) => e3 + e3).join(``)), n2.length < 6) return t2;
  let r2 = parseInt(n2.slice(0, 6), 16);
  return Number.isNaN(r2) ? t2 : [(r2 >> 16 & 255) / 255, (r2 >> 8 & 255) / 255, (r2 & 255) / 255];
}
var a = [`E`, `SE`, `S`, `SW`, `W`, `NW`, `N`, `NE`];
function o(e2) {
  return a[(Math.round(e2 / (Math.PI / 4)) % 8 + 8) % 8];
}
export { r as a, i, o as n, n as o, t as r, e as t };
