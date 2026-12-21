/*
 * AI 提示词、JSON 提取与规格清洗。
 * 模型只被要求输出 JSON 数据；容器禁止 eval / new Function，因此不会执行模型生成的代码。
 * 清洗函数同时服务于 AI 结果与本地兜底结果，保证渲染层拿到的永远是同一套受限字段。
 */
(function (global) {
  'use strict';

  var SV = global.SV = global.SV || {};

  var CHART_TYPES = ['bar', 'line', 'pie', 'radar', 'scatter', 'funnel', 'gauge'];
  var SINGLE_SERIES_TYPES = ['pie', 'funnel', 'gauge'];
  var SHAPES = ['cube', 'sphere', 'cone', 'cylinder', 'torus', 'capsule', 'plane', 'ring'];
  var MOTIONS = ['spin', 'float', 'orbit', 'bounce', 'none'];
  var DEFAULT_COLORS = ['#ff2442', '#3b82f6', '#ffb020', '#10b981', '#8b5cf6', '#f97316'];
  var MAX_MESHES = 40;

  var CHART_SYSTEM = [
    '你是数据可视化助手。用户用一句话描述想要的图表，你只输出一个 JSON 对象，不要输出解释、代码块或多余文字。',
    'JSON 字段：',
    '- chartType：只能是 bar、line、pie、radar、scatter、funnel、gauge 之一',
    '- title：图表标题，不超过 16 个字',
    '- unit：数值单位，没有就填空字符串',
    '- categories：类别名称数组，2 到 12 个',
    '- series：数组，1 到 3 个对象，每个对象含 name（系列名）和 values（数字数组，长度必须与 categories 完全相同）',
    '- note：一句话说明数据来源，不超过 30 个字',
    '规则：用户给出了具体数据就必须原样使用；用户没有给数据时按常识生成合理的示例数据，并在 note 里写明“示例数据”。',
    '饼图、漏斗、仪表只输出 1 个系列。只输出 JSON。'
  ].join('\n');

  var SCENE_SYSTEM = [
    '你是 3D 场景设计师。用户用一句话描述想要的 3D 场景，你只输出一个 JSON 对象，不要输出解释、代码块或多余文字。',
    'JSON 字段：',
    '- title：场景名称，不超过 16 个字',
    '- background：背景色，#rrggbb 格式',
    '- objects：数组，1 到 6 个物体，每个物体含：shape（cube、sphere、cone、cylinder、torus、capsule、plane、ring 之一）、color（#rrggbb）、count（1 到 12 的整数）、size（0.3 到 2.5）、position（[x,y,z]，每个值 -4 到 4）、spread（0 到 4，count 大于 1 时物体分散的半径）、motion（spin、float、orbit、bounce、none 之一）、speed（0 到 2）',
    '- camera：{ "distance": 4 到 16, "height": -2 到 6 }',
    '- note：一句话说明，不超过 30 个字',
    '所有物体的 count 之和不超过 40。只输出 JSON。'
  ].join('\n');

  function buildMessages(mode, sentence, variant) {
    var user = sentence;
    if (variant > 0) {
      user += '\n（请换一个不同的版本，数据或造型与上一次不同）';
    }
    return [
      { role: 'system', content: mode === 'scene' ? SCENE_SYSTEM : CHART_SYSTEM },
      { role: 'user', content: user }
    ];
  }

  /* ---------- JSON 提取 ---------- */

  function tryParse(text) {
    try {
      return JSON.parse(text);
    } catch (error) {
      return null;
    }
  }

  function extractJson(text) {
    if (typeof text !== 'string') return null;
    var source = text.replace(/```[a-zA-Z]*/g, '').replace(/```/g, '');
    var start = source.indexOf('{');
    if (start < 0) return null;
    var depth = 0;
    var inString = false;
    var escaped = false;
    for (var i = start; i < source.length; i++) {
      var ch = source.charAt(i);
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === '\\') {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }
      if (ch === '"') {
        inString = true;
      } else if (ch === '{') {
        depth += 1;
      } else if (ch === '}') {
        depth -= 1;
        if (depth === 0) {
          var block = source.slice(start, i + 1);
          return tryParse(block) || tryParse(block.replace(/,\s*([}\]])/g, '$1'));
        }
      }
    }
    return null;
  }

  /* ---------- 清洗 ---------- */

  function clampNumber(value, min, max, fallback) {
    if (value === null || value === undefined || value === '' || typeof value === 'boolean') {
      return fallback;
    }
    var number = Number(value);
    if (!isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, number));
  }

  function cleanText(value, maxLength, fallback) {
    var text = typeof value === 'string' ? value : (value === null || value === undefined ? '' : String(value));
    text = text.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!text) return fallback || '';
    return text.length > maxLength ? text.slice(0, maxLength) : text;
  }

  function cleanColor(value, fallback) {
    if (typeof value !== 'string') return fallback;
    var text = value.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(text)) return text.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(text)) {
      return ('#' + text.charAt(1) + text.charAt(1) + text.charAt(2) +
        text.charAt(2) + text.charAt(3) + text.charAt(3)).toLowerCase();
    }
    return fallback;
  }

  function toNumberArray(values, length) {
    var list = Array.isArray(values) ? values : [];
    var out = [];
    for (var i = 0; i < length; i++) {
      out.push(clampNumber(list[i], -1000000, 1000000, 0));
    }
    return out;
  }

  function sanitizeChart(raw, source) {
    var data = raw && typeof raw === 'object' ? raw : {};
    var type = CHART_TYPES.indexOf(data.chartType) >= 0 ? data.chartType : 'bar';
    var categories = [];
    var rawCategories = Array.isArray(data.categories) ? data.categories : [];
    for (var i = 0; i < rawCategories.length && categories.length < 12; i++) {
      var name = cleanText(rawCategories[i], 10, '');
      if (name) categories.push(name);
    }
    while (categories.length < 2) {
      categories.push('类别' + (categories.length + 1));
    }

    var maxSeries = SINGLE_SERIES_TYPES.indexOf(type) >= 0 ? 1 : 3;
    var series = [];
    var rawSeries = Array.isArray(data.series) ? data.series : [];
    for (var s = 0; s < rawSeries.length && series.length < maxSeries; s++) {
      var item = rawSeries[s] && typeof rawSeries[s] === 'object' ? rawSeries[s] : {};
      series.push({
        name: cleanText(item.name, 10, '系列' + (series.length + 1)),
        values: toNumberArray(item.values, categories.length)
      });
    }
    if (!series.length) {
      series.push({ name: '数值', values: toNumberArray([], categories.length) });
    }

    return {
      kind: 'chart',
      chartType: type,
      title: cleanText(data.title, 16, '未命名图表'),
      unit: cleanText(data.unit, 8, ''),
      categories: categories,
      series: series,
      note: cleanText(data.note, 30, ''),
      source: source === 'local' ? 'local' : 'ai'
    };
  }

  function defaultObject(index) {
    return {
      shape: 'cube',
      color: DEFAULT_COLORS[index % DEFAULT_COLORS.length],
      count: 1,
      size: 1,
      position: [0, 0, 0],
      spread: 0,
      motion: 'spin',
      speed: 0.8
    };
  }

  function sanitizeScene(raw, source) {
    var data = raw && typeof raw === 'object' ? raw : {};
    var objects = [];
    var rawObjects = Array.isArray(data.objects) ? data.objects : [];
    for (var i = 0; i < rawObjects.length && objects.length < 6; i++) {
      var item = rawObjects[i] && typeof rawObjects[i] === 'object' ? rawObjects[i] : {};
      var position = Array.isArray(item.position) ? item.position : [];
      objects.push({
        shape: SHAPES.indexOf(item.shape) >= 0 ? item.shape : 'cube',
        color: cleanColor(item.color, DEFAULT_COLORS[objects.length % DEFAULT_COLORS.length]),
        count: Math.round(clampNumber(item.count, 1, 12, 1)),
        size: clampNumber(item.size, 0.3, 2.5, 1),
        position: [
          clampNumber(position[0], -4, 4, 0),
          clampNumber(position[1], -4, 4, 0),
          clampNumber(position[2], -4, 4, 0)
        ],
        spread: clampNumber(item.spread, 0, 4, 0),
        motion: MOTIONS.indexOf(item.motion) >= 0 ? item.motion : 'spin',
        speed: clampNumber(item.speed, 0, 2, 0.8)
      });
    }
    if (!objects.length) {
      objects.push(defaultObject(0));
    }

    var total = 0;
    objects.forEach(function (object) {
      total += object.count;
    });
    if (total > MAX_MESHES) {
      var scale = MAX_MESHES / total;
      objects.forEach(function (object) {
        object.count = Math.max(1, Math.floor(object.count * scale));
      });
    }

    var camera = data.camera && typeof data.camera === 'object' ? data.camera : {};
    return {
      kind: 'scene',
      title: cleanText(data.title, 16, '未命名场景'),
      background: cleanColor(data.background, '#101826'),
      objects: objects,
      camera: {
        distance: clampNumber(camera.distance, 4, 16, 9),
        height: clampNumber(camera.height, -2, 6, 2)
      },
      note: cleanText(data.note, 30, ''),
      source: source === 'local' ? 'local' : 'ai'
    };
  }

  function sanitize(mode, raw, source) {
    return mode === 'scene' ? sanitizeScene(raw, source) : sanitizeChart(raw, source);
  }

  function parseSpec(mode, text) {
    var json = extractJson(text);
    if (!json) return null;
    return sanitize(mode, json, 'ai');
  }

  SV.ai = {
    CHART_TYPES: CHART_TYPES,
    SHAPES: SHAPES,
    MOTIONS: MOTIONS,
    buildMessages: buildMessages,
    extractJson: extractJson,
    sanitize: sanitize,
    parseSpec: parseSpec,
    cleanText: cleanText
  };
}(window));
