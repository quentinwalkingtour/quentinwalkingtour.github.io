// Static reviews — data sourced from others/reviews.csv
// Previous API-based version preserved in others/reviews-with-google.js

// ISO 3166-1 alpha-2 codes for flag-icons library (https://github.com/lipis/flag-icons)
const countryIso = {
  "Afghanistan": "af", "Albania": "al", "Algeria": "dz", "Argentina": "ar",
  "Australia": "au", "Austria": "at", "Belgium": "be", "Brazil": "br",
  "Canada": "ca", "Chile": "cl", "China": "cn", "Colombia": "co",
  "Croatia": "hr", "Czech Republic": "cz", "Denmark": "dk", "Egypt": "eg",
  "Finland": "fi", "France": "fr", "Germany": "de", "Greece": "gr",
  "Hong Kong": "hk", "Hungary": "hu", "India": "in", "Indonesia": "id",
  "Ireland": "ie", "Israel": "il", "Italy": "it", "Japan": "jp",
  "Lebanon": "lb", "Malaysia": "my", "Mexico": "mx", "Morocco": "ma",
  "Netherlands": "nl", "New Zealand": "nz", "Norway": "no", "Philippines": "ph",
  "Poland": "pl", "Portugal": "pt", "Romania": "ro", "Russia": "ru",
  "Saudi Arabia": "sa", "Singapore": "sg", "South Africa": "za",
  "South Korea": "kr", "Spain": "es", "Sweden": "se", "Switzerland": "ch",
  "Taiwan": "tw", "Thailand": "th", "Turkey": "tr", "Ukraine": "ua",
  "United Arab Emirates": "ae", "United Kingdom": "gb", "United States": "us",
  "Vietnam": "vn",
};

// Absolute paths: this file is also used by fr/index.html
const platformLogos = {
  "GuruWalk":     "/assets/images/icons/guruwalk.png",
  "GetYourGuide": "/assets/images/icons/getyourguide.png",
  "Tripadvisor":  "/assets/images/icons/tripadvisor.png",
  "Freetours":    "/assets/images/icons/freetours.png",
  "Google":       "/assets/images/icons/google.png",
};

// French pages: "Guidé par" and country names in French. The reviews
// themselves stay as written by the travelers.
const REVIEWS_LANG = (document.documentElement.lang || "en").slice(0, 2);
const GUIDED_BY = REVIEWS_LANG === "fr" ? "Guidé par" : "Guided by";
let countryNames = null;
try {
  if (REVIEWS_LANG !== "en") countryNames = new Intl.DisplayNames([REVIEWS_LANG], { type: "region" });
} catch (e) {}
function countryLabel(country) {
  const iso = countryIso[country];
  if (!country || !iso || !countryNames) return country;
  try { return countryNames.of(iso.toUpperCase()) || country; } catch (e) { return country; }
}

