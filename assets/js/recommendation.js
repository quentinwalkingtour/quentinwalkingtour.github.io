/* ══════════════════════════════════════════════════════════════
   Recommendations page, shared by every language version:
     recommendation.html     (English)
     fr/recommandations.html (French)
   The page language comes from <html lang="…">. French texts sit next
   to the English ones: a key ending in _fr (title_fr, description_fr…)
   here and in data/*.json. When a _fr text is missing, the English one
   is shown, so a new place can be added in English first.
══════════════════════════════════════════════════════════════ */

const LANG = (document.documentElement.lang || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en';

/* obj[key + '_fr'] on the French page when it exists, else obj[key] */
function tr(obj, key) {
  if (!obj) return '';
  if (LANG === 'fr' && obj[key + '_fr'] != null) return obj[key + '_fr'];
  return obj[key];
}

/* Data paths are written from the site root ("assets/…"): make them
   absolute so they also work from /fr/ */
function abs(path) {
  return /^(https?:)?\/\//.test(path) || path.startsWith('/') ? path : '/' + path;
}

/* Interface texts built by this script */
const UI = {
  en: {
    perPerson: 'per person', readGuide: '📖 Read our guide', book: 'Book',
    unavailable: '😔 Sorry, not available yet', maps: 'Maps →', fullGuide: '📖 Full guide',
    mapHint: 'Tap any pin to open in Google Maps', map: '🗺️ Map', list: '📋 List',
    viewMode: 'View mode', mapTitle: (t) => `${t} map`, copied: 'Copied!',
    guideAlt: (name) => `${name}, Paris walking tour guide`,
  },
  fr: {
    perPerson: 'par personne', readGuide: '📖 Lire notre guide (en anglais)', book: 'Réserver',
    unavailable: '😔 Désolé, pas encore disponible', maps: 'Maps →', fullGuide: '📖 Guide complet (en anglais)',
    mapHint: 'Touchez un repère pour l\u2019ouvrir dans Google Maps', map: '🗺️ Carte', list: '📋 Liste',
    viewMode: 'Affichage', mapTitle: (t) => `Carte : ${t}`, copied: 'Copié\u00a0!',
    guideAlt: (name) => `${name}, guide à Paris`,
  },
}[LANG];

/* ══════════════════════════════════════════════════════════════
   URL PARAMETERS
══════════════════════════════════════════════════════════════ */

const URL_PARAMS  = new URLSearchParams(window.location.search);
const TOUR_TYPE   = URL_PARAMS.get('type') || ''; // 'freetour' | 'prepaid' | 'hybrid' | 'foodtour' — see TOUR_TYPES
const GUIDE       = URL_PARAMS.get('guide') || '';          // 'quentin' | 'christina' | 'thomas' | 'scott'
const POST_TOUR   = URL_PARAMS.has('type');                 // true only when coming from a tour QR code

/* ══════════════════════════════════════════════════════════════
   CTA CLICK TRACKING — pushes a generic 'cta_click' event to
   GTM's dataLayer. Same event shape is reused on every page;
   see analytics_plan.md for the full taxonomy.
══════════════════════════════════════════════════════════════ */
function trackCta({ category, platform, label }) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event:        'cta_click',
    cta_category: category,
    cta_platform: platform,
    cta_label:    label,
    guide:        GUIDE || 'unknown',
    tour_type:    TOUR_TYPE || 'n/a',
    source:       sessionStorage.getItem('tour_source') || 'direct',
    page_lang:    LANG,
  });
}

/* Post-tour mode: show review + activities, hide site nav */
if (POST_TOUR) {
  document.querySelector('.rec-nav').style.display = 'none';
} else {
  document.getElementById('section-review').hidden     = true;
  document.getElementById('thank-you-message').hidden  = true;
  document.getElementById('section-activities').hidden = true;
}

/* ══════════════════════════════════════════════════════════════
   STATIC RECOMMENDATION DATA
   (places / tips / activities come from JSON files)
══════════════════════════════════════════════════════════════ */

/*
 * UNIFIED_CATEGORIES — drives the single merged accordion.
 * Each entry has a `content` array of blocks, rendered top-to-bottom:
 *   { type: 'static', items: [...], items_fr: [...] } — plain bullet-point list
 *   { type: 'places', key: 'restaurants' }  — map + place cards from places.json
 *   { type: 'tips',   key: 'museums' }      — condensed CTA rows from tips.json
 *
 * To ADD content: edit the relevant JSON file (places.json / tips.json)
 * or add a string to a 'static' items array below.
 */
