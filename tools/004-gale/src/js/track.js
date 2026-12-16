/* 疾风环道 · 赛道与场景几何（纯数据，不依赖 WebGL，可在任意环境运行） */
(function (global) {
  'use strict';

  /* 半圈赛道定义：从起点出发，结束时航向正好转过 180°；另一半由点对称生成，保证首尾闭合。
     S = 直道长度（米），R / L = 右 / 左弯（半径，角度） */
  var HALF = [
    ['S', 230], ['R', 60, 90], ['S', 60], ['L', 80, 45], ['R', 80, 45], ['S', 80],
    ['R', 32, 180], ['S', 100], ['L', 50, 90], ['S', 120], ['R', 110, 40], ['L', 110, 40], ['S', 100]
  ];
  var DS = 3;            // 采样间距（米）
  var SMOOTH = 8;        // 平滑次数（生成缓和过渡）
  var ROAD_HALF = 8;     // 路面半宽
  var CURB_W = 1.4;      // 路肩宽
  var WALL_D = 15;       // 护墙到中心线的距离
  var WALL_H = 1.1;      // 护墙高度

  /* ---------- 网格 ---------- */

  function Mesh() {
    this.p = []; this.n = []; this.c = []; this.u = []; this.i = [];
  }
  /* 顶点颜色 alpha：1 = 正常受光，0 = 自发光（不受光） */
  Mesh.prototype.v = function (x, y, z, nx, ny, nz, r, g, b, a, u, v) {
    this.p.push(x, y, z);
    this.n.push(nx, ny, nz);
    this.c.push(r, g, b, a === undefined ? 1 : a);
    this.u.push(u || 0, v || 0);
    return this.p.length / 3 - 1;
  };
  Mesh.prototype.quad = function (a, b, c, d) { this.i.push(a, b, c, a, c, d); };
  Mesh.prototype.tri = function (a, b, c) { this.i.push(a, b, c); };

  /* 四个角点 + 法线生成一个面 */
  Mesh.prototype.face = function (p0, p1, p2, p3, nx, ny, nz, col, a, uvs) {
    var i0 = this.v(p0[0], p0[1], p0[2], nx, ny, nz, col[0], col[1], col[2], a, uvs ? uvs[0] : 0, uvs ? uvs[1] : 0);
    var i1 = this.v(p1[0], p1[1], p1[2], nx, ny, nz, col[0], col[1], col[2], a, uvs ? uvs[2] : 0, uvs ? uvs[3] : 0);
    var i2 = this.v(p2[0], p2[1], p2[2], nx, ny, nz, col[0], col[1], col[2], a, uvs ? uvs[4] : 0, uvs ? uvs[5] : 0);
    var i3 = this.v(p3[0], p3[1], p3[2], nx, ny, nz, col[0], col[1], col[2], a, uvs ? uvs[6] : 0, uvs ? uvs[7] : 0);
    this.quad(i0, i1, i2, i3);
  };

  /* 绕 Y 轴旋转的盒子；X 为朝向，Z 为右侧 */
  Mesh.prototype.box = function (cx, cy, cz, sx, sy, sz, yaw, col, topCol, a) {
    var c = Math.cos(yaw), s = Math.sin(yaw);
    var hx = sx / 2, hy = sy / 2, hz = sz / 2;
    function pt(i, j, k) { return [cx + c * i * hx - s * k * hz, cy + j * hy, cz + s * i * hx + c * k * hz]; }
    var top = topCol || col;
    this.face(pt(1, -1, -1), pt(1, 1, -1), pt(1, 1, 1), pt(1, -1, 1), c, 0, s, col, a);
    this.face(pt(-1, -1, -1), pt(-1, -1, 1), pt(-1, 1, 1), pt(-1, 1, -1), -c, 0, -s, col, a);
    this.face(pt(1, -1, 1), pt(1, 1, 1), pt(-1, 1, 1), pt(-1, -1, 1), -s, 0, c, col, a);
    this.face(pt(-1, -1, -1), pt(-1, 1, -1), pt(1, 1, -1), pt(1, -1, -1), s, 0, -c, col, a);
    this.face(pt(-1, 1, -1), pt(-1, 1, 1), pt(1, 1, 1), pt(1, 1, -1), 0, 1, 0, top, a);
  };

  /* 圆锥（树冠、山峰） */
  Mesh.prototype.cone = function (cx, cy, cz, r, h, sides, col, a) {
    var apex = [cx, cy + h, cz];
    for (var k = 0; k < sides; k++) {
      var a0 = k / sides * Math.PI * 2, a1 = (k + 1) / sides * Math.PI * 2;
      var x0 = cx + Math.cos(a0) * r, z0 = cz + Math.sin(a0) * r;
      var x1 = cx + Math.cos(a1) * r, z1 = cz + Math.sin(a1) * r;
      var am = (a0 + a1) / 2;
      var nx = Math.cos(am) * h, ny = r, nz = Math.sin(am) * h;
      var l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      var i0 = this.v(x0, cy, z0, nx / l, ny / l, nz / l, col[0], col[1], col[2], a);
      var i1 = this.v(x1, cy, z1, nx / l, ny / l, nz / l, col[0], col[1], col[2], a);
      var i2 = this.v(apex[0], apex[1], apex[2], nx / l, ny / l, nz / l, col[0] * 1.12, col[1] * 1.12, col[2] * 1.12, a);
      this.tri(i0, i1, i2);
    }
  };

  /* 轴向沿 Z 的圆柱（车轮） */
  Mesh.prototype.wheel = function (cx, cy, cz, r, w, sides, tire, hub) {
    var hz = w / 2;
    for (var k = 0; k < sides; k++) {
      var a0 = k / sides * Math.PI * 2, a1 = (k + 1) / sides * Math.PI * 2;
      var c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      var i0 = this.v(cx + c0 * r, cy + s0 * r, cz - hz, c0, s0, 0, tire[0], tire[1], tire[2], 1);
      var i1 = this.v(cx + c1 * r, cy + s1 * r, cz - hz, c1, s1, 0, tire[0], tire[1], tire[2], 1);
      var i2 = this.v(cx + c1 * r, cy + s1 * r, cz + hz, c1, s1, 0, tire[0], tire[1], tire[2], 1);
      var i3 = this.v(cx + c0 * r, cy + s0 * r, cz + hz, c0, s0, 0, tire[0], tire[1], tire[2], 1);
      this.quad(i0, i1, i2, i3);
      for (var side = -1; side <= 1; side += 2) {
        var z = cz + side * hz;
        var ri = r * 0.58;
        var o0 = this.v(cx + c0 * r, cy + s0 * r, z, 0, 0, side, tire[0], tire[1], tire[2], 1);
        var o1 = this.v(cx + c1 * r, cy + s1 * r, z, 0, 0, side, tire[0], tire[1], tire[2], 1);
        var n0 = this.v(cx + c0 * ri, cy + s0 * ri, z, 0, 0, side, hub[0], hub[1], hub[2], 1);
        var n1 = this.v(cx + c1 * ri, cy + s1 * ri, z, 0, 0, side, hub[0], hub[1], hub[2], 1);
        var ce = this.v(cx, cy, z, 0, 0, side, hub[0], hub[1], hub[2], 1);
        this.quad(o0, o1, n1, n0);
        this.tri(n0, n1, ce);
      }
    }
  };

  /* ---------- 中心线 ---------- */

  function buildCenterline() {
    var pts = [[0, 0]], x = 0, z = 0, th = 0, k, i;
    function adv(dist) {
      var n = Math.max(1, Math.round(dist)), d = dist / n;
      for (var j = 0; j < n; j++) { x += Math.cos(th) * d; z += Math.sin(th) * d; pts.push([x, z]); }
    }
    function arc(r, deg, dir) {
      var ang = deg * Math.PI / 180, n = Math.max(2, Math.round(r * ang)), dA = ang / n;
      var cx = x + dir * (-Math.sin(th)) * r, cz = z + dir * (Math.cos(th)) * r;
      for (var j = 0; j < n; j++) {
        th += dir * dA;
        x = cx - dir * r * (-Math.sin(th)); z = cz - dir * r * (Math.cos(th));
        pts.push([x, z]);
      }
    }
    for (k = 0; k < HALF.length; k++) {
      var s = HALF[k];
      if (s[0] === 'S') adv(s[1]); else arc(s[1], s[2], s[0] === 'R' ? 1 : -1);
    }
    var S = pts[0], F = pts[pts.length - 1];
    var cx = (S[0] + F[0]) / 2, cz = (S[1] + F[1]) / 2;
    var loop = pts.slice();
    for (i = 1; i < pts.length - 1; i++) loop.push([2 * cx - pts[i][0], 2 * cz - pts[i][1]]);

    /* 等弧长重采样 */
    var m = loop.length, cum = [0];
    for (i = 0; i < m; i++) {
      var a = loop[i], b = loop[(i + 1) % m];
      cum.push(cum[i] + Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])));
    }
    var total = cum[m], N = Math.round(total / DS), out = [], j = 0;
    for (k = 0; k < N; k++) {
      var target = total * k / N;
      while (cum[j + 1] < target) j++;
      var t = (target - cum[j]) / (cum[j + 1] - cum[j] || 1);
      var p = loop[j], q = loop[(j + 1) % m];
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
    for (k = 0; k < SMOOTH; k++) {
      var next = [];
      for (i = 0; i < N; i++) {
        var a0 = out[(i + N - 1) % N], b0 = out[i], c0 = out[(i + 1) % N];
        next.push([(a0[0] + 2 * b0[0] + c0[0]) / 4, (a0[1] + 2 * b0[1] + c0[1]) / 4]);
      }
      out = next;
    }

    var n = N;
    var px = new Float32Array(n), pz = new Float32Array(n), tx = new Float32Array(n), tz = new Float32Array(n), kk = new Float32Array(n);
    for (i = 0; i < n; i++) {
      var pa = out[(i + n - 1) % n], pb = out[i], pc = out[(i + 1) % n];
      var dx = pc[0] - pa[0], dz = pc[1] - pa[1], l = Math.sqrt(dx * dx + dz * dz) || 1;
      px[i] = pb[0]; pz[i] = pb[1]; tx[i] = dx / l; tz[i] = dz / l;
      var h1 = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]), h2 = Math.atan2(pc[1] - pb[1], pc[0] - pb[0]);
      var d = h2 - h1;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      var seg = (Math.sqrt((pb[0] - pa[0]) * (pb[0] - pa[0]) + (pb[1] - pa[1]) * (pb[1] - pa[1])) +
        Math.sqrt((pc[0] - pb[0]) * (pc[0] - pb[0]) + (pc[1] - pb[1]) * (pc[1] - pb[1]))) / 2;
      kk[i] = d / (seg || DS);   // 正 = 右弯
    }
    return { n: n, px: px, pz: pz, tx: tx, tz: tz, k: kk, length: n * DS, cx: cx, cz: cz };
  }

  var C = buildCenterline();
  var N = C.n;

  var Track = {
    n: N, ds: DS, length: C.length,
    px: C.px, pz: C.pz, tx: C.tx, tz: C.tz, k: C.k,
    ROAD_HALF: ROAD_HALF, CURB_W: CURB_W, WALL_D: WALL_D, WALL_H: WALL_H
  };

  Track.wrap = function (s) {
    var l = C.length;
    s = s % l;
    return s < 0 ? s + l : s;
  };

  /* 距离 s、横向偏移 d（右为正）处的世界坐标 */
  Track.pointAt = function (s, d, out) {
    var f = Track.wrap(s) / DS, i = Math.floor(f), t = f - i;
    i = i % N;
    var j = (i + 1) % N;
    var ax = C.px[i] + (C.px[j] - C.px[i]) * t, az = C.pz[i] + (C.pz[j] - C.pz[i]) * t;
    var ttx = C.tx[i] + (C.tx[j] - C.tx[i]) * t, ttz = C.tz[i] + (C.tz[j] - C.tz[i]) * t;
    var l = Math.sqrt(ttx * ttx + ttz * ttz) || 1;
    ttx /= l; ttz /= l;
    out.x = ax - ttz * d; out.z = az + ttx * d; out.tx = ttx; out.tz = ttz; out.i = i;
    return out;
  };

  /* 在 hint 附近搜索最近采样点；win < 0 时全局搜索 */
  Track.nearest = function (x, z, hint, win) {
    var best = hint, bd = Infinity, i, d2;
    if (win < 0) {
      for (i = 0; i < N; i++) {
        d2 = (C.px[i] - x) * (C.px[i] - x) + (C.pz[i] - z) * (C.pz[i] - z);
        if (d2 < bd) { bd = d2; best = i; }
      }
      return best;
    }
    for (var o = -win; o <= win; o++) {
      i = (hint + o + N) % N;
      d2 = (C.px[i] - x) * (C.px[i] - x) + (C.pz[i] - z) * (C.pz[i] - z);
      if (d2 < bd) { bd = d2; best = i; }
    }
    return best;
  };

  /* 更新车辆在赛道坐标系中的位置：ti 采样下标，s 里程，d 横向偏移 */
  Track.locate = function (c, global_) {
    var i = Track.nearest(c.x, c.z, c.ti, global_ ? -1 : 14);
    c.ti = i;
    var dx = c.x - C.px[i], dz = c.z - C.pz[i];
    c.s = Track.wrap(i * DS + dx * C.tx[i] + dz * C.tz[i]);
    c.d = dx * (-C.tz[i]) + dz * C.tx[i];
  };

  function minDistToCenter(x, z) {
    var bd = Infinity;
    for (var i = 0; i < N; i += 2) {
      var dx = C.px[i] - x, dz = C.pz[i] - z, d2 = dx * dx + dz * dz;
      if (d2 < bd) bd = d2;
    }
    return Math.sqrt(bd);
  }

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- 场景 ---------- */

  var SUN = (function () { var v = [0.45, 0.62, -0.64], l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); return [v[0] / l, v[1] / l, v[2] / l]; })();
  var FOG = [0.8, 0.87, 0.94];
  var GREEN = [0.25, 0.43, 0.2];

  Track.SUN = SUN;
  Track.FOG = FOG;

  function off(i, d, y) { return [C.px[i] - C.tz[i] * d, y, C.pz[i] + C.tx[i] * d]; }

  Track.buildWorld = function () {
    var W = {
      ground: new Mesh(), road: new Mesh(), curbs: new Mesh(), walls: new Mesh(),
      scenery: new Mesh(), startLine: new Mesh(), banners: new Mesh(), mountains: new Mesh(), sky: new Mesh()
    };
    var i, side, k;
    var e0 = ROAD_HALF + CURB_W, e1 = WALL_D + 0.35, e2 = WALL_D + 34;
    var pt = { x: 0, z: 0, tx: 1, tz: 0, i: 0 };

    /* 大地 */
    W.ground.face([-2600, -0.3, -2600], [-2600, -0.3, 2600], [2600, -0.3, 2600], [2600, -0.3, -2600], 0, 1, 0, GREEN, 1);

    var g0 = [], g1 = [], g2 = [], rl = [], rr = [], wA = [], wB = [], wC = [];
    for (i = 0; i <= N; i++) {
      var a = i % N;
      var v = i * DS / 12;
      for (side = -1; side <= 1; side += 2) {
        var p0 = off(a, side * e0, -0.03), p1 = off(a, side * e1, -0.03), p2 = off(a, side * e2, -0.03);
        g0.push(W.ground.v(p0[0], p0[1], p0[2], 0, 1, 0, GREEN[0], GREEN[1], GREEN[2], 1));
        g1.push(W.ground.v(p1[0], p1[1], p1[2], 0, 1, 0, GREEN[0], GREEN[1], GREEN[2], 1));
        g2.push(W.ground.v(p2[0], p2[1], p2[2], 0, 1, 0, GREEN[0], GREEN[1], GREEN[2], 1));
      }
      var L = off(a, -ROAD_HALF, 0), R = off(a, ROAD_HALF, 0);
      rl.push(W.road.v(L[0], 0, L[2], 0, 1, 0, 1, 1, 1, 1, 0, v));
      rr.push(W.road.v(R[0], 0, R[2], 0, 1, 0, 1, 1, 1, 1, 1, v));
    }
    for (i = 0; i < N; i++) {
      W.road.quad(rl[i], rr[i], rr[i + 1], rl[i + 1]);
      for (k = 0; k < 2; k++) {
        var b = i * 2 + k, c = b + 2;
        W.ground.quad(g0[b], g1[b], g1[c], g0[c]);
        W.ground.quad(g1[b], g2[b], g2[c], g1[c]);
      }
    }

    /* 路肩：红白相间 */
    var RED = [0.8, 0.13, 0.1], WHITE = [0.93, 0.93, 0.93];
    for (i = 0; i <= N; i++) {
      var a2 = i % N;
      var col = (Math.floor(i / 2) % 2 === 0) ? RED : WHITE;
      for (side = -1; side <= 1; side += 2) {
        var ci = off(a2, side * ROAD_HALF, 0.005), co = off(a2, side * e0, 0.09);
        W.curbs.v(ci[0], ci[1], ci[2], 0, 1, 0, col[0], col[1], col[2], 1);
        W.curbs.v(co[0], co[1], co[2], 0, 1, 0, col[0] * 0.92, col[1] * 0.92, col[2] * 0.92, 1);
      }
    }
    for (i = 0; i < N; i++) {
      for (k = 0; k < 2; k++) {
        var b2 = i * 4 + k * 2, c2 = b2 + 4;
        W.curbs.quad(b2, b2 + 1, c2 + 1, c2);
      }
    }

    /* 护墙 */
    var W1 = [0.87, 0.88, 0.9], W2 = [0.2, 0.33, 0.56];
    for (i = 0; i <= N; i++) {
      var a3 = i % N;
      var wc = (Math.floor(i / 4) % 2 === 0) ? W1 : W2;
      for (side = -1; side <= 1; side += 2) {
        var wb = off(a3, side * WALL_D, 0), wt = off(a3, side * WALL_D, WALL_H), wo = off(a3, side * (WALL_D + 0.35), WALL_H);
        var nx = -side * (-C.tz[a3]), nz = -side * C.tx[a3];
        wA.push(W.walls.v(wb[0], wb[1], wb[2], nx, 0, nz, wc[0], wc[1], wc[2], 1));
        wB.push(W.walls.v(wt[0], wt[1], wt[2], nx, 0, nz, wc[0], wc[1], wc[2], 1));
        wC.push(W.walls.v(wo[0], wo[1], wo[2], 0, 1, 0, wc[0] * 0.8, wc[1] * 0.8, wc[2] * 0.8, 1));
      }
    }
    for (i = 0; i < N; i++) {
      for (k = 0; k < 2; k++) {
        var b3 = i * 2 + k, c3 = b3 + 2;
        W.walls.quad(wA[b3], wB[b3], wB[c3], wA[c3]);
        W.walls.quad(wB[b3], wC[b3], wC[c3], wB[c3]);
      }
    }

    /* 起点线（黑白格） */
    var sl = [], sr = [], sq = [], sqq = [];
    for (i = 0; i <= 8; i++) {
      var s = -1.5 + i * 3 / 8;
      Track.pointAt(s, -ROAD_HALF, pt); sl.push([pt.x, pt.z]);
      Track.pointAt(s, ROAD_HALF, pt); sr.push([pt.x, pt.z]);
    }
    for (i = 0; i <= 8; i++) {
      sq.push(W.startLine.v(sl[i][0], 0.02, sl[i][1], 0, 1, 0, 1, 1, 1, 1, 0, i / 8));
      sqq.push(W.startLine.v(sr[i][0], 0.02, sr[i][1], 0, 1, 0, 1, 1, 1, 1, 8, i / 8));
    }
    for (i = 0; i < 8; i++) W.startLine.quad(sq[i], sqq[i], sqq[i + 1], sq[i + 1]);

    /* 赛道设施 */
    var S = W.scenery;
    var DARK = [0.16, 0.17, 0.2], STEEL = [0.55, 0.57, 0.6];

    /* 起终点龙门 */
    Track.pointAt(0, 0, pt);
    var yaw0 = Math.atan2(pt.tz, pt.tx);
    for (side = -1; side <= 1; side += 2) {
      Track.pointAt(0, side * (ROAD_HALF + 2.2), pt);
      S.box(pt.x, 4.5, pt.z, 0.5, 9.0, 0.5, yaw0, STEEL);
    }
    Track.pointAt(0, 0, pt);
    S.box(pt.x, 7.6, pt.z, 0.6, 2.6, (ROAD_HALF + 2.2) * 2 + 0.5, yaw0, DARK);
    var bl = Track.pointAt(-0.33, -(ROAD_HALF + 2.2), { }), br = Track.pointAt(-0.33, ROAD_HALF + 2.2, { });
    W.banners.face([bl.x, 6.35, bl.z], [br.x, 6.35, br.z], [br.x, 8.85, br.z], [bl.x, 8.85, bl.z], -pt.tx, 0, -pt.tz, [1, 1, 1], 0.35, [0, 0.75, 1, 0.75, 1, 1, 0, 1]);
    var fl = Track.pointAt(0.33, -(ROAD_HALF + 2.2), { }), fr = Track.pointAt(0.33, ROAD_HALF + 2.2, { });
    W.banners.face([fr.x, 6.35, fr.z], [fl.x, 6.35, fl.z], [fl.x, 8.85, fl.z], [fr.x, 8.85, fr.z], pt.tx, 0, pt.tz, [1, 1, 1], 0.35, [0, 0.75, 1, 0.75, 1, 1, 0, 1]);

    /* 主看台（主直道外侧） */
    var crowd = [[0.9, 0.25, 0.2], [0.95, 0.85, 0.3], [0.25, 0.5, 0.9], [0.95, 0.95, 0.95], [0.3, 0.7, 0.4], [0.9, 0.55, 0.2]];
    var r = rng(20261216);
    for (k = 0; k < 3; k++) {
      var gd = -(WALL_D + 7 + k * 5), gh = 3 + k * 3;
      for (i = -3; i <= 3; i++) {
        var gs = i * 30;
        Track.pointAt(gs, gd, pt);
        var gy = Math.atan2(pt.tz, pt.tx);
        S.box(pt.x, gh / 2, pt.z, 30, gh, 5, gy, [0.74, 0.76, 0.8]);
        for (var q = 0; q < 34; q++) {
          var row = q % 2, along = -13.6 + Math.floor(q / 2) * 1.7, up = gh - 1.15 - row * 1.25;
          var cc = crowd[Math.floor(r() * crowd.length)];
          var bx = pt.x + Math.cos(gy) * along + (-Math.sin(gy)) * 2.56;
          var bz = pt.z + Math.sin(gy) * along + Math.cos(gy) * 2.56;
          var hx = Math.cos(gy) * 0.55, hz = Math.sin(gy) * 0.55;
          S.face([bx - hx, up, bz - hz], [bx + hx, up, bz + hz], [bx + hx, up + 1.1, bz + hz], [bx - hx, up + 1.1, bz - hz], Math.sin(gy), 0, -Math.cos(gy), cc, 0.8);
        }
      }
    }
    for (i = -3; i <= 3; i++) {
      Track.pointAt(i * 30, -(WALL_D + 20), pt);
      var ry = Math.atan2(pt.tz, pt.tx);
      S.box(pt.x, 13.2, pt.z, 30, 0.5, 16, ry, [0.82, 0.2, 0.18]);
      for (var q2 = -1; q2 <= 1; q2 += 2) {
        var px2 = pt.x + Math.cos(ry) * q2 * 14;
        var pz2 = pt.z + Math.sin(ry) * q2 * 14;
        S.box(px2, 6.6, pz2, 0.5, 13.2, 0.5, ry, STEEL);
      }
    }

    /* 维修区与塔楼（内场一侧） */
    for (i = -2; i <= 2; i++) {
      Track.pointAt(i * 30 + 10, WALL_D + 9, pt);
      var py = Math.atan2(pt.tz, pt.tx);
      S.box(pt.x, 2.6, pt.z, 30, 5.2, 8, py, [0.9, 0.9, 0.92], [0.6, 0.63, 0.68]);
      S.box(pt.x + Math.sin(py) * 4.05, 1.6, pt.z - Math.cos(py) * 4.05, 28, 1.2, 0.1, py, [0.2, 0.36, 0.7]);
    }
    Track.pointAt(60, WALL_D + 20, pt);
    S.box(pt.x, 9, pt.z, 7, 18, 7, Math.atan2(pt.tz, pt.tx), [0.82, 0.84, 0.88], [0.3, 0.34, 0.4]);

    /* 路旁反光桩 */
    for (i = 0; i < N; i += 8) {
      for (side = -1; side <= 1; side += 2) {
        var pp = off(i, side * (WALL_D + 0.75), 0);
        S.box(pp[0], 0.75, pp[2], 0.22, 1.5, 0.22, 0, [0.92, 0.92, 0.92]);
        S.box(pp[0], 1.62, pp[2], 0.26, 0.26, 0.26, 0, [0.9, 0.2, 0.15], null, 0.4);
      }
    }

    /* 广告牌（原创文字，贴图在渲染层生成） */
    var BAN = [160, 470, 760, 1020, 1340, 1650, 1960, 2260];
    for (i = 0; i < BAN.length; i++) {
      side = (i % 2 === 0) ? -1 : 1;
      Track.pointAt(BAN[i], side * (WALL_D + 1.6), pt);
      var by = Math.atan2(pt.tz, pt.tx);
      var row = i % 4;
      var v1 = 1 - row * 0.25, v0 = v1 - 0.25;
      var cxw = pt.x, czw = pt.z;
      var rx = -Math.sin(by) * 5.5, rz = Math.cos(by) * 5.5;
      var nxw = -Math.cos(by), nzw = -Math.sin(by);
      W.banners.face([cxw - rx, 2.0, czw - rz], [cxw + rx, 2.0, czw + rz], [cxw + rx, 4.8, czw + rz], [cxw - rx, 4.8, czw - rz], nxw, 0, nzw, [1, 1, 1], 0.3, [0.25, v0, 0.75, v0, 0.75, v1, 0.25, v1]);
      S.box(cxw - rx * 0.8, 1.0, czw - rz * 0.8, 0.25, 2.0, 0.25, by, STEEL);
      S.box(cxw + rx * 0.8, 1.0, czw + rz * 0.8, 0.25, 2.0, 0.25, by, STEEL);
    }

    /* 零散建筑 */
    var bcol = [[0.78, 0.8, 0.84], [0.86, 0.82, 0.74], [0.7, 0.76, 0.82], [0.84, 0.74, 0.7]];
    for (i = 120; i < N - 60; i += 46) {
      if (i < 300 || i > N - 140) continue;
      side = (r() < 0.5) ? -1 : 1;
      Track.pointAt(i * DS, side * (WALL_D + 14 + r() * 14), pt);
      if (minDistToCenter(pt.x, pt.z) < WALL_D + 10) continue;
      var bh = 6 + r() * 14, bw = 10 + r() * 10, bd = 9 + r() * 8;
      var bc = bcol[Math.floor(r() * bcol.length)];
      S.box(pt.x, bh / 2, pt.z, bw, bh, bd, Math.atan2(pt.tz, pt.tx), bc, [bc[0] * 0.7, bc[1] * 0.7, bc[2] * 0.7]);
    }

    /* 树 */
    var placed = 0, tries = 0;
    while (placed < 340 && tries < 7000) {
      tries++;
      var ia = Math.floor(r() * N);
      side = (r() < 0.5) ? -1 : 1;
      var td = side * (WALL_D + 5 + r() * 58);
      var tp = off(ia, td, 0);
      if (minDistToCenter(tp[0], tp[2]) < WALL_D + 4.5) continue;
      var sc = 0.8 + r() * 0.9;
      var g1c = 0.36 + r() * 0.14, g2c = 0.15 + r() * 0.07;
      if (r() < 0.3) {
        S.box(tp[0], 1.1 * sc, tp[2], 0.45 * sc, 2.2 * sc, 0.45 * sc, 0, [0.36, 0.26, 0.18]);
        S.cone(tp[0], 1.8 * sc, tp[2], 1.5 * sc, 7.5 * sc, 6, [g2c, g1c, 0.17]);
      } else {
        S.box(tp[0], 0.9 * sc, tp[2], 0.5 * sc, 1.8 * sc, 0.5 * sc, 0, [0.36, 0.26, 0.18]);
        S.cone(tp[0], 1.5 * sc, tp[2], 2.6 * sc, 3.6 * sc, 6, [g2c, g1c, 0.17]);
        S.cone(tp[0], 3.6 * sc, tp[2], 1.9 * sc, 3.0 * sc, 6, [g2c + 0.02, g1c + 0.03, 0.19]);
      }
      placed++;
    }

    /* 远山 */
    var M = W.mountains;
    for (k = 0; k < 64; k++) {
      var ang = k / 64 * Math.PI * 2 + r() * 0.06;
      var rad = 1050 + r() * 450;
      var mx = C.cx + Math.cos(ang) * rad, mz = C.cz + Math.sin(ang) * rad;
      var mr = 150 + r() * 190, mh = 120 + r() * 230;
      var mc = [0.4 + r() * 0.06, 0.46 + r() * 0.06, 0.54 + r() * 0.06];
      M.cone(mx, -2, mz, mr, mh, 5, mc, 1);
      if (mh > 250) M.cone(mx, mh * 0.72, mz, mr * 0.28, mh * 0.28 + 2, 5, [0.95, 0.96, 0.98], 1);
    }

    /* 天空穹顶（以相机为中心） */
    var K = W.sky, R0 = 2000, SEG = 24;
    var rings = [
      [-12, FOG], [0, FOG], [10, [0.66, 0.8, 0.95]], [28, [0.42, 0.65, 0.93]],
      [58, [0.24, 0.5, 0.88]], [90, [0.17, 0.4, 0.82]]
    ];
    var ringIdx = [];
    for (k = 0; k < rings.length; k++) {
      var el = rings[k][0] * Math.PI / 180, col = rings[k][1], row = [];
      for (var sgm = 0; sgm <= SEG; sgm++) {
        var az = sgm / SEG * Math.PI * 2;
        var ux = Math.cos(el) * Math.cos(az), uy = Math.sin(el), uz = Math.cos(el) * Math.sin(az);
        row.push(K.v(ux * R0, uy * R0, uz * R0, ux, uy, uz, col[0], col[1], col[2], 0));
      }
      ringIdx.push(row);
    }
    for (k = 0; k < rings.length - 1; k++) {
      for (sgm = 0; sgm < SEG; sgm++) K.quad(ringIdx[k][sgm], ringIdx[k][sgm + 1], ringIdx[k + 1][sgm + 1], ringIdx[k + 1][sgm]);
    }
    /* 太阳 */
    var sx = SUN[0] * 1900, sy = SUN[1] * 1900, sz = SUN[2] * 1900;
    var rxv = SUN[2], rzv = -SUN[0], rl = Math.sqrt(rxv * rxv + rzv * rzv) || 1; rxv /= rl; rzv /= rl;
    var uxv = SUN[1] * rzv, uyv = SUN[2] * rxv - SUN[0] * rzv, uzv = -SUN[1] * rxv;
    var sd = 62;
    K.face([sx - rxv * sd - uxv * sd, sy - uyv * sd, sz - rzv * sd - uzv * sd], [sx + rxv * sd - uxv * sd, sy - uyv * sd, sz + rzv * sd - uzv * sd],
      [sx + rxv * sd + uxv * sd, sy + uyv * sd, sz + rzv * sd + uzv * sd], [sx - rxv * sd + uxv * sd, sy + uyv * sd, sz - rzv * sd + uzv * sd],
      -SUN[0], -SUN[1], -SUN[2], [1, 0.97, 0.86], 0);
    /* 云 */
    for (k = 0; k < 13; k++) {
      var caz = r() * Math.PI * 2, cel = (9 + r() * 26) * Math.PI / 180;
      var dx = Math.cos(cel) * Math.cos(caz), dy = Math.sin(cel), dz = Math.cos(cel) * Math.sin(caz);
      var cxx = dx * 1850, cyy = dy * 1850, czz = dz * 1850;
      var lx = dz, lz = -dx, ll = Math.sqrt(lx * lx + lz * lz) || 1; lx /= ll; lz /= ll;
      for (var p = 0; p < 3; p++) {
        var ow = (150 + r() * 190) * (p === 1 ? 1.25 : 0.8), oh = 34 + r() * 34;
        var ox = cxx + lx * (p - 1) * 120, oy = cyy + (p === 1 ? 16 : 0), oz = czz + lz * (p - 1) * 120;
        K.face([ox - lx * ow, oy - oh, oz - lz * ow], [ox + lx * ow, oy - oh, oz + lz * ow], [ox + lx * ow, oy + oh, oz + lz * ow], [ox - lx * ow, oy + oh, oz - lz * ow],
          -dx, -dy, -dz, [0.97, 0.98, 1], 0.12);
      }
    }
    return W;
  };

  /* ---------- 赛车模型（X 前，Y 上，Z 右，原点在车底中心） ---------- */

  Track.buildCar = function (bodyCol) {
    var B = new Mesh(), L = new Mesh();
    var dark = [0.1, 0.1, 0.12], glass = [0.07, 0.09, 0.13], tire = [0.07, 0.07, 0.08], hub = [0.62, 0.64, 0.68];
    var i, s;
    /* 车身 */
    B.box(0, 0.42, 0, 4.3, 0.4, 1.86, 0, bodyCol);
    B.box(2.2, 0.33, 0, 0.16, 0.26, 1.8, 0, dark);
    B.box(-2.2, 0.36, 0, 0.14, 0.3, 1.8, 0, dark);
    B.box(-2.265, 0.53, 0, 0.03, 0.16, 1.7, 0, dark);
    /* 座舱 */
    var y0 = 0.62, y1 = 1.1, xa = -1.3, xb = 0.85, xc = -0.85, xd = 0.3, za = 0.9, zb = 0.68;
    function nrm(ax, ay, az, bx, by, bz, cx, cy, cz) {
      var ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      return [nx / l, ny / l, nz / l];
    }
    var n1 = nrm(xb, y0, -za, xb, y0, za, xd, y1, za);
    B.face([xb, y0, -za], [xb, y0, za], [xd, y1, zb], [xd, y1, -zb], n1[0], n1[1], n1[2], glass, 0.55);
    var n2 = nrm(xa, y0, za, xa, y0, -za, xc, y1, -za);
    B.face([xa, y0, za], [xa, y0, -za], [xc, y1, -zb], [xc, y1, zb], n2[0], n2[1], n2[2], glass, 0.55);
    B.face([xa, y0, za], [xc, y1, zb], [xd, y1, zb], [xb, y0, za], 0, 0.32, 0.95, glass, 0.55);
    B.face([xa, y0, -za], [xb, y0, -za], [xd, y1, -zb], [xc, y1, -zb], 0, 0.32, -0.95, glass, 0.55);
    B.face([xc, y1, -zb], [xd, y1, -zb], [xd, y1, zb], [xc, y1, zb], 0, 1, 0, bodyCol, 1);
    /* 尾翼 */
    B.box(-2.0, 1.04, 0, 0.36, 0.05, 1.84, 0, bodyCol);
    for (s = -1; s <= 1; s += 2) B.box(-1.98, 0.83, s * 0.62, 0.1, 0.42, 0.06, 0, dark);
    /* 大灯 */
    for (s = -1; s <= 1; s += 2) {
      B.face([2.29, 0.44, s * 0.45], [2.29, 0.56, s * 0.45], [2.29, 0.56, s * 0.86], [2.29, 0.44, s * 0.86], 1, 0, 0, [1, 0.97, 0.84], 0);
    }
    /* 车轮 */
    for (i = -1; i <= 1; i += 2) {
      B.wheel(1.32 * i, 0.35, 0.87, 0.35, 0.26, 10, tire, hub);
      B.wheel(1.32 * i, 0.35, -0.87, 0.35, 0.26, 10, tire, hub);
    }
    /* 刹车灯（单独网格，亮度由渲染层控制） */
    for (s = -1; s <= 1; s += 2) {
      L.face([-2.29, 0.46, s * 0.42], [-2.29, 0.6, s * 0.42], [-2.29, 0.6, s * 0.9], [-2.29, 0.46, s * 0.9], -1, 0, 0, [1, 1, 1], 0);
    }
    return { body: B, lights: L };
  };

  global.RaceTrack = Track;
  global.RaceMesh = Mesh;
})(typeof window !== 'undefined' ? window : globalThis);
