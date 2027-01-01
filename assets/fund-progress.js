/* Fills every [data-fund-progress] block from the One Tail database (assets/ot-totals.js: money_raised_aud,
   supporters, goal_aud), falling back to /fund/progress.json, which the 3-hourly Stripe job keeps current.
   The block stays hidden if neither can be read. */
(function () {
  var blocks = document.querySelectorAll("[data-fund-progress]");
  if (!blocks.length) return;
  var GOAL = 33333, ar = document.documentElement.lang === "ar";
  function fromFile() { return fetch("/fund/progress.json", { cache: "no-store" }).then(function (r) { return r.json(); }); }
  var src = window.OTTotals ? window.OTTotals().then(function (t) {
    if (!(Number(t.goal_aud) > 0)) throw new Error("empty");
    GOAL = Number(t.goal_aud);
    return { raised_aud: t.money_raised_aud, supporters: t.supporters };
  }).catch(fromFile) : fromFile();
  src.then(function (p) {
    var raised = Number(p.raised_aud) || 0, n = Number(p.supporters) || 0;
    var pct = Math.min(100, Math.round(raised / GOAL * 100));
    window.OTFund = { raised: raised, pct: pct };
    var amt = "A$" + raised.toLocaleString("en-AU");
    blocks.forEach(function (b) {
      var short = b.getAttribute("data-fund-progress") === "short";
      b.querySelector("[data-raised]").textContent = short
        ? (ar ? "تم جمع " + amt + " (" + pct + "%)" : amt + " raised (" + pct + "%)")
        : (ar ? "تم جمع " + amt + " من " + n + " داعمين حتى الآن (" + pct + "%)"
              : amt + " raised so far from " + n + " supporters (" + pct + "%)");
      b.querySelector("i").style.width = Math.max(pct, 2) + "%";
      b.hidden = false;
      if (short) b.style.display = "inline-flex";
    });
  }).catch(function () {});
})();