const UNIFIED_CATEGORIES = [
  {
    id: 'restaurants', emoji: '🍽️', title: 'Restaurants', title_fr: 'Restaurants',
    content: [
      { type: 'places', key: 'restaurants' },
    ]
  },
  {
    id: 'tours', emoji: '🎉', title: 'Tours & Activity', title_fr: 'Visites et activités',
    content: [
      { type: 'tips', key: 'tours' },
    ]
  },
  {
    id: 'museums', emoji: '🏛️', title: 'Museums & Visits', title_fr: 'Musées et monuments',
    content: [
      { type: 'tips', key: 'museums' },
    ]
  },
  {
    id: 'bars', emoji: '🍸', title: 'Bars & Nightlife', title_fr: 'Bars et sorties',
    content: [
      { type: 'places', key: 'bars' },

    ]
  },
  {
    id: 'cafes', emoji: '☕', title: 'Cafés & Chocolate', title_fr: 'Cafés et chocolat',
    content: [
      { type: 'places', key: 'cafes' },
    ]
  },
  {
    id: 'souvenirs', emoji: '🎁', title: 'Souvenirs & Gifts', title_fr: 'Souvenirs et cadeaux',
    content: [
      { type: 'places', key: 'souvenirs' },
    ]
  },
  {
    id: 'parks', emoji: '☀️', title: 'Where to Enjoy the Sun', title_fr: 'Où profiter du soleil',
    content: [
      { type: 'static', items: [
        'End of the tour : Place des Vosges / Garden of the Carnavalet Museum',
        'Parks :Jardin des Plantes / <b>Luxembourg Garden ⭐</b> / Tuileries Garden / Parc des Buttes-Chaumont',
        'Père Lachaise Cemetery : many famous graves and stories, great place for a tour!',
        'Bois de Vincennes : rent a boat on <b>Lac Daumesnil ⭐</b> and visit the <b>Chateau de Vincennes!</b>',
      ], items_fr: [
        'Fin de la visite : place des Vosges / jardin du musée Carnavalet',
        'Parcs : Jardin des Plantes / <b>jardin du Luxembourg ⭐</b> / jardin des Tuileries / parc des Buttes-Chaumont',
        'Cimetière du Père-Lachaise : plein de tombes célèbres et d\'histoires, parfait pour une visite !',
        'Bois de Vincennes : louez une barque sur le <b>lac Daumesnil ⭐</b> et visitez le <b>château de Vincennes</b> !',
      ]},
    ]
  },
  {
    id: 'day-trips', emoji: '🚂', title: 'Day Trips', title_fr: 'Excursions à la journée',
    content: [
      { type: 'tips', key: 'day-trips' },
    ]
  },

  {
    id: 'transfers', emoji: '🚇', title: 'Transfer & Métro Help', title_fr: 'Transports et métro',
    content: [
      { type: 'tips', key: 'transfers' },
    ]
  },
];

/* ══════════════════════════════════════════════════════════════
   REVIEW LINKS — fill in your URLs here
══════════════════════════════════════════════════════════════ */

const REVIEW_URLS = {
  guruwalk:      'https://www.guruwalk.com/en/walks/59922/reviews/new',
  google:        'https://g.page/r/CbXKLOzFaHEXEAE/review',
  freetour:      'https://www.freetour.com/paris/paris-time-machine-free-tour-a-locals-perspective',
  // GetYourGuide activity 875834 = the small-group walking tour (12 people max)
  getyourguide:  'https://www.getyourguide.com/scan-review-qr?activity_id=875834&utm_medium=offline&utm_source=supplier_review_link&utm_campaign=supplier_review_qrcode&utm_content=875834',
  viator:        'https://www.tripadvisor.com/UserReviewEdit-g187147-d28211242-Paris_Time_Machine_A_local_perspective_English_Walking_Tour-Paris_Ile_de_France.html',
  tripadvisorFood: 'https://www.tripadvisor.com/UserReviewEdit-g187147-d32876559-Iconic_Eiffel_Tower_Food_Tour_Oysters_Cheese_Wine_More-Paris_Ile_de_France.html',
};

/* French page: same review pages on Tripadvisor's French site.
   (GuruWalk has no French review page, the English one is kept.) */
