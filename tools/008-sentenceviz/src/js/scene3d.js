/*
 * 3D 场景：把清洗后的场景规格变成 Three.js 物体，支持拖动旋转、双指缩放、动画与导出。
 * 降级路径：WebGL 2 不可用或渲染器创建失败时，自动改用 Canvas 2D 简版渲染（不白屏）。
 */
(function (global) {
  'use strict';

  var SV = global.SV = global.SV || {};

  var MAX_PIXEL_RATIO = 1.5;
  var MIN_DISTANCE = 3;
  var MAX_DISTANCE = 24;
  var FOV = 55;

  var state = {
    canvas: null,
    mode: null,
    renderer: null,
    scene: null,
    camera: null,
    items: [],
    resources: [],
    spec: null,
    running: false,
    active: true,
    raf: 0,
    lastTime: 0,
    time: 0,
    speedMul: 1,
    paused: false,
    dragging: false,
    lost: false,
    yaw: 0.6,
    pitch: 0.3,
    distance: 9,
    pointers: {},
    pinchStart: 0,
    distanceStart: 0,
    ctx2d: null,
    bound: false,
    onStatus: null
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function notify(status) {
    if (typeof state.onStatus === 'function') {
      try {
        state.onStatus(status);
      } catch (error) {
        /* 状态回调失败不影响渲染 */
      }
    }
  }

  function three() {
    return global.THREE || null;
  }

  function supportsWebGL2() {
    try {
      var test = document.createElement('canvas');
      var gl = test.getContext('webgl2');
      if (!gl) return false;
      var lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return true;
    } catch (error) {
      return false;
    }
  }

  /* ---------- 物体 ---------- */

  function createGeometry(T, shape) {
    switch (shape) {
      case 'sphere':
        return new T.SphereGeometry(0.6, 24, 16);
      case 'cone':
        return new T.ConeGeometry(0.6, 1.2, 24);
      case 'cylinder':
        return new T.CylinderGeometry(0.5, 0.5, 1.2, 24);
      case 'torus':
        return new T.TorusGeometry(0.6, 0.22, 12, 32);
      case 'capsule':
        return new T.CapsuleGeometry(0.4, 0.7, 6, 16);
      case 'plane':
        return new T.PlaneGeometry(2, 2);
      case 'ring':
        return new T.RingGeometry(0.45, 0.85, 32);
      default:
        return new T.BoxGeometry(1, 1, 1);
    }
  }

  function createItems(spec) {
    var T = state.mode === 'webgl' ? three() : null;
    var items = [];
    var resources = [];

    spec.objects.forEach(function (object) {
      var geometry = null;
      var material = null;
      if (T) {
        geometry = createGeometry(T, object.shape);
        material = new T.MeshStandardMaterial({
          color: object.color,
          metalness: 0.2,
          roughness: 0.45,
          side: T.DoubleSide
        });
        resources.push(geometry);
        resources.push(material);
      }

      for (var i = 0; i < object.count; i++) {
        var angle = object.count > 1 ? (i / object.count) * Math.PI * 2 : 0;
        var radius = object.spread > 0 ? object.spread : 0;
        var lift = object.count > 1 ? ((i % 3) - 1) * Math.min(object.spread, 3) * 0.25 : 0;
        var base = [
          object.position[0] + Math.cos(angle) * radius,
          object.position[1] + lift,
          object.position[2] + Math.sin(angle) * radius
        ];
        var item = {
          shape: object.shape,
          color: object.color,
          size: object.size,
          motion: object.motion,
          speed: object.speed,
          base: base,
          pos: { x: base[0], y: base[1], z: base[2] },
          rotX: 0,
          rotY: 0,
          phase: i * 1.3,
          angle: Math.atan2(base[2], base[0]),
          radius: Math.sqrt(base[0] * base[0] + base[2] * base[2]),
          mesh: null
        };
        if (T) {
          item.mesh = new T.Mesh(geometry, material);
          item.mesh.scale.setScalar(object.size);
          item.mesh.position.set(base[0], base[1], base[2]);
        }
        items.push(item);
      }
    });

    state.resources = resources;
    return items;
  }

  function updateItems(dt) {
    var speed;
    for (var i = 0; i < state.items.length; i++) {
      var item = state.items[i];
      speed = item.speed * state.speedMul;
      if (item.motion === 'spin') {
        item.rotY += speed * dt * 1.2;
        item.rotX += speed * dt * 0.35;
      } else if (item.motion === 'float') {
        item.pos.y = item.base[1] + Math.sin(state.time * speed * 1.4 + item.phase) * 0.45;
        item.rotY += speed * dt * 0.5;
      } else if (item.motion === 'orbit') {
        item.angle += speed * dt * 0.9;
        item.pos.x = Math.cos(item.angle) * item.radius;
        item.pos.z = Math.sin(item.angle) * item.radius;
        item.pos.y = item.base[1];
        item.rotY += speed * dt * 0.6;
      } else if (item.motion === 'bounce') {
        item.pos.y = item.base[1] + Math.abs(Math.sin(state.time * speed * 2.2 + item.phase)) * 0.9;
      }
      if (item.mesh) {
        item.mesh.position.set(item.pos.x, item.pos.y, item.pos.z);
        item.mesh.rotation.set(item.rotX, item.rotY, 0);
      }
    }
  }

  /* ---------- 渲染器 ---------- */

  function initRenderer() {
    var T = three();
    if (!T || !state.canvas) return false;
    if (!supportsWebGL2()) return false;
    try {
      state.renderer = new T.WebGLRenderer({
        canvas: state.canvas,
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true
      });
      state.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, MAX_PIXEL_RATIO));
      return true;
    } catch (error) {
      state.renderer = null;
      return false;
    }
  }

  function disposeScene() {
    if (state.scene) {
      state.items.forEach(function (item) {
        if (item.mesh) state.scene.remove(item.mesh);
      });
    }
    state.resources.forEach(function (resource) {
      if (resource && typeof resource.dispose === 'function') resource.dispose();
    });
    state.resources = [];
    state.items = [];
    state.scene = null;
    state.camera = null;
  }

  function buildWebGL(spec) {
    var T = three();
    disposeScene();
    var scene = new T.Scene();
    scene.background = new T.Color(spec.background);
    scene.add(new T.HemisphereLight(0xffffff, 0x445066, 1));
    var sun = new T.DirectionalLight(0xffffff, 1.2);
    sun.position.set(5, 8, 6);
    scene.add(sun);

    var grid = new T.GridHelper(14, 14, 0x8a93a6, 0x3a4256);
    grid.position.y = -1.6;
    if (grid.material) {
      grid.material.transparent = true;
      grid.material.opacity = 0.35;
    }
    scene.add(grid);

    state.scene = scene;
    state.camera = new T.PerspectiveCamera(FOV, 1, 0.1, 100);
    state.items = createItems(spec);
    state.items.forEach(function (item) {
      scene.add(item.mesh);
    });
  }

  function build2d(spec) {
    disposeScene();
    state.items = createItems(spec);
  }

  function updateCamera() {
    if (!state.camera) return;
    var pitch = state.pitch;
    var yaw = state.yaw;
    var distance = state.distance;
    state.camera.position.set(
      distance * Math.cos(pitch) * Math.sin(yaw),
      distance * Math.sin(pitch),
      distance * Math.cos(pitch) * Math.cos(yaw)
    );
    state.camera.lookAt(0, 0, 0);
  }

  function isDark(hex) {
    if (typeof hex !== 'string' || hex.length !== 7) return true;
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    return (r * 0.299 + g * 0.587 + b * 0.114) < 140;
  }

  function drawShape2d(ctx, entry) {
    var item = entry.item;
    var r = entry.r;
    ctx.save();
    ctx.translate(entry.sx, entry.sy);
    ctx.fillStyle = item.color;
    ctx.strokeStyle = item.color;
    ctx.lineWidth = Math.max(2, r * 0.32);
    if (item.shape === 'sphere') {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.arc(-r * 0.3, -r * 0.3, r * 0.35, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.shape === 'cone') {
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.2);
      ctx.lineTo(r, r);
      ctx.lineTo(-r, r);
      ctx.closePath();
      ctx.fill();
    } else if (item.shape === 'torus' || item.shape === 'ring') {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
      ctx.stroke();
    } else if (item.shape === 'capsule' || item.shape === 'cylinder') {
      ctx.fillRect(-r * 0.7, -r, r * 1.4, r * 2);
    } else if (item.shape === 'plane') {
      ctx.fillRect(-r * 1.4, -r * 0.9, r * 2.8, r * 1.8);
    } else {
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(-r, -r, r * 2, r * 0.5);
    }
    ctx.restore();
  }

  function render2d() {
    var ctx = state.ctx2d;
    var canvas = state.canvas;
    if (!ctx || !canvas) return;
    var w = canvas.clientWidth;
    var h = canvas.clientHeight;
    if (!w || !h) return;

    var background = state.spec ? state.spec.background : '#101826';
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);

    var distance = state.distance;
    var pitch = state.pitch;
    var yaw = state.yaw;
    var camX = distance * Math.cos(pitch) * Math.sin(yaw);
    var camY = distance * Math.sin(pitch);
    var camZ = distance * Math.cos(pitch) * Math.cos(yaw);
    var fx = -camX / distance;
    var fy = -camY / distance;
    var fz = -camZ / distance;
    var rx = -fz;
    var rz = fx;
    var rl = Math.sqrt(rx * rx + rz * rz) || 1;
    rx /= rl;
    rz /= rl;
    var ux = -rz * fy;
    var uy = rz * fx - rx * fz;
    var uz = rx * fy;
    var focal = (h / 2) / Math.tan((FOV / 2) * Math.PI / 180);

    var list = [];
    for (var i = 0; i < state.items.length; i++) {
      var item = state.items[i];
      var dx = item.pos.x - camX;
      var dy = item.pos.y - camY;
      var dz = item.pos.z - camZ;
      var zc = dx * fx + dy * fy + dz * fz;
      if (zc < 0.5) continue;
      var xc = dx * rx + dz * rz;
      var yc = dx * ux + dy * uy + dz * uz;
      var scale = focal / zc;
      list.push({
        item: item,
        sx: w / 2 + xc * scale,
        sy: h / 2 - yc * scale,
        r: Math.max(3, item.size * 0.6 * scale),
        depth: zc
      });
    }
    list.sort(function (a, b) {
      return b.depth - a.depth;
    });
    list.forEach(function (entry) {
      drawShape2d(ctx, entry);
    });

    if (state.spec) {
      ctx.fillStyle = isDark(background) ? 'rgba(255,255,255,0.92)' : 'rgba(31,33,38,0.92)';
      ctx.font = '600 15px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.spec.title, w / 2, 26);
      if (state.spec.note) {
        ctx.font = '11px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
        ctx.fillStyle = isDark(background) ? 'rgba(255,255,255,0.6)' : 'rgba(31,33,38,0.6)';
        ctx.fillText(state.spec.note, w / 2, 44);
      }
    }
  }

  function draw() {
    if (state.mode === 'webgl') {
      if (!state.renderer || !state.scene || !state.camera || state.lost) return;
      updateCamera();
      state.renderer.render(state.scene, state.camera);
    } else if (state.mode === '2d') {
      render2d();
    }
  }

  /* ---------- 循环 ---------- */

  function frame(now) {
    if (!state.running) return;
    state.raf = global.requestAnimationFrame(frame);
    var dt = (now - state.lastTime) / 1000;
    state.lastTime = now;
    if (!isFinite(dt) || dt < 0) dt = 0;
    if (dt > 0.05) dt = 0.05;
    if (!state.paused) {
      state.time += dt;
      if (!state.dragging) state.yaw += dt * 0.12 * state.speedMul;
      updateItems(dt);
    }
    draw();
  }

  function start() {
    if (state.running || !state.canvas || !state.active) return;
    state.running = true;
    state.lastTime = 0;
    state.raf = global.requestAnimationFrame(frame);
  }

  function setActive(active) {
    state.active = !!active;
    if (!state.active) {
      stop();
    } else if (state.spec && state.canvas) {
      start();
    }
  }

  function stop() {
    state.running = false;
    if (state.raf) {
      global.cancelAnimationFrame(state.raf);
      state.raf = 0;
    }
  }

  function renderOnce() {
    draw();
  }

  /* ---------- 交互 ---------- */

  function pointerList() {
    var ids = Object.keys(state.pointers);
    var list = [];
    for (var i = 0; i < ids.length; i++) {
      list.push(state.pointers[ids[i]]);
    }
    return list;
  }

  function onPointerDown(event) {
    state.pointers[event.pointerId] = { x: event.clientX, y: event.clientY };
    state.dragging = true;
    if (state.canvas && state.canvas.setPointerCapture) {
      try {
        state.canvas.setPointerCapture(event.pointerId);
      } catch (error) {
        /* 忽略捕获失败 */
      }
    }
    var list = pointerList();
    if (list.length === 2) {
      state.pinchStart = Math.sqrt(
        Math.pow(list[0].x - list[1].x, 2) + Math.pow(list[0].y - list[1].y, 2)
      );
      state.distanceStart = state.distance;
    }
  }

  function onPointerMove(event) {
    var pointer = state.pointers[event.pointerId];
    if (!pointer) return;
    var dx = event.clientX - pointer.x;
    var dy = event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    var list = pointerList();
    if (list.length === 1) {
      state.yaw -= dx * 0.008;
      state.pitch = clamp(state.pitch + dy * 0.008, -1.2, 1.2);
    } else if (list.length === 2 && state.pinchStart > 0) {
      var gap = Math.sqrt(
        Math.pow(list[0].x - list[1].x, 2) + Math.pow(list[0].y - list[1].y, 2)
      );
      if (gap > 0) {
        state.distance = clamp(state.distanceStart * state.pinchStart / gap, MIN_DISTANCE, MAX_DISTANCE);
      }
    }
    if (state.paused) renderOnce();
  }

  function onPointerUp(event) {
    delete state.pointers[event.pointerId];
    if (!pointerList().length) state.dragging = false;
  }

  function onWheel(event) {
    event.preventDefault();
    state.distance = clamp(state.distance * (1 + event.deltaY * 0.001), MIN_DISTANCE, MAX_DISTANCE);
    if (state.paused) renderOnce();
  }

  function onVisibility() {
    if (global.document.hidden) {
      stop();
    } else if (state.spec && state.canvas && state.active) {
      start();
    }
  }

  function onContextLost(event) {
    event.preventDefault();
    state.lost = true;
    stop();
    notify('lost');
  }

  function onContextRestored() {
    state.lost = false;
    if (state.spec) {
      buildWebGL(state.spec);
      resize();
    }
    start();
    notify('restored');
  }

  function bind() {
    if (state.bound || !state.canvas) return;
    state.bound = true;
    state.canvas.addEventListener('pointerdown', onPointerDown);
    state.canvas.addEventListener('pointermove', onPointerMove);
    state.canvas.addEventListener('pointerup', onPointerUp);
    state.canvas.addEventListener('pointercancel', onPointerUp);
    state.canvas.addEventListener('wheel', onWheel, { passive: false });
    state.canvas.addEventListener('webglcontextlost', onContextLost, false);
    state.canvas.addEventListener('webglcontextrestored', onContextRestored, false);
    global.document.addEventListener('visibilitychange', onVisibility);
  }

  function unbind() {
    if (!state.bound || !state.canvas) return;
    state.bound = false;
    state.canvas.removeEventListener('pointerdown', onPointerDown);
    state.canvas.removeEventListener('pointermove', onPointerMove);
    state.canvas.removeEventListener('pointerup', onPointerUp);
    state.canvas.removeEventListener('pointercancel', onPointerUp);
    state.canvas.removeEventListener('wheel', onWheel);
    state.canvas.removeEventListener('webglcontextlost', onContextLost, false);
    state.canvas.removeEventListener('webglcontextrestored', onContextRestored, false);
    global.document.removeEventListener('visibilitychange', onVisibility);
  }

  /* ---------- 对外接口 ---------- */

  function mount(canvas) {
    state.canvas = canvas;
    bind();
  }

  function resize() {
    var canvas = state.canvas;
    if (!canvas) return;
    var w = canvas.clientWidth;
    var h = canvas.clientHeight;
    if (!w || !h) return;
    if (state.mode === 'webgl' && state.renderer && state.camera) {
      state.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, MAX_PIXEL_RATIO));
      state.renderer.setSize(w, h, false);
      state.camera.aspect = w / h;
      state.camera.updateProjectionMatrix();
    } else if (state.mode === '2d') {
      var ratio = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      if (!state.ctx2d) state.ctx2d = canvas.getContext('2d');
      if (state.ctx2d) {
        state.ctx2d.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
    }
    renderOnce();
  }

  function resetView() {
    var camera = state.spec ? state.spec.camera : null;
    state.distance = camera ? camera.distance : 9;
    state.pitch = clamp(Math.atan2(camera ? camera.height : 2, state.distance), -1.2, 1.2);
    state.yaw = 0.6;
    if (state.paused) renderOnce();
  }

  function ensure2dCanvas() {
    var canvas = state.canvas;
    var ctx = null;
    try {
      ctx = canvas.getContext('2d');
    } catch (error) {
      ctx = null;
    }
    if (ctx) {
      state.ctx2d = ctx;
      return true;
    }
    // 画布已被 WebGL 上下文占用：换成全新的 canvas 再走 2D 简版
    var fresh = document.createElement('canvas');
    fresh.id = canvas.id;
    fresh.className = canvas.className;
    fresh.setAttribute('aria-label', canvas.getAttribute('aria-label') || '3D 场景预览');
    if (canvas.parentNode) canvas.parentNode.replaceChild(fresh, canvas);
    unbind();
    state.canvas = fresh;
    bind();
    try {
      state.ctx2d = fresh.getContext('2d');
    } catch (error) {
      state.ctx2d = null;
    }
    return !!state.ctx2d;
  }

  function render(spec) {
    if (!state.canvas) return { ok: false, mode: null };
    state.spec = spec;
    if (!state.mode) {
      state.mode = initRenderer() ? 'webgl' : '2d';
      if (state.mode === '2d' && !ensure2dCanvas()) {
        state.mode = null;
        return { ok: false, mode: null };
      }
    }
    if (state.mode === 'webgl') {
      buildWebGL(spec);
    } else {
      build2d(spec);
    }
    resetView();
    resize();
    start();
    return { ok: true, mode: state.mode };
  }

  function setSpeed(multiplier) {
    state.speedMul = clamp(Number(multiplier) || 0, 0, 3);
  }

  function setPaused(paused) {
    state.paused = !!paused;
    renderOnce();
  }

  function isPaused() {
    return state.paused;
  }

  function setBackground(color) {
    if (!state.spec) return;
    state.spec.background = color;
    if (state.mode === 'webgl' && state.scene) {
      var T = three();
      if (T) state.scene.background = new T.Color(color);
    }
    renderOnce();
  }

  function exportPng() {
    if (!state.canvas || !state.mode) return null;
    if (state.mode === 'webgl' && state.renderer && state.scene && state.camera) {
      var w = state.canvas.clientWidth || 360;
      var h = state.canvas.clientHeight || 270;
      var ratio = state.renderer.getPixelRatio();
      state.renderer.setPixelRatio(2);
      state.renderer.setSize(w, h, false);
      state.camera.aspect = w / h;
      state.camera.updateProjectionMatrix();
      updateCamera();
      state.renderer.render(state.scene, state.camera);
      var url = state.renderer.domElement.toDataURL('image/png');
      state.renderer.setPixelRatio(ratio);
      resize();
      return url;
    }
    if (state.mode === '2d') {
      render2d();
      return state.canvas.toDataURL('image/png');
    }
    return null;
  }

  function dispose() {
    stop();
    unbind();
    disposeScene();
    if (state.renderer && typeof state.renderer.dispose === 'function') {
      state.renderer.dispose();
    }
    state.renderer = null;
    state.mode = null;
    state.spec = null;
    state.ctx2d = null;
  }

  SV.scene = {
    mount: mount,
    render: render,
    resize: resize,
    resetView: resetView,
    setSpeed: setSpeed,
    setPaused: setPaused,
    setActive: setActive,
    isPaused: isPaused,
    setBackground: setBackground,
    exportPng: exportPng,
    dispose: dispose,
    setStatusHandler: function (handler) {
      state.onStatus = handler;
    }
  };
}(window));
