// Remembers who a visitor is (the private code in their own Telegram link, or the Telegram username they type in our form) and passes it to our checkout,
// so a purchase can be matched to their chat.
(function () {
  var ok = /^[a-z0-9]{12}$/, name = /^[A-Za-z0-9_]{4,32}$/, code = null, tg = null;
  try {
    var u = new URL(location.href), c = u.searchParams.get('c');
    if (c && ok.test(c)) localStorage.setItem('rp_c', c);
    if (c !== null) { u.searchParams.delete('c'); history.replaceState(null, '', u.pathname + u.search + u.hash); }
    code = localStorage.getItem('rp_c'); tg = localStorage.getItem('rp_tg');
  } catch (e) {}
  if (!ok.test(code || '')) code = null; if (!name.test(tg || '')) tg = null;
  function tag(a) { try { var x = new URL(a.href); if (x.hostname === 'buy.stripe.com' && (code || tg)) { x.searchParams.set('client_reference_id', code || tg); a.href = x.href; } } catch (e) {} }
  function all() { document.querySelectorAll('a[href*="buy.stripe.com"]').forEach(tag); }
  all(); document.addEventListener('DOMContentLoaded', all);
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="buy.stripe.com"]'); if (a) tag(a); }, true);
  // the management form: only the result (dfy or dwy) and who it is go to our bot, none of their other answers
  var f = location.pathname.indexOf('/management') === 0 && document.getElementById('f');
  if (f) f.addEventListener('submit', function () {
    try {
      var d = JSON.parse(localStorage.getItem('rp_dfy_form') || 'null'), r = localStorage.getItem('rp_route');
      if (!d || Date.now() - d.t > 5000 || (r !== 'dfy' && r !== 'dwy')) return;
      var t = ((f.querySelector('[name=telegram]') || {}).value || '').trim().replace(/^(https?:\/\/)?(t\.me\/|@)/i, '');
      if (name.test(t)) { tg = t; localStorage.setItem('rp_tg', t); all(); }
      navigator.sendBeacon('https://rp-greeter.louisyoung2828.workers.dev/form', JSON.stringify({ c: code, tg: tg, result: r }));
    } catch (e) {}
  });
})();
