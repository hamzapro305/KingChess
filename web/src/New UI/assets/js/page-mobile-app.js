/* Mobile app page: the nine phone screens shown as devices. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  function setPieces(el, c) {
    el.style.setProperty("--pw", c[0]);
    el.style.setProperty("--pwl", c[1]);
    el.style.setProperty("--pb", c[2]);
    el.style.setProperty("--pbl", c[3]);
  }
  function mb(id, ply, opt) {
    var el = document.getElementById(id);
    if (el) K.render(el, ply, Object.assign({ coords: false }, opt || {}));
    return el;
  }
  mb("mb-signin", 8);
  mb("mb-resume", 23);
  mb("mb-daily", 30);
  mb("mb-game", 24);
  mb("mb-review", 31);
  mb("mb-puzzle", 30);
  var m3 = mb("mb-3d", 0);
  if (m3) setPieces(m3, ["#F8F1DC", "#7A5C1E", "#342761", "#120C2C"]);
  function evfill(id, ply) {
    var el = document.getElementById(id);
    if (!el) return;
    var v = K.EVAL[ply],
      n = typeof v === "number" ? v : 10;
    el.innerHTML = '<i style="height:' + Math.round(50 + 50 * Math.tanh(n / 4.5)) + '%"></i>';
  }
  evfill("mev-game", 24);
  evfill("mev-rev", 31);
  (function () {
    var T = {
      "mt-royal": {
        c: ["#F8F1DC", "#7A5C1E", "#342761", "#120C2C"],
        b: ["#EBF0FC", "#4771D6"],
        d: 1,
      },
      "mt-marble": {
        c: ["#FDFDFF", "#6A7183", "#434A62", "#12141D"],
        b: ["#DFE4EC", "#6E7C96"],
        d: 1,
      },
      "mt-classic": { c: ["#FFFFFF", "#141A3A", "#232A52", "#0B0F27"], b: ["#EBF0FC", "#4771D6"] },
      "mt-crimson": { c: ["#F2E4C8", "#6B4A1E", "#3A2B1C", "#120D07"], b: ["#E9D7B8", "#9A7853"] },
    };
    Object.keys(T).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var t = T[id],
        f = t.d ? "filter:url(#bevel3d);" : "";
      el.style.background = "linear-gradient(120deg," + t.b[1] + " 50%," + t.b[0] + " 50%)";
      el.innerHTML =
        '<svg class="pc" viewBox="0 0 40 40" style="' +
        f +
        "--pw:" +
        t.c[0] +
        ";--pwl:" +
        t.c[1] +
        '"><use href="#p-wn"/></svg>' +
        '<svg class="pc" viewBox="0 0 40 40" style="' +
        f +
        "--pb:" +
        t.c[2] +
        ";--pbl:" +
        t.c[3] +
        '"><use href="#p-bq"/></svg>';
    });
  })();
  (function () {
    var el = document.getElementById("m-chart");
    if (!el) return;
    var pts = [
        1790, 1802, 1786, 1814, 1828, 1811, 1840, 1852, 1838, 1866, 1879, 1861, 1888, 1896, 1875,
        1902,
      ],
      W = 330,
      H = 90,
      min = 1760,
      max = 1920;
    function x(i) {
      return (i / (pts.length - 1)) * W;
    }
    function y(v) {
      return H - 6 - ((v - min) / (max - min)) * (H - 18);
    }
    var d = pts
      .map(function (v, i) {
        return (i ? "L" : "M") + x(i).toFixed(1) + "," + y(v).toFixed(1);
      })
      .join(" ");
    el.innerHTML =
      '<defs><linearGradient id="mrg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(61,107,255,.6)"/><stop offset="1" stop-color="rgba(61,107,255,0)"/></linearGradient></defs>' +
      '<path d="' +
      d +
      " L" +
      W +
      "," +
      H +
      " L0," +
      H +
      ' Z" fill="url(#mrg)"/><path d="' +
      d +
      '" fill="none" stroke="#6E9BFF" stroke-width="2.2" vector-effect="non-scaling-stroke"/>' +
      '<circle cx="' +
      x(pts.length - 1) +
      '" cy="' +
      y(1902) +
      '" r="3.5" fill="#FF7A52"/>';
  })();

  /* ---- 3D board on the chess-sets phone -------------------------------- */
  var M3 = null;

  function ensureMobile3D() {
    if (M3 || !window.Chess3D) return;
    var host = document.getElementById("m3d");
    if (!host) return;
    M3 = Chess3D.create(host, { pitch: 0.58, dist: 13.6 });
    M3.build(K.POS[0]);
    M3.setColors({
      w: ["#F8F1DC"],
      b: ["#342761"],
      board: ["#EBF0FC", "#4771D6"],
      frame: ChessTheme.darken("#4771D6", 0.55),
      plinth: ChessTheme.darken("#4771D6", 0.3),
    });
  }

  Site.onFit.push(function () {
    ensureMobile3D();
    if (M3) M3.resize();
  });
})();
