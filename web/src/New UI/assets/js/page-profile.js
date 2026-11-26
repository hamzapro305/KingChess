/* Profile page: ratings, badges, rating graph, recent games. */
(function () {
  "use strict";

  var K = window.KFC2;
  var Site = window.KFCSite;

  (function () {
    var pts = [
        1790, 1802, 1786, 1814, 1828, 1811, 1840, 1852, 1838, 1866, 1879, 1861, 1888, 1896, 1875,
        1902,
      ],
      W = 740,
      H = 150,
      min = 1760,
      max = 1920;
    function x(i) {
      return (i / (pts.length - 1)) * W;
    }
    function y(v) {
      return H - 8 - ((v - min) / (max - min)) * (H - 26);
    }
    var d = pts
      .map(function (v, i) {
        return (i ? "L" : "M") + x(i).toFixed(1) + "," + y(v).toFixed(1);
      })
      .join(" ");
    var area = d + " L" + W + "," + H + " L0," + H + " Z";
    document.getElementById("ratingChart").innerHTML =
      '<defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(61,107,255,.55)"/><stop offset="1" stop-color="rgba(61,107,255,0)"/></linearGradient></defs>' +
      '<path d="' +
      area +
      '" fill="url(#rg)"/><path d="' +
      d +
      '" fill="none" stroke="#6E9BFF" stroke-width="2.5" vector-effect="non-scaling-stroke"/>' +
      '<circle cx="' +
      x(pts.length - 1) +
      '" cy="' +
      y(1902) +
      '" r="4" fill="#FF7A52"/>';
  })();
})();
