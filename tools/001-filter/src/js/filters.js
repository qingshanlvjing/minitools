/* 小滤镜 · 滤镜定义与像素处理（Canvas 2D，纯本地计算，兼容 ES2017）。 */
(function (global) {
  'use strict';

  var PARAM_KEYS = [
    'brightness', 'contrast', 'saturation',
    'temperature', 'tint', 'sepia', 'fade', 'vignette', 'grain'
  ];

  function params(values) {
    var out = {};
    for (var i = 0; i < PARAM_KEYS.length; i++) {
      var key = PARAM_KEYS[i];
      out[key] = values && typeof values[key] === 'number' ? values[key] : 0;
    }
    return out;
  }

  var PRESETS = [
    { id: 'origin', name: '原图', p: params() },
    { id: 'clear', name: '清透', p: params({ brightness: 8, contrast: 14, saturation: 12 }) },
    { id: 'warm', name: '暖阳', p: params({ temperature: 38, brightness: 6, contrast: 6, saturation: 10 }) },
    { id: 'cool', name: '冷调', p: params({ temperature: -38, tint: -4, contrast: 10, saturation: -6 }) },
    { id: 'film', name: '胶片', p: params({ sepia: 0.22, fade: 0.16, contrast: 12, saturation: -8, grain: 0.22, vignette: 0.35, temperature: 6 }) },
    { id: 'mono', name: '黑白', p: params({ saturation: -100, contrast: 20, brightness: 2 }) },
    { id: 'soft', name: '日系', p: params({ brightness: 14, saturation: -20, fade: 0.2, temperature: 6, tint: 8 }) },
    { id: 'retro', name: '复古', p: params({ sepia: 0.45, contrast: -6, saturation: -12, vignette: 0.3, grain: 0.14, temperature: 16, brightness: -4 }) },
    { id: 'vivid', name: '鲜艳', p: params({ saturation: 36, contrast: 14, temperature: 4, brightness: 2 }) },
    { id: 'noir', name: '暗调', p: params({ brightness: -16, contrast: 24, saturation: -8, vignette: 0.5 }) }
  ];

  /* 按强度（0~1）缩放参数 */
  function scaleParams(base, strength) {
    var out = {};
    for (var i = 0; i < PARAM_KEYS.length; i++) {
      var key = PARAM_KEYS[i];
      out[key] = base[key] * strength;
    }
    return out;
  }

  function isNeutral(p) {
    for (var i = 0; i < PARAM_KEYS.length; i++) {
      if (p[PARAM_KEYS[i]] !== 0) return false;
    }
    return true;
  }

  /* 对比度 / 亮度查找表 */
  function buildLut(contrast, brightness) {
    var k = contrast >= 0 ? 1 + contrast / 100 * 0.9 : 1 + contrast / 100 * 0.8;
    var shift = brightness * 0.7;
    var lut = new Uint8ClampedArray(256);
    for (var v = 0; v < 256; v++) {
      lut[v] = (v - 128) * k + 128 + shift;
    }
    return lut;
  }

  /* 暗角用的径向系数表，按尺寸缓存 */
  var radialCache = {};
  var radialOrder = [];

  function getRadial(w, h) {
    var key = w + 'x' + h;
    var cached = radialCache[key];
    if (cached) return cached;
    var cx = (w - 1) / 2;
    var cy = (h - 1) / 2;
    var maxR = Math.sqrt(cx * cx + cy * cy) || 1;
    var table = new Float32Array(w * h);
    for (var y = 0; y < h; y++) {
      var dy = y - cy;
      for (var x = 0; x < w; x++) {
        var dx = x - cx;
        var d = Math.sqrt(dx * dx + dy * dy) / maxR;
        var t = (d - 0.35) / 0.65;
        t = t < 0 ? 0 : (t > 1 ? 1 : t);
        table[y * w + x] = t * t;
      }
    }
    radialCache[key] = table;
    radialOrder.push(key);
    if (radialOrder.length > 4) delete radialCache[radialOrder.shift()];
    return table;
  }

  /* 就地处理 ImageData */
  function apply(imageData, p) {
    if (isNeutral(p)) return;
    var d = imageData.data;
    var w = imageData.width;
    var h = imageData.height;
    var n = d.length;

    var temp = p.temperature / 100;
    var tint = p.tint / 100;
    var sat = 1 + p.saturation / 100;
    var sepia = p.sepia;
    var fade = p.fade;
    var vignette = p.vignette;
    var grain = p.grain;
    var lut = buildLut(p.contrast, p.brightness);
    var radial = vignette > 0 ? getRadial(w, h) : null;
    var seed = 20261214;

    for (var i = 0; i < n; i += 4) {
      var r = d[i];
      var g = d[i + 1];
      var b = d[i + 2];

      if (temp !== 0) {
        r += temp * 60;
        b -= temp * 60;
      }
      if (tint !== 0) {
        g += tint * 40;
      }
      if (sat !== 1) {
        var l = 0.299 * r + 0.587 * g + 0.114 * b;
        r = l + (r - l) * sat;
        g = l + (g - l) * sat;
        b = l + (b - l) * sat;
      }
      if (sepia > 0) {
        var sr = 0.393 * r + 0.769 * g + 0.189 * b;
        var sg = 0.349 * r + 0.686 * g + 0.168 * b;
        var sb = 0.272 * r + 0.534 * g + 0.131 * b;
        r += (sr - r) * sepia;
        g += (sg - g) * sepia;
        b += (sb - b) * sepia;
      }
      if (fade > 0) {
        r += (140 - r) * fade;
        g += (140 - g) * fade;
        b += (140 - b) * fade;
      }

      r = lut[r < 0 ? 0 : (r > 255 ? 255 : r | 0)];
      g = lut[g < 0 ? 0 : (g > 255 ? 255 : g | 0)];
      b = lut[b < 0 ? 0 : (b > 255 ? 255 : b | 0)];

      if (radial) {
        var f = 1 - vignette * radial[i >> 2];
        r *= f;
        g *= f;
        b *= f;
      }
      if (grain > 0) {
        seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
        var noise = (seed / 0x7fffffff - 0.5) * grain * 64;
        r += noise;
        g += noise;
        b += noise;
      }

      d[i] = r < 0 ? 0 : (r > 255 ? 255 : r);
      d[i + 1] = g < 0 ? 0 : (g > 255 ? 255 : g);
      d[i + 2] = b < 0 ? 0 : (b > 255 ? 255 : b);
    }
  }

  global.MiniFilter = {
    PRESETS: PRESETS,
    PARAM_KEYS: PARAM_KEYS,
    scaleParams: scaleParams,
    apply: apply
  };
})(window);
