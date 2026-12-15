/* ═══════════════════════════════════════════════════════════════
   Homepage behaviour, shared by every language version
   (index.html and fr/index.html). The text lives in the HTML files;
   this file holds the price and the scripts.
   ═══════════════════════════════════════════════════════════════ */

// ── Small-group tour price, set in ONE place for both languages ──────
// Every element with data-price="full" shows "<s>€35</s> €28" (in French
// "<s>35 €</s> 28 €"), data-price="now" shows "€28". When the promotion
// ends, set was: null (and now: 35), then also update, in BOTH index.html
// and fr/index.html, the JSON-LD "price" and the kids price (€18) in the
// "Good to know" list and the FAQ.
const PRICE_SMALL_GROUP = { now: 28, was: 35 };

const PAGE_LANG = (document.documentElement.lang || 'en').slice(0, 2);

function formatPrice(n) {
  return PAGE_LANG === 'fr' ? n + ' €' : '€' + n;
}

document.addEventListener('DOMContentLoaded', function () {
  const p = PRICE_SMALL_GROUP;
  document.querySelectorAll('[data-price]').forEach(function (el) {
    el.innerHTML = (el.dataset.price === 'full' && p.was ? '<s>' + formatPrice(p.was) + '</s> ' : '') + formatPrice(p.now);
  });
});

// ── CTA click tracking: pushes a generic 'cta_click' event to GTM's
// dataLayer. Same event shape on every page; see analytics_plan.md.
function trackCta({ category, platform, label }) {
  const params = new URLSearchParams(window.location.search);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event:        'cta_click',
    cta_category: category,
    cta_platform: platform,
    cta_label:    label,
    guide:        params.get('guide') || 'unknown',
    tour_type:    params.get('type') || 'n/a',
    source:       sessionStorage.getItem('tour_source') || 'direct',
    poster_id:    sessionStorage.getItem('poster_id') || 'none',
    page_lang:    PAGE_LANG,
  });
}

// ── Printed QR attribution: posters (h01), flyers (f01), business
// cards (c01); see generate_qr_codes.py.
// ?ref=f01&utm_* → remembered for the session, then forwarded to every
// JustGuide booking link so the booking itself can be attributed to
// the printed item once JustGuide reads those params.
(function () {
  const SAFE = /^[a-z0-9_-]{1,30}$/i;
  let ref = null, utm = {};
  try {
    const p = new URLSearchParams(window.location.search);
    const r = p.get('ref');
    if (r && SAFE.test(r)) {
      sessionStorage.setItem('poster_id', r.toLowerCase());
      ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) {
        const v = p.get(k);
        if (v && SAFE.test(v)) sessionStorage.setItem(k, v);
      });
      sessionStorage.setItem('tour_source', sessionStorage.getItem('utm_medium') || 'print');
    }
    ref = sessionStorage.getItem('poster_id');
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) {
      utm[k] = sessionStorage.getItem(k);
    });
  } catch (e) {}
  if (!ref) return;
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href*="justguide.app"], a[data-href*="justguide.app"]').forEach(function (a) {
      ['href', 'data-href'].forEach(function (attr) {
        const v = a.getAttribute(attr);
        if (!v || v.indexOf('justguide.app') === -1) return;
        const u = new URL(v);
        u.searchParams.set('ref', ref);
        u.searchParams.set('utm_source', utm.utm_source || 'print');
        u.searchParams.set('utm_medium', utm.utm_medium || 'print');
        u.searchParams.set('utm_campaign', utm.utm_campaign || ref);
        a.setAttribute(attr, u.toString());
      });
    });
  });
})();

// ── Tour chooser (opened by the sticky "Book a tour" button) ──
function toggleModal() {
  const modal = document.getElementById('booking-section');
  modal.hidden = !modal.hidden;
}
document.addEventListener('keydown', function (e) {
  const modal = document.getElementById('booking-section');
  if (e.key === 'Escape' && modal && !modal.hidden) toggleModal();
});

function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      alert((PAGE_LANG === 'fr' ? 'Copié : ' : 'Copied to clipboard: ') + text);
    })
    .catch((err) => {
      console.error('Could not copy text: ', err);
    });
}

// ── On phone, reveal the sticky button only once the hero button has
// scrolled out of view, so it reads as the same button going sticky.
document.addEventListener('DOMContentLoaded', function () {
  const heroCta = document.getElementById('hero-cta');
  const stickyCta = document.querySelector('.sticky-cta');
  if (!heroCta || !stickyCta || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(function (entries) {
    stickyCta.classList.toggle('is-visible', !entries[0].isIntersecting);
  }, { threshold: 0 });
  io.observe(heroCta);
});
