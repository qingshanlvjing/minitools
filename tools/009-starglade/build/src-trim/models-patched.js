import { Ct as e, i as t } from "./three-BwUlB-bb.js";
var n = new e();
function r(e2, t2, r2, i2, a2, o) {
  let s = 2 * Math.PI * a2 / 4, c = Math.max(o - 2 * a2, 0), l = Math.PI / 4;
  n.copy(t2), n[i2] = 0, n.normalize();
  let u = 0.5 * s / (s + c), d = 1 - n.angleTo(e2) / l;
  return Math.sign(n[r2]) === 1 ? d * u : c / (s + c) + u + u * (1 - d);
}
var i = class n2 extends t {
  constructor(t2 = 1, n3 = 1, i2 = 1, a2 = 2, o = 0.1) {
    let s = a2 * 2 + 1;
    if (o = Math.min(t2 / 2, n3 / 2, i2 / 2, o), super(1, 1, 1, s, s, s), this.type = `RoundedBoxGeometry`, this.parameters = { width: t2, height: n3, depth: i2, segments: a2, radius: o }, s === 1) return;
    let c = this.toNonIndexed();
    this.index = null, this.attributes.position = c.attributes.position, this.attributes.normal = c.attributes.normal, this.attributes.uv = c.attributes.uv;
    let l = new e(), u = new e(), d = new e(t2, n3, i2).divideScalar(2).subScalar(o), f = this.attributes.position.array, p = this.attributes.normal.array, m = this.attributes.uv.array, h = f.length / 6, g = new e(), _ = 0.5 / s;
    for (let e2 = 0, a3 = 0; e2 < f.length; e2 += 3, a3 += 2) switch (l.fromArray(f, e2), u.copy(l), u.x -= Math.sign(u.x) * _, u.y -= Math.sign(u.y) * _, u.z -= Math.sign(u.z) * _, u.normalize(), f[e2 + 0] = d.x * Math.sign(l.x) + u.x * o, f[e2 + 1] = d.y * Math.sign(l.y) + u.y * o, f[e2 + 2] = d.z * Math.sign(l.z) + u.z * o, p[e2 + 0] = u.x, p[e2 + 1] = u.y, p[e2 + 2] = u.z, Math.floor(e2 / h)) {
      case 0:
        g.set(1, 0, 0), m[a3 + 0] = r(g, u, `z`, `y`, o, i2), m[a3 + 1] = 1 - r(g, u, `y`, `z`, o, n3);
        break;
      case 1:
        g.set(-1, 0, 0), m[a3 + 0] = 1 - r(g, u, `z`, `y`, o, i2), m[a3 + 1] = 1 - r(g, u, `y`, `z`, o, n3);
        break;
      case 2:
        g.set(0, 1, 0), m[a3 + 0] = 1 - r(g, u, `x`, `z`, o, t2), m[a3 + 1] = r(g, u, `z`, `x`, o, i2);
        break;
      case 3:
        g.set(0, -1, 0), m[a3 + 0] = 1 - r(g, u, `x`, `z`, o, t2), m[a3 + 1] = 1 - r(g, u, `z`, `x`, o, i2);
        break;
      case 4:
        g.set(0, 0, 1), m[a3 + 0] = 1 - r(g, u, `x`, `y`, o, t2), m[a3 + 1] = 1 - r(g, u, `y`, `x`, o, n3);
        break;
      case 5:
        g.set(0, 0, -1), m[a3 + 0] = r(g, u, `x`, `y`, o, t2), m[a3 + 1] = 1 - r(g, u, `y`, `x`, o, n3);
    }
  }
  static fromJSON(e2) {
    return new n2(e2.width, e2.height, e2.depth, e2.segments, e2.radius);
  }
}
import * as dec from "./meshopt-decoder.js";
var __decoder = {
  ready: dec.ready,
  supported: dec.supported,
  useWorkers: dec.useWorkers,
  decodeVertexBuffer: dec.decodeVertexBuffer,
  decodeIndexBuffer: dec.decodeIndexBuffer,
  decodeIndexSequence: dec.decodeIndexSequence,
  decodeGltfBuffer: dec.decodeGltfBuffer,
  decodeGltfBufferAsync: dec.decodeGltfBufferAsync
};
export { i as n, __decoder as t };
