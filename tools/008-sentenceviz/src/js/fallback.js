/*
 * 本地兜底：AI 不可用时，按关键词与数字规则把一句话解析成图表或 3D 场景规格。
 * 只产出示例数据或用户句子里写明的数据，note 会注明来源；渲染前仍会经过 ai.js 的清洗。
 */
(function (global) {
  'use strict';

  var SV = global.SV = global.SV || {};

  var TYPE_RULES = [
    { type: 'pie', words: ['饼图', '占比', '比例', '构成', '份额', '百分比'] },
    { type: 'line', words: ['折线', '趋势', '走势', '曲线', '变化'] },
    { type: 'radar', words: ['雷达', '维度', '能力'] },
    { type: 'scatter', words: ['散点', '分布', '相关'] },
    { type: 'funnel', words: ['漏斗', '转化'] },
    { type: 'gauge', words: ['仪表', '完成率', '达成率', '进度'] },
    { type: 'hbar', words: ['横向', '横条', '横柱'] },
    { type: 'stack', words: ['堆叠', '堆积'] },
    { type: 'bar', words: ['柱状', '条形', '柱形', '对比', '排名', '排行'] }
  ];

  var TYPE_ROTATION = ['bar', 'line', 'pie', 'radar', 'scatter', 'funnel'];

  var SHAPE_RULES = [
    { shape: 'torus', words: ['圆环', '甜甜圈', '环形', '圈'] },
    { shape: 'capsule', words: ['胶囊'] },
    { shape: 'cone', words: ['圆锥', '锥形', '金字塔', '锥'] },
    { shape: 'cylinder', words: ['圆柱', '柱子', '水桶', '杯子', '桶'] },
    { shape: 'plane', words: ['平面', '地面', '地板', '板子'] },
    { shape: 'sphere', words: ['球体', '圆球', '小球', '星球', '球'] },
    { shape: 'cube', words: ['立方体', '正方体', '方块', '盒子', '箱子', '方'] }
  ];

  var COLOR_RULES = [
    { color: '#ff4d4f', words: ['红'] },
    { color: '#ff9f1a', words: ['橙'] },
    { color: '#ffd23f', words: ['黄', '金'] },
    { color: '#3ddc84', words: ['绿'] },
    { color: '#2ec4f1', words: ['青'] },
    { color: '#3b82f6', words: ['蓝'] },
    { color: '#8b5cf6', words: ['紫'] },
    { color: '#ff7eb6', words: ['粉'] },
    { color: '#f2f4f7', words: ['白', '银'] },
    { color: '#2b2f36', words: ['黑', '灰'] }
  ];

  var MOTION_RULES = [
    { motion: 'orbit', words: ['环绕', '绕着', '围绕', '公转', '围着', '绕'] },
    { motion: 'float', words: ['漂浮', '浮动', '悬浮', '飘动', '飘'] },
    { motion: 'bounce', words: ['弹跳', '跳动', '蹦'] },
    { motion: 'none', words: ['静止', '不动'] },
    { motion: 'spin', words: ['旋转', '自转', '转动', '转'] }
  ];

  var TYPE_WORDS = ['横向条形图', '横向柱状图', '堆叠柱状图', '堆叠图', '柱状图', '条形图', '柱形图',
    '折线图', '饼图', '雷达图', '散点图', '漏斗图', '仪表盘', '仪表', '图表'];

  function includesAny(text, words) {
    for (var i = 0; i < words.length; i++) {
      if (text.indexOf(words[i]) >= 0) return true;
    }
    return false;
  }

  function hashText(text) {
    var hash = 2166136261;
    for (var i = 0; i < text.length; i++) {
      hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
    }
    return hash >>> 0;
  }

  function makeRandom(seed) {
    var state = (seed >>> 0) || 1;
    return function () {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function deriveTitle(sentence, fallback) {
    var text = sentence.split(/[，,。；;、\n]/)[0] || '';
    text = text
      .replace(/^(请|帮我|麻烦|我想|想要|给我|做|画|生成|来|整|弄)+/, '')
      .replace(/^(一个|一张|一份|个|张|份)/, '')
      .replace(/3D\s*场景|3D|场景/g, '')
      .replace(/(横向条形图|横向柱状图|堆叠柱状图|堆叠图|柱状图|条形图|柱形图|折线图|饼图|雷达图|散点图|漏斗图|仪表盘|仪表|图表)/g, '')
      .replace(/\s+/g, '')
      .trim();
    if (!text) return fallback;
    return text.length > 16 ? text.slice(0, 16) : text;
  }

  /* ---------- 图表 ---------- */

  function detectChartType(sentence) {
    for (var i = 0; i < TYPE_RULES.length; i++) {
      if (includesAny(sentence, TYPE_RULES[i].words)) return TYPE_RULES[i].type;
    }
    return 'bar';
  }

  function cleanLabel(text) {
    var label = text.replace(/\s+/g, '').replace(/^[:：=＝]+/, '').replace(/[:：=＝]+$/, '');
    label = label.replace(/^(请|帮我|麻烦|做|画|生成|来|整|弄|共|一共|总共|约|大概|大约|其中|比如|例如|如|和|与|及|还有|以及|并|再)+/, '');
    label = label.replace(/(的|了|是|有|为|达到|到|用了|花了|共|一共|总共|约|大概|大约)+$/, '');
    return label;
  }

  function validLabel(label) {
    if (!label || label.length > 10) return false;
    if (TYPE_WORDS.indexOf(label) >= 0) return false;
    return true;
  }

  function extractPairs(sentence) {
    var parts = sentence.split(/[，,、；;。\n\/|]+/);
    var pairs = [];
    for (var i = 0; i < parts.length; i++) {
      var text = parts[i].trim();
      if (!text) continue;
      var match = text.match(/^(.*?)(\d+(?:\.\d+)?)\s*(%|％|元|块|万|次|人|天|小时|分钟|kg|斤|杯|件|分|个|本|页)?\s*$/);
      if (!match) continue;
      var label = cleanLabel(match[1]);
      if (!validLabel(label)) continue;
      pairs.push({ label: label, value: Number(match[2]) });
    }
    return pairs;
  }

  function sampleCategories(sentence, type) {
    if (type === 'gauge') return ['完成度'];
    var list;
    if (/月|每月/.test(sentence)) {
      list = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    } else if (/周|星期/.test(sentence)) {
      list = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    } else if (/季度/.test(sentence)) {
      list = ['一季度', '二季度', '三季度', '四季度'];
    } else if (/年/.test(sentence)) {
      list = ['2021', '2022', '2023', '2024', '2025'];
    } else if (/城市|省份|地区|地方/.test(sentence)) {
      list = ['北京', '上海', '广州', '深圳', '杭州', '成都'];
    } else if (/品类|品牌|种类|类别|产品/.test(sentence)) {
      list = ['品类A', '品类B', '品类C', '品类D', '品类E'];
    } else {
      list = ['项目1', '项目2', '项目3', '项目4', '项目5', '项目6'];
    }
    if (type === 'radar' && list.length > 6) return list.slice(0, 6);
    return list;
  }

  function seriesName(sentence) {
    if (/消费|支出|花费|花了|开销|账单|钱/.test(sentence)) return '金额';
    if (/时长|时间|小时|分钟/.test(sentence)) return '时长';
    if (/数量|次数|个数|多少/.test(sentence)) return '数量';
    return '数值';
  }

  function unitFor(sentence) {
    if (/元|块|钱|消费|支出|花费|开销|账单/.test(sentence)) return '元';
    if (/%|％|占比|比例|完成率|达成率|进度/.test(sentence)) return '%';
    if (/小时/.test(sentence)) return '小时';
    if (/分钟/.test(sentence)) return '分钟';
    if (/次/.test(sentence)) return '次';
    if (/本|书/.test(sentence)) return '本';
    if (/天/.test(sentence)) return '天';
    return '';
  }

  function valueRange(sentence) {
    if (/元|块|钱|消费|支出|花费|开销|账单/.test(sentence)) return [20, 500];
    if (/%|％|占比|比例|完成率|达成率|进度/.test(sentence)) return [10, 90];
    if (/小时|时长/.test(sentence)) return [0.5, 3];
    if (/次|数量|个数/.test(sentence)) return [1, 30];
    if (/本|书/.test(sentence)) return [1, 20];
    return [10, 100];
  }

  function roundValue(value, range) {
    if (range[1] <= 5) return Math.round(value * 10) / 10;
    return Math.round(value);
  }

  function buildChart(sentence, variant) {
    var type = detectChartType(sentence);
    var pairs = extractPairs(sentence);
    var random = makeRandom(hashText(sentence) + variant * 7919);
    var categories;
    var values;
    var note;

    if (pairs.length >= 2) {
      categories = [];
      values = [];
      for (var i = 0; i < pairs.length && categories.length < 12; i++) {
        categories.push(pairs[i].label);
        values.push(pairs[i].value);
      }
      note = '数据来自你的描述';
      if (variant > 0) {
        type = TYPE_ROTATION[(TYPE_ROTATION.indexOf(type) + variant) % TYPE_ROTATION.length];
        if (type === 'gauge') type = 'bar';
      }
    } else {
      categories = sampleCategories(sentence, type);
      var range = valueRange(sentence);
      values = [];
      for (var j = 0; j < categories.length; j++) {
        values.push(roundValue(range[0] + random() * (range[1] - range[0]), range));
      }
      note = '本地规则生成的示例数据';
    }

    return {
      chartType: type,
      title: deriveTitle(sentence, '未命名图表'),
      unit: unitFor(sentence),
      categories: categories,
      series: [{ name: seriesName(sentence), values: values }],
      note: note
    };
  }

  /* ---------- 3D 场景 ---------- */

  function parseClause(clause) {
    var parsed = { shape: null, color: null, motion: null, count: null };
    var i;
    for (i = 0; i < SHAPE_RULES.length; i++) {
      if (includesAny(clause, SHAPE_RULES[i].words)) {
        parsed.shape = SHAPE_RULES[i].shape;
        break;
      }
    }
    for (i = 0; i < COLOR_RULES.length; i++) {
      if (includesAny(clause, COLOR_RULES[i].words)) {
        parsed.color = COLOR_RULES[i].color;
        break;
      }
    }
    for (i = 0; i < MOTION_RULES.length; i++) {
      if (includesAny(clause, MOTION_RULES[i].words)) {
        parsed.motion = MOTION_RULES[i].motion;
        break;
      }
    }
    var countMatch = clause.match(/(\d+)\s*(个|颗|块|只|根|朵|片|座|条|面)/);
    if (countMatch) {
      parsed.count = Number(countMatch[1]);
    } else if (/一堆|很多|许多|一群|若干|好多|大量/.test(clause)) {
      parsed.count = 10;
    }
    return parsed;
  }

  function defaultSceneObjects(variant) {
    if (variant % 2 === 1) {
      return [
        { shape: 'cone', color: '#3ddc84', count: 1, size: 1.4, position: [0, 0, 0], spread: 0, motion: 'spin', speed: 0.8 },
        { shape: 'torus', color: '#ff7eb6', count: 5, size: 0.7, position: [0, 0, 0], spread: 3, motion: 'orbit', speed: 0.9 },
        { shape: 'sphere', color: '#ffd23f', count: 3, size: 0.5, position: [0, 1.8, 0], spread: 1.2, motion: 'float', speed: 0.7 }
      ];
    }
    return [
      { shape: 'cube', color: '#ffb020', count: 1, size: 1.4, position: [0, 0, 0], spread: 0, motion: 'spin', speed: 0.8 },
      { shape: 'sphere', color: '#3b82f6', count: 6, size: 0.5, position: [0, 0, 0], spread: 3, motion: 'orbit', speed: 0.9 },
      { shape: 'torus', color: '#ff2442', count: 1, size: 1.6, position: [0, 1.6, 0], spread: 0, motion: 'float', speed: 0.7 }
    ];
  }

  function buildScene(sentence, variant) {
    var clauses = sentence.split(/[，,。；;、]+|\s*(?:和|与|以及|还有|加上|加)\s*/);
    var objects = [];
    var random = makeRandom(hashText(sentence) + variant * 104729);
    var i;

    for (i = 0; i < clauses.length; i++) {
      var clause = clauses[i].trim();
      if (!clause) continue;
      var parsed = parseClause(clause);
      if (!parsed.shape && !parsed.color && !parsed.motion) continue;
      var count = parsed.count === null ? 1 : parsed.count;
      objects.push({
        shape: parsed.shape || 'cube',
        color: parsed.color || '#ff2442',
        count: count,
        size: parsed.shape ? 1 : 1.2,
        position: [0, 0, 0],
        spread: count > 1 ? 2.2 : 0,
        motion: parsed.motion || 'spin',
        speed: 0.8
      });
    }

    if (!objects.length) {
      objects = defaultSceneObjects(variant);
    } else if (variant > 0) {
      objects.forEach(function (object) {
        object.color = COLOR_RULES[Math.floor(random() * COLOR_RULES.length)].color;
        if (object.motion === 'spin') object.motion = 'float';
        else if (object.motion === 'float') object.motion = 'bounce';
        else if (object.motion === 'none') object.motion = 'spin';
      });
    }

    var total = objects.length;
    var hasOrbit = objects.some(function (object) {
      return object.motion === 'orbit';
    });
    var restCount = objects.filter(function (object) {
      return object.motion !== 'orbit';
    }).length;
    var restIndex = 0;
    objects.forEach(function (object, index) {
      if (object.motion === 'orbit') {
        object.position = [0, 0, 0];
        object.spread = Math.max(object.spread, 2.5);
        return;
      }
      if (hasOrbit) {
        // 有环绕物体时，其余物体放在环绕中心；多个时上下错开
        object.position = [0, (restIndex - (restCount - 1) / 2) * 2.2, 0];
        restIndex += 1;
        return;
      }
      if (total > 1) {
        object.position = [(index - (total - 1) / 2) * 3.2, 0, 0];
      }
    });

    return {
      title: deriveTitle(sentence, '未命名场景'),
      background: '#101826',
      objects: objects,
      camera: { distance: total > 3 ? 11 : 9, height: 2 },
      note: '本地规则生成的示例场景'
    };
  }

  function build(mode, sentence, variant) {
    var safeVariant = variant > 0 ? variant : 0;
    return mode === 'scene' ? buildScene(sentence, safeVariant) : buildChart(sentence, safeVariant);
  }

  SV.fallback = {
    build: build,
    detectChartType: detectChartType,
    extractPairs: extractPairs
  };
}(window));
