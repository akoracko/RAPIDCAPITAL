// Keeps the private code from a lead's own Telegram link (?c=...) and passes it to our checkout, so a purchase can be matched to their chat.
(function () {
  var K = 'rp_c', ok = /^[a-z0-9]{12}$/, code = null;
  try {
    var u = new URL(location.href), c = u.searchParams.get('c');
    if (c && ok.test(c)) localStorage.setItem(K, c);
    if (c !== null) { u.searchParams.delete('c'); history.replaceState(null, '', u.pathname + u.search + u.hash); }
    code = localStorage.getItem(K);
  } catch (e) {}
  if (!code || !ok.test(code)) return;
  function tag(a) { try { var x = new URL(a.href); if (x.hostname === 'buy.stripe.com') { x.searchParams.set('client_reference_id', code); a.href = x.href; } } catch (e) {} }
  function all() { document.querySelectorAll('a[href*="buy.stripe.com"]').forEach(tag); }
  all(); document.addEventListener('DOMContentLoaded', all);
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="buy.stripe.com"]'); if (a) tag(a); }, true);
  // the management form: only the result (dfy or dwy) goes to our bot, none of their answers
  var f = location.pathname.indexOf('/management') === 0 && document.getElementById('f');
  if (f) f.addEventListener('submit', function () {
    try {
      var d = JSON.parse(localStorage.getItem('rp_dfy_form') || 'null'), r = localStorage.getItem('rp_route');
      if (d && Date.now() - d.t < 5000 && (r === 'dfy' || r === 'dwy')) navigator.sendBeacon('https://rp-greeter.louisyoung2828.workers.dev/form', JSON.stringify({ c: code, result: r }));
    } catch (e) {}
  });
})();