// Ordered: most compelling/detailed reviews first for maximum impact.
// group: 1 or 2 puts the review in the matching block of the homepage
// (<div class="reviews-section" data-reviews="1">); reviews without a
// group only appear where every review is listed (others/reviews.html).
// guide: shown under the name when the platform says who led the tour.
const staticReviews = [
  {
    name: "Peter T.", country: "", rating: 5, group: 1, guide: "Scott",
    text: "This was an exceptionally good tour. Scott knows his history and tells it in a compelling way. We were lucky to have a small group on a cold day, so it was easy to ask questions, chat and get to know everyone as we learned about the fascinating stories of the Marais.",
    source: "GuruWalk"
  },
  {
    name: "Christoph", country: "Germany", rating: 5, group: 1,
    text: "To sum up: splendid & highly professional. I have some experience with London Walks, and this is a benchmark under which most crawl, and only a few manage to elegantly jump over.",
    source: "Google"
  },
  {
    name: "Edward L.", country: "", rating: 5, group: 1, guide: "Quentin",
    text: "Really funny and engaging with everyone in the tour group. The pictures he had to show us of historical events really helped show the importance of the building and areas of the city we visited.",
    source: "Google"
  },
  {
    name: "Sandi", country: "United States", rating: 5, group: 2, guide: "Christina",
    text: "We have been on about seven free walking tours all over Europe and in Australia and New Zealand. They've all been good, but I have to say I think Christina might be the best. Do the tour. You won't regret it.",
    source: "GuruWalk"
  },
  {
    name: "Mike", country: "", rating: 5, group: 2, guide: "Scott",
    text: "Friendly, knowledgeable, engaging - everything you could want from a walking tour in Le Marais.",
    source: "GuruWalk"
  },
  {
    name: "Alison", country: "United Kingdom", rating: 5, group: 1, guide: "Quentin",
    text: "Really fantastic! I've been fortunate to travel around the world and do many guided walking tours and I have to say Quentin is probably the best I've experienced. His knowledge, passion and sense of humour shine through.",
    source: "GetYourGuide"
  },
  {
    name: "Jason", country: "Canada", rating: 5, group: 2, guide: "Quentin",
    text: "Quentin is a master of his craft. We were engaged and enthralled from beginning to end! Our finest walking tour experience to date.",
    source: "GuruWalk"
  },
  {
    name: "Sarah", country: "Canada", rating: 5, group: 2,
    text: "We joined Christina's tour with our two kids and were worried they might get bored, but they loved it. Christina kept everyone engaged with stories and humor. One of the highlights of our whole trip!",
    source: "Google"
  },
  {
    name: "Hugh R", country: "Australia", rating: 5,
    text: "Excellent guide, great humour and energy. Quentin treated us as friends, showing us secret passages and quirky corners as well as the key sights.",
    source: "Tripadvisor"
  },
  {
    name: "Kenneth", country: "Singapore", rating: 5,
    text: "Quentin is very engaging and makes you feel at ease and welcome the moment you join the tour. He cracks jokes while sharing information, making the tour enjoyable and lively. You can tell he is passionate and eager to share his knowledge.",
    source: "GuruWalk"
  },
  {
    name: "Noam", country: "Lebanon", rating: 5,
    text: "Quentin did an amazing job from the organization and communication to the tour itself. He is full of passion and knowledge. It was a wonderful time and we learned a lot while enjoying every minute.",
    source: "Freetours"
  },
  {
    name: "Maryann", country: "United States", rating: 5,
    text: "I've been on many GuruWalks over the years, and Quentin rates as one of the best. I highly recommend you choose Quentin's tour!",
    source: "GuruWalk"
  },
  {
    name: "Abbie C", country: "United States", rating: 5,
    text: "Quentin is an amazing tour guide. You can really feel his love for the city and for sharing his hometown. He also gave great restaurant tips and helped avoid tourist traps.",
    source: "Tripadvisor"
  },
  {
    name: "Dogukan Gormus", country: "Turkey", rating: 5,
    text: "Tour with Quentin was just great! He is very friendly and helpful. His storytelling skills make the tour very interesting. Totally recommended!",
    source: "Freetours"
  },
  {
    name: "Manja", country: "Germany", rating: 5,
    text: "Nothing negative to say. Quentin was the perfect guide. Super fun, easy to listen to and clearly passionate.",
    source: "GuruWalk"
  },
  {
    name: "Phil", country: "United Kingdom", rating: 5,
    text: "Very enjoyable tour with the knowledgeable Quentin. Informative, interesting and entertaining.",
    source: "GuruWalk"
  },
  {
    name: "Jennifer", country: "United States", rating: 5,
    text: "Amazing tour! Quentin was extremely knowledgeable and energetic, and happy to answer questions.",
    source: "GetYourGuide"
  },
  {
    name: "Graham M", country: "United States", rating: 5,
    text: "Incredible tour! Quentin was super knowledgeable and made learning everything fun. I had a completely different view of the city after the tour.",
    source: "GetYourGuide"
  },
];

function reviewCard(review) {
  const isoCode = countryIso[review.country];
  const flagHtml = isoCode
    ? `<span class="fi fi-${isoCode} review-flag"></span>`
    : `<span class="review-flag review-flag--fallback">🌍</span>`;
  const logo = platformLogos[review.source];
  const country = countryLabel(review.country);
  const sub = review.guide
    ? `<div class="reviewer-guide">${country ? country + " · " : ""}${GUIDED_BY} ${review.guide}</div>`
    : `<div class="reviewer-country">${country}</div>`;

  const card = document.createElement("div");
  card.className = "review-card";
  card.innerHTML = `
    <div class="review-card-header">
      ${flagHtml}
      <div>
        <div class="reviewer">${review.name}</div>
        ${sub}
      </div>
    </div>
    <div class="stars">${"⭐".repeat(review.rating)}</div>
    <div class="content">"${review.text}"</div>
    <div class="platform-info">
      ${logo ? `<img src="${logo}" alt="${review.source}" class="platform-logo">` : ""}
      <span>${review.source}</span>
    </div>
  `;
  return card;
}

function displayReviews(reviews) {
  document.querySelectorAll(".reviews-section").forEach((container) => {
    const group = container.dataset.reviews;
    const list = group ? reviews.filter((r) => String(r.group) === group) : reviews;
    container.innerHTML = "";
    list.forEach((review) => container.appendChild(reviewCard(review)));
  });
}

document.addEventListener("DOMContentLoaded", () => displayReviews(staticReviews));
