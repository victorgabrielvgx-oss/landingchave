// CÓDIGOS DE RASTREAMENTO: o gestor de tráfego preenche aqui. Vazio = desligado.
// Os códigos carregam com a página e param se a pessoa recusar no aviso.
const TRACKERS = {
  metaPixel: '',        // só números
  googleAds: '',        // AW-...
  googleAnalytics: '',  // G-...
  tiktokPixel: ''
};

(() => {
  const KEY = 'chave-cookies';
  const VERSION = 1;
  const VALID_DAYS = 180;
  const uses = {
    medicao: Boolean(TRACKERS.googleAnalytics),
    publicidade: Boolean(TRACKERS.metaPixel || TRACKERS.googleAds || TRACKERS.tiktokPixel)
  };
  const active = uses.medicao || uses.publicidade;
  const openers = document.querySelectorAll('[data-cookies]');
  openers.forEach(button => { button.hidden = !active; });
  if (!active) return;

  let saved = null;
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data && data.version === VERSION && Date.now() - data.date < VALID_DAYS * 864e5) saved = data;
  } catch (error) { /* sem armazenamento, o aviso aparece de novo */ }

  // Sem escolha salva, o que estiver instalado começa ligado.
  const running = saved || { medicao: uses.medicao, publicidade: uses.publicidade };

  const loadScript = src => {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.append(script);
  };

  function loadGoogle(choice) {
    const ids = [choice.medicao && TRACKERS.googleAnalytics, choice.publicidade && TRACKERS.googleAds].filter(Boolean);
    if (!ids.length) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    // ad_personalization fica sempre negado: o Google não aceita remarketing em tema religioso.
    gtag('consent', 'default', {
      analytics_storage: choice.medicao ? 'granted' : 'denied',
      ad_storage: choice.publicidade ? 'granted' : 'denied',
      ad_user_data: choice.publicidade ? 'granted' : 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('set', 'allow_ad_personalization_signals', false);
    ids.forEach(id => gtag('config', id));
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ids[0]));
  }

  function loadMeta() {
    if (window.fbq) return;
    const fbq = window.fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
    window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    loadScript('https://connect.facebook.net/en_US/fbevents.js');
    // Sem coleta automática de botões e textos da página.
    fbq('set', 'autoConfig', false, TRACKERS.metaPixel);
    fbq('init', TRACKERS.metaPixel);
    fbq('track', 'PageView');
  }

  function loadTikTok() {
    const name = 'ttq';
    window.TiktokAnalyticsObject = name;
    const ttq = window[name] = window[name] || [];
    ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie'];
    ttq.setAndDefer = (target, method) => { target[method] = function () { target.push([method].concat(Array.prototype.slice.call(arguments, 0))); }; };
    ttq.methods.forEach(method => ttq.setAndDefer(ttq, method));
    const id = TRACKERS.tiktokPixel;
    const url = 'https://analytics.tiktok.com/i18n/pixel/events.js';
    ttq._i = { [id]: [] };
    ttq._i[id]._u = url;
    ttq._t = { [id]: Date.now() };
    ttq._o = { [id]: {} };
    loadScript(url + '?sdkid=' + encodeURIComponent(id) + '&lib=' + name);
    ttq.page();
  }

  function start(choice) {
    loadGoogle(choice);
    if (choice.publicidade && TRACKERS.metaPixel) loadMeta();
    if (choice.publicidade && TRACKERS.tiktokPixel) loadTikTok();
  }

  function clearCookies() {
    const parts = location.hostname.split('.');
    const domains = [''].concat(parts.map((_, i) => '; domain=.' + parts.slice(i).join('.')));
    document.cookie.split(';').map(item => item.split('=')[0].trim())
      .filter(name => /^(_ga|_gid|_gcl|_gac|_fbp|_fbc|_ttp|_tt_|ttcsid)/.test(name))
      .forEach(name => domains.forEach(domain => { document.cookie = name + '=; Max-Age=0; path=/' + domain; }));
  }

  const panel = document.createElement('section');
  panel.className = 'cookies';
  panel.hidden = true;
  panel.tabIndex = -1;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Preferências de cookies');
  const option = (id, title, text) => uses[id]
    ? `<label><input type="checkbox" name="${id}"><span><b>${title}</b> ${text}</span></label>` : '';
  panel.innerHTML = `
    <p><b>Usamos cookies</b> para medir as visitas e os anúncios. Eles já estão ligados, e você pode recusar quando quiser. <a href="cookies.html">Política de Cookies</a></p>
    <div class="cookies-opcoes" hidden>
      <label><input type="checkbox" checked disabled><span><b>Necessários</b> Guardam a sua escolha. Sempre ligados.</span></label>
      ${option('medicao', 'Medição', 'Mostram quantas pessoas visitam a página.')}
      ${option('publicidade', 'Publicidade', 'Medem os anúncios na Meta, no Google e no TikTok, quando ativos.')}
    </div>
    <div class="cookies-botoes">
      <button type="button" data-escolha="rejeitar">Recusar</button>
      <button type="button" data-escolha="personalizar">Personalizar</button>
      <button type="button" data-escolha="aceitar">Entendi</button>
    </div>`;
  document.body.append(panel);
  const options = panel.querySelector('.cookies-opcoes');
  const middle = panel.querySelector('[data-escolha="personalizar"]');

  function customize(open) {
    if (open) ['medicao', 'publicidade'].forEach(name => {
      const box = panel.querySelector(`[name="${name}"]`);
      if (box) box.checked = Boolean(running[name]);
    });
    options.hidden = !open;
    middle.textContent = open ? 'Salvar escolha' : 'Personalizar';
  }

  function decide(choice) {
    saved = { version: VERSION, date: Date.now(), medicao: choice.medicao, publicidade: choice.publicidade };
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (error) { /* vale só para esta visita */ }
    panel.hidden = true;
    if (saved.medicao === running.medicao && saved.publicidade === running.publicidade) return;
    // Mudou a escolha: apaga o que ficou neste site e recarrega.
    clearCookies();
    location.reload();
  }

  panel.addEventListener('click', event => {
    const action = event.target.dataset && event.target.dataset.escolha;
    if (action === 'rejeitar') decide({ medicao: false, publicidade: false });
    if (action === 'aceitar') decide({ medicao: uses.medicao, publicidade: uses.publicidade });
    if (action === 'personalizar') {
      if (options.hidden) { customize(true); return; }
      const checked = name => Boolean(panel.querySelector(`[name="${name}"]:checked`));
      decide({ medicao: checked('medicao'), publicidade: checked('publicidade') });
    }
  });

  openers.forEach(button => button.addEventListener('click', () => {
    customize(true);
    panel.hidden = false;
    panel.focus();
  }));

  start(running);
  if (!saved) panel.hidden = false;
})();
