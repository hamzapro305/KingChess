/* Site chrome shared by every page.
   - turns any [data-go="screen"] element into a link to that page
   - scales the interface so a page always fits the window without scrolling
   - sizes the chess boards to the space left over
   - lets a page register extra work for resize (onFit) and first paint (onReady) */
(function () {
  "use strict";

  /* Which file each screen name lives in. */
  var PAGES = {
    landing: "01-sign-in.html",
    lobby: "02-home.html",
    setup: "03-start-game.html",
    game: "04-live-game.html",
    review: "05-game-review.html",
    puzzles: "06-puzzles.html",
    tournaments: "07-tournaments.html",
    sets: "08-chess-sets.html",
    profile: "09-profile.html",
    admin: "10-admin.html",
    mobile: "11-mobile-app.html",
  };

  /* The interface is laid out on a fixed canvas and then scaled down to fit the
     window. HEIGHT_BUDGET is the tallest page measured in that canvas; raise it
     if a page ever starts clipping. */
  var HEIGHT_BUDGET = 1050;
  var WIDTH_BUDGET = 1240;
  var MIN_SCALE = 0.62;

  var Site = (window.KFCSite = { onFit: [], onReady: [] });

  function run(fn) {
    try {
      fn();
    } catch (err) {
      console.warn(err);
    }
  }

  /* Navigation: any element carrying data-go opens the matching page. */
  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-go]");
    if (!target) return;
    var href = PAGES[target.dataset.go];
    if (!href) return;
    event.preventDefault();
    location.href = href;
  });

  function uiScale() {
    var vw = document.documentElement.clientWidth;
    var vh = document.documentElement.clientHeight;
    var scale = 1;
    if (vw > 900) {
      scale = Math.min(1, vh / HEIGHT_BUDGET, vw / WIDTH_BUDGET);
      scale = Math.max(MIN_SCALE, scale);
    }
    document.documentElement.style.setProperty("--s", scale.toFixed(4));
  }

  /* Give each board the largest square that fits once the rows around it
     (player bars, controls, graph) have taken their height. */
  function fitBoards() {
    document.querySelectorAll(".screen.on .gboard").forEach(function (board) {
      var height = board.clientHeight;
      var width = board.clientWidth;
      var chrome = 0;
      [].forEach.call(board.children, function (child) {
        if (!child.classList.contains("stack")) chrome += child.offsetHeight + 10;
      });
      var evalBar = board.querySelector(".stack .evbar") ? 26 : 0;
      var size = Math.max(200, Math.min(width - evalBar, height - chrome - 10));
      board.style.setProperty("--bs", size + "px");
    });
  }

  function fit() {
    uiScale();
    fitBoards();
    Site.onFit.forEach(run);
  }
  Site.fit = fit;

  window.addEventListener("resize", fit);
  uiScale();
  setTimeout(function () {
    fit();
    Site.onReady.forEach(run);
  }, 80);
})();
