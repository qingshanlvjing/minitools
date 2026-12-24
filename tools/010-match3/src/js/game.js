/* 果冻消消乐 · 棋盘逻辑（纯计算，不碰 DOM；浏览器和 Node 都能跑）。
   棋盘 = { size, types, cells: [果冻], ice: [每格冰层数] }
   果冻 = { t: 种类, sp: 特殊类型, vx, vy, scale, alpha }（后四个只给动画用）
   规则：交换相邻两颗，横向或纵向三连及以上消除；四连生成条纹果冻（消整行或整列），
        五连及以上生成炸弹果冻（消周围 3×3）；冰块格不能被交换，被消除或被特效波及时碎一层。 */
(function (root) {
  'use strict';

  var SP_NONE = 0;
  var SP_ROW = 1;
  var SP_COL = 2;
  var SP_BOMB = 3;

  var rnd = Math.random;

  function setRandom(fn) { rnd = fn || Math.random; }

  function idx(size, x, y) { return y * size + x; }

  function makeCell(type) {
    return { t: type, sp: SP_NONE, vx: 0, vy: 0, scale: 1, alpha: 1 };
  }

  function randType(types) { return Math.floor(rnd() * types); }

  function typeAt(board, x, y) {
    if (x < 0 || y < 0 || x >= board.size || y >= board.size) return -1;
    var c = board.cells[y * board.size + x];
    return c ? c.t : -1;
  }

  /* ---------- 找出所有三连及以上的组合 ---------- */

  function collectRuns(board) {
    var size = board.size;
    var cells = board.cells;
    var runs = [];
    var x, y, run, t, i, last;
    for (y = 0; y < size; y++) {
      run = [];
      for (x = 0; x < size; x++) {
        t = typeAt(board, x, y);
        if (t >= 0 && run.length && cells[run[run.length - 1]].t === t) {
          run.push(y * size + x);
        } else {
          if (run.length >= 3) runs.push({ cells: run, type: cells[run[0]].t, dir: 'h' });
          run = t >= 0 ? [y * size + x] : [];
        }
      }
      if (run.length >= 3) runs.push({ cells: run, type: cells[run[0]].t, dir: 'h' });
    }
    for (x = 0; x < size; x++) {
      run = [];
      for (y = 0; y < size; y++) {
        t = typeAt(board, x, y);
        if (t >= 0 && run.length && cells[run[run.length - 1]].t === t) {
          run.push(y * size + x);
        } else {
          if (run.length >= 3) runs.push({ cells: run, type: cells[run[0]].t, dir: 'v' });
          run = t >= 0 ? [y * size + x] : [];
        }
      }
      if (run.length >= 3) runs.push({ cells: run, type: cells[run[0]].t, dir: 'v' });
    }
    /* 同一颜色、且共用格子的横竖连段合并成一组（L 形、T 形算一组） */
    var used = [];
    var groups = [];
    for (i = 0; i < runs.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      var map = {};
      var list = [];
      var dirs = {};
      for (last = 0; last < runs[i].cells.length; last++) {
        map[runs[i].cells[last]] = 1;
        list.push(runs[i].cells[last]);
      }
      dirs[runs[i].dir] = 1;
      var grown = true;
      while (grown) {
        grown = false;
        for (var j = i + 1; j < runs.length; j++) {
          if (used[j] || runs[j].type !== runs[i].type) continue;
          var share = false;
          for (var k = 0; k < runs[j].cells.length; k++) {
            if (map[runs[j].cells[k]]) { share = true; break; }
          }
          if (!share) continue;
          used[j] = true;
          grown = true;
          dirs[runs[j].dir] = 1;
          for (var m = 0; m < runs[j].cells.length; m++) {
            if (!map[runs[j].cells[m]]) {
              map[runs[j].cells[m]] = 1;
              list.push(runs[j].cells[m]);
            }
          }
        }
      }
      groups.push({
        type: runs[i].type,
        cells: list,
        len: list.length,
        dirs: dirs.h && dirs.v ? 'hv' : (dirs.h ? 'h' : 'v')
      });
    }
    return groups;
  }

  function matchedIdxs(groups) {
    var hit = {};
    var out = [];
    for (var i = 0; i < groups.length; i++) {
      for (var k = 0; k < groups[i].cells.length; k++) {
        var c = groups[i].cells[k];
        if (!hit[c]) {
          hit[c] = 1;
          out.push(c);
        }
      }
    }
    return out;
  }

  /* 以 (x,y) 为中心，数横向、纵向同色连成的长度 */
  function lineLen(board, x, y, dx, dy) {
    var t = typeAt(board, x, y);
    if (t < 0) return 0;
    var n = 1;
    var cx = x + dx;
    var cy = y + dy;
    while (typeAt(board, cx, cy) === t) { n++; cx += dx; cy += dy; }
    cx = x - dx;
    cy = y - dy;
    while (typeAt(board, cx, cy) === t) { n++; cx -= dx; cy -= dy; }
    return n;
  }

  function matchAt(board, x, y) {
    return lineLen(board, x, y, 1, 0) >= 3 || lineLen(board, x, y, 0, 1) >= 3;
  }

  /* ---------- 交换 ---------- */

  function canSwap(board, a, b) {
    var size = board.size;
    if (a < 0 || b < 0 || a >= size * size || b >= size * size) return false;
    var ax = a % size;
    var ay = (a - ax) / size;
    var bx = b % size;
    var by = (b - bx) / size;
    if (Math.abs(ax - bx) + Math.abs(ay - by) !== 1) return false;
    if (!board.cells[a] || !board.cells[b]) return false;
    if (board.ice[a] > 0 || board.ice[b] > 0) return false;
    return true;
  }

  function swapTypes(board, a, b) {
    var ca = board.cells[a];
    var cb = board.cells[b];
    board.cells[a] = cb;
    board.cells[b] = ca;
  }

  /* 交换后能消掉多少颗（临时交换再换回，不改动棋盘；同一颗被横竖同时命中会重复计一次，仅用于提示与自动试玩） */
  function swapMakesMatch(board, a, b) {
    if (!canSwap(board, a, b)) return 0;
    swapTypes(board, a, b);
    var size = board.size;
    var ax = a % size;
    var ay = (a - ax) / size;
    var bx = b % size;
    var by = (b - bx) / size;
    var hl = lineLen(board, ax, ay, 1, 0);
    var vl = lineLen(board, ax, ay, 0, 1);
    var hl2 = lineLen(board, bx, by, 1, 0);
    var vl2 = lineLen(board, bx, by, 0, 1);
    var total = (hl >= 3 ? hl : 0) + (vl >= 3 ? vl : 0) + (hl2 >= 3 ? hl2 : 0) + (vl2 >= 3 ? vl2 : 0);
    swapTypes(board, a, b);
    return total;
  }

  /* 是否还有可走的一步 */
  function hasMove(board) {
    var size = board.size;
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var i = y * size + x;
        if (x + 1 < size && swapMakesMatch(board, i, i + 1) > 0) return true;
        if (y + 1 < size && swapMakesMatch(board, i, i + size) > 0) return true;
      }
    }
    return false;
  }

  /* 收益最大的一步（提示与自动试玩用） */
  function findBestMove(board) {
    var size = board.size;
    var best = null;
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var i = y * size + x;
        var pairs = [];
        if (x + 1 < size) pairs.push(i + 1);
        if (y + 1 < size) pairs.push(i + size);
        for (var p = 0; p < pairs.length; p++) {
          var gain = swapMakesMatch(board, i, pairs[p]);
          if (gain > 0 && (!best || gain > best.gain)) {
            best = { a: i, b: pairs[p], gain: gain };
          }
        }
      }
    }
    return best;
  }

  /* ---------- 特殊果冻的生成 ---------- */

  function planSpecials(board, groups, swapA, swapB) {
    var out = [];
    for (var g = 0; g < groups.length; g++) {
      var group = groups[g];
      if (group.len < 4) continue;
      var sp = group.len >= 5 ? SP_BOMB : (group.dirs === 'v' ? SP_COL : SP_ROW);
      var pick = -1;
      var middle = group.cells[Math.floor(group.cells.length / 2)];
      var order = [swapA, swapB, middle];
      for (var o = 0; o < order.length; o++) {
        var cand = order[o];
        if (cand === undefined || cand === null || cand < 0) continue;
        if (group.cells.indexOf(cand) < 0) continue;
        if (board.ice[cand] > 0) continue;
        pick = cand;
        break;
      }
      if (pick < 0) {
        for (var c = 0; c < group.cells.length; c++) {
          if (board.ice[group.cells[c]] === 0) { pick = group.cells[c]; break; }
        }
      }
      if (pick >= 0) out.push({ idx: pick, sp: sp, type: group.type });
    }
    return out;
  }

  /* ---------- 消除范围（含特殊果冻连锁） ---------- */

  function blastCells(sp, x, y, size) {
    var out = [];
    var i;
    if (sp === SP_ROW) {
      for (i = 0; i < size; i++) out.push(y * size + i);
    } else if (sp === SP_COL) {
      for (i = 0; i < size; i++) out.push(i * size + x);
    } else if (sp === SP_BOMB) {
      for (var dy = -1; dy <= 1; dy++) {
        for (var dx = -1; dx <= 1; dx++) {
          var nx = x + dx;
          var ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
          out.push(ny * size + nx);
        }
      }
    }
    return out;
  }

  /* seeds: 起始要消除的格子；返回 { clear: {格子:1}, blasts: [{sp,x,y}] } */
  function computeClear(board, seeds) {
    var size = board.size;
    var clear = {};
    var blasts = [];
    var queue = seeds.slice();
    while (queue.length) {
      var i = queue.pop();
      if (clear[i]) continue;
      var cell = board.cells[i];
      if (!cell) continue;
      clear[i] = 1;
      if (!cell.sp) continue;
      var x = i % size;
      var y = (i - x) / size;
      blasts.push({ sp: cell.sp, x: x, y: y, type: cell.t });
      var list = blastCells(cell.sp, x, y, size);
      for (var k = 0; k < list.length; k++) {
        if (!clear[list[k]] && board.cells[list[k]]) queue.push(list[k]);
      }
    }
    return { clear: clear, blasts: blasts };
  }

  /* 这一轮会碎冰的格子：被消除的格子本身，加上它们的上下左右四邻 */
  function damageSet(size, clear) {
    var damage = {};
    for (var key in clear) {
      if (!clear.hasOwnProperty(key)) continue;
      var i = Number(key);
      var x = i % size;
      var y = (i - x) / size;
      damage[i] = 1;
      if (x > 0) damage[i - 1] = 1;
      if (x < size - 1) damage[i + 1] = 1;
      if (y > 0) damage[i - size] = 1;
      if (y < size - 1) damage[i + size] = 1;
    }
    return damage;
  }

  /* 执行消除：碎冰、统计、落空。creates 里的格子不清空，而是换成新的特殊果冻。
     冰块规则：自己被消除，或上下左右相邻格被消除，都会碎一层（每轮最多一层）。 */
  function applyClear(board, clear, creates) {
    var createMap = {};
    var c, i;
    if (creates) {
      for (c = 0; c < creates.length; c++) createMap[creates[c].idx] = creates[c];
    }
    var stats = { cleared: 0, iceBroken: 0, byType: {}, specials: [], iceHits: [] };
    for (var key in clear) {
      if (!clear.hasOwnProperty(key)) continue;
      i = Number(key);
      var cell = board.cells[i];
      if (!cell) continue;
      stats.cleared++;
      stats.byType[cell.t] = (stats.byType[cell.t] || 0) + 1;
      if (createMap[i]) {
        var fresh = makeCell(createMap[i].type);
        fresh.sp = createMap[i].sp;
        fresh.scale = 0.2;
        board.cells[i] = fresh;
        stats.specials.push({ idx: i, sp: createMap[i].sp, type: createMap[i].type });
      } else {
        board.cells[i] = null;
      }
    }
    var damage = damageSet(board.size, clear);
    for (var dkey in damage) {
      if (!damage.hasOwnProperty(dkey)) continue;
      var j = Number(dkey);
      if (board.ice[j] > 0) {
        board.ice[j]--;
        stats.iceBroken++;
        stats.iceHits.push(j);
      }
    }
    return stats;
  }

  /* ---------- 下落补位 ---------- */

  function collapse(board) {
    var size = board.size;
    var cells = board.cells;
    var falls = [];
    for (var x = 0; x < size; x++) {
      var write = size - 1;
      for (var y = size - 1; y >= 0; y--) {
        var cell = cells[y * size + x];
        if (!cell) continue;
        if (write !== y) {
          cells[write * size + x] = cell;
          cells[y * size + x] = null;
          falls.push({ cell: cell, dist: write - y });
        }
        write--;
      }
      var need = write + 1;
      for (var r = need - 1; r >= 0; r--) {
        var fresh = makeCell(randType(board.types));
        fresh.vy = -need;
        cells[r * size + x] = fresh;
        falls.push({ cell: fresh, dist: need, spawn: true });
      }
    }
    return { falls: falls };
  }

  /* ---------- 建盘 / 洗牌 ---------- */

  function fillWithoutMatches(board) {
    var size = board.size;
    var cells = board.cells;
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var type = randType(board.types);
        var guard = 0;
        while (guard < 40) {
          var badRow = x >= 2 && typeAt(board, x - 1, y) === type && typeAt(board, x - 2, y) === type;
          var badCol = y >= 2 && typeAt(board, x, y - 1) === type && typeAt(board, x, y - 2) === type;
          if (!badRow && !badCol) break;
          type = randType(board.types);
          guard++;
        }
        var i = y * size + x;
        if (cells[i]) cells[i].t = type;
        else cells[i] = makeCell(type);
      }
    }
  }

  function createBoard(size, types, iceHp) {
    var board = {
      size: size,
      types: types,
      cells: new Array(size * size),
      ice: new Array(size * size)
    };
    for (var i = 0; i < size * size; i++) {
      board.ice[i] = iceHp && iceHp[i] ? iceHp[i] : 0;
      board.cells[i] = makeCell(0);
    }
    for (var attempt = 0; attempt < 60; attempt++) {
      fillWithoutMatches(board);
      if (!collectRuns(board).length && hasMove(board)) break;
    }
    return board;
  }

  /* 重排现有果冻（保留冰块和特殊果冻），直到没有现成三连且有解 */
  function shuffle(board) {
    var size = board.size;
    var pool = [];
    var i;
    for (i = 0; i < size * size; i++) {
      if (board.cells[i]) pool.push(board.cells[i]);
    }
    for (var attempt = 0; attempt < 80; attempt++) {
      for (i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(rnd() * (i + 1));
        var tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      for (i = 0; i < size * size; i++) {
        if (board.cells[i]) board.cells[i] = pool[i];
      }
      if (!collectRuns(board).length && hasMove(board)) return true;
    }
    /* 实在排不出就重新随机种类 */
    fillWithoutMatches(board);
    return hasMove(board);
  }

  /* 复制一份棋盘（自动试玩与预判用） */
  function cloneBoard(board) {
    var cells = new Array(board.cells.length);
    for (var i = 0; i < board.cells.length; i++) {
      var c = board.cells[i];
      cells[i] = c ? { t: c.t, sp: c.sp, vx: 0, vy: 0, scale: 1, alpha: 1 } : null;
    }
    return { size: board.size, types: board.types, cells: cells, ice: board.ice.slice() };
  }

  var api = {
    SP_NONE: SP_NONE,
    SP_ROW: SP_ROW,
    SP_COL: SP_COL,
    SP_BOMB: SP_BOMB,
    setRandom: setRandom,
    idx: idx,
    makeCell: makeCell,
    typeAt: typeAt,
    collectRuns: collectRuns,
    matchedIdxs: matchedIdxs,
    canSwap: canSwap,
    swapTypes: swapTypes,
    swapMakesMatch: swapMakesMatch,
    hasMove: hasMove,
    findBestMove: findBestMove,
    planSpecials: planSpecials,
    computeClear: computeClear,
    damageSet: damageSet,
    applyClear: applyClear,
    collapse: collapse,
    createBoard: createBoard,
    shuffle: shuffle,
    cloneBoard: cloneBoard
  };

  root.MatchGame = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
