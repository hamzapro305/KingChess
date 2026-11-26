/* Puzzles page: a mate in 2 taken from the player's own game. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  var z = K.Game(30),
    zs = document.getElementById("pzSteps"),
    zf = document.getElementById("pzFb");
  var ZT = [
    "Qb8+ deflects the knight from d7.",
    "Nxb8 is forced.",
    "Rd8 is mate, protected by the bishop on g5.",
  ];
  z.on(function (p) {
    K.render(document.getElementById("pzBoard"), p);
    [].forEach.call(zs.children, function (d, i) {
      d.classList.toggle("done", i < p - 30);
    });
    zf.textContent = p > 30 ? ZT[p - 31] : "From your own game against valerian.r.";
  });
  document.getElementById("pzNext").addEventListener("click", function () {
    if (z.ply >= 33) z.set(30);
    else z.next();
  });
  document.getElementById("pzHint").addEventListener("click", function () {
    zf.textContent =
      "The black king has no escape squares. Look for a sacrifice that removes the defender of d8.";
  });
})();