if (LANG === 'fr') {
  REVIEW_URLS.viator          = REVIEW_URLS.viator.replace('www.tripadvisor.com', 'www.tripadvisor.fr');
  REVIEW_URLS.tripadvisorFood = REVIEW_URLS.tripadvisorFood.replace('www.tripadvisor.com', 'www.tripadvisor.fr');
}

/* How each review platform's button looks */
const REVIEW_PLATFORMS = {
  getyourguide: { label: 'Review on GetYourGuide', label_fr: 'Laisser un avis sur GetYourGuide', icon: 'getyourguide.png', style: 'primary-gyg-dark' },
  guruwalk:     { label: 'Review on GuruWalk',     label_fr: 'Laisser un avis sur GuruWalk',     icon: 'guruwalk.png',     style: 'primary-gyg' },
  tripadvisor:  { label: 'Review on Tripadvisor',  label_fr: 'Laisser un avis sur Tripadvisor',  icon: 'tripadvisor.png',  style: 'viator' },
  google:       { label: 'Leave a Google Review',  label_fr: 'Laisser un avis Google',           icon: 'google.png',       style: 'google' },
};

/* ══════════════════════════════════════════════════════════════
   TOUR TYPES — one entry per ?type= value used in the tour QR codes.
     reviews: buttons shown top-to-bottom (`note` / `note_fr` = small line under the label)
     orText:  line under the buttons
     upsell:  show the "Want to explore more with us?" activities card
   A missing or unknown ?type= falls back to 'hybrid'.
══════════════════════════════════════════════════════════════ */

const TOUR_TYPES = {
  prepaid: {
    reviews: [
      { platform: 'getyourguide', url: REVIEW_URLS.getyourguide },
      { platform: 'tripadvisor',  url: REVIEW_URLS.viator },
      { platform: 'google',       url: REVIEW_URLS.google, note: 'No matter where you booked from!', note_fr: 'Peu importe où vous avez réservé !' },
    ],
    orText: 'Or any other platform you prefer!',
    orText_fr: 'Ou sur la plateforme de votre choix !',
    upsell: true,
  },
  freetour: {
    reviews: [
      { platform: 'guruwalk',    url: REVIEW_URLS.guruwalk, note: 'If you booked through it!', note_fr: 'Si vous avez réservé sur GuruWalk !' },
      { platform: 'tripadvisor', url: REVIEW_URLS.viator },
      { platform: 'google',      url: REVIEW_URLS.google },
    ],
    orText: 'Or <strong>any other platform</strong> you prefer!',
    orText_fr: 'Ou sur <strong>la plateforme de votre choix</strong> !',
    upsell: true,
  },
  hybrid: {
    reviews: [
      { platform: 'tripadvisor', url: REVIEW_URLS.viator },
      { platform: 'guruwalk',    url: REVIEW_URLS.guruwalk },
      { platform: 'google',      url: REVIEW_URLS.google, note: 'No matter where you booked from!', note_fr: 'Peu importe où vous avez réservé !' },
    ],
    orText: 'Or any other platform you prefer!',
    orText_fr: 'Ou sur la plateforme de votre choix !',
    upsell: true,
  },
  foodtour: {
    reviews: [
      { platform: 'getyourguide', url: REVIEW_URLS.getyourguide },
      { platform: 'tripadvisor',  url: REVIEW_URLS.tripadvisorFood },
    ],
    orText: 'Or any other platform you prefer!',
    orText_fr: 'Ou sur la plateforme de votre choix !',
    upsell: false,
  },
};

const TOUR = TOUR_TYPES[TOUR_TYPE] || TOUR_TYPES.hybrid;

if (!TOUR.upsell) document.getElementById('section-activities').hidden = true;

/* ══════════════════════════════════════════════════════════════
   GUIDE PHOTOS
══════════════════════════════════════════════════════════════ */

const GUIDE_PHOTOS = {
  quentin:   '/assets/images/guides/quentin.png',
  christina: '/assets/images/guides/christina.jpg',
  thomas:    '/assets/images/guides/thomas.png',
  scott:    '/assets/images/guides/scott.png',
};

const GUIDE_NAMES = {
  quentin:   'Quentin',
  christina: 'Christina',
  thomas:    'Thomas',
  scott:    'scott',
};

