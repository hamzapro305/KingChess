/* Sign-in page: live demo board and the sign-in panel. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  var land = K.Game(0),
    lb = document.getElementById("landBoard");
  land.on(function (p) {
    K.render(lb, p);
    document.getElementById("landMatch").textContent = Math.ceil(Math.max(p, 1) / 2);
  });
  land.play(1400, true);
})();
