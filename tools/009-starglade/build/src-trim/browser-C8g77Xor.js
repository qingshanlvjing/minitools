var e = Uint8Array, t = Uint16Array, n = Int32Array, r = new e([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), i = new e([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), a = new e([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), o = function(e2, r2) {
  for (var i2 = new t(31), a2 = 0; a2 < 31; ++a2) i2[a2] = r2 += 1 << e2[a2 - 1];
  for (var o2 = new n(i2[30]), a2 = 1; a2 < 30; ++a2) for (var s2 = i2[a2]; s2 < i2[a2 + 1]; ++s2) o2[s2] = s2 - i2[a2] << 5 | a2;
  return { b: i2, r: o2 };
}, s = o(r, 2), c = s.b, l = s.r;
c[28] = 258, l[258] = 28;
var u = o(i, 0), d = u.b;
u.r;
for (var f = new t(32768), p = 0; p < 32768; ++p) {
  var m = (p & 43690) >> 1 | (p & 21845) << 1;
  m = (m & 52428) >> 2 | (m & 13107) << 2, m = (m & 61680) >> 4 | (m & 3855) << 4, f[p] = ((m & 65280) >> 8 | (m & 255) << 8) >> 1;
}
for (var h = (function(e2, n2, r2) {
  for (var i2 = e2.length, a2 = 0, o2 = new t(n2); a2 < i2; ++a2) e2[a2] && ++o2[e2[a2] - 1];
  var s2 = new t(n2);
  for (a2 = 1; a2 < n2; ++a2) s2[a2] = s2[a2 - 1] + o2[a2 - 1] << 1;
  var c2;
  if (r2) {
    c2 = new t(1 << n2);
    var l2 = 15 - n2;
    for (a2 = 0; a2 < i2; ++a2) if (e2[a2]) for (var u2 = a2 << 4 | e2[a2], d2 = n2 - e2[a2], p2 = s2[e2[a2] - 1]++ << d2, m2 = p2 | (1 << d2) - 1; p2 <= m2; ++p2) c2[f[p2] >> l2] = u2;
  } else for (c2 = new t(i2), a2 = 0; a2 < i2; ++a2) e2[a2] && (c2[a2] = f[s2[e2[a2] - 1]++] >> 15 - e2[a2]);
  return c2;
}), g = new e(288), p = 0; p < 144; ++p) g[p] = 8;
for (var p = 144; p < 256; ++p) g[p] = 9;
for (var p = 256; p < 280; ++p) g[p] = 7;
for (var p = 280; p < 288; ++p) g[p] = 8;
for (var _ = new e(32), p = 0; p < 32; ++p) _[p] = 5;
var v = h(g, 9, 1), ee = h(_, 5, 1), y = function(e2) {
  for (var t2 = e2[0], n2 = 1; n2 < e2.length; ++n2) e2[n2] > t2 && (t2 = e2[n2]);
  return t2;
}, b = function(e2, t2, n2) {
  var r2 = t2 / 8 | 0;
  return (e2[r2] | e2[r2 + 1] << 8) >> (t2 & 7) & n2;
}, x = function(e2, t2) {
  var n2 = t2 / 8 | 0;
  return (e2[n2] | e2[n2 + 1] << 8 | e2[n2 + 2] << 16) >> (t2 & 7);
}, te = function(e2) {
  return (e2 + 7) / 8 | 0;
}, ne = function(t2, n2, r2) {
  return (n2 == null || n2 < 0) && (n2 = 0), (r2 == null || r2 > t2.length) && (r2 = t2.length), new e(t2.subarray(n2, r2));
}, S = [`unexpected EOF`, `invalid block type`, `invalid length/literal`, `invalid distance`, `stream finished`, `no stream handler`, , `no callback`, `invalid UTF-8 data`, `invalid extra field`, `date not in range 1980-2099`, `filename too long`, `stream finishing`, `invalid zip data`, `comment too long`], C = function(e2, t2, n2) {
  var r2 = Error(t2 || S[e2]);
  if (r2.code = e2, Error.captureStackTrace && Error.captureStackTrace(r2, C), !n2) throw r2;
  return r2;
}, w = function(t2, n2, o2, s2) {
  var l2 = t2.length, u2 = s2 ? s2.length : 0, f2 = l2 * 8, p2 = !o2, m2 = n2.i, g2 = p2 || m2 != 2, _2 = n2.f || 0, S2 = n2.p || 0, w2 = n2.b || 0, T2 = n2.l, E2 = n2.d, D2 = n2.m, O2 = n2.n;
  if (!l2 || _2 && !T2) return p2 ? new e(0) : o2.subarray(0, n2.b || 0);
  p2 && (o2 = new e(l2 * 3));
  var k2 = function(t3) {
    var n3 = o2.length;
    if (t3 > n3) {
      var r2 = new e(Math.max(n3 * 2, t3));
      r2.set(o2), o2 = r2;
    }
  };
  do {
    if (!T2) {
      _2 = b(t2, S2, 1);
      var A = b(t2, S2 + 1, 3);
      if (S2 += 3, !A) {
        var j = te(S2) + 4, M = t2[j - 4] | t2[j - 3] << 8, N = j + M;
        if (N > l2) {
          m2 && C(0);
          break;
        }
        g2 && k2(w2 + M), o2.set(t2.subarray(j, Math.min(N, j + o2.length - w2)), w2), n2.b = w2 += M, n2.p = S2 = N * 8, n2.f = _2;
        continue;
      }
      if (A == 1) T2 = v, E2 = ee, D2 = 9, O2 = 5;
      else if (A == 2) {
        var P = b(t2, S2, 31) + 257, F = b(t2, S2 + 10, 15) + 4, I = P + b(t2, S2 + 5, 31) + 1;
        S2 += 14;
        for (var L = new e(I), R = new e(19), z = 0; z < F; ++z) R[a[z]] = b(t2, S2 + z * 3, 7);
        S2 += F * 3;
        for (var B = y(R), re = (1 << B) - 1, ie = h(R, B, 1), z = 0; z < I; ) {
          var V = ie[b(t2, S2, re)];
          S2 += V & 15;
          var j = V >> 4;
          if (j < 16) L[z++] = j;
          else {
            var H = 0, U = 0;
            for (j == 16 ? (U = 3 + b(t2, S2, 3), S2 += 2, H = L[z - 1]) : j == 17 ? (U = 3 + b(t2, S2, 7), S2 += 3) : j == 18 && (U = 11 + b(t2, S2, 127), S2 += 7); U--; ) L[z++] = H;
          }
        }
        var W = L.subarray(0, P), G = L.subarray(P);
        D2 = y(W), O2 = y(G), T2 = h(W, D2, 1), E2 = h(G, O2, 1);
      } else C(1);
      if (S2 > f2) {
        m2 && C(0);
        break;
      }
    }
    g2 && k2(w2 + 131072);
    for (var ae = (1 << D2) - 1, oe = (1 << O2) - 1, K = S2; ; K = S2) {
      var H = T2[x(t2, S2) & ae], q = H >> 4;
      if (S2 += H & 15, S2 > f2) {
        m2 && C(0);
        break;
      }
      if (H || C(2), q < 256) o2[w2++] = q;
      else if (q == 256) {
        K = S2, T2 = null;
        break;
      } else {
        var J = q - 254;
        if (q > 264) {
          var z = q - 257, Y = r[z];
          J = b(t2, S2, (1 << Y) - 1) + c[z], S2 += Y;
        }
        var X = E2[x(t2, S2) & oe], Z = X >> 4;
        X || C(3), S2 += X & 15;
        var G = d[Z];
        if (Z > 3) {
          var Y = i[Z];
          G += x(t2, S2) & (1 << Y) - 1, S2 += Y;
        }
        if (S2 > f2) {
          m2 && C(0);
          break;
        }
        g2 && k2(w2 + 131072);
        var Q = w2 + J;
        if (w2 < G) {
          var $ = u2 - G, se = Math.min(G, Q);
          for ($ + w2 < 0 && C(3); w2 < se; ++w2) o2[w2] = s2[$ + w2];
        }
        for (; w2 < Q; ++w2) o2[w2] = o2[w2 - G];
      }
    }
    n2.l = T2, n2.p = K, n2.b = w2, n2.f = _2, T2 && (_2 = 1, n2.m = D2, n2.d = E2, n2.n = O2);
  } while (!_2 && (g2 || w2 < o2.length));
  return w2 != o2.length && p2 ? ne(o2, 0, w2) : o2.subarray(0, w2);
}, T = new e(0), E = function(e2) {
  (e2[0] != 31 || e2[1] != 139 || e2[2] != 8) && C(6, `invalid gzip data`);
  var t2 = e2[3], n2 = 10;
  t2 & 4 && (n2 += (e2[10] | e2[11] << 8) + 2);
  for (var r2 = (t2 >> 3 & 1) + (t2 >> 4 & 1); r2 > 0; r2 -= !e2[n2++]) ;
  return n2 + (t2 & 2);
}, D = function(e2) {
  var t2 = e2.length;
  return (e2[t2 - 4] | e2[t2 - 3] << 8 | e2[t2 - 2] << 16 | e2[t2 - 1] << 24) >>> 0;
};
function O(t2, n2) {
  var r2 = E(t2), i2 = t2.length - r2 - 8, a2 = D(t2);
  return (i2 < 0 || a2 > i2 * 1032) && C(6, `invalid gzip data`), w(t2.subarray(r2, -8), { i: 2 }, n2 && n2.out || new e(a2), n2 && n2.dictionary);
}
var k = typeof TextDecoder < `u` && new TextDecoder();
try {
  k.decode(T, { stream: true });
} catch {
}
export { O as gunzipSync };
