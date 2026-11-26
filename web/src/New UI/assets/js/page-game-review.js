/* Game review: accuracy, move quality, AI coach, momentum graph. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  var r = K.Game(31);
  r.on(function (p) {
    K.render(document.getElementById("revBoard"), p);
    K.bar(document.getElementById("rBar"), p);
    var c = K.CLS[p],
      co = K.coach(p);
    document.getElementById("revTag").innerHTML = c
      ? '<span class="cl c-' +
        c +
        '">' +
        K.META[c].s +
        "</span> " +
        K.META[c].l +
        ", " +
        K.moveLabel(p)
      : "Start";
    document.getElementById("revTitle").textContent = co.t;
    document.getElementById("revText").textContent = co.x;
    var t = "<span><em>Eval</em>" + K.txt(K.EVAL[p]) + "</span>";
    if (co.b) t += "<span><em>Better</em>" + co.b + "</span>";
    if (co.th) t += "<span><em>Theme</em>" + co.th + "</span>";
    document.getElementById("revTags").innerHTML = t;
  });
  K.list(document.getElementById("revMoves"), r, { cls: true });
  K.graph(document.getElementById("revGraph"), r, { h: 92 });
  document.querySelectorAll("[data-r]").forEach(function (b) {
    b.addEventListener("click", function () {
      r[b.dataset.r]();
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.target.matches("input,textarea")) return;
    if (e.key === "ArrowRight") r.next();
    if (e.key === "ArrowLeft") r.prev();
  });
  var tw = K.tally("w"),
    tb = K.tally("b"),
    q =
      '<div class="h"><span></span><span>Move quality</span><span>You</span><span>Opp</span></div>';
  ["brilliant", "great", "best", "good", "book", "inacc", "mistake", "blunder"].forEach(
    function (k) {
      q +=
        '<div><span class="cl c-' +
        k +
        '">' +
        K.META[k].s +
        "</span><span>" +
        K.META[k].l.replace(" move", "") +
        "</span><span>" +
        tw[k] +
        '</span><span style="color:var(--ink3)">' +
        tb[k] +
        "</span></div>";
    },
  );
  document.getElementById("qual").innerHTML = q;

  Site.onReady.push(function () {
    r.set(r.ply);
  });
})();
