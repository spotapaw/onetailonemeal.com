/* One Tail live totals (2 Jan 2027): counts only, from the One Tail database through the public endpoint
   onetail-public-totals (no names or messages). Shared by vol-count.js and fund-progress.js: one request per page,
   and each caller falls back to its old file (/volunteers/count.json, /fund/progress.json) if this fails. */
(function () {
  var URL = "https://afszacrmvnlukcjclzmo.supabase.co/functions/v1/onetail-public-totals";
  var p = null;
  window.OTTotals = function () {
    if (!p) p = fetch(URL).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    return p;
  };
})();