/* ══════════════════════════════════════════════════════════════
   INIT — guide photo + review buttons (no fetch needed)
══════════════════════════════════════════════════════════════ */

(function initHeader() {
  const avatar = document.getElementById('guide-avatar');
  const guideName = GUIDE_NAMES[GUIDE] || null;
  const photoSrc  = GUIDE_PHOTOS[GUIDE];

  if (photoSrc) {
    avatar.src = photoSrc;
    avatar.alt = UI.guideAlt(guideName);
    avatar.onerror = () => {
      avatar.src = '/assets/images/Logo_Noir_wb.png';
      avatar.alt = 'Paris Time Machine';
    };
  }
})();

(function initReviewButtons() {
  const container = document.getElementById('review-buttons');

  container.innerHTML = TOUR.reviews.map((review) => {
    const { platform, url } = review;
    const note = tr(review, 'note');
    const p = REVIEW_PLATFORMS[platform];
    return `
      <a class="review-btn review-btn--${p.style}"
        href="${url}" target="_blank" rel="noopener" data-platform="${platform}">
        <img src="/assets/images/icons/${p.icon}" class="btn-logo" alt="">
        <span class="btn-text">
          <span>${tr(p, 'label')}</span>
          ${note ? `<span class="review-btn-label">${note}</span>` : ''}
        </span>
      </a>`;
  }).join('');
  document.getElementById('review-or').innerHTML = tr(TOUR, 'orText');

  /* Review click tracking */
  container.querySelectorAll('.review-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const platform = btn.dataset.platform;
      trackCta({ category: 'review', platform, label: REVIEW_PLATFORMS[platform].label });
    });
  });
})();

/* ══════════════════════════════════════════════════════════════
   DATA LOADING — fetch all JSON in parallel
══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  Promise.all([
    fetch('/data/activities.json').then(r => r.json()),
    fetch('/data/places.json').then(r => r.json()),
    fetch('/data/tips.json').then(r => r.json()),
  ]).then(([activities, placesData, tips]) => {
    renderActivities(activities);
    renderAll(placesData, tips);
  }).catch(err => {
    console.warn('Data fetch error:', err);
    renderActivities([]);
    renderAll({ maps: {}, places: [] }, []);
  });
});

/* ══════════════════════════════════════════════════════════════
   RENDER — ACTIVITIES
══════════════════════════════════════════════════════════════ */

function renderActivities(activities) {
  const list = document.getElementById('activities-list');
  list.innerHTML = '';

  const active = activities.filter(a => a.active !== false);

  if (!active.length) {
    document.getElementById('section-activities').hidden = true;
    return;
  }

  active.forEach(act => {
    const a = document.createElement('a');
    a.className = 'activity-feature';
    if (!act.unavailable) a.href = tr(act, 'affiliateUrl') || '#';
    a.target    = '_blank';
    a.rel       = 'noopener';
    a.addEventListener('click', () => {
      trackCta({ category: 'upsell', platform: act.platform || 'unknown', label: act.title });
    });

    // photos: `images` (1 to 3, first one is the big tile) or the older single `image`
    const photos = (act.images && act.images.length ? act.images : (act.image ? [act.image] : [])).slice(0, 3);
    const badgeHtml = act.badge ? `<span class="feature-badge">${tr(act, 'badge')}</span>` : '';
    const mediaHtml = photos.length
      ? `<div class="feature-media feature-media--${photos.length}">
           ${photos.map((src, i) => `<img class="${i === 0 ? 'fm-big' : 'fm-small'}" src="${abs(src)}" alt="" loading="lazy">`).join('')}
           ${badgeHtml}
         </div>`
      : '';
    const priceHtml = act.price
      ? `<span class="feature-price">${act.priceWas ? `<s>${tr(act, 'priceWas')}</s>` : ''}<b>${tr(act, 'price')}</b><small>${UI.perPerson}</small></span>`
      : '<span></span>';
    const blogHtml = act.blogUrl
      ? `<a class="activity-blog-link" href="${tr(act, 'blogUrl')}">${act.blogUrl_fr && LANG === 'fr' ? '📖 Lire notre guide' : UI.readGuide}</a>` : '';

    a.innerHTML = `
      ${mediaHtml}
      <div class="feature-body">
        <span class="feature-title">${photos.length ? '' : (act.emoji || '✨') + ' '}${tr(act, 'title')}</span>
        <span class="feature-desc">${tr(act, 'description')}</span>
        ${blogHtml}
        <div class="feature-foot">
          ${priceHtml}
          <span class="feature-btn">${act.unavailable ? UI.unavailable : (tr(act, 'ctaLabel') || UI.book) + ' →'}</span>
        </div>
      </div>`;
    list.appendChild(a);
  });
}

