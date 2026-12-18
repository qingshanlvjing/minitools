/* 多拉尔庄园 3D 漫游 · 主程序
   经典脚本，ES2017，兼容 Chrome 61。WebGL 1/2 均可；不支持时降级为航拍图浏览。 */
(function () {
  'use strict';

  var D = window.DORAL;
  var Bridge = window.XhsBridge || null;
  var B_OUT = D.bounds.outer, B_MAIN = D.bounds.main, B_DET = D.bounds.detail;
  var search = window.location.search || '';
  var locked = /[?&]q=(low|mid)/.exec(search);   // 调试用：锁定画质档

  function $(id) { return document.getElementById(id); }
  function inB(cx, cy, B) { return cx > B.x0 && cx < B.x1 && cy < B.y0 && cy > B.y1; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function isPortrait() { return window.innerWidth < window.innerHeight; }

  /* ---------------- 视角与导览站点 ---------------- */
  var hx = D.hotel ? D.hotel.x : 124, hy = D.hotel ? D.hotel.y : -105, hh = D.hotel ? D.hotel.h : 13;
  var px = D.pool ? D.pool.x : hx + 65, py = D.pool ? D.pool.y : hy - 60;

  var VIEWS = [
    { name: '全景俯瞰', text: '迈阿密西郊的多拉尔度假村，酒店主楼、泳池区和四座高尔夫球场连成一片。',
      target: [40, 0, -20], theta: 0.4, phi: 0.86, radius: 900 },
    { name: '酒店主楼', text: '主楼是佛罗里达地中海风格：奶油白墙体、陶土色屋顶。2026 年 G20 峰会在这里举行。',
      target: [hx, 8, -hy], theta: 0.5, phi: 1.08, radius: 230 },
    { name: '泳池区', text: '主楼东侧的泳池群被棕榈和步道环绕，是园区的休闲中心。',
      target: [px, 4, -py], theta: 0.7, phi: 1.12, radius: 130 },
    { name: '蓝魔球场', text: '蓝魔球场是四座球场中最有名的一座，1962 年启用，曾长期举办美巡赛。',
      target: [-330, 0, -150], theta: -0.45, phi: 1.02, radius: 420 },
    { name: '沙坑与水塘', text: '球道旁分布着白色沙坑和景观水塘，第 18 洞以水障碍著称。',
      target: [-120, 0, -330], theta: 0.2, phi: 0.98, radius: 300 },
    { name: '贴近地面', text: '把镜头降到贴近地面的高度，看看泳池边的棕榈和主楼立面。',
      target: [px - 30, 5, -py + 10], theta: 0.95, phi: 1.36, radius: 95 },
    { name: '正射俯瞰', text: '垂直俯瞰：球道、沙坑、水塘和园区道路的布局一目了然。',
      target: [0, 0, -40], theta: 0, phi: 0.03, radius: 1180, boost: 1.5 }
  ];

  function radiusScale(v) {
    if (!isPortrait()) return 1;
    var a = window.innerWidth / window.innerHeight;
    return Math.min(2.4, (1 + (1 - a) * 0.75) * (v.boost || 1));
  }

  /* ---------------- 画质档 ---------------- */
  var quality = { tier: 'mid', dprCap: 1.5, maxPixels: 2000000, shadows: true, trees: 540 };
  function setLowTier() {
    quality.tier = 'low'; quality.dprCap = 1; quality.maxPixels = 1000000; quality.shadows = false; quality.trees = 260;
  }

  /* ---------------- 全局状态 ---------------- */
  var renderer = null, scene = null, camera = null, sun = null, canopy = null, trunk = null;
  var target = null, goal = null, cur = null;
  var hotspotDefs = [], hotspotEls = [];
  var labelsOn = true, treesOn = true;
  var running = false, rafId = 0, lastTime = 0, contextLost = false, lostCount = 0;
  var tour = { on: false, i: 0, phase: 'move', t0: 0, paused: false, from: null };
  var perf = { acc: 0, n: 0, level: 0 };
  var labelTimer = 0, frames = 0;
  var tmp = null;

  /* ---------------- 界面 ---------------- */
  function showInfo(show) {
    $('info').hidden = !show;
    $('btn-info').classList.toggle('on', show);
    $('btn-info').setAttribute('aria-pressed', show ? 'true' : 'false');
  }

  function setToggle(btn, on) {
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function markChip(i) {
    var chips = document.querySelectorAll('[data-view]');
    for (var k = 0; k < chips.length; k++) chips[k].classList.toggle('on', k === i);
  }

  function renderTourCard() {
    var v = VIEWS[tour.i];
    $('tour-step').textContent = (tour.i + 1) + ' / ' + VIEWS.length;
    $('tour-title').textContent = v.name;
    $('tour-text').textContent = v.text;
    $('btn-play').textContent = tour.paused ? '继续' : '暂停';
  }

  function setView(i) {
    var v = VIEWS[i];
    goal.x = v.target[0]; goal.y = v.target[1]; goal.z = v.target[2];
    goal.theta = v.theta; goal.phi = v.phi; goal.radius = v.radius * radiusScale(v);
    markChip(i);
  }

  /* ---------------- 导览 ---------------- */
  function poseOf(v) {
    return { x: v.target[0], y: v.target[1], z: v.target[2], theta: v.theta, phi: v.phi, radius: v.radius * radiusScale(v) };
  }

  function tourGo(i) {
    tour.i = (i + VIEWS.length) % VIEWS.length;
    markChip(tour.i);
    renderTourCard();
    if (!renderer) return;             // 兜底模式只切换文字
    var p = poseOf(VIEWS[tour.i]);
    var d = p.theta - cur.theta;
    d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    tour.from = { x: target.x, y: target.y, z: target.z, theta: p.theta - d, phi: cur.phi, radius: cur.radius };
    tour.phase = 'move';
    tour.t0 = performance.now();
  }

  function startTour() {
    tour.on = true; tour.paused = false;
    $('tour').hidden = false;
    $('btn-tour').textContent = '导览中';
    tourGo(tour.i);
    if (Bridge) Bridge.setKeepScreenOn(true);
  }

  function exitTour() {
    if (!tour.on) return;
    tour.on = false;
    $('tour').hidden = true;
    $('btn-tour').textContent = '开始导览';
    if (Bridge) Bridge.setKeepScreenOn(false);
    if (renderer) {
      goal.x = target.x; goal.y = target.y; goal.z = target.z;
      goal.theta = cur.theta; goal.phi = cur.phi; goal.radius = cur.radius;
    }
  }

  function setPaused(p) {
    tour.paused = p;
    tour.t0 = performance.now();
    renderTourCard();
  }

  function updateTour(now, dt) {
    var p = poseOf(VIEWS[tour.i]), f = tour.from;
    if (tour.phase === 'move') {
      var k = clamp((now - tour.t0) / 4200, 0, 1), e = easeInOut(k);
      target.set(f.x + (p.x - f.x) * e, f.y + (p.y - f.y) * e, f.z + (p.z - f.z) * e);
      cur.theta = f.theta + (p.theta - f.theta) * e;
      cur.phi = f.phi + (p.phi - f.phi) * e;
      cur.radius = f.radius + (p.radius - f.radius) * e;
      if (k >= 1) { tour.phase = 'hold'; tour.t0 = now; }
    } else {
      cur.theta += dt * 0.025;
      if (now - tour.t0 > 6500) tourGo(tour.i + 1);
    }
    goal.x = target.x; goal.y = target.y; goal.z = target.z;
    goal.theta = cur.theta; goal.phi = cur.phi; goal.radius = cur.radius;
  }

  /* ---------------- 3D 兜底 ---------------- */
  function fallback2D(reason) {
    if (renderer && renderer.domElement && renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
    $('fallback').hidden = false;
    $('loading').classList.add('fade');
    if (reason) $('fallback-note').textContent = reason;
    ['btn-trees', 'btn-shadow', 'btn-labels'].forEach(function (id) { $(id).hidden = true; });
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
  }

  /* ---------------- 场景构建 ---------------- */
  function loadTexture(img) {
    var tex = new THREE.Texture(img);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
    return tex;
  }

  function groundLayer(b, tex, y) {
    var w = b.x1 - b.x0, d = b.y0 - b.y1;
    var geo = new THREE.PlaneGeometry(w, d);
    geo.rotateX(-Math.PI / 2);
    var m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 1, metalness: 0 }));
    m.position.set((b.x0 + b.x1) / 2, y, -(b.y0 + b.y1) / 2);
    m.receiveShadow = true;
    scene.add(m);
    return m;
  }

  function makeWallTexture() {
    var c = document.createElement('canvas');
    c.width = 256; c.height = 192;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#e9dfcc'; ctx.fillRect(0, 0, 256, 192);
    for (var i = 0; i < 700; i++) {
      ctx.fillStyle = 'rgba(150,130,100,' + (0.02 + Math.random() * 0.05) + ')';
      ctx.fillRect(Math.random() * 256, Math.random() * 192, 2, 2);
    }
    ctx.fillStyle = 'rgba(120,100,80,0.22)'; ctx.fillRect(0, 186, 256, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, 0, 256, 3);
    ctx.fillStyle = '#f7f3ea'; ctx.fillRect(58, 46, 140, 110);
    var g = ctx.createLinearGradient(0, 52, 0, 150);
    g.addColorStop(0, '#3c5568'); g.addColorStop(0.5, '#58788f'); g.addColorStop(1, '#2f4454');
    ctx.fillStyle = g; ctx.fillRect(64, 52, 128, 98);
    ctx.fillStyle = '#f7f3ea'; ctx.fillRect(126, 52, 4, 98); ctx.fillRect(64, 98, 128, 3);
    ctx.fillStyle = 'rgba(90,75,60,0.25)'; ctx.fillRect(56, 156, 144, 5);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function buildBuildings(texDetail, texMain) {
    var wall = { pos: [], uv: [], col: [] };
    var roofs = { detail: { pos: [], uv: [], idx: [] }, main: { pos: [], uv: [], idx: [] } };
    D.buildings.forEach(function (b) {
      var pts = b.p, h = b.h, cx = 0, cy = 0, i;
      for (i = 0; i < pts.length; i++) { cx += pts[i][0]; cy += pts[i][1]; }
      cx /= pts.length; cy /= pts.length;
      var inDet = inB(cx, cy, B_DET);
      var R = inDet ? roofs.detail : roofs.main;
      var B = inDet ? B_DET : B_MAIN;
      var base = R.pos.length / 3;
      for (i = 0; i < pts.length; i++) {
        R.pos.push(pts[i][0], h, -pts[i][1]);
        R.uv.push((pts[i][0] - B.x0) / (B.x1 - B.x0), (pts[i][1] - B.y1) / (B.y0 - B.y1));
      }
      var contour = pts.map(function (p) { return new THREE.Vector2(p[0], p[1]); });
      var tris = THREE.ShapeUtils.triangulateShape(contour, []);
      for (i = 0; i < tris.length; i++) R.idx.push(base + tris[i][0], base + tris[i][1], base + tris[i][2]);

      var tint = inDet ? [1.0, 0.98, 0.94] : [0.97, 0.96, 0.93];
      var run = 0;
      for (i = 0; i < pts.length; i++) {
        var a = pts[i], c = pts[(i + 1) % pts.length];
        var len = Math.hypot(c[0] - a[0], c[1] - a[1]);
        if (len < 0.5) continue;
        var u0 = run / 4.4, u1 = (run + len) / 4.4, v1 = h / 3.3;
        var q = [[a[0], 0, -a[1], u0, 0], [c[0], 0, -c[1], u1, 0], [c[0], h, -c[1], u1, v1], [a[0], h, -a[1], u0, v1]];
        var order = [0, 1, 2, 0, 2, 3];
        for (var k = 0; k < 6; k++) {
          var v = q[order[k]];
          wall.pos.push(v[0], v[1], v[2]);
          wall.uv.push(v[3], v[4]);
          wall.col.push(tint[0], tint[1], tint[2]);
        }
        run += len;
      }
    });

    function roofMesh(R, tex) {
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(R.pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(R.uv, 2));
      g.setIndex(R.idx);
      g.computeVertexNormals();
      var m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.DoubleSide }));
      m.castShadow = true; m.receiveShadow = true;
      scene.add(m);
    }
    roofMesh(roofs.detail, texDetail);
    roofMesh(roofs.main, texMain);

    var wg = new THREE.BufferGeometry();
    wg.setAttribute('position', new THREE.Float32BufferAttribute(wall.pos, 3));
    wg.setAttribute('uv', new THREE.Float32BufferAttribute(wall.uv, 2));
    wg.setAttribute('color', new THREE.Float32BufferAttribute(wall.col, 3));
    wg.computeVertexNormals();
    var wm = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ map: makeWallTexture(), roughness: 0.9, side: THREE.DoubleSide, vertexColors: true }));
    wm.castShadow = true; wm.receiveShadow = true;
    scene.add(wm);
  }

  function makeCanopyGeometry() {
    var src = new THREE.IcosahedronGeometry(1, 0).attributes.position.array;
    var blobs = [[0, 0, 0, 1, 1, 1], [0.55, 0.22, 0.2, 0.72, 0.68, 0.72], [-0.5, 0.12, -0.3, 0.68, 0.6, 0.68]];
    var pos = [];
    blobs.forEach(function (b) {
      for (var i = 0; i < src.length; i += 3) {
        pos.push(src[i] * b[3] + b[0], src[i + 1] * b[4] + b[1], src[i + 2] * b[5] + b[2]);
      }
    });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    return g;
  }

  function buildTrees() {
    var list = D.trees;
    var n = Math.min(quality.trees, list.length);
    canopy = new THREE.InstancedMesh(makeCanopyGeometry(), new THREE.MeshStandardMaterial({ roughness: 0.95 }), n);
    trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.45, 1, 5, 1, true), new THREE.MeshStandardMaterial({ color: 0x6b5a45, roughness: 1 }), n);
    var mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
    var col = new THREE.Color(), e = new THREE.Euler();
    for (var i = 0; i < n; i++) {
      var t = list[i];
      var r = 1.4 + Math.random() * 1.7;
      var th = 1.8 + Math.random() * 2.6;
      e.set(0, Math.random() * 6.28, 0);
      q.setFromEuler(e);
      sc.set(r, r * (0.68 + Math.random() * 0.3), r * (0.85 + Math.random() * 0.3));
      ps.set(t[0], th + r * 0.35, -t[1]);
      mtx.compose(ps, q, sc);
      canopy.setMatrixAt(i, mtx);
      col.setRGB(Math.min(0.2, (t[2] / 255) * 0.5), Math.min(0.3, (t[3] / 255) * 0.58), Math.min(0.16, (t[4] / 255) * 0.5));
      canopy.setColorAt(i, col);
      sc.set(1, th + r * 0.6, 1);
      ps.set(t[0], (th + r * 0.6) / 2, -t[1]);
      mtx.compose(ps, q, sc);
      trunk.setMatrixAt(i, mtx);
    }
    canopy.castShadow = quality.shadows; canopy.receiveShadow = true;
    trunk.castShadow = quality.shadows;
    canopy.instanceMatrix.needsUpdate = true;
    if (canopy.instanceColor) canopy.instanceColor.needsUpdate = true;
    trunk.instanceMatrix.needsUpdate = true;
    scene.add(canopy, trunk);
  }

  function buildLabels() {
    hotspotDefs = [
      { text: '酒店主楼', p: new THREE.Vector3(hx, hh + 8, -hy) },
      { text: '泳池区', p: new THREE.Vector3(px, 10, -py) },
      { text: '高尔夫球场', p: new THREE.Vector3(-360, 16, -160) },
      { text: '沙坑与水塘', p: new THREE.Vector3(-120, 14, -330) }
    ];
    hotspotEls = hotspotDefs.map(function (h) {
      var el = document.createElement('div');
      el.className = 'hotspot';
      el.textContent = h.text;
      document.body.appendChild(el);
      return el;
    });
  }

  function updateLabels() {
    var w = window.innerWidth, h = window.innerHeight;
    for (var i = 0; i < hotspotDefs.length; i++) {
      tmp.copy(hotspotDefs[i].p);
      var d = tmp.distanceTo(camera.position);
      tmp.project(camera);
      var visible = labelsOn && tmp.z < 1 && tmp.x > -1.02 && tmp.x < 1.02 && tmp.y > -1.02 && tmp.y < 1.02 && d < 1700;
      var el = hotspotEls[i];
      if (visible) {
        el.style.left = ((tmp.x + 1) / 2 * w) + 'px';
        el.style.top = ((1 - tmp.y) / 2 * h) + 'px';
      }
      el.classList.toggle('show', visible);
    }
  }

  /* ---------------- 尺寸与画质 ---------------- */
  function resize() {
    if (!renderer) return;
    var w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
    var scale = Math.min(window.devicePixelRatio || 1, quality.dprCap, Math.sqrt(quality.maxPixels / (w * h)));
    renderer.setPixelRatio(scale);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = isPortrait() ? 58 : 46;
    camera.updateProjectionMatrix();
  }

  function applyQuality() {
    if (!renderer) return;
    sun.castShadow = quality.shadows;
    if (canopy) {
      canopy.castShadow = quality.shadows;
      trunk.castShadow = quality.shadows;
      canopy.count = Math.min(quality.trees, D.trees.length);
      trunk.count = canopy.count;
    }
    setToggle($('btn-shadow'), quality.shadows);
    resize();
  }

  function degradeStep() {
    if (perf.level === 0) { quality.shadows = false; }
    else if (perf.level === 1) { quality.dprCap = 1; quality.maxPixels = 1000000; }
    else if (perf.level === 2) { quality.trees = Math.max(120, Math.round(quality.trees / 2)); }
    else { return; }
    perf.level++;
    applyQuality();
  }

  /* ---------------- 动画循环 ---------------- */
  function frame(now) {
    if (!running) return;
    rafId = requestAnimationFrame(frame);
    var dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    if (dt <= 0) dt = 0.016;

    if (tour.on && !tour.paused) {
      updateTour(now, dt);
    } else if (!tour.on) {
      var k1 = Math.min(1, dt * 5), k2 = Math.min(1, dt * 4);
      cur.theta += (goal.theta - cur.theta) * k1;
      cur.phi += (goal.phi - cur.phi) * k1;
      cur.radius += (goal.radius - cur.radius) * k2;
      target.x += (goal.x - target.x) * k1;
      target.y += (goal.y - target.y) * k1;
      target.z += (goal.z - target.z) * k1;
    }

    var r = cur.radius, sp = Math.sin(cur.phi), cp = Math.cos(cur.phi);
    camera.position.set(target.x + r * sp * Math.sin(cur.theta), target.y + r * cp, target.z + r * sp * Math.cos(cur.theta));
    camera.lookAt(target);
    scene.children[0].position.copy(camera.position);   // 天空球跟随相机

    labelTimer += dt;
    if (labelTimer > 0.1) { labelTimer = 0; updateLabels(); }

    renderer.render(scene, camera);

    frames++;
    perf.acc += dt; perf.n++;
    if (perf.acc >= 2) {
      var fps = perf.n / perf.acc;
      if (!locked && frames > 90 && fps < 24) degradeStep();
      perf.acc = 0; perf.n = 0;
    }
  }

  function startLoop() {
    if (running) return;
    running = true;
    lastTime = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function stopLoop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  /* ---------------- 初始化 ---------------- */
  function whenLoaded(img) {
    return new Promise(function (res, rej) {
      if (img.complete && img.naturalWidth) { res(); return; }
      img.addEventListener('load', function () { res(); });
      img.addEventListener('error', function () { rej(new Error('图片载入失败')); });
    });
  }

  function init3D() {
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch (err) {
      renderer = null;
      fallback2D('当前设备不支持 3D 渲染，已切换为航拍图浏览，仍可查看导览说明。');
      return;
    }
    var gl = renderer.getContext();
    if (!gl || gl.isContextLost()) { renderer = null; fallback2D('当前设备的三维图形环境不可用，已切换为航拍图浏览。'); return; }

    // 软件渲染（无显卡）自动用低档
    var soft = false;
    try {
      var ext = gl.getExtension('WEBGL_debug_renderer_info');
      var name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
      soft = /swiftshader|llvmpipe|software|basic render/i.test(name);
    } catch (err2) { soft = false; }
    if (locked) { if (locked[1] === 'low') setLowTier(); }
    else if (soft) setLowTier();

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    $('view').appendChild(renderer.domElement);

    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xcfe1ee, 1000, 3000);
    camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 1, 6000);
    tmp = new THREE.Vector3();

    // 天空
    var skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(0x2b6cc0) }, bottom: { value: new THREE.Color(0xd6e8f5) }, offset: { value: 150.0 }, exponent: { value: 0.7 } },
      vertexShader: 'varying vec3 vW; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 bottom; uniform float offset; uniform float exponent; varying vec3 vW; void main(){ float h = normalize(vW + vec3(0.0, offset, 0.0)).y; float f = pow(max(h, 0.0), exponent); gl_FragColor = vec4(mix(bottom, top, f), 1.0); }'
    });
    var sky = new THREE.Mesh(new THREE.SphereGeometry(4500, 24, 12), skyMat);
    scene.add(sky);   // 必须是第 0 个子节点（循环里跟随相机）

    scene.add(new THREE.HemisphereLight(0xdcebff, 0x7c8f6a, 0.75));
    sun = new THREE.DirectionalLight(0xfff3dc, 1.15);
    sun.position.set(260, 420, 300);
    sun.castShadow = quality.shadows;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -820; sun.shadow.camera.right = 820;
    sun.shadow.camera.top = 820; sun.shadow.camera.bottom = -820;
    sun.shadow.camera.near = 50; sun.shadow.camera.far = 1400;
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.6;
    scene.add(sun);
    scene.add(new THREE.AmbientLight(0xffffff, 0.14));

    // 相机状态
    target = new THREE.Vector3(40, 0, -20);
    goal = { x: 40, y: 0, z: -20, theta: 0.4, phi: 0.86, radius: 900 };
    cur = { theta: 0.4, phi: 0.86, radius: 900 };
    setView(0);
    cur = { theta: goal.theta - 0.5, phi: goal.phi + 0.06, radius: goal.radius * 1.35 };
    target.set(goal.x, goal.y, goal.z);

    var texOuter = loadTexture($('img-outer'));
    var texMain = loadTexture($('img-main'));
    var texDetail = loadTexture($('img-detail'));

    var far = new THREE.Mesh(new THREE.PlaneGeometry(12000, 12000), new THREE.MeshBasicMaterial({ color: 0x3d5a3a }));
    far.rotation.x = -Math.PI / 2; far.position.y = -2;
    scene.add(far);
    groundLayer(B_OUT, texOuter, -0.3);
    groundLayer(B_MAIN, texMain, 0);
    groundLayer(B_DET, texDetail, 0.1);

    resize();
    renderer.render(scene, camera);       // 先出首帧
    $('loading').classList.add('fade');   // 首帧可见后再淡出载入层

    // 非首屏内容分批构建，让出主线程
    setTimeout(function () {
      buildBuildings(texDetail, texMain);
      setTimeout(function () {
        buildTrees();
        buildLabels();
        applyQuality();
        startLoop();
      }, 30);
    }, 30);

    bindCanvas(renderer.domElement);
  }

  function bindCanvas(el) {
    var drag = null, lastX = 0, lastY = 0, pinch = 0;
    el.addEventListener('pointerdown', function (e) {
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
      drag = e.button === 2 ? 'pan' : 'rotate';
      lastX = e.clientX; lastY = e.clientY;
      if (tour.on && !tour.paused) setPaused(true);   // 用户动手时暂停导览
    });
    el.addEventListener('pointerup', function () { drag = null; });
    el.addEventListener('pointercancel', function () { drag = null; });
    el.addEventListener('pointermove', function (e) {
      if (!drag || tour.on) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      if (drag === 'rotate') {
        goal.theta -= dx * 0.0045;
        goal.phi = clamp(goal.phi - dy * 0.0035, 0.03, 1.45);
      } else {
        var s = goal.radius * 0.0016;
        goal.x -= Math.cos(goal.theta) * dx * s;
        goal.z += Math.sin(goal.theta) * dx * s;
        goal.x -= Math.sin(goal.theta) * dy * s;
        goal.z -= Math.cos(goal.theta) * dy * s;
      }
    });
    el.addEventListener('wheel', function (e) {
      e.preventDefault();
      if (tour.on) return;
      goal.radius = clamp(goal.radius * (1 + (e.deltaY > 0 ? 1 : -1) * 0.09), 40, 2600);
    }, { passive: false });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    el.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        pinch = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        drag = null;
        if (tour.on && !tour.paused) setPaused(true);
      }
    }, { passive: true });
    el.addEventListener('touchmove', function (e) {
      if (e.touches.length === 2 && !tour.on) {
        var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        goal.radius = clamp(goal.radius * (pinch / Math.max(d, 1)), 40, 2600);
        pinch = d;
      }
    }, { passive: true });

    el.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      contextLost = true;
      stopLoop();
      lostCount++;
      if (lostCount >= 2) { fallback2D('三维画面多次中断，已切换为航拍图浏览。'); return; }
      $('lost').hidden = false;
    }, false);
    el.addEventListener('webglcontextrestored', function () {
      // 不自动重建，交给用户手动重新载入，避免反复失败
      $('lost').hidden = false;
    }, false);
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindUI() {
    var chips = document.querySelectorAll('[data-view]');
    for (var i = 0; i < chips.length; i++) {
      (function (idx) {
        chips[idx].addEventListener('click', function () {
          exitTour();
          if (renderer) setView(idx); else { tour.i = idx; markChip(idx); }
        });
      }(i));
    }
    $('btn-tour').addEventListener('click', function () {
      if (tour.on) exitTour(); else startTour();
    });
    $('btn-prev').addEventListener('click', function () { tourGo(tour.i - 1); });
    $('btn-next').addEventListener('click', function () { tourGo(tour.i + 1); });
    $('btn-play').addEventListener('click', function () { setPaused(!tour.paused); });
    $('btn-exit').addEventListener('click', exitTour);

    $('btn-labels').addEventListener('click', function () {
      labelsOn = !labelsOn; setToggle(this, labelsOn);
      if (!labelsOn) for (var k = 0; k < hotspotEls.length; k++) hotspotEls[k].classList.remove('show');
    });
    $('btn-trees').addEventListener('click', function () {
      treesOn = !treesOn; setToggle(this, treesOn);
      if (canopy) { canopy.visible = treesOn; trunk.visible = treesOn; }
    });
    $('btn-shadow').addEventListener('click', function () {
      quality.shadows = !quality.shadows; applyQuality();
    });

    $('btn-info').addEventListener('click', function () { showInfo($('info').hidden); });
    $('btn-info-close').addEventListener('click', function () { showInfo(false); });
    $('btn-reload').addEventListener('click', function () { window.location.reload(); });

    window.addEventListener('resize', function () {
      if (!renderer) return;
      resize();
      if (!tour.on && !dragState()) {
        // 竖屏 / 横屏切换后按新比例修正当前视角距离
        var v = VIEWS[chipIndex()];
        goal.radius = v.radius * radiusScale(v);
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (!renderer) return;
      if (document.hidden) stopLoop();
      else if (!contextLost) { lastTime = performance.now(); startLoop(); }
    });

    // 平台能力：按需显示入口
    if (Bridge && Bridge.inContainer()) {
      Bridge.readContentTop().then(function (top) {
        if (typeof top === 'number' && top > 0) {
          document.documentElement.style.setProperty('--content-top', (top + 6) + 'px');
        }
      });
      Bridge.canReward().then(function (ok) {
        if (!ok) return;
        $('btn-reward').hidden = false;
        Bridge.setCloseRetention(true);
      });
      Bridge.canShare().then(function (ok) {
        if (!ok) return;
        $('btn-share').hidden = false;
      });
    }
  }

  var lastDrag = false;
  function dragState() { return lastDrag; }
  function chipIndex() {
    var chips = document.querySelectorAll('[data-view]');
    for (var i = 0; i < chips.length; i++) if (chips[i].classList.contains('on')) return i;
    return 0;
  }

  function bindRewardShare() {
    $('btn-reward').addEventListener('click', function () {
      if (Bridge) Bridge.reward();
    });
    $('btn-share').addEventListener('click', function () {
      if (Bridge) Bridge.shareCard();
    });
  }

  /* ---------------- 启动 ---------------- */
  bindUI();
  bindRewardShare();

  // 调试 / 截图用：直接指定镜头姿态
  window.DoralApp = {
    setView: setView,
    setPose: function (x, y, z, theta, phi, radius) {
      exitTour();
      goal.x = x; goal.y = y; goal.z = z;
      goal.theta = theta; goal.phi = phi; goal.radius = radius;
    }
  };

  Promise.all([whenLoaded($('img-outer')), whenLoaded($('img-main')), whenLoaded($('img-detail'))]).then(function () {
    init3D();
  }).catch(function (err) {
    console.error(err);
    $('loading-text').textContent = '载入失败：' + (err && err.message ? err.message : err);
    setTimeout(function () { fallback2D('部分影像载入失败，已切换为航拍图浏览。'); }, 1200);
  });
}());
