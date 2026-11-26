/* Cookie-плашка и подключение Яндекс Метрики после согласия.
   YM_ID: впишите номер счётчика, когда клиентка его пришлёт. Пока 0: счётчик не загружается. */
(function () {
  var YM_ID = 0;
  var KEY = 'punsh_cookie';
  var SELF = document.currentScript && document.currentScript.src;

  function loadMetrica() {
    if (!YM_ID || window.ym) return;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(YM_ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false });
    // цель «lead»: срабатывает, когда форма сообщает об успешной отправке
    var st = document.getElementById('form-status');
    if (st && window.MutationObserver) {
      new MutationObserver(function () {
        if (st.dataset.state === 'success') window.ym(YM_ID, 'reachGoal', 'lead');
      }).observe(st, { attributes: true, attributeFilter: ['data-state'] });
    }
  }

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === 'all') loadMetrica();
  if (choice) return;

  var css = document.createElement('style');
  css.textContent = '.cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:200;max-width:640px;margin:0 auto;background:#fbf7ee;color:#250e31;border:1px solid #32133d40;box-shadow:0 12px 40px #25102e33;padding:14px 18px;display:flex;gap:12px 16px;align-items:center;flex-wrap:wrap;font:400 13px/1.55 Punsh,Arial,sans-serif}.cookie p{flex:1 1 240px;margin:0}.cookie a{color:inherit;text-decoration:underline;text-underline-offset:3px}.cookie div{display:flex;gap:8px;flex-wrap:wrap}.cookie button{font:inherit;cursor:pointer;min-height:40px;padding:8px 18px;border-radius:40px;border:1px solid #250e31;background:transparent;color:#250e31}.cookie button[data-c=all]{background:#250e31;color:#fbf7ee}.cookie button:focus-visible{outline:2px solid #743794;outline-offset:3px}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.className = 'cookie';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Использование cookie');
  var policy = 'privacy.html#cookie';
  try { if (SELF) policy = new URL('privacy.html#cookie', SELF).href; } catch (e) {}
  bar.innerHTML = '<p>Мы используем cookie, чтобы сайт работал, и сервис статистики Яндекс Метрика, чтобы понимать, что улучшить. Подробнее в <a href="' + policy + '">политике конфиденциальности</a>.</p>' +
    '<div><button type="button" data-c="necessary">Только необходимые</button><button type="button" data-c="all">Принять</button></div>';
  document.body.appendChild(bar);
  bar.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button[data-c]') : null;
    if (!b) return;
    try { localStorage.setItem(KEY, b.getAttribute('data-c')); } catch (err) {}
    if (b.getAttribute('data-c') === 'all') loadMetrica();
    bar.parentNode.removeChild(bar);
  });
})();