/* ══════════════════════════════════════════════════════════════
   RENDER — ALL (unified: places + tips + static text)
══════════════════════════════════════════════════════════════ */

function renderAll(placesData, tips) {
  const accordion = document.getElementById('accordion');
  accordion.innerHTML = '';

  const allPlaces  = (placesData.places || []).filter(p => p.active !== false);
  const maps       = placesData.maps || {};
  const activeTips = tips.filter(t => t.active !== false);

  UNIFIED_CATEGORIES.forEach(cat => {
    let bodyHtml  = '';
    let blockCount = 0;

    cat.content.forEach(block => {

      /* ── Static items (rendered as plain rec-items, no actions) ── */
      if (block.type === 'static') {
        const items = tr(block, 'items');
        if (!items || !items.length) return;
        const itemsHtml = items.map(text => {
          /* Split "Title: rest" or "<b>Title</b>: rest" into name + desc */
          const colonIdx = text.indexOf(':');
          let nameHtml = '', descHtml = text;
          if (colonIdx > 0) {
            const before = text.slice(0, colonIdx).trim();
            const after  = text.slice(colonIdx + 1).trimStart();
            /* Only split if the "before" part is short enough to be a label */
            if (before.replace(/<[^>]+>/g, '').length <= 60 && after.length > 0) {
              nameHtml = `<div class="rec-item-header"><span class="rec-item-name">${before}</span></div>`;
              descHtml = after;
            }
          }
          return `
            <div class="rec-item">
              ${nameHtml}
              <p class="rec-item-desc" style="opacity:1;margin-bottom:0;">${descHtml}</p>
            </div>`;
        }).join('');
        if (blockCount > 0) bodyHtml += '<hr class="block-divider">';
        bodyHtml += `<div class="rec-item-list">${itemsHtml}</div>`;
        blockCount++;
      }

      /* ── Places: map + item list ── */
      else if (block.type === 'places') {
        const places = allPlaces.filter(p => p.category === block.key);
        const mapUrl = maps[block.key] || '';
        const hasMap = mapUrl && !mapUrl.startsWith('PLACEHOLDER');
        if (!places.length && !hasMap) return;

        const itemId   = `places-${cat.id}`;
        const listHtml = places.map(p => {
          const nbhd    = p.neighborhood ? `<span class="rec-item-nbhd">${tr(p, 'neighborhood')}</span>` : '';
          const mapsBtn = p.googleMapsUrl
            ? `<a class="rec-maps-link" href="${p.googleMapsUrl}" target="_blank" rel="noopener">${UI.maps}</a>` : '';
          const guideBtn = p.blogUrl
            ? `<a class="rec-btn rec-btn--guide" href="${tr(p, 'blogUrl')}" target="_blank">${p.blogUrl_fr && LANG === 'fr' ? '📖 Guide complet' : UI.fullGuide}</a>` : '';
          const actions = guideBtn ? `<div class="rec-item-actions">${guideBtn}</div>` : '';
          return `
            <div class="rec-item">
              <div class="rec-item-header">
                <div class="rec-item-name-col">
                  <span class="rec-item-name">${tr(p, 'name')}</span>
                  ${nbhd}
                </div>
                ${mapsBtn}
              </div>
              <p class="rec-item-desc">${tr(p, 'description')}</p>
              ${actions}
            </div>`;
        }).join('');

        const mapHtml = hasMap ? `
          <div class="map-wrap">
            <iframe src="${mapUrl}" loading="lazy" allowfullscreen title="${UI.mapTitle(tr(cat, 'title'))}"></iframe>
            <p class="map-hint">${UI.mapHint}</p>
          </div>` : '';

        const toggleHtml = (hasMap && places.length) ? `
          <div class="view-toggle" role="group" aria-label="${UI.viewMode}">
            <button class="view-toggle-btn active" onclick="switchPlaceView(this,'map','${itemId}')">${UI.map}</button>
            <button class="view-toggle-btn"        onclick="switchPlaceView(this,'list','${itemId}')">${UI.list}</button>
          </div>` : '';

        if (blockCount > 0) bodyHtml += '<hr class="block-divider">';
        bodyHtml += `
          ${toggleHtml}
          <div id="${itemId}-map"  ${!hasMap ? 'hidden' : ''}>${mapHtml}</div>
          <div id="${itemId}-list" ${hasMap  ? 'hidden' : ''}>
            <div class="rec-item-list">${listHtml}</div>
          </div>`;
        blockCount++;
      }

      /* ── Tips: condensed CTA rows ── */
      else if (block.type === 'tips') {
        const catTips = activeTips.filter(t => t.category === block.key);
        if (!catTips.length) return;

        const tipsHtml = catTips.map(tip => {
          const ctaUrl   = tr(tip, 'ctaUrl');
          const internal = ctaUrl && ctaUrl.startsWith('/') && !ctaUrl.startsWith('//');
          const target   = internal ? '_self' : '_blank';

          const primaryBtn = ctaUrl && ctaUrl !== '#'
            ? `<a class="rec-btn rec-btn--book" href="${ctaUrl}" target="${target}"${internal ? '' : ' rel="noopener"'}>${tr(tip, 'ctaLabel')} →</a>` : '';

          const secondaryBtn = tip.ctaSecondary
            ? `<a class="rec-btn rec-btn--book" href="${tr(tip.ctaSecondary, 'url')}" target="_blank" rel="noopener">${tr(tip.ctaSecondary, 'label')} →</a>` : '';

          const guideBtn = tip.blogUrl
            ? `<a class="rec-btn rec-btn--guide" href="${tr(tip, 'blogUrl')}" target="_blank">${tip.blogUrl_fr && LANG === 'fr' ? '📖 Guide complet' : UI.fullGuide}</a>` : '';

          const actions = (primaryBtn || secondaryBtn || guideBtn)
            ? `<div class="rec-item-actions">${primaryBtn}${secondaryBtn}${guideBtn}</div>` : '';

          return `
            <div class="rec-item">
              <div class="rec-item-header">
                <span class="rec-item-name">${tr(tip, 'title')}</span>
              </div>
              <p class="rec-item-desc">${tr(tip, 'description')}</p>
              ${actions}
            </div>`;
        }).join('');

        if (blockCount > 0) bodyHtml += '<hr class="block-divider">';
        bodyHtml += `<div class="rec-item-list">${tipsHtml}</div>`;
        blockCount++;
      }
    });

    if (!blockCount) return;

    const div = document.createElement('div');
    div.className = 'acc-item';
    div.innerHTML = `
      <button class="acc-trigger" onclick="toggleAcc(this)">
        <span>${cat.emoji} ${tr(cat, 'title')}</span>
        <span class="acc-chevron">▾</span>
      </button>
      <div class="acc-body" hidden>
        ${bodyHtml}
      </div>`;
    accordion.appendChild(div);
  });
}

