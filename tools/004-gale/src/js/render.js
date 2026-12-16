/* 疾风环道 · 渲染：WebGL 1 主渲染，画质可降档；不可用或上下文反复丢失时切到 Canvas 2D 俯视兜底 */
(function (global) {
  'use strict';
  var T = global.RaceTrack;

  var VS = [
    'attribute vec3 aPos;',
    'attribute vec3 aNrm;',
    'attribute vec4 aCol;',
    'attribute vec2 aUV;',
    'uniform mat4 uViewProj;',
    'uniform mat4 uModel;',
    'uniform vec3 uLight;',
    'uniform vec3 uCam;',
    'uniform vec2 uFog;',
    'uniform float uMode;',
    'varying vec3 vCol;',
    'varying vec2 vUV;',
    'varying float vFog;',
    'varying float vAlpha;',
    'void main() {',
    '  vec4 wp = uModel * vec4(aPos, 1.0);',
    '  vec3 n = normalize(mat3(uModel) * aNrm);',
    '  float lit = 0.52 + 0.55 * max(dot(n, uLight), 0.0);',
    '  float k = (uMode > 0.5) ? 1.0 : aCol.a;',
    '  vCol = aCol.rgb * mix(lit, 1.0, 1.0 - k);',
    '  vAlpha = (uMode > 0.5) ? aCol.a : 1.0;',
    '  vFog = clamp((distance(wp.xyz, uCam) - uFog.x) / (uFog.y - uFog.x), 0.0, 1.0);',
    '  vUV = aUV;',
    '  gl_Position = uViewProj * wp;',
    '}'
  ].join('\n');

  var FS = [
    'precision mediump float;',
    'uniform sampler2D uTex;',
    'uniform float uUseTex;',
    'uniform vec3 uFogColor;',
    'uniform vec4 uTint;',
    'varying vec3 vCol;',
    'varying vec2 vUV;',
    'varying float vFog;',
    'varying float vAlpha;',
    'void main() {',
    '  vec4 c = vec4(vCol, vAlpha) * uTint;',
    '  if (uUseTex > 0.5) { c *= texture2D(uTex, vUV); }',
    '  c.rgb = mix(c.rgb, uFogColor, vFog);',
    '  gl_FragColor = c;',
    '}'
  ].join('\n');

  var IDENT = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  var WHITE = [1, 1, 1, 1];
  var mProj = new Float32Array(16), mView = new Float32Array(16), mVP = new Float32Array(16), mModel = new Float32Array(16), mSky = new Float32Array(16);

  function perspective(out, fovy, aspect, near, far, shiftY) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = shiftY || 0; out[10] = (far + near) * nf; out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = 2 * far * near * nf; out[15] = 0;
  }

  function lookAt(out, ex, ey, ez, tx, ty, tz) {
    var zx = ex - tx, zy = ey - ty, zz = ez - tz, l = Math.sqrt(zx * zx + zy * zy + zz * zz) || 1;
    zx /= l; zy /= l; zz /= l;
    var xx = zz, xy = 0, xz = -zx, lx = Math.sqrt(xx * xx + xz * xz) || 1;
    xx /= lx; xz /= lx;
    var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
    out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
    out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
    out[12] = -(xx * ex + xy * ey + xz * ez);
    out[13] = -(yx * ex + yy * ey + yz * ez);
    out[14] = -(zx * ex + zy * ey + zz * ez);
    out[15] = 1;
  }

  function mul(out, a, b) {
    for (var c = 0; c < 4; c++) {
      var b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
      out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
      out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
  }

  /* 车体模型矩阵：朝向 heading（X 前）、俯仰（低头为正）、侧倾（向右为正） */
  function carMatrix(out, x, y, z, heading, pitch, roll) {
    var ch = Math.cos(heading), sh = Math.sin(heading);
    var cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
    var X1x = ch * cp, X1y = -sp, X1z = sh * cp;
    var Y1x = ch * sp, Y1y = cp, Y1z = sh * sp;
    var Z1x = X1y * Y1z - X1z * Y1y, Z1y = X1z * Y1x - X1x * Y1z, Z1z = X1x * Y1y - X1y * Y1x;
    var Y2x = Y1x * cr - Z1x * sr, Y2y = Y1y * cr - Z1y * sr, Y2z = Y1z * cr - Z1z * sr;
    var Z2x = X1y * Y2z - X1z * Y2y, Z2y = X1z * Y2x - X1x * Y2z, Z2z = X1x * Y2y - X1y * Y2x;
    out[0] = X1x; out[1] = X1y; out[2] = X1z; out[3] = 0;
    out[4] = Y2x; out[5] = Y2y; out[6] = Y2z; out[7] = 0;
    out[8] = Z2x; out[9] = Z2y; out[10] = Z2z; out[11] = 0;
    out[12] = x; out[13] = y; out[14] = z; out[15] = 1;
  }

  /* ---------- 贴图（运行时用 Canvas 生成，不占包体） ---------- */

  function roadCanvas() {
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var g = c.getContext('2d'), i, v;
    g.fillStyle = '#3b3d42';
    g.fillRect(0, 0, 256, 256);
    for (i = 0; i < 2600; i++) {
      v = 44 + Math.floor(Math.random() * 40);
      g.fillStyle = 'rgb(' + v + ',' + v + ',' + (v + 4) + ')';
      g.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
    var grad = g.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.5, 'rgba(0,0,0,0.2)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = 'rgba(0,0,0,0.25)';
    g.fillRect(0, 0, 256, 3);
    g.fillStyle = '#ecebe6';
    g.fillRect(9, 0, 5, 256);
    g.fillRect(242, 0, 5, 256);
    return c;
  }

  function checkerCanvas() {
    var c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    var g = c.getContext('2d');
    for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) {
      g.fillStyle = (x + y) % 2 === 0 ? '#f4f4f4' : '#16161a';
      g.fillRect(x * 16, y * 16, 16, 16);
    }
    return c;
  }

  function bannerCanvas() {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    var g = c.getContext('2d');
    var rows = ['疾风环道', 'GALE CIRCUIT', '全力冲刺', '弯道见真章'];
    for (var r = 0; r < 4; r++) {
      g.fillStyle = r % 2 ? '#12213f' : '#c4201f';
      g.fillRect(0, r * 64, 512, 64);
      g.fillStyle = '#ffffff';
      g.font = 'bold 40px "PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(rows[r], 256, r * 64 + 34);
    }
    return c;
  }

  function makeTexture(gl, canvas, repeat) {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    return tex;
  }

  function upload(gl, mesh) {
    var o = {
      pos: gl.createBuffer(), nrm: gl.createBuffer(), col: gl.createBuffer(), uv: gl.createBuffer(),
      idx: gl.createBuffer(), count: mesh.i.length
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, o.pos);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.p), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, o.nrm);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.n), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, o.col);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.c), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, o.uv);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.u), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.idx);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.i), gl.STATIC_DRAW);
    return o;
  }

  function buildProgram(gl) {
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    }
    var p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    return p;
  }

  /* ---------- 动态批次（四边形，12 个浮点 / 顶点） ---------- */

  function Batch(gl, maxQuads, ring) {
    this.gl = gl; this.max = maxQuads; this.ring = !!ring;
    this.data = new Float32Array(maxQuads * 48);
    var idx = new Uint16Array(maxQuads * 6);
    for (var q = 0; q < maxQuads; q++) {
      var v = q * 4, o = q * 6;
      idx[o] = v; idx[o + 1] = v + 1; idx[o + 2] = v + 2; idx[o + 3] = v; idx[o + 4] = v + 2; idx[o + 5] = v + 3;
    }
    this.vbo = gl.createBuffer();
    this.ibo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    this.n = 0; this.head = 0; this.dirty = false;
  }
  Batch.prototype.reset = function () { this.n = 0; };
  Batch.prototype.put = function (q, x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, r, g, b, a) {
    var d = this.data, o = q * 48, k;
    for (k = 0; k < 4; k++) {
      d[o] = k === 0 ? x0 : (k === 1 ? x1 : (k === 2 ? x2 : x3));
      d[o + 1] = k === 0 ? y0 : (k === 1 ? y1 : (k === 2 ? y2 : y3));
      d[o + 2] = k === 0 ? z0 : (k === 1 ? z1 : (k === 2 ? z2 : z3));
      d[o + 3] = 0; d[o + 4] = 1; d[o + 5] = 0;
      d[o + 6] = r; d[o + 7] = g; d[o + 8] = b; d[o + 9] = a;
      d[o + 10] = 0; d[o + 11] = 0;
      o += 12;
    }
  };
  Batch.prototype.quad = function (x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, r, g, b, a) {
    if (this.n >= this.max) return;
    this.put(this.n, x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, r, g, b, a);
    this.n++;
  };
  Batch.prototype.ringQuad = function (x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, r, g, b, a) {
    this.put(this.head, x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, r, g, b, a);
    this.head = (this.head + 1) % this.max;
    if (this.n < this.max) this.n++;
    this.dirty = true;
  };
  Batch.prototype.draw = function (loc) {
    if (!this.n) return;
    var gl = this.gl, d = this.data;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    if (!this.ring) gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, this.n * 48);
    else if (this.dirty) { gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, this.n * 48); this.dirty = false; }
    gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 48, 0);
    gl.vertexAttribPointer(loc.aNrm, 3, gl.FLOAT, false, 48, 12);
    gl.vertexAttribPointer(loc.aCol, 4, gl.FLOAT, false, 48, 24);
    gl.vertexAttribPointer(loc.aUV, 2, gl.FLOAT, false, 48, 40);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo);
    gl.drawElements(gl.TRIANGLES, this.n * 6, gl.UNSIGNED_SHORT, 0);
  };

  /* ---------- 粒子 ---------- */

  function Particles(max) {
    this.max = max; this.cursor = 0;
    this.x = new Float32Array(max); this.y = new Float32Array(max); this.z = new Float32Array(max);
    this.vx = new Float32Array(max); this.vy = new Float32Array(max); this.vz = new Float32Array(max);
    this.life = new Float32Array(max); this.span = new Float32Array(max);
    this.size = new Float32Array(max); this.grow = new Float32Array(max);
    this.r = new Float32Array(max); this.g = new Float32Array(max); this.b = new Float32Array(max); this.a = new Float32Array(max);
    this.grav = new Float32Array(max);
  }
  Particles.prototype.spawn = function (x, y, z, vx, vy, vz, life, size, grow, r, g, b, a, grav) {
    var i = this.cursor;
    this.cursor = (i + 1) % this.max;
    this.x[i] = x; this.y[i] = y; this.z[i] = z;
    this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz;
    this.life[i] = life; this.span[i] = life;
    this.size[i] = size; this.grow[i] = grow;
    this.r[i] = r; this.g[i] = g; this.b[i] = b; this.a[i] = a;
    this.grav[i] = grav || 0;
  };
  Particles.prototype.clear = function () { this.life.fill(0); };
  Particles.prototype.update = function (dt) {
    for (var i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      this.vy[i] -= this.grav[i] * dt;
      this.x[i] += this.vx[i] * dt; this.y[i] += this.vy[i] * dt; this.z[i] += this.vz[i] * dt;
      this.size[i] += this.grow[i] * dt;
      if (this.y[i] < 0.03 && this.grav[i] > 0) { this.y[i] = 0.03; this.vy[i] *= -0.3; }
    }
  };

  /* ---------- 渲染器 ---------- */

  function Renderer(opts) {
    this.glCanvas = opts.gl;
    this.fb = opts.fb;
    this.mode = 'none';
    this.lost = false;
    this.lostCount = 0;
    this.quality = 0;
    this.dprCap = 1.5; this.maxPixels = 2000000;
    this.fogNear = 260; this.fogFar = 1700; this.fxLevel = 2;
    this.bw = 0; this.bh = 0; this.aspect = 1;
    this.fbCtx = null;
    this.gl = null; this.loc = null; this.world = null; this.worldRaw = null;
    this.carRaw = []; this.carMeshes = [];
    this.particles = new Particles(220);
    this.decals = null; this.skids = null; this.pbatch = null;
    this.trackPath = null;
    this.onLost = opts.onLost || function () { };
    this.onRestored = opts.onRestored || function () { };
    this.onFail = opts.onFail || function () { };
    var self = this;
    this.glCanvas.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      self.lost = true;
      self.lostCount++;
      self.onLost(self.lostCount);
    }, false);
    this.glCanvas.addEventListener('webglcontextrestored', function () {
      self.restore();
    }, false);
    this.needResize = true;
    var mark = function () { self.needResize = true; };
    global.addEventListener('resize', mark, false);
    global.addEventListener('orientationchange', mark, false);
  }

  Renderer.prototype.init = function () {
    var gl = null;
    try {
      var o = { antialias: true, alpha: false, depth: true, stencil: false, premultipliedAlpha: false, powerPreference: 'high-performance' };
      gl = this.glCanvas.getContext('webgl', o) || this.glCanvas.getContext('experimental-webgl', o);
    } catch (err) {
      gl = null;
    }
    if (!gl) return false;
    this.gl = gl;
    try {
      this.initGL();
    } catch (err2) {
      this.gl = null;
      return false;
    }
    this.mode = 'webgl';
    this.needResize = true;
    this.resize();
    return true;
  };

  Renderer.prototype.initGL = function () {
    var gl = this.gl, k, self = this;
    var prog = buildProgram(gl);
    this.prog = prog;
    this.loc = {
      aPos: gl.getAttribLocation(prog, 'aPos'),
      aNrm: gl.getAttribLocation(prog, 'aNrm'),
      aCol: gl.getAttribLocation(prog, 'aCol'),
      aUV: gl.getAttribLocation(prog, 'aUV'),
      viewProj: gl.getUniformLocation(prog, 'uViewProj'),
      model: gl.getUniformLocation(prog, 'uModel'),
      light: gl.getUniformLocation(prog, 'uLight'),
      cam: gl.getUniformLocation(prog, 'uCam'),
      fog: gl.getUniformLocation(prog, 'uFog'),
      mode: gl.getUniformLocation(prog, 'uMode'),
      tex: gl.getUniformLocation(prog, 'uTex'),
      useTex: gl.getUniformLocation(prog, 'uUseTex'),
      fogColor: gl.getUniformLocation(prog, 'uFogColor'),
      tint: gl.getUniformLocation(prog, 'uTint')
    };
    gl.enableVertexAttribArray(this.loc.aPos);
    gl.enableVertexAttribArray(this.loc.aNrm);
    gl.enableVertexAttribArray(this.loc.aCol);
    gl.enableVertexAttribArray(this.loc.aUV);

    if (!this.worldRaw) this.worldRaw = T.buildWorld();
    this.world = {};
    for (k in this.worldRaw) this.world[k] = upload(gl, this.worldRaw[k]);
    this.texRoad = makeTexture(gl, roadCanvas(), true);
    this.texChecker = makeTexture(gl, checkerCanvas(), true);
    this.texBanner = makeTexture(gl, bannerCanvas(), false);
    this.decals = new Batch(gl, 40, false);
    this.skids = new Batch(gl, 520, true);
    this.pbatch = new Batch(gl, 240, false);
    this.carMeshes = this.carRaw.map(function (raw) {
      return { body: upload(gl, raw.body), lights: upload(gl, raw.lights) };
    });
    this.bw = 0; this.bh = 0;
    void self;
  };

  Renderer.prototype.restore = function () {
    if (this.mode !== 'webgl') return;
    try {
      this.initGL();
    } catch (err) {
      this.onFail();
      return;
    }
    this.lost = false;
    this.resize();
    this.onRestored();
  };

  Renderer.prototype.useFallback = function () {
    this.mode = '2d';
    this.lost = false;
    this.glCanvas.classList.add('is-hidden');
    this.fb.classList.remove('is-hidden');
    this.fbCtx = this.fb.getContext('2d');
    if (!this.trackPath && typeof Path2D === 'function') {
      var p = new Path2D();
      p.moveTo(T.px[0], T.pz[0]);
      for (var i = 1; i < T.n; i++) p.lineTo(T.px[i], T.pz[i]);
      p.closePath();
      this.trackPath = p;
    }
    this.needResize = true;
    this.resize();
  };

  Renderer.prototype.setCars = function (colors) {
    this.carRaw = colors.map(function (c) { return T.buildCar(c); });
    if (this.mode === 'webgl' && this.gl) {
      var gl = this.gl, self = this;
      this.carMeshes = this.carRaw.map(function (raw) {
        return { body: upload(gl, raw.body), lights: upload(gl, raw.lights) };
      });
      void self;
    }
  };

  Renderer.prototype.clearFx = function () {
    this.particles.clear();
    if (this.skids) { this.skids.n = 0; this.skids.head = 0; this.skids.dirty = true; }
  };

  Renderer.prototype.setQuality = function (q) {
    this.quality = q;
    if (q <= 0) { this.dprCap = 1.5; this.maxPixels = 2000000; this.fogFar = 1700; this.fxLevel = 2; }
    else if (q === 1) { this.dprCap = 1; this.maxPixels = 1000000; this.fogFar = 1300; this.fxLevel = 1; }
    else { this.dprCap = 0.8; this.maxPixels = 650000; this.fogFar = 950; this.fxLevel = 0; }
    this.needResize = true;
    this.resize();
  };

  Renderer.prototype.resize = function () {
    this.needResize = false;
    var w = this.glCanvas.clientWidth, h = this.glCanvas.clientHeight;
    if (!w || !h) return;
    this.aspect = w / h;
    var dpr = Math.min(global.devicePixelRatio || 1, this.dprCap);
    var sc = Math.min(dpr, Math.sqrt(this.maxPixels / (w * h)));
    var bw = Math.max(1, Math.round(w * sc)), bh = Math.max(1, Math.round(h * sc));
    if (this.mode === 'webgl' && (bw !== this.bw || bh !== this.bh)) {
      this.glCanvas.width = bw; this.glCanvas.height = bh;
      this.bw = bw; this.bh = bh;
    }
    if (this.fb) {
      var fd = Math.min(global.devicePixelRatio || 1, 1.5);
      var fw = Math.round(w * fd), fh = Math.round(h * fd);
      if (this.fb.width !== fw || this.fb.height !== fh) { this.fb.width = fw; this.fb.height = fh; }
    }
  };

  Renderer.prototype.drawMesh = function (m, model, tint, useTex, tex, mode) {
    var gl = this.gl, L = this.loc;
    gl.bindBuffer(gl.ARRAY_BUFFER, m.pos);
    gl.vertexAttribPointer(L.aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.nrm);
    gl.vertexAttribPointer(L.aNrm, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.col);
    gl.vertexAttribPointer(L.aCol, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.uv);
    gl.vertexAttribPointer(L.aUV, 2, gl.FLOAT, false, 0, 0);
    gl.uniformMatrix4fv(L.model, false, model || IDENT);
    gl.uniform4f(L.tint, tint[0], tint[1], tint[2], tint[3]);
    gl.uniform1f(L.useTex, useTex ? 1 : 0);
    gl.uniform1f(L.mode, mode);
    if (useTex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.idx);
    gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
  };

  Renderer.prototype.frame = function (view, cars) {
    if (this.needResize) this.resize();
    if (this.mode === 'webgl') {
      if (this.lost) return;
      this.drawGL(view, cars);
    } else if (this.mode === '2d') {
      this.draw2D(view, cars);
    }
  };

  Renderer.prototype.drawGL = function (view, cars) {
    var gl = this.gl, L = this.loc, fog = T.FOG, i, c, cm;
    if (!this.bw || !this.bh) return;
    gl.viewport(0, 0, this.bw, this.bh);
    gl.clearColor(fog[0], fog[1], fog[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.useProgram(this.prog);

    perspective(mProj, view.fov, this.aspect, 0.5, 2600, view.lens);
    lookAt(mView, view.ex, view.ey, view.ez, view.tx, view.ty, view.tz);
    mul(mVP, mProj, mView);
    gl.uniformMatrix4fv(L.viewProj, false, mVP);
    gl.uniform3f(L.light, T.SUN[0], T.SUN[1], T.SUN[2]);
    gl.uniform3f(L.cam, view.ex, view.ey, view.ez);
    gl.uniform3f(L.fogColor, fog[0], fog[1], fog[2]);
    gl.uniform1i(L.tex, 0);

    /* 天空 */
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.uniform2f(L.fog, 1e7, 2e7);
    mSky[0] = 1; mSky[5] = 1; mSky[10] = 1; mSky[15] = 1;
    mSky[12] = view.ex; mSky[13] = view.ey; mSky[14] = view.ez;
    this.drawMesh(this.world.sky, mSky, WHITE, false, null, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);

    /* 场景 */
    gl.uniform2f(L.fog, this.fogNear, this.fogFar);
    this.drawMesh(this.world.ground, null, WHITE, false, null, 0);
    this.drawMesh(this.world.road, null, WHITE, true, this.texRoad, 0);
    this.drawMesh(this.world.curbs, null, WHITE, false, null, 0);
    this.drawMesh(this.world.walls, null, WHITE, false, null, 0);
    this.drawMesh(this.world.scenery, null, WHITE, false, null, 0);
    this.drawMesh(this.world.mountains, null, WHITE, false, null, 0);
    this.drawMesh(this.world.banners, null, WHITE, true, this.texBanner, 0);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(-2, -2);
    this.drawMesh(this.world.startLine, null, WHITE, true, this.texChecker, 0);
    gl.disable(gl.POLYGON_OFFSET_FILL);

    /* 车辆 */
    var dec = this.decals;
    dec.reset();
    for (i = 0; i < cars.length; i++) {
      c = cars[i];
      if (!c.visible) continue;
      cm = this.carMeshes[i];
      if (!cm) continue;
      carMatrix(mModel, c.x, 0, c.z, c.heading, c.pitch, c.roll);
      this.drawMesh(cm.body, mModel, WHITE, false, null, 0);
      var bt = c.brakeLight > 0.5 ? 1 : 0.3;
      this.drawMesh(cm.lights, mModel, [bt, bt * 0.1, bt * 0.06, 1], false, null, 0);
      var fx = Math.cos(c.heading), fz = Math.sin(c.heading), rx = -fz, rz = fx;
      this.shadow(dec, c.x, c.z, fx, fz, rx, rz, -2.35, -1.5, 0.78);
      this.shadow(dec, c.x, c.z, fx, fz, rx, rz, -1.5, 1.5, 1.06);
      this.shadow(dec, c.x, c.z, fx, fz, rx, rz, 1.5, 2.35, 0.78);
    }

    /* 贴地效果：影子、刹车痕、粒子 */
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(-2, -2);
    gl.uniform1f(L.mode, 1);
    gl.uniform1f(L.useTex, 0);
    gl.uniformMatrix4fv(L.model, false, IDENT);
    gl.uniform4f(L.tint, 1, 1, 1, 1);
    dec.draw(L);
    if (this.fxLevel > 0) this.skids.draw(L);
    gl.disable(gl.POLYGON_OFFSET_FILL);

    if (this.fxLevel > 0) {
      var P = this.particles, pb = this.pbatch;
      pb.reset();
      var crx = mView[0], cry = mView[4], crz = mView[8], cux = mView[1], cuy = mView[5], cuz = mView[9];
      for (i = 0; i < P.max; i++) {
        if (P.life[i] <= 0) continue;
        var k = P.life[i] / P.span[i], s = P.size[i], al = P.a[i] * k;
        var x = P.x[i], y = P.y[i], z = P.z[i];
        /* 两张互相旋转 45° 的方片叠成近似圆形的柔边 */
        var s2 = s * 0.7071;
        pb.quad(
          x - crx * s - cux * s, y - cry * s - cuy * s, z - crz * s - cuz * s,
          x + crx * s - cux * s, y + cry * s - cuy * s, z + crz * s - cuz * s,
          x + crx * s + cux * s, y + cry * s + cuy * s, z + crz * s + cuz * s,
          x - crx * s + cux * s, y - cry * s + cuy * s, z - crz * s + cuz * s,
          P.r[i], P.g[i], P.b[i], al);
        var ax = (crx + cux) * s2, ay = (cry + cuy) * s2, az = (crz + cuz) * s2;
        var bx = (crx - cux) * s2, by = (cry - cuy) * s2, bz = (crz - cuz) * s2;
        pb.quad(
          x - ax - bx, y - ay - by, z - az - bz,
          x + ax - bx, y + ay - by, z + az - bz,
          x + ax + bx, y + ay + by, z + az + bz,
          x - ax + bx, y - ay + by, z - az + bz,
          P.r[i], P.g[i], P.b[i], al);
      }
      pb.draw(L);
    }
    gl.depthMask(true);
    gl.disable(gl.BLEND);
  };

  Renderer.prototype.shadow = function (b, x, z, fx, fz, rx, rz, a0, a1, hw) {
    var y = 0.03;
    b.quad(
      x + fx * a0 - rx * hw, y, z + fz * a0 - rz * hw,
      x + fx * a0 + rx * hw, y, z + fz * a0 + rz * hw,
      x + fx * a1 + rx * hw, y, z + fz * a1 + rz * hw,
      x + fx * a1 - rx * hw, y, z + fz * a1 - rz * hw,
      0, 0, 0, 0.34);
  };

  Renderer.prototype.skid = function (x0, z0, x1, z1, hw, alpha) {
    if (!this.skids || this.fxLevel === 0) return;
    var dx = x1 - x0, dz = z1 - z0, l = Math.sqrt(dx * dx + dz * dz);
    if (l < 0.05 || l > 6) return;
    var nx = -dz / l * hw, nz = dx / l * hw, y = 0.035;
    this.skids.ringQuad(x0 - nx, y, z0 - nz, x0 + nx, y, z0 + nz, x1 + nx, y, z1 + nz, x1 - nx, y, z1 - nz, 0.05, 0.05, 0.06, alpha);
  };

  /* 兜底：俯视 2D 画面，保证核心玩法可完成 */
  Renderer.prototype.draw2D = function (view, cars) {
    var c = this.fbCtx, w = this.fb.width, h = this.fb.height;
    if (!c) return;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = '#2c4a27';
    c.fillRect(0, 0, w, h);
    var sc = h / 150;
    c.save();
    c.translate(w / 2, h * 0.62);
    c.rotate(-Math.PI / 2 - view.fh);
    c.scale(sc, sc);
    c.translate(-view.fx, -view.fz);
    c.lineJoin = 'round';
    if (this.trackPath) {
      c.strokeStyle = '#c9ccd2'; c.lineWidth = 2 * T.WALL_D; c.stroke(this.trackPath);
      c.strokeStyle = '#3d3f44'; c.lineWidth = 2 * T.ROAD_HALF; c.stroke(this.trackPath);
      c.strokeStyle = '#e8e8e8'; c.lineWidth = 0.6; c.setLineDash([6, 9]); c.stroke(this.trackPath); c.setLineDash([]);
    }
    for (var i = 0; i < cars.length; i++) {
      var car = cars[i];
      if (!car.visible) continue;
      c.save();
      c.translate(car.x, car.z);
      c.rotate(car.heading);
      c.fillStyle = 'rgb(' + Math.round(car.color[0] * 255) + ',' + Math.round(car.color[1] * 255) + ',' + Math.round(car.color[2] * 255) + ')';
      c.fillRect(-2.2, -0.95, 4.4, 1.9);
      c.fillStyle = '#111';
      c.fillRect(-0.6, -0.75, 1.5, 1.5);
      if (car.isPlayer) {
        c.strokeStyle = '#ffffff';
        c.lineWidth = 0.4;
        c.strokeRect(-2.2, -0.95, 4.4, 1.9);
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.moveTo(3.6, 0); c.lineTo(2.6, -0.8); c.lineTo(2.6, 0.8);
        c.closePath();
        c.fill();
      }
      c.restore();
    }
    c.restore();
  };

  global.RaceRenderer = Renderer;
})(window);
