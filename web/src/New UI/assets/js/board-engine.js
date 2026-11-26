/* Chess board engine.
   Exposes window.KFC2 with: render(el, ply), bar(el, ply), graph(svg, game),
   list(el, game), Game(), coach(ply), tally(side) and the replayed demo game.
   Pure DOM + SVG, no dependencies. */

window.KFC2 = (function () {
  var START = [
    "rnbqkbnr",
    "pppppppp",
    "........",
    "........",
    "........",
    "........",
    "PPPPPPPP",
    "RNBQKBNR",
  ];
  var G = { k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F" };
  var UCI =
    "e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8".split(
      " ",
    );
  var SAN =
    "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#".split(
      " ",
    );
  var EVAL = [
    0.2,
    0.3,
    0.3,
    0.3,
    0.5,
    0.5,
    1.1,
    1.2,
    1.4,
    1.4,
    1.4,
    1.6,
    3.0,
    3.0,
    2.9,
    2.5,
    2.7,
    2.6,
    5.3,
    5.5,
    5.5,
    5.6,
    5.8,
    6.1,
    6.4,
    7.2,
    7.2,
    8.0,
    "M3",
    "M2",
    "M2",
    "M1",
    "M1",
    "1-0",
  ];
  var CLS = [
    null,
    "book",
    "book",
    "book",
    "book",
    "best",
    "inacc",
    "best",
    "good",
    "best",
    "best",
    "best",
    "mistake",
    "best",
    "best",
    "good",
    "good",
    "good",
    "blunder",
    "brilliant",
    "good",
    "best",
    "best",
    "great",
    "good",
    "brilliant",
    "best",
    "best",
    "mistake",
    "best",
    "best",
    "brilliant",
    "best",
    "best",
  ];
  var META = {
    brilliant: { l: "Brilliant", s: "!!" },
    great: { l: "Great move", s: "!" },
    best: { l: "Best move", s: "\u2605" },
    good: { l: "Good", s: "\u2713" },
    book: { l: "Book", s: "Bk" },
    inacc: { l: "Inaccuracy", s: "?!" },
    mistake: { l: "Mistake", s: "?" },
    blunder: { l: "Blunder", s: "??" },
  };
  var COACH = {
    0: {
      t: "Starting position",
      x: "Step through the game with the arrows, or tap any point on the graph. The coach explains the moments that decided the result.",
    },
    6: {
      t: "The pin costs Black the centre",
      x: "Bg4 pins the knight, but the bishop is about to be traded for it. That hands White the bishop pair and a free hand in the centre.",
      b: "3...exd4",
      th: "Piece activity",
    },
    12: {
      t: "Walking into a double attack",
      x: "Nf6 lets the white queen reach b3, where it hits b7 and f7 at the same time. Before developing, check whether two loose pawns sit on lines one piece can reach.",
      b: "6...Qf6",
      th: "Double attack",
    },
    18: {
      t: "Opening lines while behind",
      x: "b5 opens the queenside while Black's rooks and bishop are still at home. White is three moves ahead in development, so every open line helps White first.",
      b: "9...Na6",
      th: "Development lead",
    },
    19: {
      t: "A knight for the open files",
      x: "Nxb5 gives up a knight to rip open the b-file and the a4\u2013e8 diagonal. The sacrifice is sound because White's pieces are ready to use those lines immediately.",
      th: "Line opening",
    },
    23: {
      t: "Two jobs in one move",
      x: "Castling long tucks the king away and puts the rook on the d-file, straight onto the pinned knight on d7.",
      th: "Coordination",
    },
    25: {
      t: "Speed over material",
      x: "Rxd7 hands back the exchange to keep the attack running. Every black defender is tied to d7, so removing it matters more than the rook.",
      th: "Removing the defender",
    },
    28: {
      t: "Mate in three appears",
      x: "Qe6 breaks the pin but allows a forced finish. The longest defence was 14...Qb4, offering a queen trade.",
      b: "14...Qb4",
      th: "King safety",
    },
    31: {
      t: "The queen sacrifice",
      x: "Qb8+ forces the knight to take, which drags it off d7 and leaves d8 unguarded. A deflection sacrifice clears the square the rook needs.",
      th: "Deflection",
    },
    33: {
      t: "Checkmate",
      x: "The rook on d8 is protected by the bishop on g5, and the black king is boxed in by its own bishop and pawn. Save this pattern to your training set.",
      th: "Back-rank mate",
    },
  };
  var POS = [
    START.map(function (r) {
      return r.split("");
    }),
  ];
  function idx(s) {
    return { f: s.charCodeAt(0) - 97, r: 8 - parseInt(s[1], 10) };
  }
  UCI.forEach(function (m) {
    var b = POS[POS.length - 1].map(function (r) {
      return r.slice();
    });
    var a = idx(m.slice(0, 2)),
      c = idx(m.slice(2, 4));
    var p = b[a.r][a.f];
    b[a.r][a.f] = ".";
    b[c.r][c.f] = p;
    if (p.toLowerCase() === "k" && Math.abs(c.f - a.f) === 2) {
      if (c.f === 2) {
        b[a.r][3] = b[a.r][0];
        b[a.r][0] = ".";
      } else {
        b[a.r][5] = b[a.r][7];
        b[a.r][7] = ".";
      }
    }
    POS.push(b);
  });
  var LAST = UCI.length;
  function render(el, ply, o) {
    o = o || {};
    var b = POS[ply],
      lm = ply > 0 ? UCI[ply - 1] : "",
      from = lm.slice(0, 2),
      to = lm.slice(2, 4),
      chk = "",
      san = ply > 0 ? SAN[ply - 1] : "";
    if (/[+#]$/.test(san)) {
      var k = ply % 2 === 1 ? "k" : "K";
      for (var r = 0; r < 8; r++)
        for (var f = 0; f < 8; f++) if (b[r][f] === k) chk = String.fromCharCode(97 + f) + (8 - r);
    }
    var h = "";
    for (var i = 0; i < 8; i++)
      for (var j = 0; j < 8; j++) {
        var rr = o.flip ? 7 - i : i,
          ff = o.flip ? 7 - j : j,
          n = String.fromCharCode(97 + ff) + (8 - rr),
          c = "s " + ((rr + ff) % 2 === 0 ? "l" : "d");
        if (n === from || n === to) c += " hl";
        if (n === chk) c += " chk";
        var inner = "";
        if (j === 0) inner += '<i class="co r">' + (8 - rr) + "</i>";
        if (i === 7) inner += '<i class="co f">' + String.fromCharCode(97 + ff) + "</i>";
        var p = b[rr][ff];
        if (p !== ".") {
          var w = p === p.toUpperCase();
          inner +=
            '<svg class="pc"><use href="#p-' + (w ? "w" : "b") + p.toLowerCase() + '"/></svg>';
        }
        h += '<div class="' + c + '">' + inner + "</div>";
      }
    el.innerHTML = h;
    el.classList.add("kb");
    if (o.coords === false) el.classList.add("nocoord");
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", ply ? "Position after " + moveLabel(ply) : "Starting position");
  }
  function moveLabel(p) {
    if (!p) return "Start";
    var n = Math.ceil(p / 2);
    return n + (p % 2 ? ". " : "... ") + SAN[p - 1];
  }
  function num(v) {
    if (typeof v === "number") return v;
    return 10;
  }
  function txt(v) {
    if (typeof v === "number") return (v > 0 ? "+" : "") + v.toFixed(1);
    return v;
  }
  function pct(v) {
    var n = num(v);
    if (typeof v !== "number") return 100;
    return Math.round(50 + 50 * Math.tanh(n / 4.5));
  }
  function bar(el, ply) {
    var v = EVAL[ply],
      p = pct(v);
    var f = el.querySelector(".fill");
    if (!f) {
      el.innerHTML = '<div class="fill"></div><span class="txt"></span>';
      f = el.querySelector(".fill");
    }
    f.style.height = p + "%";
    var t = el.querySelector(".txt");
    t.textContent = txt(v).replace("+", "");
    t.style.bottom = p > 50 ? "4px" : "auto";
    t.style.top = p > 50 ? "auto" : "4px";
    t.style.color = p > 50 ? "var(--ev-b)" : "var(--ev-w)";
  }
  function graph(svg, game, o) {
    o = o || {};
    var W = 600,
      H = o.h || 140,
      m = H / 2 - 6;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("preserveAspectRatio", "none");
    function y(v) {
      var n = Math.max(-8, Math.min(8, num(v)));
      return H / 2 - (n / 8) * m;
    }
    function x(i) {
      return (i / LAST) * W;
    }
    var d = "M0," + H;
    EVAL.forEach(function (v, i) {
      d += " L" + x(i).toFixed(1) + "," + y(v).toFixed(1);
    });
    d += " L" + W + "," + H + " Z";
    var dots = "";
    CLS.forEach(function (c, i) {
      if (c === "brilliant" || c === "blunder" || c === "mistake" || c === "great")
        dots +=
          '<circle cx="' +
          x(i) +
          '" cy="' +
          y(EVAL[i]) +
          '" r="4.5" class="gd g-' +
          c +
          '" vector-effect="non-scaling-stroke"/>';
    });
    svg.innerHTML =
      '<rect width="' +
      W +
      '" height="' +
      H +
      '" class="g-bg"/><path d="' +
      d +
      '" class="g-w"/><line x1="0" x2="' +
      W +
      '" y1="' +
      H / 2 +
      '" y2="' +
      H / 2 +
      '" class="g-mid" vector-effect="non-scaling-stroke"/><line class="g-cur" y1="0" y2="' +
      H +
      '" vector-effect="non-scaling-stroke"/>' +
      dots;
    var cur = svg.querySelector(".g-cur");
    game.on(function (p) {
      cur.setAttribute("x1", x(p));
      cur.setAttribute("x2", x(p));
    });
    svg.style.cursor = "pointer";
    svg.addEventListener("click", function (e) {
      var r = svg.getBoundingClientRect();
      game.set(Math.round(((e.clientX - r.left) / r.width) * LAST));
    });
  }
  function Game(start) {
    var ply = start || 0,
      subs = [],
      timer = null;
    var api = {
      get ply() {
        return ply;
      },
      set: function (p) {
        ply = Math.max(0, Math.min(LAST, p));
        subs.forEach(function (f) {
          f(ply);
        });
      },
      next: function () {
        api.set(ply + 1);
      },
      prev: function () {
        api.set(ply - 1);
      },
      first: function () {
        api.set(0);
      },
      last: function () {
        api.set(LAST);
      },
      on: function (f) {
        subs.push(f);
        f(ply);
        return api;
      },
      play: function (ms, loop) {
        api.stop();
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          api.set(25);
          return;
        }
        timer = setInterval(function () {
          if (ply >= LAST) {
            if (loop) {
              api.set(0);
            } else {
              api.stop();
            }
          } else api.next();
        }, ms || 1100);
      },
      stop: function () {
        clearInterval(timer);
        timer = null;
      },
      get playing() {
        return !!timer;
      },
    };
    return api;
  }
  function list(el, game, o) {
    o = o || {};
    var h = "";
    for (var i = 0; i < LAST; i += 2) {
      h += '<li><span class="no">' + (i / 2 + 1) + ".</span>";
      for (var k = i; k < i + 2 && k < LAST; k++) {
        var c = CLS[k + 1];
        var tag =
          o.cls && c && c !== "best" && c !== "good" && c !== "book"
            ? '<b class="cl c-' + c + '">' + META[c].s + "</b>"
            : "";
        h +=
          '<button type="button" class="mv" data-ply="' +
          (k + 1) +
          '">' +
          SAN[k] +
          tag +
          "</button>";
      }
      if (i + 1 >= LAST) h += "<span></span>";
      h += "</li>";
    }
    el.innerHTML = h;
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ply]");
      if (b) game.set(+b.dataset.ply);
    });
    game.on(function (p) {
      el.querySelectorAll(".mv").forEach(function (b) {
        var on = +b.dataset.ply === p;
        b.classList.toggle("on", on);
        if (on && o.scroll !== false) {
          var pr = el;
          var top = b.offsetTop - pr.clientHeight / 2;
          if (pr.scrollHeight > pr.clientHeight) pr.scrollTop = top;
        }
      });
    });
  }
  function tally(side) {
    var out = {};
    Object.keys(META).forEach(function (k) {
      out[k] = 0;
    });
    for (var i = 1; i <= LAST; i++) {
      if ((i % 2 === 1) === (side === "w")) out[CLS[i]]++;
    }
    return out;
  }
  function coach(p) {
    if (COACH[p]) return COACH[p];
    var c = CLS[p];
    var m = META[c];
    var who = p % 2 ? "White" : "Black";
    var base = {
      book: "A standard opening move. Both sides are still following well-known theory.",
      best: "This is the engine's top choice. " + who + " keeps the position under control.",
      good: "A reasonable move that keeps the evaluation roughly where it was.",
      great: "The only move that keeps the advantage.",
      inacc: "Slightly imprecise. A cleaner option was available.",
      mistake: "This move gives away a real part of the advantage.",
      blunder: "This move changes the result of the game.",
      brilliant: "A strong sacrifice the engine confirms is winning.",
    };
    return { t: m.l + ": " + SAN[p - 1], x: base[c] };
  }
  return {
    render: render,
    bar: bar,
    graph: graph,
    Game: Game,
    list: list,
    tally: tally,
    coach: coach,
    META: META,
    CLS: CLS,
    SAN: SAN,
    EVAL: EVAL,
    LAST: LAST,
    txt: txt,
    moveLabel: moveLabel,
    POS: POS,
  };
})();
