/* ==========================================================================
   MÉTODO A CHAVE — scripts mínimos (sem dependências)
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     CONFIGURAÇÃO — preencha antes de publicar
     ------------------------------------------------------------------------ */
  var CONFIG = {
    // Link do checkout (Hotmart, Kiwify, Eduzz etc.).
    // Todos os botões de compra (data-checkout) usam este mesmo link.
    // Enquanto estiver vazio, os botões levam à seção de oferta (#oferta).
    checkoutUrl: '',

    // Link de incorporação (embed) da VSL. O vídeo só carrega quando o visitante clica.
    // Ative as legendas na própria plataforma de vídeo. Exemplos:
    //   YouTube: 'https://www.youtube-nocookie.com/embed/ID_DO_VIDEO?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=pt'
    //   Vimeo:   'https://player.vimeo.com/video/ID_DO_VIDEO?autoplay=1&texttrack=pt-BR'
    //   Panda:   'https://player-vz-XXXXXXXX.tv.pandavideo.com.br/embed/?v=ID_DO_VIDEO'
    vslEmbedUrl: '',

    // Repassa os parâmetros da URL (utm_source, utm_campaign, src, sck...) para o checkout.
    keepUrlParams: true
  };

  /* ---------- Botões de compra: mesma ação comercial em toda a página ---------- */
  if (CONFIG.checkoutUrl) {
    try {
      var url = new URL(CONFIG.checkoutUrl);
      if (CONFIG.keepUrlParams) {
        new URLSearchParams(window.location.search).forEach(function (value, key) {
          if (!url.searchParams.has(key)) url.searchParams.set(key, value);
        });
      }
      document.querySelectorAll('[data-checkout]').forEach(function (link) {
        link.href = url.toString();
      });
    } catch (e) {
      /* link inválido: os botões continuam levando à oferta */
    }
  }

  /* ---------- VSL: reprodução iniciada pelo visitante ---------- */
  var vsl = document.querySelector('[data-vsl]');
  if (vsl && CONFIG.vslEmbedUrl) {
    var poster = vsl.querySelector('.vsl__poster');
    poster.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = CONFIG.vslEmbedUrl;
      iframe.title = 'Conheça o Método A Chave';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      iframe.allowFullscreen = true;
      vsl.querySelector('.vsl__frame').replaceChildren(iframe);
      iframe.focus();
    }, { once: true });
  }

  /* ---------- Entrada suave das seções (uma única vez) ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- CTA fixo no celular: aparece depois da primeira dobra e some na oferta ---------- */
  var sticky = document.querySelector('[data-sticky]');
  var heroCta = document.querySelector('.hero .btn');
  if (sticky && heroCta) {
    var zones = document.querySelectorAll('#oferta, .closing, .footer');
    var ticking = false;
    var check = function () {
      ticking = false;
      var pastHero = heroCta.getBoundingClientRect().bottom < 0;
      var inZone = Array.prototype.some.call(zones, function (zone) {
        var r = zone.getBoundingClientRect();
        return r.top < window.innerHeight && r.bottom > 0;
      });
      sticky.classList.toggle('is-on', pastHero && !inZone);
    };
    var onScroll = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(check); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
  }

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
