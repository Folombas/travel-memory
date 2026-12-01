/* Ссылка на интерактивный лонгрид поездки. Подключается на trip.html. */
(function () {
  var MAP = { 'turkey-2017': 'trips/turkey-2017/index.html' };
  var id = new URLSearchParams(location.search).get('id');
  var href = MAP[id];
  if (!href) return;
  function mount() {
    if (document.querySelector('.longread-link')) return;
    var host = document.querySelector('main') || document.body;
    if (!host) return;
    var a = document.createElement('a');
    a.className = 'longread-link';
    a.href = href;
    a.textContent = '📖 Интерактивный лонгрид: перелёт, отель, приключения и дневник →';
    a.style.cssText = 'display:block;margin:0 0 24px;padding:16px 20px;border-radius:16px;text-decoration:none;color:#eaf6f6;font-weight:600;background:linear-gradient(120deg,rgba(20,184,166,.20),rgba(56,189,248,.12));border:1px solid rgba(94,234,212,.30);box-shadow:0 12px 32px rgba(0,0,0,.35)';
    host.prepend(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 0); });
  else setTimeout(mount, 0);
})();
