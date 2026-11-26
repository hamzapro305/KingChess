/* Chess sets page: 2D and 3D preview, catalogue, membership plans. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  var PIECES = [
    { n: "Standard", t: "Free", c: ["#FFFFFF", "#141A3A", "#232A52", "#0B0F27"] },
    { n: "Viking", t: "Premium", c: ["#F2E4C8", "#6B4A1E", "#3A2B1C", "#120D07"] },
    { n: "Medieval", t: "Premium", c: ["#FFF1EC", "#7A1A12", "#C32A2A", "#3B0A08"] },
    { n: "Royal 3D", t: "Premium 3D", c: ["#F8F1DC", "#7A5C1E", "#342761", "#120C2C"] },
    { n: "Gothic", t: "Premium", c: ["#E9FBFF", "#0E6B7A", "#0E3A6B", "#03131F"] },
    { n: "Samurai", t: "Premium", c: ["#FFF8E7", "#5A4220", "#2E2A24", "#120F0A"] },
    { n: "Marble 3D", t: "Premium 3D", c: ["#FDFDFF", "#6A7183", "#434A62", "#12141D"] },
    { n: "Renaissance", t: "Premium", c: ["#EFFFF6", "#0D5B3A", "#134E37", "#03150D"] },
  ];
  var BOARDS = [
    { n: "Standard", t: "Free", l: "#E8EEFB", d: "#3E63C9" },
    { n: "Viking oak", t: "Premium", l: "#E9D7B8", d: "#9A7853" },
    { n: "Medieval stone", t: "Premium", l: "#DFE4EC", d: "#6E7C96" },
    { n: "Tournament", t: "Premium", l: "#EEEED2", d: "#769656" },
    { n: "Gothic", t: "Premium", l: "#9AA4C8", d: "#2B3266" },
    { n: "Crimson", t: "Premium", l: "#F6E4E2", d: "#B23A3A" },
    { n: "Ice", t: "Premium", l: "#EAF6FF", d: "#5C9BC4" },
    { n: "Renaissance", t: "Premium", l: "#D8FFF4", d: "#0E7B7A" },
  ];
  var setBoardEl = document.getElementById("setBoard"),
    wrap = document.getElementById("prevWrap"),
    cur = { p: 0, b: 0, dim: "2d" };
  function paint() {
    var p = PIECES[cur.p],
      b = BOARDS[cur.b];
    setBoardEl.style.setProperty("--pw", p.c[0]);
    setBoardEl.style.setProperty("--pwl", p.c[1]);
    setBoardEl.style.setProperty("--pb", p.c[2]);
    setBoardEl.style.setProperty("--pbl", p.c[3]);
    setBoardEl.style.setProperty("--sq-l", b.l);
    setBoardEl.style.setProperty("--sq-d", b.d);
    document.getElementById("setName").textContent = p.n + " set · " + b.n + " board";
    var box = document.querySelector("#s-sets .stagebox");
    box.classList.toggle("is3d", cur.dim === "3d");
    if (cur.dim === "3d") {
      ensure3D();
      if (D3) {
        D3.setColors(ChessTheme.theme3d(p, b));
        D3.resize();
      }
    }
  }
  function tile(o, i, kind, on) {
    var vis;
    if (kind === "p") {
      var f = o.t.indexOf("3D") > -1 ? "filter:url(#bevel3d);" : "";
      vis =
        '<div class="vis pcs" style="background:linear-gradient(120deg,' +
        BOARDS[cur.b].d +
        " 50%," +
        BOARDS[cur.b].l +
        ' 50%)"><svg class="pc" viewBox="0 0 40 40" style="' +
        f +
        "--pw:" +
        o.c[0] +
        ";--pwl:" +
        o.c[1] +
        '"><use href="#p-wn"/></svg><svg class="pc" viewBox="0 0 40 40" style="' +
        f +
        "--pb:" +
        o.c[2] +
        ";--pbl:" +
        o.c[3] +
        '"><use href="#p-bq"/></svg></div>';
    } else {
      var c = "";
      for (var k = 0; k < 12; k++)
        c += '<i style="background:' + ((Math.floor(k / 4) + (k % 4)) % 2 ? o.d : o.l) + '"></i>';
      vis = '<div class="vis">' + c + "</div>";
    }
    var free = o.t === "Free";
    var cls = free ? "r-free" : o.t.indexOf("3D") > -1 ? "r-3d" : "r-prem";
    var lock = free
      ? ""
      : '<span class="lockbadge"><svg viewBox="0 0 24 24"><use href="#i-lock"/></svg></span>';
    return (
      '<button class="tile' +
      (free ? "" : " islocked") +
      '" data-k="' +
      kind +
      '" data-i="' +
      i +
      '" aria-pressed="' +
      on +
      '">' +
      lock +
      vis +
      "<b>" +
      o.n +
      '</b><small class="' +
      cls +
      '">' +
      o.t +
      "</small></button>"
    );
  }
  function drawTiles() {
    document.getElementById("pieceGrid").innerHTML = PIECES.map(function (o, i) {
      return tile(o, i, "p", i === cur.p);
    }).join("");
    document.getElementById("boardGrid").innerHTML = BOARDS.map(function (o, i) {
      return tile(o, i, "b", i === cur.b);
    }).join("");
  }
  K.render(setBoardEl, 0, { coords: false });
  drawTiles();
  paint();
  document.querySelector(".sets").addEventListener("click", function (e) {
    var t = e.target.closest(".tile");
    if (!t) return;
    if (t.dataset.k === "p") {
      cur.p = +t.dataset.i;
      if (PIECES[cur.p].t.indexOf("3D") > -1) cur.dim = "3d";
    } else cur.b = +t.dataset.i;
    document.querySelectorAll("#dimSeg button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.dim === cur.dim);
    });
    drawTiles();
    paint();
    refit();
  });
  document.getElementById("dimSeg").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    cur.dim = b.dataset.dim;
    this.querySelectorAll("button").forEach(function (x) {
      x.setAttribute("aria-pressed", x === b);
    });
    paint();
    refit();
  });

  /* ---- 3D preview ---------------------------------------------------- */
  var D3 = null;

  function ensure3D() {
    if (D3 || !window.Chess3D) return;
    D3 = Chess3D.create(document.getElementById("set3d"), { pitch: 0.6, dist: 15.6 });
    D3.build(K.POS[0]);
    D3.setColors(ChessTheme.theme3d(PIECES[cur.p], BOARDS[cur.b]));
  }

  /* Keep the preview square inside whatever room the card has. */
  function refit() {
    if (D3) D3.resize();
    var stage = document.querySelector("#s-sets .stagebox");
    if (!stage) return;
    var w = stage.clientWidth - 40;
    var h = stage.clientHeight - 40;
    if (w <= 0 || h <= 0) return;
    stage.style.setProperty("--b3w", Math.max(170, Math.min(w, h, 360)) + "px");
    stage.style.setProperty("--b2w", Math.max(170, Math.min(w, h, 340)) + "px");
  }
  Site.onFit.push(refit);
})();
