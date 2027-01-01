/* Fills [data-vol="signed_up"] and [data-vol="ready"] from /volunteers/count.json,
   which is made from the volunteer tracker (egypt-volunteers/map/areas.json).
   Keeps the numbers already in the page if the file can't be read. */
(function () {
  var els = document.querySelectorAll("[data-vol]");
  if (!els.length) return;
  fetch("/volunteers/count.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
    els.forEach(function (e) {
      var n = Number(d[e.getAttribute("data-vol")]);
      if (!(n > 0)) return;
      e.setAttribute("data-end", n); /* the hero count-up animates to this */
      setTimeout(function () { e.textContent = n.toLocaleString("en-AU"); }, 3000);
    });
  }).catch(function () {});
})();
