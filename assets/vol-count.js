/* Fills [data-vol="signed_up"] and [data-vol="ready"] from the One Tail database (assets/ot-totals.js: volunteers_total,
   ready; volunteers = offered to help, any country, not people who asked us for help). Falls back to /volunteers/count.json (made from the volunteer tracker) if the database can't be read,
   and keeps the numbers already in the page if neither can. */
(function () {
  var els = document.querySelectorAll("[data-vol]");
  if (!els.length) return;
  function fill(d) {
    els.forEach(function (e) {
      var n = Number(d[e.getAttribute("data-vol")]);
      if (!(n > 0)) return;
      e.setAttribute("data-end", n); /* the hero count-up animates to this */
      setTimeout(function () { e.textContent = n.toLocaleString("en-AU"); }, 3000);
    });
  }
  function fallback() {
    fetch("/volunteers/count.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(fill).catch(function () {});
  }
  if (!window.OTTotals) return fallback();
  window.OTTotals().then(function (t) {
    if (!(Number(t.volunteers_total) > 0)) throw new Error("no volunteers_total yet");
    fill({ signed_up: t.volunteers_total, ready: t.ready });
  }).catch(fallback);
})();
