/* ═══════════════════════════════════════════════════════════════
   Language switch (EN | FR) and first-visit banner.

   Each page lists its language versions in its <head>:
     <link rel="alternate" hreflang="en" href="https://timemachinetours.fr/…">
     <link rel="alternate" hreflang="fr" href="https://timemachinetours.fr/fr/…">
   (the same tags Google reads), and shows plain links in
   <nav class="lang-switch"> (a pill fixed at the top right, see lang.css). This script:
   - keeps the ?query and #anchor when switching, so ?type=…&guide=…
     on the recommendations page survives,
   - remembers the visitor's choice (localStorage "site_lang"),
   - on a first visit, when the browser's language has its own version of
     the page, shows a small banner offering it. No automatic redirect.
   Load it with <script src="…/assets/js/lang.js" defer></script>.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var KEY = 'site_lang';
  var page = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();

  // Banner text, written in the language it offers
  var BANNER = {
    fr: { text: 'Cette page existe en français.', go: 'Voir en français', close: 'Non merci, rester en anglais' },
    en: { text: 'This page is also available in English.', go: 'View in English', close: 'No thanks, stay in French' },
  };

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(lang) { try { localStorage.setItem(KEY, lang); } catch (e) {} }

  function track(event, data) {
    window.dataLayer = window.dataLayer || [];
    data.event = event;
    data.page_lang = page;
    window.dataLayer.push(data);
  }

  // This page in each language, from the hreflang tags
  var versions = {};
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (link) {
    var lang = link.getAttribute('hreflang').toLowerCase();
    if (lang !== 'x-default') versions[lang.slice(0, 2)] = link.getAttribute('href');
  });

  // Same page in another language on this site, keeping ?query and #anchor
  function urlFor(lang) {
    return new URL(versions[lang], location.href).pathname + location.search + location.hash;
  }

  function go(lang, via) {
    setChoice(lang);
    track('lang_switch', { lang_from: page, lang_to: lang, via: via });
    location.href = urlFor(lang);
  }

  // ── The EN | FR links ──
  document.querySelectorAll('.lang-switch a[hreflang]').forEach(function (a) {
    var lang = a.getAttribute('hreflang').slice(0, 2);
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (lang === page) { setChoice(lang); return; }
      if (versions[lang]) go(lang, 'switch');
      else location.href = a.href;
    });
  });

  // ── First visit: offer the browser's language ──
  var browser = ((navigator.languages && navigator.languages[0]) || navigator.language || '')
    .slice(0, 2).toLowerCase();
  var wanted = getChoice() || browser;
  if (wanted === page || !versions[wanted] || !BANNER[wanted]) return;

  var t = BANNER[wanted];
  var banner = document.createElement('div');
  banner.className = 'lang-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', t.text);
  banner.lang = wanted;
  banner.innerHTML =
    '<p class="lang-banner-text">' + t.text + '</p>' +
    '<a class="lang-banner-go" href="' + urlFor(wanted) + '" hreflang="' + wanted + '">' + t.go + '</a>' +
    '<button class="lang-banner-close" type="button" aria-label="' + t.close + '">×</button>';
  document.body.insertBefore(banner, document.body.firstChild);
  track('lang_banner', { action: 'shown', lang_to: wanted });

  // The fixed EN | FR pill would sit on top of the banner: hide it while
  // the banner is on screen, show it again once scrolled past or closed.
  var root = document.documentElement;
  var observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      root.classList.toggle('lang-banner-in-view', entries[0].isIntersecting);
    });
    observer.observe(banner);
  } else {
    root.classList.add('lang-banner-in-view');
  }

  banner.querySelector('.lang-banner-go').addEventListener('click', function (e) {
    e.preventDefault();
    go(wanted, 'banner');
  });
  banner.querySelector('.lang-banner-close').addEventListener('click', function () {
    setChoice(page);
    track('lang_banner', { action: 'dismiss', lang_to: wanted });
    if (observer) observer.disconnect();
    root.classList.remove('lang-banner-in-view');
    banner.remove();
  });
})();
