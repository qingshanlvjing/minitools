/* 疾风环道 · 比赛模拟（纯逻辑，不依赖 DOM / WebGL，可在任意环境运行） */
(function (global) {
  'use strict';
  var Track = global.RaceTrack;

  var LAPS = 3, CAR_COUNT = 8;
  var A_MAX = 13.6;                       // 轮胎能提供的最大横向加速度（米/秒²）
  var GEAR_TOP = [0, 16, 27, 39, 52, 66, 80];   // 各档最高车速（米/秒）
  var COLORS = [
    [0.86, 0.1, 0.12], [0.1, 0.36, 0.86], [0.96, 0.76, 0.1], [0.93, 0.93, 0.93],
    [0.1, 0.62, 0.3], [0.96, 0.45, 0.08], [0.52, 0.2, 0.78], [0.13, 0.13, 0.15]
  ];
  var DIFFS = [
    { name: '入门', skill: [0.78, 0.87], rubber: 1.08 },
    { name: '标准', skill: [0.85, 0.94], rubber: 1.0 },
    { name: '高手', skill: [0.92, 1.0], rubber: 0.94 }
  ];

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

  function wrapAngle(a) {
    while (a > Math.PI) a -= 2 * Math.PI;
    while (a < -Math.PI) a += 2 * Math.PI;
    return a;
  }

  function makeCar(i) {
    return {
      idx: i, isPlayer: false, auto: false, color: COLORS[i],
      x: 0, z: 0, heading: 0, vx: 0, vz: 0, speed: 0, vLat: 0, yawRate: 0,
      steer: 0, powerMul: 1, basePower: 1,
      gear: 1, rpm: 1100, shiftT: 0, nitro: 0.5, nitroOn: false,
      ti: 0, s: 0, d: 0, prevS: 0, surface: 0, slip: 0, draft: 0, drifting: false,
      lap: -1, progress: 0, lapStart: 0, lapTimes: [], bestLap: 0,
      finished: false, finishTime: 0, place: 0,
      pitch: 0, roll: 0, aLong: 0, aLat: 0, brakeLight: 0, visible: true,
      input: { steer: 0, throttle: 0, brake: 0, nitro: false },
      ai: { lane: 0, skill: 1, lat: 12, bias: 0, stuck: 0, resets: 0 }
    };
  }

  function Sim() {
    this.cars = [];
    this.order = [];
    this.events = [];
    this.player = null;
    this.time = 0;
    this.laps = LAPS;
    this.phase = 'grid';
    this.rnd = rng(1);
    this.diff = DIFFS[1];
    this.tmp = { x: 0, z: 0, tx: 1, tz: 0, i: 0 };
  }

  Sim.prototype.reset = function (o) {
    o = o || {};
    var i, c;
    this.laps = o.laps || LAPS;
    this.diff = DIFFS[o.diff === undefined ? 1 : o.diff] || DIFFS[1];
    this.events.length = 0;
    this.time = 0;
    this.phase = 'grid';
    this.rnd = rng(o.seed || 20261216);
    var pc = o.playerColor || 0, pool = [];
    for (i = 0; i < COLORS.length; i++) if (i !== pc) pool.push(i);
    this.cars = [];
    var d = this.diff, top = d.skill[1], span = d.skill[1] - d.skill[0];
    for (i = 0; i < CAR_COUNT - 1; i++) {
      c = makeCar(i);
      c.color = COLORS[pool[i]];
      c.ai.skill = top - span * (i / (CAR_COUNT - 2));
      c.ai.lat = 12.6 * c.ai.skill * c.ai.skill;
      c.ai.bias = (this.rnd() - 0.5) * 3;
      c.basePower = 0.9 + c.ai.skill * 0.1;
      this.placeOnGrid(c, i);
      this.cars.push(c);
    }
    var p = makeCar(CAR_COUNT - 1);
    p.isPlayer = true;
    p.color = COLORS[pc];
    this.placeOnGrid(p, CAR_COUNT - 1);
    this.cars.push(p);
    this.player = p;
    this.updateOrder();
  };

  Sim.prototype.placeOnGrid = function (c, slot) {
    var row = Math.floor(slot / 2), col = slot % 2;
    var s = Track.length - 9 - row * 9 - col * 4.5, d = col === 0 ? -3.3 : 3.3;
    var p = Track.pointAt(s, d, this.tmp);
    c.x = p.x; c.z = p.z; c.heading = Math.atan2(p.tz, p.tx);
    c.vx = 0; c.vz = 0; c.speed = 0; c.vLat = 0; c.yawRate = 0; c.steer = 0;
    c.ti = p.i; c.s = Track.wrap(s); c.prevS = c.s; c.d = d; c.surface = 0;
    c.gear = 1; c.rpm = 1100; c.shiftT = 0; c.nitro = 0.5; c.nitroOn = false;
    c.slip = 0; c.draft = 0; c.drifting = false;
    c.lap = -1; c.progress = c.s - Track.length; c.lapStart = 0; c.lapTimes = []; c.bestLap = 0;
    c.finished = false; c.finishTime = 0; c.place = 0; c.auto = false;
    c.pitch = 0; c.roll = 0; c.aLong = 0; c.aLat = 0; c.brakeLight = 0;
    c.input.steer = 0; c.input.throttle = 0; c.input.brake = 0; c.input.nitro = false;
    c.ai.lane = d; c.ai.stuck = 0; c.ai.resets = 0;
  };

  /* 把车放回赛道中央（卡住或玩家手动复位时使用） */
  Sim.prototype.respawn = function (c) {
    var p = Track.pointAt(c.s, 0, this.tmp);
    c.x = p.x; c.z = p.z; c.heading = Math.atan2(p.tz, p.tx);
    c.vx = 0; c.vz = 0; c.speed = 0; c.vLat = 0; c.yawRate = 0; c.steer = 0;
    c.ti = p.i; c.d = 0; c.surface = 0; c.slip = 0;
    c.ai.stuck = 0; c.ai.resets++;
  };

  Sim.prototype.setInput = function (steer, throttle, brake, nitro) {
    var p = this.player.input;
    p.steer = steer; p.throttle = throttle; p.brake = brake; p.nitro = !!nitro;
  };

  Sim.prototype.step = function (h) {
    var i, c;
    this.time += h;
    for (i = 0; i < this.cars.length; i++) {
      c = this.cars[i];
      if (!c.isPlayer || c.auto) this.aiControl(c, h);
      this.stepCar(c, h);
    }
    this.collide();
    for (i = 0; i < this.cars.length; i++) this.locate(this.cars[i], h);
    this.drafting();
    this.updateOrder();
  };

  Sim.prototype.stepCar = function (c, h) {
    var inp = c.input;
    var fx = Math.cos(c.heading), fz = Math.sin(c.heading);
    var vf = c.vx * fx + c.vz * fz, vl = c.vx * -fz + c.vz * fx;
    var spd = Math.sqrt(vf * vf + vl * vl);
    var grip = c.surface === 2 ? 0.6 : 1;
    var aMax = A_MAX * grip;

    /* 转向：速度越高可用转角越小；刹车 + 打方向进入漂移 */
    c.steer += (inp.steer - c.steer) * Math.min(1, h * 8);
    var drifting = inp.brake > 0.5 && Math.abs(c.steer) > 0.35 && vf > 10 && c.surface !== 2;
    var maxDelta = Math.min(0.5, Math.atan(aMax * 2.6 / Math.max(vf * vf, 4)) * 1.3);
    var yawT = vf * Math.tan(c.steer * maxDelta) / 2.6;
    var yawLim = aMax / Math.max(spd, 8) * (drifting ? 1.7 : 1.2);
    if (yawT > yawLim) yawT = yawLim; else if (yawT < -yawLim) yawT = -yawLim;
    if (vf > 6) yawT += Math.atan2(vl, vf) * (drifting ? 0.8 : 2.2);
    c.yawRate += (yawT - c.yawRate) * Math.min(1, h * 10);

    /* 纵向：动力、制动、阻力 */
    var throttle = inp.throttle, brake = inp.brake;
    if (c.shiftT > 0) c.shiftT -= h;
    var power = 300 * c.powerMul * (c.nitroOn ? 1.45 : 1);
    var drive = 0, aRev = 0, aBrake = 0;
    if (throttle > 0 && vf > -1) {
      drive = Math.min(9.2 * grip, power / Math.max(vf, 6)) * throttle;
      if (c.shiftT > 0) drive *= 0.25;
      if (vf > GEAR_TOP[c.gear] * 0.99) drive *= 0.3;
    }
    if (brake > 0) {
      if (vf > 1.5) aBrake = brake * 15 * grip;
      else if (throttle <= 0 && vf > -9) aRev = -brake * 4.5;
    }
    if (throttle > 0 && vf < -0.5) aBrake = Math.max(aBrake, 15 * grip * throttle);
    var drag = 0.0009 * vf * vf + 0.1;
    if (c.surface === 2) drag += 1.4 + 0.05 * spd;
    if (c.draft > 0) drag *= 1 - 0.3 * c.draft;
    var aLong = drive + aRev + (vf > 0 ? -(aBrake + drag) : (vf < 0 ? aBrake + drag : 0));
    var vf2 = vf + aLong * h;
    if (aBrake > 0 && vf > 0 && vf2 < 0) vf2 = 0;
    if (aBrake > 0 && vf < 0 && vf2 > 0) vf2 = 0;
    if (drive > 0 && vf < 0 && vf2 > 0) vf2 = 0;
    vf = vf2;

    /* 侧向：摩擦圆内尽量消除侧滑，超出则继续滑 */
    var tire = Math.min(Math.abs(drive + aRev) + aBrake, aMax);
    var aLat = aMax * Math.sqrt(Math.max(0.12, 1 - (tire / aMax) * (tire / aMax)));
    if (drifting) aLat *= 0.6;
    var dvl = aLat * h;
    if (vl > dvl) vl -= dvl; else if (vl < -dvl) vl += dvl; else vl = 0;

    c.heading = wrapAngle(c.heading + c.yawRate * h);
    var fx2 = Math.cos(c.heading), fz2 = Math.sin(c.heading);
    c.vx = fx2 * vf - fz2 * vl;
    c.vz = fz2 * vf + fx2 * vl;
    c.x += c.vx * h; c.z += c.vz * h;
    c.speed = vf; c.vLat = vl;
    c.aLong = aLong; c.aLat = vf * c.yawRate;
    c.slip = Math.abs(vl) + (drifting ? 3 : 0);
    c.brakeLight = (brake > 0.05 && vf > 1.5) ? 1 : 0;
    c.drifting = drifting;

    /* 档位与转速 */
    if (c.gear < 6 && vf > GEAR_TOP[c.gear] * 0.965) {
      c.gear++; c.shiftT = 0.13;
      if (c.isPlayer) this.events.push({ type: 'shift', car: c });
    } else if (c.gear > 1 && vf < GEAR_TOP[c.gear - 1] * 0.78) c.gear--;
    var target = 1100 + 6900 * Math.max(0, Math.min(1.04, vf / GEAR_TOP[c.gear]));
    if (vf < 0) target = 1100 + 3000 * Math.min(1, -vf / 9);
    c.rpm += (target - c.rpm) * Math.min(1, h * 12);

    /* 氮气：尾流和漂移可以回充 */
    var want = inp.nitro && c.nitro > 0.01 && throttle > 0.3 && vf > 5;
    if (want && !c.nitroOn && c.isPlayer) this.events.push({ type: 'nitro', car: c });
    c.nitroOn = want;
    if (want) c.nitro = Math.max(0, c.nitro - 0.27 * h);
    else c.nitro = Math.min(1, c.nitro + (0.03 + 0.09 * c.draft + (c.slip > 3 ? 0.12 : 0)) * h);

    /* 车身姿态 */
    var pt = (brake > 0 && vf > 1.5 ? 0.035 * brake : 0) - (drive > 2 ? 0.012 : 0);
    c.pitch += (pt - c.pitch) * Math.min(1, h * 6);
    var rl = Math.max(-0.06, Math.min(0.06, c.aLat * 0.0045));
    c.roll += (rl - c.roll) * Math.min(1, h * 6);
  };

  Sim.prototype.aiControl = function (c, h) {
    var N = Track.n, L = Track.length, v = c.speed, ai = c.ai, i, j;
    var look = 9 + v * 0.5;
    var edge = Track.ROAD_HALF - 1.3;

    /* 目标走线：弯道贴内侧，直道回到个人偏好线 */
    var kSum = 0, kN = 0;
    for (j = 4; j < 28; j += 3) { kSum += Track.k[(c.ti + j) % N]; kN++; }
    var kAvg = kSum / kN, kw = Math.max(-1, Math.min(1, kAvg * 60));
    var lane = kw * (Track.ROAD_HALF - 2.4) + ai.bias * (1 - Math.abs(kw));

    /* 避让前车 */
    var block = null, blockDist = 1e9;
    for (i = 0; i < this.cars.length; i++) {
      var o = this.cars[i];
      if (o === c) continue;
      var ds = o.s - c.s;
      if (ds < -L / 2) ds += L; else if (ds > L / 2) ds -= L;
      if (ds > 0.5 && ds < 16 && Math.abs(o.d - c.d) < 2.3 && ds < blockDist) { block = o; blockDist = ds; }
    }
    if (block) {
      var side = c.d >= block.d ? 1 : -1, want = block.d + side * 3.1;
      if (Math.abs(want) > Track.ROAD_HALF - 1.2) { side = -side; want = block.d + side * 3.1; }
      lane = want;
    }
    lane = Math.max(-edge, Math.min(edge, lane));
    ai.lane += (lane - ai.lane) * Math.min(1, h * 2.2);

    var tp = Track.pointAt(c.s + look, ai.lane, this.tmp);
    var ang = wrapAngle(Math.atan2(tp.z - c.z, tp.x - c.x) - c.heading);
    var steer = Math.max(-1, Math.min(1, ang * 2.4));

    /* 目标车速：前方每个弯的过弯速度 + 刹车距离 */
    var vt = 95;
    for (j = 0; j < 92; j += 2) {
      var kk = Math.abs(Track.k[(c.ti + j) % N]);
      if (kk > 0.0012) {
        var vc2 = ai.lat / kk;
        var va = Math.sqrt(vc2 + 2 * 11 * j * Track.ds);
        if (va < vt) vt = va;
      }
    }
    if (block && blockDist < 9 && Math.abs(block.d - c.d) < 1.9 && v > block.speed + 1) vt = Math.min(vt, block.speed + 0.5);

    var th = Math.max(0, Math.min(1, (vt - v) * 0.5));
    var br = Math.max(0, Math.min(1, (v - vt - 1) * 0.25));
    if (Math.abs(ang) > 0.5 && v > 12) th = Math.min(th, 0.3);
    c.input.steer = steer; c.input.throttle = th; c.input.brake = br;
    c.input.nitro = th >= 0.95 && vt - v > 8 && c.nitro > 0.35 && Math.abs(kAvg) < 0.002 && Math.abs(steer) < 0.25;

    /* 橡皮筋：落后玩家时略增动力，领先太多时略收 */
    var rb = this.diff.rubber;
    if (this.player && !c.isPlayer) {
      var gap = this.player.progress - c.progress;
      if (gap > 40) rb *= 1 + Math.min(0.1, (gap - 40) / 600);
      else if (gap < -90) rb *= 1 - Math.min(0.07, (-gap - 90) / 900);
    }
    c.powerMul = c.basePower * rb;

    /* 卡住自动复位 */
    if (c.speed < 1.5 && this.time > 3) ai.stuck += h; else ai.stuck = 0;
    if (ai.stuck > 2.5) this.respawn(c);
  };

  Sim.prototype.collide = function () {
    var cs = this.cars, n = cs.length, i, j;
    for (i = 0; i < n; i++) {
      for (j = i + 1; j < n; j++) {
        var a = cs[i], b = cs[j], dx = b.x - a.x, dz = b.z - a.z;
        if (dx * dx + dz * dz < 30) this.collidePair(a, b);
      }
    }
  };


  /* 车与车：两个有向矩形（4.4 × 1.9 米）做分离轴检测，沿穿透最浅的轴推开 */
  Sim.prototype.collidePair = function (a, b) {
    var HL = 2.2, HW = 0.95, k;
    var dx = b.x - a.x, dz = b.z - a.z;
    var ax = Math.cos(a.heading), az = Math.sin(a.heading);
    var bx = Math.cos(b.heading), bz = Math.sin(b.heading);
    var ux = ax, uz = az, minPen = Infinity, nx = 0, nz = 0, ra, rb, dist, pen, sgn;
    for (k = 0; k < 4; k++) {
      if (k === 1) { ux = -az; uz = ax; }
      else if (k === 2) { ux = bx; uz = bz; }
      else if (k === 3) { ux = -bz; uz = bx; }
      ra = HL * Math.abs(ax * ux + az * uz) + HW * Math.abs(-az * ux + ax * uz);
      rb = HL * Math.abs(bx * ux + bz * uz) + HW * Math.abs(-bz * ux + bx * uz);
      dist = dx * ux + dz * uz;
      pen = ra + rb - Math.abs(dist);
      if (pen <= 0) return;
      if (pen < minPen) { minPen = pen; sgn = dist >= 0 ? 1 : -1; nx = ux * sgn; nz = uz * sgn; }
    }
    a.x -= nx * minPen * 0.5; a.z -= nz * minPen * 0.5;
    b.x += nx * minPen * 0.5; b.z += nz * minPen * 0.5;
    var vn = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
    if (vn >= 0) return;
    var j2 = -1.25 * vn / 2;
    a.vx -= j2 * nx; a.vz -= j2 * nz;
    b.vx += j2 * nx; b.vz += j2 * nz;
    var cx = (a.x + b.x) / 2, cz = (a.z + b.z) / 2;
    var rax = cx - a.x, raz = cz - a.z, rbx = cx - b.x, rbz = cz - b.z;
    a.yawRate += j2 * (raz * nx - rax * nz) * 0.03;
    b.yawRate -= j2 * (rbz * nx - rbx * nz) * 0.03;
    if (-vn > 0.8) this.events.push({ type: 'bump', a: a, b: b, k: Math.min(1, -vn / 10), x: cx, z: cz });
  };

  Sim.prototype.locate = function (c, h) {
    var lim = Track.WALL_D - 1.0;
    Track.locate(c, false);
    if (Math.abs(c.d) > lim) {
      var side = c.d > 0 ? 1 : -1, i = c.ti;
      var nx = -Track.tz[i] * side, nz = Track.tx[i] * side;
      var pen = Math.abs(c.d) - lim;
      c.x -= nx * pen; c.z -= nz * pen; c.d = side * lim;
      var vn = c.vx * nx + c.vz * nz;
      if (vn > 0) {
        c.vx -= nx * vn * 1.3; c.vz -= nz * vn * 1.3;
        var loss = Math.min(0.45, vn * 0.03);
        c.vx *= 1 - loss; c.vz *= 1 - loss;
        if (vn > 1.2) this.events.push({ type: 'hit', car: c, k: Math.min(1, vn / 14), x: c.x + nx, z: c.z + nz });
      }
      var tan = Math.atan2(Track.tz[i], Track.tx[i]), diff = wrapAngle(c.heading - tan);
      if (Math.abs(diff) > Math.PI / 2) diff = wrapAngle(diff - Math.PI);
      c.heading = wrapAngle(c.heading - diff * Math.min(1, h * 5));
    }
    var ad = Math.abs(c.d);
    c.surface = ad <= Track.ROAD_HALF ? 0 : (ad <= Track.ROAD_HALF + Track.CURB_W ? 1 : 2);

    var ds = c.s - c.prevS;
    if (ds < -Track.length / 2) { c.lap++; this.onLap(c); }
    else if (ds > Track.length / 2) c.lap--;
    c.prevS = c.s;
    c.progress = c.lap * Track.length + c.s;
  };

  Sim.prototype.onLap = function (c) {
    if (c.lap > 0) {
      var t = this.time - c.lapStart, isBest = !c.bestLap || t < c.bestLap;
      c.lapTimes.push(t);
      if (isBest) c.bestLap = t;
      c.lapStart = this.time;
      this.events.push({ type: 'lap', car: c, time: t, best: isBest, lap: c.lap });
    }
    if (c.lap >= this.laps && !c.finished) {
      c.finished = true; c.finishTime = this.time; c.auto = true;
      this.events.push({ type: 'finish', car: c });
      if (c.isPlayer) this.phase = 'finished';
    }
  };

  Sim.prototype.drafting = function () {
    var cs = this.cars, L = Track.length, i, j;
    for (i = 0; i < cs.length; i++) {
      var c = cs[i];
      c.draft = 0;
      for (j = 0; j < cs.length; j++) {
        var o = cs[j];
        if (o === c) continue;
        var ds = o.s - c.s;
        if (ds < -L / 2) ds += L; else if (ds > L / 2) ds -= L;
        if (ds > 3 && ds < 45 && Math.abs(o.d - c.d) < 2.2 && o.speed > 25) { c.draft = 1 - ds / 45; break; }
      }
    }
  };

  Sim.prototype.updateOrder = function () {
    var arr = this.order, i;
    arr.length = 0;
    for (i = 0; i < this.cars.length; i++) arr.push(this.cars[i]);
    arr.sort(function (a, b) {
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      if (a.finished) return a.finishTime - b.finishTime;
      return b.progress - a.progress;
    });
    for (i = 0; i < arr.length; i++) arr[i].place = i + 1;
  };

  /* 综合评分：名次分 + 用时分 + 最快圈分（均为整数） */
  Sim.prototype.score = function () {
    var p = this.player, pos = p.place;
    var posScore = [0, 10000, 8000, 6500, 5200, 4000, 3000, 2200, 1500][pos] || 1000;
    var timeScore = Math.max(0, Math.round(6000 - (p.finishTime - 210) * 30));
    var lapScore = Math.max(0, Math.round(3000 - (p.bestLap - 68) * 60));
    return { total: posScore + timeScore + lapScore, pos: posScore, time: timeScore, lap: lapScore, place: pos };
  };

  Sim.LAPS = LAPS;
  Sim.CAR_COUNT = CAR_COUNT;
  Sim.COLORS = COLORS;
  Sim.DIFFS = DIFFS;
  Sim.GEAR_TOP = GEAR_TOP;

  global.RaceSim = Sim;
})(typeof window !== 'undefined' ? window : globalThis);
