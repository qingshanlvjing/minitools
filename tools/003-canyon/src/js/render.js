/* 峡谷对决 · 渲染（Canvas 2D，Chrome 61 基线：不使用 roundRect / filter 等新接口） */
(function (global) {
  'use strict';

  var CFG = global.CANYON_CONFIG;
  var Engine = global.CanyonEngine;
  var W = CFG.world;
  var TAU = Math.PI * 2;
  var FONT = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
  var TEAM = [
    { main: '#4f8ef7', light: '#9ec2ff', bar: '#3ddc84', body: '#6b7a95' },
    { main: '#f0524f', light: '#ffb3b0', bar: '#ff5c5c', body: '#95706b' }
  ];
  var groundCanvas = null;

  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function circle(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); }
  function oval(ctx, x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); }
  function hexA(hex, a) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arc(x + w - r, y + r, r, -Math.PI / 2, 0);
    ctx.lineTo(x + w, y + h - r);
    ctx.arc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    ctx.lineTo(x + r, y + h);
    ctx.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
    ctx.lineTo(x, y + r);
    ctx.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
    ctx.closePath();
  }
  function seeded(seed) {
    var s = seed;
    return function () {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  }

  /* ---------- 战场地面（只绘制一次） ---------- */

  function buildGround() {
    var c = document.createElement('canvas');
    c.width = W.w;
    c.height = W.h;
    var ctx = c.getContext('2d');
    var rnd = seeded(20261215);
    var i, x, y, r;

    ctx.fillStyle = '#2b5d36';
    ctx.fillRect(0, 0, W.w, W.h);
    for (i = 0; i < 320; i++) {
      ctx.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.05)';
      x = rnd() * W.w;
      y = rnd() * W.h;
      r = 10 + rnd() * 42;
      oval(ctx, x, y, r, r * 0.6);
      ctx.fill();
    }

    var lx = W.laneX, lh = W.laneHalf;
    ctx.fillStyle = '#7d6c4d';
    ctx.fillRect(lx - lh, 0, lh * 2, W.h);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(lx - lh, 0, 6, W.h);
    ctx.fillRect(lx + lh - 6, 0, 6, W.h);
    for (i = 0; i < 520; i++) {
      ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.12)';
      ctx.fillRect(lx - lh + 8 + rnd() * (lh * 2 - 16), rnd() * W.h, 3, 2);
    }

    /* 河道横穿中路 */
    var ry = W.h / 2;
    var grad = ctx.createLinearGradient(0, ry - 72, 0, ry + 72);
    grad.addColorStop(0, 'rgba(58,140,172,0)');
    grad.addColorStop(0.5, 'rgba(58,150,186,0.95)');
    grad.addColorStop(1, 'rgba(58,140,172,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, ry - 72, W.w, 144);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.5;
    for (i = 0; i < 46; i++) {
      var wx = rnd() * W.w, wy = ry - 48 + rnd() * 96;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(wx + 10 + rnd() * 16, wy);
      ctx.stroke();
    }

    /* 两侧草丛 */
    for (i = 0; i < 90; i++) {
      var bx = rnd() < 0.5 ? 10 + rnd() * (lx - lh - 22) : lx + lh + 12 + rnd() * (W.w - lx - lh - 22);
      var by = 70 + rnd() * (W.h - 140);
      drawBush(ctx, bx, by, 9 + rnd() * 13, rnd);
    }

    drawBase(ctx, lx, CFG.crystal.y, TEAM[1]);
    drawBase(ctx, lx, W.h - CFG.crystal.y, TEAM[0]);
    return c;
  }

  function drawBush(ctx, x, y, r, rnd) {
    ctx.fillStyle = '#1f4a2a';
    circle(ctx, x, y, r);
    ctx.fill();
    ctx.fillStyle = '#276036';
    circle(ctx, x - r * 0.35, y - r * 0.3, r * 0.55);
    ctx.fill();
    circle(ctx, x + r * 0.4, y - r * 0.1, r * 0.5);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    circle(ctx, x - r * 0.2, y - r * 0.5, r * 0.25);
    ctx.fill();
  }

  function drawBase(ctx, x, y, team) {
    ctx.fillStyle = '#5a5f6b';
    circle(ctx, x, y + 6, 78);
    ctx.fill();
    ctx.fillStyle = '#464b57';
    circle(ctx, x, y + 6, 66);
    ctx.fill();
    ctx.strokeStyle = hexA(team.main, 0.8);
    ctx.lineWidth = 4;
    circle(ctx, x, y + 6, 60);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 1;
    circle(ctx, x, y + 6, 40);
    ctx.stroke();
    circle(ctx, x, y + 6, 22);
    ctx.stroke();
  }

  function getGround() {
    if (!groundCanvas) groundCanvas = buildGround();
    return groundCanvas;
  }

  /* ---------- 单位与建筑 ---------- */

  function bar(ctx, x, y, w, h, pct, color) {
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(x - w / 2, y, w, h);
    ctx.fillStyle = color;
    ctx.fillRect(x - w / 2, y, w * clamp01(pct), h);
  }

  function drawShadow(ctx, x, y, rx) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    oval(ctx, x, y, rx, rx * 0.4);
    ctx.fill();
  }

  function drawMinion(ctx, m, now) {
    var tc = TEAM[m.team];
    var fade = m.alive ? 1 : clamp01(m.deadT / 0.5);
    ctx.save();
    ctx.globalAlpha = fade;
    var bob = m.moving ? Math.sin(m.walkT * 14) * 1.5 : 0;
    drawShadow(ctx, m.x, m.y + m.r * 0.8, m.r * 1.1);
    if (!m.alive) {
      ctx.fillStyle = hexA(tc.light, 0.6);
      circle(ctx, m.x, m.y, m.r * fade);
      ctx.fill();
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.translate(m.x, m.y - bob);
    ctx.fillStyle = tc.main;
    circle(ctx, 0, 0, m.r);
    ctx.fill();
    ctx.strokeStyle = '#1b1b1b';
    ctx.lineWidth = 1.5;
    circle(ctx, 0, 0, m.r);
    ctx.stroke();
    ctx.fillStyle = hexA(tc.light, 0.85);
    circle(ctx, -m.r * 0.3, -m.r * 0.3, m.r * 0.35);
    ctx.fill();
    /* 武器 */
    ctx.rotate(m.facing);
    ctx.strokeStyle = m.ranged ? '#d9c7a3' : '#e8eef7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (m.ranged) {
      ctx.moveTo(m.r * 0.3, 0);
      ctx.lineTo(m.r * 1.7, 0);
      ctx.stroke();
      ctx.fillStyle = tc.light;
      circle(ctx, m.r * 1.8, 0, 2.5);
      ctx.fill();
    } else {
      ctx.moveTo(m.r * 0.4, 0);
      ctx.lineTo(m.r * 1.6, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(m.r * 0.9, -3);
      ctx.lineTo(m.r * 0.9, 3);
      ctx.stroke();
    }
    ctx.restore();
    if (m.hurtT > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      circle(ctx, m.x, m.y - bob, m.r);
      ctx.fill();
    }
    if (m.hp < m.maxHp) bar(ctx, m.x, m.y - m.r - 9, 18, 3, m.hp / m.maxHp, tc.bar);
    ctx.restore();
  }

  function drawHeroBody(ctx, h, now, plain) {
    var hero = h.hero;
    var tc = TEAM[h.team];
    var bob = h.moving ? Math.sin(h.walkT * 12) * 1.8 : Math.sin(now * 2.5 + h.id) * 0.8;
    var r = h.r;
    var blink = h.invulnT > 0 && Math.floor(now * 12) % 2 === 0;

    drawShadow(ctx, h.x, h.y + r * 0.75, r * 1.2);
    /* 队伍光环 */
    ctx.strokeStyle = hexA(tc.main, 0.75);
    ctx.lineWidth = 2;
    oval(ctx, h.x, h.y + r * 0.6, r * 1.25, r * 0.55);
    ctx.stroke();

    ctx.save();
    if (blink) ctx.globalAlpha = 0.45;
    ctx.translate(h.x, h.y - bob);
    /* 身体 */
    ctx.fillStyle = hero.color;
    circle(ctx, 0, 0, r);
    ctx.fill();
    ctx.strokeStyle = '#15171c';
    ctx.lineWidth = 2;
    circle(ctx, 0, 0, r);
    ctx.stroke();
    ctx.strokeStyle = hero.trim;
    ctx.lineWidth = 2;
    circle(ctx, 0, 0, r - 3);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    circle(ctx, -r * 0.32, -r * 0.34, r * 0.3);
    ctx.fill();
    /* 武器 */
    ctx.rotate(h.facing);
    ctx.lineWidth = 3;
    if (hero.id === 'sword') {
      ctx.strokeStyle = '#e8eef7';
      ctx.beginPath();
      ctx.moveTo(r * 0.5, 0);
      ctx.lineTo(r * 1.9, 0);
      ctx.stroke();
      ctx.strokeStyle = hero.trim;
      ctx.beginPath();
      ctx.moveTo(r * 0.9, -5);
      ctx.lineTo(r * 0.9, 5);
      ctx.stroke();
    } else if (hero.id === 'archer') {
      ctx.strokeStyle = '#d9c7a3';
      ctx.beginPath();
      ctx.arc(r * 0.6, 0, r * 1.05, -1.1, 1.1);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(r * 0.6 + Math.cos(-1.1) * r * 1.05, Math.sin(-1.1) * r * 1.05);
      ctx.lineTo(r * 0.6 + Math.cos(1.1) * r * 1.05, Math.sin(1.1) * r * 1.05);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#8b6b4a';
      ctx.beginPath();
      ctx.moveTo(r * 0.3, 0);
      ctx.lineTo(r * 1.7, 0);
      ctx.stroke();
      ctx.fillStyle = hero.trim;
      circle(ctx, r * 1.8, 0, 4.5);
      ctx.fill();
    }
    ctx.restore();

    if (h.slowT > 0) {
      ctx.fillStyle = 'rgba(159,232,255,0.35)';
      circle(ctx, h.x, h.y - bob, r + 2);
      ctx.fill();
    }
    if (h.hurtT > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      circle(ctx, h.x, h.y - bob, r);
      ctx.fill();
    }
    if (h.invulnT > 0) {
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      circle(ctx, h.x, h.y - bob, r + 6);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    /* 名称、等级、血条（开始页展示模式不绘制） */
    if (plain) return;
    var top = h.y - r - 16;
    ctx.font = 'bold 11px ' + FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    var label = (h.team === 0 ? '' : '敌方·') + hero.name;
    ctx.strokeText(label, h.x, top - 9);
    ctx.fillStyle = h.team === 0 ? '#dbe9ff' : '#ffd6d4';
    ctx.fillText(label, h.x, top - 9);
    bar(ctx, h.x, top, 44, 5, h.hp / h.maxHp, h.team === 0 ? '#3ddc84' : '#ff5c5c');
    /* 等级徽章 */
    ctx.fillStyle = '#15171c';
    circle(ctx, h.x - 30, top + 2, 7);
    ctx.fill();
    ctx.fillStyle = hero.trim;
    circle(ctx, h.x - 30, top + 2, 6);
    ctx.fill();
    ctx.fillStyle = '#15171c';
    ctx.font = 'bold 9px ' + FONT;
    ctx.fillText(String(h.level), h.x - 30, top + 2.5);
  }

  function drawHero(ctx, h, now, plain) {
    if (!h.alive) return;
    ctx.save();
    drawHeroBody(ctx, h, now, plain);
    ctx.restore();
  }

  function drawTower(ctx, s, now) {
    var tc = TEAM[s.team];
    if (!s.alive) {
      drawShadow(ctx, s.x, s.y + 10, 30);
      ctx.fillStyle = '#4b4f5a';
      circle(ctx, s.x - 12, s.y + 2, 9);
      ctx.fill();
      circle(ctx, s.x + 10, s.y + 6, 11);
      ctx.fill();
      circle(ctx, s.x + 2, s.y - 6, 7);
      ctx.fill();
      return;
    }
    drawShadow(ctx, s.x, s.y + 18, 34);
    ctx.fillStyle = '#59606e';
    ctx.beginPath();
    ctx.moveTo(s.x - 30, s.y + 18);
    ctx.lineTo(s.x + 30, s.y + 18);
    ctx.lineTo(s.x + 22, s.y + 4);
    ctx.lineTo(s.x - 22, s.y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = tc.body;
    ctx.beginPath();
    ctx.moveTo(s.x - 22, s.y + 4);
    ctx.lineTo(s.x + 22, s.y + 4);
    ctx.lineTo(s.x + 14, s.y - 46);
    ctx.lineTo(s.x - 14, s.y - 46);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 1;
    for (var i = 1; i < 4; i++) {
      var yy = s.y + 4 - i * 12;
      var half = 22 - i * 2;
      ctx.beginPath();
      ctx.moveTo(s.x - half, yy);
      ctx.lineTo(s.x + half, yy);
      ctx.stroke();
    }
    ctx.fillStyle = '#3f4654';
    ctx.fillRect(s.x - 18, s.y - 53, 36, 8);
    var glow = ctx.createRadialGradient(s.x, s.y - 62, 2, s.x, s.y - 62, 24);
    glow.addColorStop(0, hexA(tc.light, 0.9));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    circle(ctx, s.x, s.y - 62, 24);
    ctx.fill();
    ctx.fillStyle = tc.main;
    circle(ctx, s.x, s.y - 62, 8 + Math.sin(now * 3) * 1.2);
    ctx.fill();
    if (s.hurtT > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.moveTo(s.x - 22, s.y + 4);
      ctx.lineTo(s.x + 22, s.y + 4);
      ctx.lineTo(s.x + 14, s.y - 46);
      ctx.lineTo(s.x - 14, s.y - 46);
      ctx.closePath();
      ctx.fill();
    }
    if (s.shielded) {
      ctx.fillStyle = 'rgba(120,200,255,0.10)';
      circle(ctx, s.x, s.y - 24, 56);
      ctx.fill();
      ctx.strokeStyle = 'rgba(160,220,255,0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      circle(ctx, s.x, s.y - 24, 56);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    bar(ctx, s.x, s.y - 94, 64, 6, s.hp / s.maxHp, tc.bar);
  }

  function drawCrystal(ctx, s, now) {
    var tc = TEAM[s.team];
    if (!s.alive) {
      drawShadow(ctx, s.x, s.y + 8, 28);
      ctx.fillStyle = '#4b4f5a';
      circle(ctx, s.x - 10, s.y, 10);
      ctx.fill();
      circle(ctx, s.x + 12, s.y + 4, 8);
      ctx.fill();
      return;
    }
    drawShadow(ctx, s.x, s.y + 10, 32);
    ctx.fillStyle = '#59606e';
    circle(ctx, s.x, s.y + 8, 30);
    ctx.fill();
    ctx.fillStyle = '#3f4654';
    circle(ctx, s.x, s.y + 8, 22);
    ctx.fill();
    var pulse = 0.6 + Math.sin(now * 2.2) * 0.15;
    var glow = ctx.createRadialGradient(s.x, s.y - 10, 4, s.x, s.y - 10, 52);
    glow.addColorStop(0, hexA(tc.light, 0.6 * pulse));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    circle(ctx, s.x, s.y - 10, 52);
    ctx.fill();
    ctx.save();
    ctx.translate(s.x, s.y - 10);
    ctx.rotate(Math.sin(now * 1.3) * 0.25);
    ctx.fillStyle = tc.main;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(16, 0);
    ctx.lineTo(0, 26);
    ctx.lineTo(-16, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = tc.light;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(8, 0);
    ctx.lineTo(0, 16);
    ctx.lineTo(-8, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    if (s.hurtT > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      circle(ctx, s.x, s.y - 10, 26);
      ctx.fill();
    }
    if (s.shielded) {
      ctx.fillStyle = 'rgba(120,200,255,0.12)';
      circle(ctx, s.x, s.y - 8, 50);
      ctx.fill();
      ctx.strokeStyle = 'rgba(160,220,255,0.65)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      circle(ctx, s.x, s.y - 8, 50);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.font = 'bold 11px ' + FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    var label = s.team === 0 ? '我方水晶' : '敌方水晶';
    ctx.strokeText(label, s.x, s.y - 58);
    ctx.fillStyle = s.team === 0 ? '#dbe9ff' : '#ffd6d4';
    ctx.fillText(label, s.x, s.y - 58);
    bar(ctx, s.x, s.y - 50, 80, 6, s.hp / s.maxHp, tc.bar);
  }

  /* ---------- 特效 ---------- */

  function drawEffect(ctx, e) {
    var k = clamp01(e.t / e.dur);
    var i, a, rr;
    ctx.save();
    ctx.globalAlpha = 1 - k;
    if (e.type === 'ring') {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 4 * (1 - k) + 1;
      circle(ctx, e.x, e.y, e.r * (0.3 + 0.7 * k));
      ctx.stroke();
    } else if (e.type === 'levelup') {
      rr = e.r * k;
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 3;
      circle(ctx, e.x, e.y + 8 - k * 20, rr);
      ctx.stroke();
      ctx.globalAlpha = (1 - k) * 0.3;
      ctx.fillStyle = e.color;
      circle(ctx, e.x, e.y + 8 - k * 20, rr);
      ctx.fill();
    } else if (e.type === 'slash') {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, e.angle - 0.9, e.angle + 0.9);
      ctx.stroke();
    } else if (e.type === 'spark') {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 2;
      for (i = 0; i < 4; i++) {
        a = i * Math.PI / 2 + k * 1.5;
        ctx.beginPath();
        ctx.moveTo(e.x + Math.cos(a) * e.r * k, e.y + Math.sin(a) * e.r * k);
        ctx.lineTo(e.x + Math.cos(a) * e.r * (k + 0.4), e.y + Math.sin(a) * e.r * (k + 0.4));
        ctx.stroke();
      }
    } else if (e.type === 'boom') {
      ctx.globalAlpha = (1 - k) * 0.6;
      ctx.fillStyle = e.color;
      circle(ctx, e.x, e.y, e.r * (0.2 + 0.8 * k));
      ctx.fill();
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      circle(ctx, e.x, e.y, e.r * (0.4 + 0.6 * k));
      ctx.stroke();
    } else if (e.type === 'puff') {
      ctx.fillStyle = e.color;
      for (i = 0; i < 4; i++) {
        a = i * 1.57 + 0.4;
        rr = e.r * (0.3 + 0.7 * k);
        circle(ctx, e.x + Math.cos(a) * rr, e.y + Math.sin(a) * rr - k * 14, 5 * (1 - k) + 1);
        ctx.fill();
      }
    } else if (e.type === 'beam') {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = e.r || 3;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x2, e.y2);
      ctx.stroke();
    } else if (e.type === 'frost') {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      circle(ctx, e.x, e.y, e.r + k * 6);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (e.type === 'trail') {
      ctx.fillStyle = e.color;
      for (i = 0; i < 5; i++) {
        var kk = i / 5;
        ctx.globalAlpha = (1 - k) * (0.5 - kk * 0.1);
        circle(ctx, e.x + (e.x2 - e.x) * kk, e.y + (e.y2 - e.y) * kk, e.r * (1 - kk * 0.5));
        ctx.fill();
      }
    }
    ctx.restore();
  }

  /* ---------- 界面 ---------- */

  function drawButton(ctx, b, now) {
    var g = ctx.createRadialGradient(b.x, b.y - b.r * 0.3, 2, b.x, b.y, b.r);
    g.addColorStop(0, b.pressed ? '#3b4a63' : '#2b3648');
    g.addColorStop(1, '#151b26');
    ctx.fillStyle = g;
    circle(ctx, b.x, b.y, b.r);
    ctx.fill();
    ctx.strokeStyle = b.ready ? b.color : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = b.ready ? 3 : 2;
    circle(ctx, b.x, b.y, b.r - 1);
    ctx.stroke();
    if (b.ready) {
      ctx.strokeStyle = hexA(b.color, 0.25 + Math.sin(now * 4) * 0.12);
      ctx.lineWidth = 6;
      circle(ctx, b.x, b.y, b.r + 3);
      ctx.stroke();
    }
    drawIcon(ctx, b);
    if (b.cd > 0) {
      var frac = clamp01(b.cd / b.cdMax);
      ctx.fillStyle = 'rgba(0,0,0,0.62)';
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.arc(b.x, b.y, b.r - 1, -Math.PI / 2, -Math.PI / 2 + TAU * frac);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold ' + Math.round(b.r * 0.55) + 'px ' + FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.cd >= 1 ? String(Math.ceil(b.cd)) : b.cd.toFixed(1), b.x, b.y + 1);
    }
    if (b.label) {
      ctx.font = 'bold 11px ' + FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.7)';
      ctx.strokeText(b.label, b.x, b.y + b.r + 12);
      ctx.fillStyle = '#e6e9ef';
      ctx.fillText(b.label, b.x, b.y + b.r + 12);
    }
  }

  function drawIcon(ctx, b) {
    var r = b.r;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    if (b.kind === 'attack') {
      ctx.beginPath();
      ctx.moveTo(-r * 0.45, r * 0.45);
      ctx.lineTo(r * 0.45, -r * 0.45);
      ctx.moveTo(r * 0.45, r * 0.45);
      ctx.lineTo(-r * 0.45, -r * 0.45);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, r * 0.18);
      ctx.lineTo(-r * 0.18, r * 0.3);
      ctx.moveTo(r * 0.3, r * 0.18);
      ctx.lineTo(r * 0.18, r * 0.3);
      ctx.stroke();
    } else if (b.kind === 'skillA') {
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 3;
      circle(ctx, 0, 0, r * 0.42);
      ctx.stroke();
      ctx.lineWidth = 2;
      for (var i = 0; i < 6; i++) {
        var a = i * TAU / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56);
        ctx.lineTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8);
        ctx.stroke();
      }
      ctx.fillStyle = b.color;
      circle(ctx, 0, 0, r * 0.16);
      ctx.fill();
    } else {
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 3;
      for (var j = 0; j < 2; j++) {
        var ox = j * r * 0.36 - r * 0.18;
        ctx.beginPath();
        ctx.moveTo(ox - r * 0.2, -r * 0.36);
        ctx.lineTo(ox + r * 0.2, 0);
        ctx.lineTo(ox - r * 0.2, r * 0.36);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawJoystick(ctx, j) {
    if (j.active) {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      circle(ctx, j.ox, j.oy, j.r);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 2;
      circle(ctx, j.ox, j.oy, j.r);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      circle(ctx, j.ox + j.kx, j.oy + j.ky, j.r * 0.42);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      circle(ctx, j.ox + j.kx, j.oy + j.ky, j.r * 0.42);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      circle(ctx, j.hx, j.hy, j.r);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      circle(ctx, j.hx, j.hy, j.r);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      circle(ctx, j.hx, j.hy, j.r * 0.42);
      ctx.fill();
      ctx.font = '12px ' + FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillText('拖动移动', j.hx, j.hy + j.r + 16);
    }
  }

  function drawCrystalBar(ctx, x, y, w, crystal, label, color, alignRight) {
    var pct = crystal ? clamp01(crystal.hp / crystal.maxHp) : 0;
    roundRect(ctx, x, y, w, 18, 9);
    ctx.fillStyle = 'rgba(12,16,28,0.65)';
    ctx.fill();
    ctx.font = 'bold 10px ' + FONT;
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    var tx = alignRight ? x + w - 8 : x + 8;
    ctx.textAlign = alignRight ? 'right' : 'left';
    var text = label + ' ' + Math.round(pct * 100) + '%';
    ctx.strokeText(text, tx, y + 9.5);
    ctx.fillStyle = '#e6e9ef';
    ctx.fillText(text, tx, y + 9.5);
    var bx = alignRight ? x + 8 : x + 92;
    var bw = w - 100;
    if (bw > 20) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      roundRect(ctx, bx, y + 6, bw, 6, 3);
      ctx.fill();
      if (pct > 0) {
        ctx.fillStyle = color;
        roundRect(ctx, bx, y + 6, Math.max(3, bw * pct), 6, 3);
        ctx.fill();
      }
    }
  }

  function drawHud(ctx, game, view) {
    if (view.hideHud) return;
    var w = view.w, h = view.h, top = view.contentTop + 6;
    var p = game.player;

    /* 顶部信息栏 */
    roundRect(ctx, 10, top, w - 20, 64, 14);
    ctx.fillStyle = 'rgba(12,16,28,0.72)';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = game.sudden ? '#ff9f43' : '#ffffff';
    ctx.font = 'bold 20px ' + FONT;
    ctx.fillText(Engine.fmtTime(game.time), w / 2, top + 21);
    ctx.font = '11px ' + FONT;
    ctx.fillStyle = '#a9b4c6';
    ctx.fillText(game.sudden ? '决战时刻' : '摧毁敌方水晶获胜', w / 2, top + 44);
    ctx.textAlign = 'left';
    ctx.font = 'bold 13px ' + FONT;
    ctx.fillStyle = '#ffd166';
    ctx.fillText('击杀 ' + p.kills, 22, top + 21);
    ctx.fillStyle = '#ff8a80';
    ctx.fillText('阵亡 ' + p.deaths, 22, top + 44);
    /* 暂停按钮 */
    var px = w - 40, py = top + 32;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    circle(ctx, px, py, 18);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px - 6, py - 7, 4, 14);
    ctx.fillRect(px + 2, py - 7, 4, 14);

    /* 双方水晶血量 */
    var half = (w - 36) / 2;
    drawCrystalBar(ctx, 12, top + 72, half, game.crystalOf(1), '敌方水晶', '#ff5c5c', false);
    drawCrystalBar(ctx, w / 2 + 6, top + 72, half, game.crystalOf(0), '我方水晶', '#3ddc84', true);

    /* 摇杆与技能按钮 */
    drawJoystick(ctx, view.joystick);
    for (var i = 0; i < view.buttons.length; i++) drawButton(ctx, view.buttons[i], game.time);

    /* 横幅提示 */
    if (game.banner && !game.result) {
      var b = game.banner, k = b.t / b.dur;
      var alpha = k < 0.15 ? k / 0.15 : (k > 0.75 ? (1 - k) / 0.25 : 1);
      ctx.globalAlpha = clamp01(alpha);
      ctx.fillStyle = 'rgba(10,12,20,0.55)';
      ctx.fillRect(0, h * 0.3, w, 64);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = b.color;
      ctx.font = 'bold 24px ' + FONT;
      ctx.fillText(b.text, w / 2, h * 0.3 + 24);
      ctx.fillStyle = '#e6e9ef';
      ctx.font = '13px ' + FONT;
      ctx.fillText(b.sub, w / 2, h * 0.3 + 49);
      ctx.globalAlpha = 1;
    }

    /* 阵亡等待 */
    if (!p.alive && !game.result) {
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px ' + FONT;
      ctx.fillText('重生倒计时', w / 2, h * 0.4);
      ctx.font = 'bold 48px ' + FONT;
      ctx.fillStyle = '#ffd166';
      ctx.fillText(String(Math.max(1, Math.ceil(p.respawnT))), w / 2, h * 0.4 + 46);
    }

    /* 低血量红色边缘提示 */
    var pct = p.hp / p.maxHp;
    if (p.alive && pct < 0.3) {
      var a = (0.3 - pct) / 0.3 * (0.5 + Math.sin(game.time * 6) * 0.15);
      var vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
      vg.addColorStop(0, 'rgba(255,0,0,0)');
      vg.addColorStop(1, 'rgba(220,30,30,' + clamp01(a) + ')');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    }
  }

  /* ---------- 主绘制 ---------- */

  function draw(ctx, game, view) {
    var w = view.w, h = view.h, s = view.scale, now = game.time;
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.fillStyle = '#1b3a24';
    ctx.fillRect(0, 0, w, h);

    var shx = 0, shy = 0;
    if (game.shake > 0) {
      shx = (Math.random() - 0.5) * game.shake;
      shy = (Math.random() - 0.5) * game.shake;
    }
    ctx.save();
    ctx.translate(-view.camX * s + shx, -view.camY * s + shy);
    ctx.scale(s, s);

    var sy = Math.max(0, Math.min(view.camY, W.h));
    var sh = Math.max(0, Math.min(h / s + 2, W.h - sy));
    if (sh > 0) ctx.drawImage(getGround(), 0, sy, W.w, sh, 0, sy, W.w, sh);

    var top = view.camY - 80, bottom = view.camY + h / s + 80;
    var i, e;

    /* 地面层特效 */
    for (i = 0; i < game.effects.length; i++) {
      e = game.effects[i];
      if (e.type === 'ring' || e.type === 'trail' || e.type === 'levelup') drawEffect(ctx, e);
    }

    /* 按 y 排序绘制，保证遮挡关系自然 */
    var list = [];
    for (i = 0; i < game.entities.length; i++) {
      e = game.entities[i];
      if (e.y < top || e.y > bottom) continue;
      if (e.kind === 'minion' && !e.alive && e.deadT <= 0) continue;
      /* 开始页展示模式：只画战场地面，不画单位与建筑 */
      if (view.showcase) continue;
      list.push(e);
    }
    list.sort(function (a, b) { return a.y - b.y; });
    for (i = 0; i < list.length; i++) {
      e = list[i];
      if (e.kind === 'minion') drawMinion(ctx, e, now);
      else if (e.kind === 'hero') drawHero(ctx, e, now, view.showcase);
      else if (e.kind === 'tower') drawTower(ctx, e, now);
      else drawCrystal(ctx, e, now);
    }

    /* 弹道 */
    for (i = 0; i < game.projectiles.length; i++) {
      var p = game.projectiles[i];
      ctx.strokeStyle = p.team === 0 ? 'rgba(158,194,255,0.5)' : 'rgba(255,179,176,0.5)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.fillStyle = p.team === 0 ? '#dbe9ff' : '#ffd6d4';
      circle(ctx, p.x, p.y, p.src && p.src.kind === 'tower' ? 6 : 3.5);
      ctx.fill();
    }

    /* 上层特效与飘字 */
    for (i = 0; i < game.effects.length; i++) {
      e = game.effects[i];
      if (e.type !== 'ring' && e.type !== 'trail' && e.type !== 'levelup') drawEffect(ctx, e);
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (i = 0; i < game.texts.length; i++) {
      var t = game.texts[i];
      ctx.globalAlpha = 1 - t.t / t.dur;
      ctx.font = 'bold ' + t.size + 'px ' + FONT;
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    drawHud(ctx, game, view);
  }

  /* 开始页英雄头像 */
  function drawAvatar(ctx, heroIndex, cx, cy, r) {
    var hero = CFG.heroes[heroIndex];
    var fake = {
      id: heroIndex + 1, kind: 'hero', team: 0, hero: hero, heroIndex: heroIndex, x: cx, y: cy, r: r,
      facing: -0.6, moving: false, walkT: 0, hurtT: 0, invulnT: 0, slowT: 0, alive: true, level: 1, hp: 1, maxHp: 1
    };
    drawShadow(ctx, cx, cy + r * 0.75, r * 1.2);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = hero.color;
    circle(ctx, 0, 0, r);
    ctx.fill();
    ctx.strokeStyle = '#15171c';
    ctx.lineWidth = 2;
    circle(ctx, 0, 0, r);
    ctx.stroke();
    ctx.strokeStyle = hero.trim;
    circle(ctx, 0, 0, r - 3);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    circle(ctx, -r * 0.32, -r * 0.34, r * 0.3);
    ctx.fill();
    ctx.rotate(fake.facing);
    ctx.lineWidth = 3;
    if (hero.id === 'sword') {
      ctx.strokeStyle = '#e8eef7';
      ctx.beginPath();
      ctx.moveTo(r * 0.5, 0);
      ctx.lineTo(r * 1.9, 0);
      ctx.stroke();
      ctx.strokeStyle = hero.trim;
      ctx.beginPath();
      ctx.moveTo(r * 0.9, -5);
      ctx.lineTo(r * 0.9, 5);
      ctx.stroke();
    } else if (hero.id === 'archer') {
      ctx.strokeStyle = '#d9c7a3';
      ctx.beginPath();
      ctx.arc(r * 0.6, 0, r * 1.05, -1.1, 1.1);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(r * 0.6 + Math.cos(-1.1) * r * 1.05, Math.sin(-1.1) * r * 1.05);
      ctx.lineTo(r * 0.6 + Math.cos(1.1) * r * 1.05, Math.sin(1.1) * r * 1.05);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#8b6b4a';
      ctx.beginPath();
      ctx.moveTo(r * 0.3, 0);
      ctx.lineTo(r * 1.7, 0);
      ctx.stroke();
      ctx.fillStyle = hero.trim;
      circle(ctx, r * 1.8, 0, 4.5);
      ctx.fill();
    }
    ctx.restore();
  }

  global.CanyonRender = { draw: draw, drawAvatar: drawAvatar, hexA: hexA, roundRect: roundRect };
})(window);
