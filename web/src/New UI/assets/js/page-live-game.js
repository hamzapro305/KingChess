/* A game in progress: opponent, stakes, clocks, move list. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  var g = K.Game(24);
  g.on(function (p) {
    K.render(document.getElementById("gameBoard"), p);
    K.bar(document.getElementById("gBar"), p);
  });
  K.list(document.getElementById("gameMoves"), g);
  document.querySelectorAll("[data-g]").forEach(function (b) {
    b.addEventListener("click", function () {
      g[b.dataset.g]();
    });
  });
  document.querySelectorAll('[role="tab"]').forEach(function (t) {
    t.addEventListener("click", function () {
      document.querySelectorAll('[role="tab"]').forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", on);
        var pane = document.getElementById(x.dataset.tab);
        pane.hidden = !on;
        pane.style.display = on ? "" : "none";
      });
    });
  });

  Site.onReady.push(function () {
    g.set(g.ply);
  });
})();
