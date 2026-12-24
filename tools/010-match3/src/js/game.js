/* 果冻消消乐 · 棋盘逻辑（纯计算，不碰 DOM）。
   规则：8×8 棋盘、6 种果冻，横向或纵向三连及以上消除，消除后下落补位并连锁。 */
(function (global) {
  'use strict';

  var SIZE = 8;
  var TYPES = 6;

  function idx(x, y) { return y * SIZE + x; }

  function makeCell(type) {
    return { t: type, vx: 0, vy: 0, scale: 1, alpha: 1 };
  }

  function typeAt(cells, x, y) {
    var c = cells[idx(x, y)];
    return c ? c.t : -1;
  }

  function randType() { return Math.floor(Math.random() * TYPES); }

  /* 初始棋盘：不出现三连，且至少存在一步可消除 */
  function createBoard() {
    var cells = null;
    for (var attempt = 0; attempt < 40; attempt++) {
      cells = new Array(SIZE * SIZE);
      for (var y = 0; y < SIZE; y++) {
        for (var x = 0; x < SIZE; x++) {
          var type = randType();
          var guard = 0;
          while (guard < 24) {
            var badRow = x >= 2 && typeAt(cells, x - 1, y) === type && typeAt(cells, x - 2, y) === type;
            var badCol = y >= 2 && typeAt(cells, x, y - 1) === type && typeAt(cells, x, y - 2) === type;
            if (!badRow && !badCol) break;
            type = randType();
            guard++;
          }
          cells[idx(x, y)] = makeCell(type);
        }
      }
      if (!findMatches(cells).length && hasMove(cells)) return cells;
    }
    return cells;
  }

  /* 返回所有处于三连及以上的格子下标（去重） */
  function findMatches(cells) {
    var hit = {};
    var x, y, run, t;
    for (y = 0; y < SIZE; y++) {
      run = 1;
      for (x = 1; x < SIZE; x++) {
        t = typeAt(cells, x, y);
        if (t >= 0 && t === typeAt(cells, x - 1, y)) run++;
        else run = 1;
        if (run >= 3) {
          for (var k = 0; k < run; k++) hit[idx(x - k, y)] = 1;
        }
      }
    }
    for (x = 0; x < SIZE; x++) {
      run = 1;
      for (y = 1; y < SIZE; y++) {
        t = typeAt(cells, x, y);
        if (t >= 0 && t === typeAt(cells, x, y - 1)) run++;
        else run = 1;
        if (run >= 3) {
          for (var m = 0; m < run; m++) hit[idx(x, y - m)] = 1;
        }
      }
    }
    var out = [];
    for (var key in hit) {
      if (hit.hasOwnProperty(key)) out.push(Number(key));
    }
    return out;
  }

  function swapTypes(cells, a, b) {
    var ta = cells[a] ? cells[a].t : -1;
    var tb = cells[b] ? cells[b].t : -1;
    if (ta < 0 || tb < 0) return;
    cells[a].t = tb;
    cells[b].t = ta;
  }

  /* 是否存在可消除的一步 */
  function hasMove(cells) {
    var x, y;
    for (y = 0; y < SIZE; y++) {
      for (x = 0; x < SIZE; x++) {
        if (x + 1 < SIZE) {
          var a = idx(x, y);
          var b = idx(x + 1, y);
          swapTypes(cells, a, b);
          var hitRight = findMatches(cells).length > 0;
          swapTypes(cells, a, b);
          if (hitRight) return true;
        }
        if (y + 1 < SIZE) {
          var c = idx(x, y);
          var d = idx(x, y + 1);
          swapTypes(cells, c, d);
          var hitDown = findMatches(cells).length > 0;
          swapTypes(cells, c, d);
          if (hitDown) return true;
        }
      }
    }
    return false;
  }

  /* 洗牌：重排类型直到无现成三连且有解 */
  function shuffleBoard(cells) {
    for (var attempt = 0; attempt < 40; attempt++) {
      var pool = [];
      for (var i = 0; i < cells.length; i++) pool.push(randType());
      for (var j = 0; j < cells.length; j++) {
        if (cells[j]) cells[j].t = pool[j];
      }
      if (!findMatches(cells).length && hasMove(cells)) return true;
    }
    return false;
  }

  /* 消除后下落补位。返回 { falls: [{ cell, dist }] }，dist 为下落格数，用于动画 */
  function collapse(cells) {
    var falls = [];
    for (var x = 0; x < SIZE; x++) {
      var write = SIZE - 1;
      for (var y = SIZE - 1; y >= 0; y--) {
        var cell = cells[idx(x, y)];
        if (!cell) continue;
        if (write !== y) {
          cells[idx(x, write)] = cell;
          cells[idx(x, y)] = null;
          falls.push({ cell: cell, dist: write - y });
        }
        write--;
      }
      var need = write + 1;
      for (var r = need - 1; r >= 0; r--) {
        var fresh = makeCell(randType());
        fresh.vy = -need;
        cells[idx(x, r)] = fresh;
        falls.push({ cell: fresh, dist: need, spawn: true });
      }
    }
    return { falls: falls };
  }

  global.MatchGame = {
    SIZE: SIZE,
    TYPES: TYPES,
    idx: idx,
    makeCell: makeCell,
    createBoard: createBoard,
    findMatches: findMatches,
    hasMove: hasMove,
    swapTypes: swapTypes,
    shuffleBoard: shuffleBoard,
    collapse: collapse
  };
})(window);