function switchPlaceView(btn, view, itemId) {
  const mapEl  = document.getElementById(itemId + '-map');
  const listEl = document.getElementById(itemId + '-list');
  const group  = btn.closest('.view-toggle');
  group.querySelectorAll('.view-toggle-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  mapEl.hidden  = (view !== 'map');
  listEl.hidden = (view !== 'list');
}

/* ══════════════════════════════════════════════════════════════
   ACCORDION TOGGLE
══════════════════════════════════════════════════════════════ */

function toggleAcc(btn) {
  const body    = btn.nextElementSibling;
  const wasOpen = !body.hidden;

  const parentAccordion = btn.closest('.accordion');
  if (parentAccordion) {
    parentAccordion.querySelectorAll('.acc-body').forEach(b => { b.hidden = true; });
    parentAccordion.querySelectorAll('.acc-chevron').forEach(c => { c.style.transform = 'rotate(0deg)'; });
  }

  if (!wasOpen) {
    body.hidden = false;
    btn.querySelector('.acc-chevron').style.transform = 'rotate(180deg)';
  }
}

/* ══════════════════════════════════════════════════════════════
   COPY CHIP
══════════════════════════════════════════════════════════════ */

function copyChip(el, text) {
  navigator.clipboard.writeText(text).then(() => {
    el.classList.add('copied');
    const orig = el.textContent;
    el.textContent = UI.copied;
    setTimeout(() => { el.classList.remove('copied'); el.textContent = orig; }, 1800);
  });
}
