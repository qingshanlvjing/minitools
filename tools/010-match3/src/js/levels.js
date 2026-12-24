/* 果冻消消乐 · 关卡数据：6 个章节共 60 关，难度逐关递增。
   每一行：[棋盘边长, 果冻种类, 步数, 目标(S 得分 / C 收集 / I 碎冰), 冰块图形, 图形参数, 冰层数,
            收集颜色, 收集数量, 一星分, 二星分, 三星分]
   数值由自动试玩校准：一星约为机器人平均分的一半，三星约等于机器人平均分。 */
(function (root) {
  'use strict';

  var TOTAL = 60;

  var CHAPTERS = [
    { id: 1, name: '莓果乐园', sub: '6×6 小棋盘 · 4 到 5 种果冻', from: 1, to: 10,
      bgTop: '#4a2a63', bgBottom: '#1f1233', accent: '#ff6fa5' },
    { id: 2, name: '柠檬海岸', sub: '7×7 棋盘 · 5 种果冻 · 收集与碎冰', from: 11, to: 20,
      bgTop: '#14506b', bgBottom: '#0b2634', accent: '#ffd166' },
    { id: 3, name: '薄荷森林', sub: '7×7 到 8×8 · 6 种果冻 · 厚冰登场', from: 21, to: 30,
      bgTop: '#1d5a4a', bgBottom: '#0c2a25', accent: '#4ed07a' },
    { id: 4, name: '星夜糖果', sub: '8×8 棋盘 · 双层冰块', from: 31, to: 40,
      bgTop: '#2c2f7a', bgBottom: '#14163c', accent: '#8f7bff' },
    { id: 5, name: '极光雪原', sub: '8×8 到 9×9 · 7 种果冻', from: 41, to: 50,
      bgTop: '#1c5f7d', bgBottom: '#0d2a3a', accent: '#6fd3ff' },
    { id: 6, name: '熔岩火山', sub: '9×9 大棋盘 · 终极挑战', from: 51, to: 60,
      bgTop: '#6b2a1f', bgBottom: '#2a100d', accent: '#ff7a45' }
  ];

  var TABLE = [
    [6, 4, 22, 'S', 'none', 0, 1, 0, 0, 2340, 3400, 4460],
    [6, 4, 22, 'S', 'none', 0, 1, 0, 0, 2310, 3370, 4420],
    [6, 4, 22, 'C', 'none', 0, 1, 2, 37, 1600, 2330, 3050],
    [6, 4, 22, 'S', 'none', 0, 1, 0, 0, 2320, 3370, 4430],
    [6, 4, 22, 'I', 'corners', 1, 1, 0, 0, 880, 1280, 1670],
    [6, 5, 22, 'S', 'none', 0, 1, 0, 0, 1040, 1510, 1980],
    [6, 5, 22, 'S', 'none', 0, 1, 0, 0, 1120, 1630, 2130],
    [6, 5, 22, 'S', 'none', 0, 1, 0, 0, 1020, 1480, 1940],
    [6, 5, 22, 'I', 'center', 3, 1, 0, 0, 730, 1070, 1400],
    [6, 5, 22, 'S', 'none', 0, 1, 0, 0, 1210, 1760, 2310],
    [7, 5, 24, 'S', 'none', 0, 1, 0, 0, 1490, 2170, 2840],
    [7, 5, 24, 'C', 'none', 0, 1, 4, 21, 1070, 1560, 2040],
    [7, 5, 24, 'I', 'center', 4, 1, 0, 0, 980, 1430, 1880],
    [7, 5, 24, 'S', 'none', 0, 1, 0, 0, 1630, 2370, 3120],
    [7, 5, 24, 'C', 'none', 0, 1, 0, 21, 1110, 1610, 2120],
    [7, 5, 24, 'I', 'diamond', 2, 1, 0, 0, 980, 1430, 1870],
    [7, 5, 24, 'S', 'none', 0, 1, 0, 0, 1650, 2410, 3160],
    [7, 5, 24, 'C', 'none', 0, 1, 1, 20, 1020, 1480, 1940],
    [7, 5, 24, 'I', 'ring', 2, 1, 0, 0, 810, 1170, 1540],
    [7, 5, 24, 'S', 'none', 0, 1, 0, 0, 1560, 2260, 2970],
    [7, 6, 24, 'S', 'none', 0, 1, 0, 0, 940, 1370, 1800],
    [7, 6, 24, 'I', 'rows', 3, 1, 0, 0, 840, 1220, 1600],
    [7, 6, 24, 'C', 'none', 0, 1, 2, 12, 740, 1080, 1420],
    [7, 6, 24, 'S', 'none', 0, 1, 0, 0, 970, 1410, 1860],
    [7, 6, 24, 'I', 'corners', 2, 1, 0, 0, 950, 1380, 1810],
    [8, 6, 26, 'C', 'none', 0, 1, 2, 14, 870, 1270, 1660],
    [8, 6, 26, 'S', 'none', 0, 1, 0, 0, 1150, 1680, 2200],
    [8, 6, 26, 'I', 'checker', 4, 2, 0, 0, 1060, 1550, 2030],
    [8, 6, 26, 'C', 'none', 0, 1, 3, 14, 890, 1300, 1710],
    [8, 6, 26, 'I', 'center', 4, 2, 0, 0, 1360, 1980, 2600],
    [8, 6, 26, 'I', 'ring', 2, 1, 0, 0, 950, 1380, 1810],
    [8, 6, 26, 'C', 'none', 0, 2, 4, 15, 850, 1230, 1620],
    [8, 6, 26, 'S', 'none', 0, 2, 0, 0, 1170, 1700, 2230],
    [8, 6, 26, 'I', 'cols', 3, 2, 0, 0, 1220, 1770, 2320],
    [8, 6, 26, 'C', 'none', 0, 2, 0, 14, 860, 1250, 1640],
    [8, 6, 26, 'S', 'none', 0, 2, 0, 0, 1240, 1810, 2380],
    [8, 6, 26, 'I', 'diamond', 3, 2, 0, 0, 1590, 2310, 3030],
    [8, 6, 26, 'C', 'none', 0, 2, 1, 14, 860, 1250, 1650],
    [8, 6, 26, 'S', 'none', 0, 2, 0, 0, 1290, 1870, 2460],
    [8, 6, 26, 'I', 'center', 4, 2, 0, 0, 1360, 1970, 2590],
    [8, 7, 26, 'I', 'ring', 1, 1, 0, 0, 1050, 1530, 2010],
    [8, 7, 26, 'S', 'none', 0, 2, 0, 0, 910, 1320, 1730],
    [8, 7, 26, 'C', 'none', 0, 2, 4, 10, 700, 1020, 1340],
    [8, 7, 26, 'I', 'corners', 2, 1, 0, 0, 950, 1390, 1820],
    [8, 7, 26, 'S', 'none', 0, 2, 0, 0, 880, 1270, 1670],
    [9, 7, 28, 'C', 'none', 0, 2, 6, 11, 800, 1170, 1530],
    [9, 7, 28, 'I', 'checker', 6, 1, 0, 0, 1070, 1550, 2030],
    [9, 7, 28, 'S', 'none', 0, 2, 0, 0, 1020, 1480, 1950],
    [9, 7, 28, 'C', 'none', 0, 2, 1, 12, 800, 1170, 1530],
    [9, 7, 30, 'I', 'center', 4, 1, 0, 0, 1050, 1530, 2010],
    [9, 7, 30, 'I', 'cols', 3, 1, 0, 0, 1240, 1800, 2360],
    [9, 7, 28, 'C', 'none', 0, 2, 1, 12, 810, 1180, 1550],
    [9, 7, 28, 'S', 'none', 0, 2, 0, 0, 1060, 1550, 2030],
    [9, 7, 28, 'I', 'diamond', 3, 1, 0, 0, 1200, 1740, 2280],
    [9, 7, 28, 'C', 'none', 0, 2, 0, 12, 820, 1190, 1560],
    [9, 7, 28, 'S', 'none', 0, 2, 0, 0, 1030, 1490, 1960],
    [9, 7, 28, 'I', 'center', 5, 1, 0, 0, 1180, 1720, 2260],
    [9, 7, 28, 'C', 'none', 0, 2, 4, 12, 830, 1210, 1590],
    [9, 7, 28, 'S', 'none', 0, 2, 0, 0, 1040, 1520, 1990],
    [9, 7, 28, 'I', 'ring', 2, 1, 0, 0, 1010, 1470, 1930]
  ];

  /* 冰块图形；最外圈不放冰（边缘格很难凑三连） */
  function iceCells(size, pattern, param) {
    var out = [];
    var x, y;
    var c = (size - 1) / 2;
    if (pattern === 'none' || !pattern) return out;
    if (pattern === 'ring') {
      var lo = param;
      var hi = size - 1 - param;
      for (y = lo; y <= hi; y++) {
        for (x = lo; x <= hi; x++) {
          if (x === lo || x === hi || y === lo || y === hi) out.push(y * size + x);
        }
      }
    } else if (pattern === 'center') {
      var s0 = Math.floor((size - param) / 2);
      for (y = s0; y < s0 + param; y++) {
        for (x = s0; x < s0 + param; x++) out.push(y * size + x);
      }
    } else if (pattern === 'corners') {
      var lo2 = 1;
      var hi2 = size - 2;
      for (y = lo2; y <= hi2; y++) {
        for (x = lo2; x <= hi2; x++) {
          var inX = x < lo2 + param || x > hi2 - param;
          var inY = y < lo2 + param || y > hi2 - param;
          if (inX && inY) out.push(y * size + x);
        }
      }
    } else if (pattern === 'diamond') {
      for (y = 0; y < size; y++) {
        for (x = 0; x < size; x++) {
          if (Math.abs(x - c) + Math.abs(y - c) <= param + 0.01) out.push(y * size + x);
        }
      }
    } else if (pattern === 'rows') {
      for (y = 1; y <= size - 2; y++) {
        if (y % param !== 1) continue;
        for (x = 1; x <= size - 2; x++) out.push(y * size + x);
      }
    } else if (pattern === 'cols') {
      for (x = 1; x <= size - 2; x++) {
        if (x % param !== 1) continue;
        for (y = 1; y <= size - 2; y++) out.push(y * size + x);
      }
    } else if (pattern === 'checker') {
      var b0 = Math.floor((size - param) / 2);
      for (y = b0; y < b0 + param; y++) {
        for (x = b0; x < b0 + param; x++) {
          if ((x + y) % 2 === 0) out.push(y * size + x);
        }
      }
    }
    var filtered = [];
    for (var i = 0; i < out.length; i++) {
      var ix = out[i] % size;
      var iy = (out[i] - ix) / size;
      if (ix === 0 || iy === 0 || ix === size - 1 || iy === size - 1) continue;
      filtered.push(out[i]);
    }
    return filtered;
  }

  function chapterOf(n) {
    for (var i = 0; i < CHAPTERS.length; i++) {
      if (n >= CHAPTERS[i].from && n <= CHAPTERS[i].to) return CHAPTERS[i];
    }
    return CHAPTERS[CHAPTERS.length - 1];
  }

  function get(n) {
    var row = TABLE[n - 1];
    if (!row) return null;
    var size = row[0];
    var ice = new Array(size * size);
    var list = iceCells(size, row[4], row[5]);
    var iceTotal = 0;
    for (var i = 0; i < size * size; i++) ice[i] = 0;
    for (var k = 0; k < list.length; k++) {
      ice[list[k]] = row[6];
      iceTotal++;
    }
    return {
      n: n,
      size: size,
      types: row[1],
      moves: row[2],
      goal: row[3],
      pattern: row[4],
      param: row[5],
      hp: row[6],
      color: row[7],
      count: row[8],
      stars: [row[9], row[10], row[11]],
      ice: ice,
      iceTotal: iceTotal,
      chapter: chapterOf(n)
    };
  }

  var api = {
    TOTAL: TOTAL,
    CHAPTERS: CHAPTERS,
    get: get,
    chapterOf: chapterOf,
    iceCells: iceCells
  };

  root.MatchLevels = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
