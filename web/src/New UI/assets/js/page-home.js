/* Home page: game modes, time controls, ongoing games, daily puzzle. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  K.render(document.getElementById("resumeBoard"), 23, { coords: false });
  K.render(document.getElementById("dailyBoard"), 30, { coords: false });
  function seg(el, sel) {
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      el.querySelectorAll("button").forEach(function (x) {
        x.setAttribute(sel, x === b);
      });
    });
  }
  seg(document.getElementById("tc"), "aria-pressed");
  seg(document.getElementById("tc2"), "aria-pressed");
  seg(document.getElementById("sides"), "aria-pressed");
  seg(document.getElementById("variants"), "aria-checked");
  seg(document.getElementById("ranked"), "aria-pressed");
  document.querySelectorAll(".sw").forEach(function (s) {
    s.addEventListener("click", function () {
      s.setAttribute("aria-checked", s.getAttribute("aria-checked") !== "true");
    });
  });
})();
