const STORAGE_KEY = "atlas-journal-friends";
const WORLD_ATLAS_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const countryDirectory = {
  32: "Argentina",
  36: "Australia",
  40: "Austria",
  56: "Belgium",
  76: "Brazil",
  124: "Canada",
  188: "Costa Rica",
  152: "Chile",
  156: "China",
  192: "Cuba",
  203: "Czechia",
  208: "Denmark",
  233: "Estonia",
  246: "Finland",
  250: "France",
  276: "Germany",
  300: "Greece",
  336: "Vatican City",
  352: "Iceland",
  356: "India",
  360: "Indonesia",
  372: "Ireland",
  380: "Italy",
  392: "Japan",
  524: "Nepal",
  410: "South Korea",
  428: "Latvia",
  440: "Lithuania",
  442: "Luxembourg",
  458: "Malaysia",
  484: "Mexico",
  492: "Monaco",
  504: "Morocco",
  528: "Netherlands",
  554: "New Zealand",
  578: "Norway",
  604: "Peru",
  616: "Poland",
  620: "Portugal",
  634: "Qatar",
  643: "Russia",
  702: "Singapore",
  704: "Vietnam",
  710: "South Africa",
  724: "Spain",
  752: "Sweden",
  756: "Switzerland",
  764: "Thailand",
  784: "United Arab Emirates",
  792: "Turkey",
  818: "Egypt",
  826: "United Kingdom",
  834: "Tanzania",
  840: "United States",
};

const countryIdByName = {
  argentina: 32,
  australia: 36,
  austria: 40,
  belgium: 56,
  belgien: 56,
  brazil: 76,
  brasilien: 76,
  canada: 124,
  "costa rica": 188,
  chile: 152,
  china: 156,
  kina: 156,
  cuba: 192,
  czechia: 203,
  "czech republic": 203,
  tjeckien: 203,
  denmark: 208,
  danmark: 208,
  estland: 233,
  estonia: 233,
  finland: 246,
  france: 250,
  frankrike: 250,
  germany: 276,
  tyskland: 276,
  greece: 300,
  grekland: 300,
  "vatican city": 336,
  vatikanstaten: 336,
  "holy see": 336,
  iceland: 352,
  india: 356,
  indien: 356,
  indonesia: 360,
  indonesien: 360,
  "indonesien/bali": 360,
  bali: 360,
  ireland: 372,
  irland: 372,
  italy: 380,
  italien: 380,
  japan: 392,
  korea: 410,
  "south korea": 410,
  "sydkorea": 410,
  latvia: 428,
  lettland: 428,
  lithuania: 440,
  litauen: 440,
  luxembourg: 442,
  luxemburg: 442,
  malaysia: 458,
  mexico: 484,
  monaco: 492,
  morocco: 504,
  nepal: 524,
  marocko: 504,
  netherlands: 528,
  holland: 528,
  "new zealand": 554,
  norway: 578,
  norge: 578,
  peru: 604,
  poland: 616,
  polen: 616,
  portugal: 620,
  qatar: 634,
  russia: 643,
  ryssland: 643,
  singapore: 702,
  vietnam: 704,
  "south africa": 710,
  sydafrika: 710,
  spain: 724,
  spanien: 724,
  sweden: 752,
  sverige: 752,
  switzerland: 756,
  schweiz: 756,
  thailand: 764,
  "united arab emirates": 784,
  uae: 784,
  dubai: 784,
  "abu dhabi": 784,
  turkey: 792,
  turkiet: 792,
  egypt: 818,
  egypten: 818,
  "united kingdom": 826,
  uk: 826,
  storbritannien: 826,
  england: 826,
  tanzania: 834,
  usa: 840,
  us: 840,
  "united states": 840,
  "united states of america": 840,
};

const mapSets = {
  visited: new Set([
    840, 484, 192, 76,
    504, 818, 710, 834,
    784, 634, 392, 410, 156, 702, 458, 764, 356, 360, 704,
    752, 578, 246, 208, 826, 372, 528, 56, 276, 250, 492, 724, 616, 620, 300, 40, 756, 380, 336, 203, 442, 643, 792, 233, 428, 440,
  ]),
  wishlist: new Set([124, 188, 524]),
};

const destinationMoments = [
  {
    title: "Canada",
    note: "A bucket-list blend of mountain lakes, long scenic rail windows, and a cold-air city stop on either coast.",
  },
  {
    title: "Nepal",
    note: "A high-altitude bucket-list route built around Himalayan views, quiet lodges, and a trek-first pace.",
  },
  {
    title: "Costa Rica",
    note: "Rainforest stays, volcanic landscapes, and a surf-to-jungle itinerary designed around warm-weather contrast.",
  },
];

const experiences = [
  {
    id: "pacific-sprint",
    rank: 1,
    title: "Golden Coast Sprint",
    region: "United States",
    year: "2025",
    duration: "8 days",
    vibe: "Urban reset",
    highlight: "Chicago to San Francisco with a shoreline road stretch to Big Sur.",
    summary:
      "A trip built around contrast: dense city energy in Chicago, a clean westbound flight, and a dramatic shift into foggy California cliffs, design hotels, and long Pacific drives.",
    photos: [
      { url: "https://picsum.photos/seed/chicago-sf-1/900/700", caption: "Golden hour over the bay after landing west." },
      { url: "https://picsum.photos/seed/chicago-sf-2/900/700", caption: "Big Sur pull-offs, coffee stops, and ocean mist." },
      { url: "https://picsum.photos/seed/chicago-sf-3/900/700", caption: "A final city night under downtown lights." },
    ],
    stops: [
      { city: "Chicago", country: "United States", lat: 41.8781, lon: -87.6298, note: "Rooftop dinner and architecture walk." },
      { city: "San Francisco", country: "United States", lat: 37.7749, lon: -122.4194, note: "Arrival into cool air and cable car lines." },
      { city: "Big Sur", country: "United States", lat: 36.2704, lon: -121.8081, note: "Scenic drive with cliffside overlooks." },
    ],
    segments: [
      { from: "Chicago", to: "San Francisco", mode: "Flight", note: "Direct westbound jump to maximize time on the coast." },
      { from: "San Francisco", to: "Big Sur", mode: "Car", note: "Ocean-road segment with slow detours and lookout stops." },
    ],
  },
  {
    id: "midnight-circuit",
    rank: 2,
    title: "Nordic Midnight Circuit",
    region: "Iceland",
    year: "2024",
    duration: "6 days",
    vibe: "Raw landscape",
    highlight: "Reykjavik into waterfalls, black sand, and glacier lagoons.",
    summary:
      "A compact but high-impact route around southern Iceland, built on early departures, geothermal resets, and the surreal feeling of never fully losing daylight.",
    photos: [
      { url: "https://picsum.photos/seed/iceland-1/900/700", caption: "Basalt cliffs and washed silver skies." },
      { url: "https://picsum.photos/seed/iceland-2/900/700", caption: "Glacier lagoon reflections after a cold morning drive." },
      { url: "https://picsum.photos/seed/iceland-3/900/700", caption: "A quiet stop where the land felt almost lunar." },
    ],
    stops: [
      { city: "Reykjavik", country: "Iceland", lat: 64.1466, lon: -21.9426, note: "Nordic design stays and geothermal pools." },
      { city: "Vik", country: "Iceland", lat: 63.4186, lon: -19.006, note: "Black sand coastline and weather drama." },
      { city: "Hofn", country: "Iceland", lat: 64.2539, lon: -15.2082, note: "Seafood stop before the glacier lagoons." },
    ],
    segments: [
      { from: "Reykjavik", to: "Vik", mode: "Car", note: "South coast highway with waterfall and canyon detours." },
      { from: "Vik", to: "Hofn", mode: "Car", note: "Long scenic stretch toward glacier country." },
    ],
  },
  {
    id: "kyoto-neon",
    rank: 3,
    title: "Kyoto Tea & Neon Nights",
    region: "Japan",
    year: "2023",
    duration: "7 days",
    vibe: "Precision + calm",
    highlight: "Tokyo intensity softened by a rail move into Kyoto.",
    summary:
      "A city-to-city journey where the rhythm mattered as much as the sights: breakfast counters, museum time, evening arcades, and then a deliberate reset in Kyoto’s slower temples and tea houses.",
    photos: [
      { url: "https://picsum.photos/seed/japan-1/900/700", caption: "Neon reflections after a late Tokyo dinner." },
      { url: "https://picsum.photos/seed/japan-2/900/700", caption: "Shinkansen windows and the calm between cities." },
      { url: "https://picsum.photos/seed/japan-3/900/700", caption: "A quieter morning near stone paths and tea." },
    ],
    stops: [
      { city: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503, note: "Compact hotel, long museum day, endless food." },
      { city: "Kyoto", country: "Japan", lat: 35.0116, lon: 135.7681, note: "Temple gardens and alleyway dinners." },
      { city: "Osaka", country: "Japan", lat: 34.6937, lon: 135.5023, note: "Final night with street food and river views." },
    ],
    segments: [
      { from: "Tokyo", to: "Kyoto", mode: "Train", note: "Shinkansen transfer that felt like part of the experience." },
      { from: "Kyoto", to: "Osaka", mode: "Train", note: "Short regional rail hop for a more electric finish." },
    ],
  },
  {
    id: "amalfi-rail",
    rank: 4,
    title: "Amalfi by Rail",
    region: "Italy",
    year: "2022",
    duration: "9 days",
    vibe: "Layered classic",
    highlight: "A train-led route from Milan to the coast with food-first pacing.",
    summary:
      "This trip was stitched together by stations and long lunches: a fashion-city opening in Milan, a Renaissance pause in Florence, then a descent toward the heat, color, and curved roads of the Amalfi Coast.",
    photos: [
      { url: "https://picsum.photos/seed/italy-1/900/700", caption: "Platform departures and espresso before boarding." },
      { url: "https://picsum.photos/seed/italy-2/900/700", caption: "Sunlight folding over terraced coastal towns." },
      { url: "https://picsum.photos/seed/italy-3/900/700", caption: "Late dinners built around seafood and citrus." },
    ],
    stops: [
      { city: "Milan", country: "Italy", lat: 45.4642, lon: 9.19, note: "Sharp architecture, galleries, and a clean start." },
      { city: "Florence", country: "Italy", lat: 43.7696, lon: 11.2558, note: "Museum pause and slower evenings." },
      { city: "Naples", country: "Italy", lat: 40.8518, lon: 14.2681, note: "Fast, textured, and full of character." },
      { city: "Positano", country: "Italy", lat: 40.6281, lon: 14.4849, note: "The final coastal release." },
    ],
    segments: [
      { from: "Milan", to: "Florence", mode: "Train", note: "High-speed rail through northern Italy." },
      { from: "Florence", to: "Naples", mode: "Train", note: "Direct southbound line into the city." },
      { from: "Naples", to: "Positano", mode: "Car", note: "Transfer into the coast for the final stay." },
    ],
  },
  {
    id: "atlas-atlantic",
    rank: 5,
    title: "Atlas to Atlantic",
    region: "Morocco",
    year: "2025",
    duration: "5 days",
    vibe: "Textured escape",
    highlight: "Marrakech warmth, mountain roads, and a coastal finish in Essaouira.",
    summary:
      "A shorter, mood-driven escape that moved from dense market energy into a calmer Atlantic rhythm, with enough mountain scenery in between to make the transition feel dramatic.",
    photos: [
      { url: "https://picsum.photos/seed/morocco-1/900/700", caption: "Warm stone courtyards and patterned shadows." },
      { url: "https://picsum.photos/seed/morocco-2/900/700", caption: "Roadside tea and a mountain detour." },
      { url: "https://picsum.photos/seed/morocco-3/900/700", caption: "Atlantic wind and blue-white streets." },
    ],
    stops: [
      { city: "Marrakech", country: "Morocco", lat: 31.6295, lon: -7.9811, note: "Riads, design stores, and rooftop nights." },
      { city: "Imlil", country: "Morocco", lat: 31.1367, lon: -7.918, note: "Atlas foothills and cooler air." },
      { city: "Essaouira", country: "Morocco", lat: 31.5085, lon: -9.7595, note: "Ocean finish with a slower pulse." },
    ],
    segments: [
      { from: "Marrakech", to: "Imlil", mode: "Car", note: "Quick mountain transfer for a change in altitude." },
      { from: "Imlil", to: "Essaouira", mode: "Car", note: "A scenic move back toward the coast." },
    ],
  },
  {
    id: "fjord-lines",
    rank: 6,
    title: "Fjord Lines",
    region: "Norway",
    year: "2024",
    duration: "6 days",
    vibe: "Clean air reset",
    highlight: "Oslo to Flam by rail, then ferries and fjord-edge roads.",
    summary:
      "One of the most visually balanced trips in the archive: efficient rail, cinematic water crossings, and enough empty space in the schedule to actually feel the landscape instead of racing through it.",
    photos: [
      { url: "https://picsum.photos/seed/norway-1/900/700", caption: "Train windows framing long blue valleys." },
      { url: "https://picsum.photos/seed/norway-2/900/700", caption: "Fjord water turning nearly metallic in the light." },
      { url: "https://picsum.photos/seed/norway-3/900/700", caption: "A small harbor evening at the edge of the route." },
    ],
    stops: [
      { city: "Oslo", country: "Norway", lat: 59.9139, lon: 10.7522, note: "Minimal design hotels and harborside walks." },
      { city: "Flam", country: "Norway", lat: 60.8608, lon: 7.1146, note: "Rail arrival into fjord-country calm." },
      { city: "Bergen", country: "Norway", lat: 60.3913, lon: 5.3221, note: "Colorful waterfront finish." },
    ],
    segments: [
      { from: "Oslo", to: "Flam", mode: "Train", note: "High-impact scenic rail sequence." },
      { from: "Flam", to: "Bergen", mode: "Ferry", note: "Fjord crossing and final coastal approach." },
    ],
  },
  {
    id: "patagonia-edge",
    rank: 7,
    title: "Patagonia Edge",
    region: "Argentina + Chile",
    year: "2026",
    duration: "10 days",
    vibe: "Epic terrain",
    highlight: "Buenos Aires southbound to glacier air and Torres del Paine horizons.",
    summary:
      "An aspirational big-landscape journey anchored by one decisive flight south, then a series of road-based moves into some of the most dramatic trekking and glacier scenery on the list.",
    photos: [
      { url: "https://picsum.photos/seed/patagonia-1/900/700", caption: "Cold light over wide, almost endless terrain." },
      { url: "https://picsum.photos/seed/patagonia-2/900/700", caption: "Glacier blues and wind that reset the day." },
      { url: "https://picsum.photos/seed/patagonia-3/900/700", caption: "A lodge evening after a long trail." },
    ],
    stops: [
      { city: "Buenos Aires", country: "Argentina", lat: -34.6037, lon: -58.3816, note: "Elegant city opening before heading south." },
      { city: "El Calafate", country: "Argentina", lat: -50.3379, lon: -72.2648, note: "Gateway town for glacier days." },
      { city: "Torres del Paine", country: "Chile", lat: -51.2538, lon: -72.3496, note: "Peak, lake, and trail country." },
    ],
    segments: [
      { from: "Buenos Aires", to: "El Calafate", mode: "Flight", note: "Efficient jump into Patagonia." },
      { from: "El Calafate", to: "Torres del Paine", mode: "Car", note: "Cross-border overland route into the park." },
    ],
  },
  {
    id: "cape-light",
    rank: 8,
    title: "Cape Town Morning Light",
    region: "South Africa",
    year: "2026",
    duration: "7 days",
    vibe: "Design + nature",
    highlight: "Table Mountain, Winelands, and a coastal road moment around Chapman’s Peak.",
    summary:
      "A premium city break with enough landscape range to feel much larger: urban mornings, polished hospitality, and a few road segments that keep the whole trip cinematic.",
    photos: [
      { url: "https://picsum.photos/seed/capetown-1/900/700", caption: "A mountain-backed skyline in soft light." },
      { url: "https://picsum.photos/seed/capetown-2/900/700", caption: "Winelands lunch stops and low afternoon sun." },
      { url: "https://picsum.photos/seed/capetown-3/900/700", caption: "A coastal curve that deserved its own detour." },
    ],
    stops: [
      { city: "Cape Town", country: "South Africa", lat: -33.9249, lon: 18.4241, note: "The design-heavy city base." },
      { city: "Stellenbosch", country: "South Africa", lat: -33.9321, lon: 18.8602, note: "Winelands day with a polished pace." },
      { city: "Cape Point", country: "South Africa", lat: -34.3568, lon: 18.4967, note: "The dramatic southern turn." },
    ],
    segments: [
      { from: "Cape Town", to: "Stellenbosch", mode: "Car", note: "Short inland move for a day among estates." },
      { from: "Stellenbosch", to: "Cape Point", mode: "Car", note: "Road-tripping back south for the coastline." },
    ],
  },
  {
    id: "porto-design",
    rank: 9,
    title: "Porto Design Drift",
    region: "Portugal",
    year: "2024",
    duration: "4 days",
    vibe: "Compact favorite",
    highlight: "Lisbon to Porto with just enough time to drift between food, tiles, and river views.",
    summary:
      "A shorter trip that still felt rich because the handover between cities was so smooth. Portugal keeps proving how much atmosphere can fit into a minimal itinerary.",
    photos: [
      { url: "https://picsum.photos/seed/portugal-1/900/700", caption: "Steep streets and late afternoon shadows." },
      { url: "https://picsum.photos/seed/portugal-2/900/700", caption: "Rail departures under bright tiled facades." },
      { url: "https://picsum.photos/seed/portugal-3/900/700", caption: "A riverfront evening with no rush at all." },
    ],
    stops: [
      { city: "Lisbon", country: "Portugal", lat: 38.7223, lon: -9.1393, note: "Opening city with a food-first pace." },
      { city: "Porto", country: "Portugal", lat: 41.1579, lon: -8.6291, note: "Riverside finish and design-shop browsing." },
    ],
    segments: [
      { from: "Lisbon", to: "Porto", mode: "Train", note: "A smooth northbound rail line with city-center arrival." },
    ],
  },
  {
    id: "great-ocean-loop",
    rank: 10,
    title: "Great Ocean Loop",
    region: "Australia",
    year: "2025",
    duration: "5 days",
    vibe: "Coastal cinema",
    highlight: "Melbourne out to Apollo Bay and the Twelve Apostles with long-window driving.",
    summary:
      "A route designed for scenery and soundtrack. The joy here was the clean structure: one city base, one rented car, and a coastline that kept rewarding every extra stop.",
    photos: [
      { url: "https://picsum.photos/seed/australia-1/900/700", caption: "The road unfurling beside open water." },
      { url: "https://picsum.photos/seed/australia-2/900/700", caption: "Clifftop pauses with broad ocean views." },
      { url: "https://picsum.photos/seed/australia-3/900/700", caption: "Evening light landing on weathered stone." },
    ],
    stops: [
      { city: "Melbourne", country: "Australia", lat: -37.8136, lon: 144.9631, note: "City base with café mornings." },
      { city: "Apollo Bay", country: "Australia", lat: -38.7548, lon: 143.6678, note: "Sea-facing overnight on the loop." },
      { city: "Twelve Apostles", country: "Australia", lat: -38.664, lon: 143.1051, note: "The coast at full scale." },
    ],
    segments: [
      { from: "Melbourne", to: "Apollo Bay", mode: "Car", note: "The route begins where the scenery starts stacking up." },
      { from: "Apollo Bay", to: "Twelve Apostles", mode: "Car", note: "Iconic final stretch with multiple overlooks." },
    ],
  },
];

const defaultFriends = [
  {
    id: "friend-1",
    name: "Sara Lind",
    home: "Stockholm",
    visited: ["Japan", "Portugal", "Mexico"],
    wishlist: ["South Africa", "Peru", "New Zealand"],
    color: "#89d5c1",
  },
  {
    id: "friend-2",
    name: "Liam Brooks",
    home: "Toronto",
    visited: ["Canada", "Iceland", "United States"],
    wishlist: ["Brazil", "Argentina", "Morocco"],
    color: "#f2c286",
  },
  {
    id: "friend-3",
    name: "Amira Sol",
    home: "Barcelona",
    visited: ["Italy", "Greece", "Morocco"],
    wishlist: ["Japan", "Egypt", "South Africa"],
    color: "#ff8d6b",
  },
];

const ui = {
  statGrid: document.querySelector("#stat-grid"),
  visitedList: document.querySelector("#visited-list"),
  bucketList: document.querySelector("#bucket-list"),
  destinationStack: document.querySelector("#destination-stack"),
  travelProgressFraction: document.querySelector("#travel-progress-fraction"),
  travelProgressPercent: document.querySelector("#travel-progress-percent"),
  travelProgressFill: document.querySelector("#travel-progress-fill"),
  travelProgressNote: document.querySelector("#travel-progress-note"),
  travelProgressBar: document.querySelector(".travel-progress-bar"),
  worldMap: document.querySelector("#world-map"),
  worldMapCaption: document.querySelector("#world-map-caption"),
  experienceList: document.querySelector("#experience-list"),
  experienceHeader: document.querySelector("#experience-header"),
  routeBadge: document.querySelector("#route-badge"),
  routeMap: document.querySelector("#route-map"),
  routeTimeline: document.querySelector("#route-timeline"),
  experienceGallery: document.querySelector("#experience-gallery"),
  friendForm: document.querySelector("#friend-form"),
  friendCardGrid: document.querySelector("#friend-card-grid"),
  friendMap: document.querySelector("#friend-map"),
  friendName: document.querySelector("#friend-name"),
  friendSummary: document.querySelector("#friend-summary"),
  friendSharedCount: document.querySelector("#friend-shared-count"),
  navLinks: [...document.querySelectorAll("[data-nav-link]")],
};

const loadedFriends = loadFriends();

const state = {
  selectedExperienceId: experiences[0].id,
  friends: loadedFriends,
  selectedFriendId: loadedFriends[0]?.id ?? null,
  worldFeatures: null,
};

init();

function init() {
  renderStats();
  renderTravelProgress();
  renderCountryLists();
  renderDestinations();
  renderExperienceList();
  renderExperienceDetail();
  renderFriends();
  setupNavigation();
  bindFriendForm();
  loadWorldAtlas();
  window.addEventListener("resize", debounce(handleResize, 120));
}

function loadFriends() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultFriends;
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : defaultFriends;
  } catch (error) {
    return defaultFriends;
  }
}

function persistFriends() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.friends));
  } catch (error) {
    // Ignore storage failures so the main site still works if storage is blocked.
  }
}

function renderStats() {
  const statCards = [
    { label: "Countries visited", value: mapSets.visited.size },
    { label: "Bucket-list countries", value: mapSets.wishlist.size },
    { label: "Top experiences", value: experiences.length },
    { label: "Friends connected", value: state.friends.length },
  ];

  ui.statGrid.innerHTML = statCards
    .map(
      (item) => `
        <article class="stat-card">
          <span>${item.label}</span>
          <strong data-count="${item.value}">0</strong>
        </article>
      `,
    )
    .join("");

  animateCounts();
}

function animateCounts() {
  document.querySelectorAll("[data-count]").forEach((element) => {
    const target = Number(element.dataset.count);
    const start = performance.now();
    const duration = 850;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = String(Math.round(target * easeOutCubic(progress)));
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  });
}

function renderCountryLists() {
  ui.visitedList.innerHTML = [...mapSets.visited]
    .map((id) => `<li>${countryDirectory[id]}</li>`)
    .join("");

  ui.bucketList.innerHTML = [...mapSets.wishlist]
    .map((id) => `<li>${countryDirectory[id]}</li>`)
    .join("");
}

function renderTravelProgress() {
  const visitedCount = mapSets.visited.size;
  const totalCountries = 195;
  const percentage = (visitedCount / totalCountries) * 100;
  const percentageLabel = `${percentage.toFixed(1)}%`;

  ui.travelProgressFraction.textContent = `${visitedCount} / ${totalCountries}`;
  ui.travelProgressPercent.textContent = percentageLabel;
  ui.travelProgressFill.style.width = `${percentage}%`;
  ui.travelProgressNote.textContent = `${percentageLabel} of all countries have been logged in this journal.`;
  ui.travelProgressBar.setAttribute("aria-valuenow", String(visitedCount));
  ui.travelProgressBar.setAttribute("aria-valuetext", `${visitedCount} of ${totalCountries} countries visited, ${percentageLabel}`);
}

function renderDestinations() {
  ui.destinationStack.innerHTML = destinationMoments
    .map(
      (item) => `
        <article class="destination-card">
          <strong>${item.title}</strong>
          <p>${item.note}</p>
        </article>
      `,
    )
    .join("");
}

function renderExperienceList() {
  ui.experienceList.innerHTML = experiences
    .map(
      (experience) => `
        <button
          class="experience-item ${experience.id === state.selectedExperienceId ? "is-active" : ""}"
          type="button"
          data-experience-id="${experience.id}"
          role="tab"
          aria-selected="${experience.id === state.selectedExperienceId}"
        >
          <span class="experience-rank">${experience.rank}</span>
          <small>${experience.region} • ${experience.year}</small>
          <strong>${experience.title}</strong>
          <span class="muted">${experience.highlight}</span>
        </button>
      `,
    )
    .join("");

  ui.experienceList.querySelectorAll("[data-experience-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedExperienceId = button.dataset.experienceId;
      renderExperienceList();
      renderExperienceDetail();
      renderRouteMap();
    });
  });
}

function renderExperienceDetail() {
  const experience = getSelectedExperience();
  ui.routeBadge.textContent = `${experience.segments.length + 1} stops`;

  ui.experienceHeader.innerHTML = `
    <div>
      <p class="panel-kicker">${experience.region} • ${experience.year}</p>
      <h3>${experience.title}</h3>
      <p>${experience.summary}</p>
      <div class="detail-meta">
        <span class="meta-pill">${experience.duration}</span>
        <span class="meta-pill">${experience.vibe}</span>
        <span class="meta-pill">${experience.highlight}</span>
      </div>
    </div>
  `;

  ui.routeTimeline.innerHTML = experience.segments
    .map((segment) => {
      const icon = getModeIcon(segment.mode);
      return `
        <article class="timeline-stop">
          <div class="timeline-icon">${icon}</div>
          <div>
            <strong>${segment.from} → ${segment.to}</strong>
            <span>${segment.mode} • ${segment.note}</span>
          </div>
        </article>
      `;
    })
    .join("");

  ui.experienceGallery.innerHTML = experience.photos
    .map(
      (photo) => `
        <figure class="gallery-card" data-caption="${photo.caption}">
          <img src="${photo.url}" alt="${photo.caption}" loading="lazy" />
        </figure>
      `,
    )
    .join("");
}

function bindFriendForm() {
  ui.friendForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(ui.friendForm);
    const name = String(formData.get("name") || "").trim();
    const home = String(formData.get("home") || "").trim();
    const visited = splitInputList(formData.get("visited"));
    const wishlist = splitInputList(formData.get("wishlist"));

    const friend = {
      id: `friend-${Date.now()}`,
      name,
      home,
      visited,
      wishlist,
      color: createFriendColor(name),
    };

    state.friends = [friend, ...state.friends];
    state.selectedFriendId = friend.id;
    persistFriends();
    ui.friendForm.reset();
    renderStats();
    renderFriends();
    renderFriendSpotlight();
  });
}

function renderFriends() {
  ui.friendCardGrid.innerHTML = state.friends
    .map((friend) => {
      const sharedCount = getSharedWishlist(friend).length;
      return `
        <article class="friend-card ${friend.id === state.selectedFriendId ? "is-active" : ""}" data-friend-id="${friend.id}">
          <div class="friend-card-top">
            <div class="friend-avatar" style="background:${friend.color};">${initials(friend.name)}</div>
            <span class="soft-badge">${escapeHtml(friend.home)}</span>
          </div>
          <h4>${escapeHtml(friend.name)}</h4>
          <p>${friend.visited.length} visited • ${friend.wishlist.length} wishlist destinations</p>
          <div class="friend-card-metrics">
            <span class="meta-pill">${sharedCount} shared wishlist</span>
            <span class="meta-pill">${escapeHtml(friend.visited[0] || "New traveler")}</span>
          </div>
        </article>
      `;
    })
    .join("");

  ui.friendCardGrid.querySelectorAll("[data-friend-id]").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedFriendId = card.dataset.friendId;
      renderFriends();
      renderFriendSpotlight();
    });
  });

  renderFriendSpotlight();
}

function renderFriendSpotlight() {
  const friend = getSelectedFriend();
  if (!friend) {
    ui.friendName.textContent = "No friends yet";
    ui.friendSharedCount.textContent = "0 shared wishlist stops";
    ui.friendSummary.innerHTML = "";
    ui.friendMap.innerHTML = '<div class="empty-state">Add a friend to unlock their travel footprint.</div>';
    return;
  }

  const shared = getSharedWishlist(friend);

  ui.friendName.textContent = friend.name;
  ui.friendSharedCount.textContent = `${shared.length} shared wishlist stops`;
  ui.friendSummary.innerHTML = `
    <div class="friend-summary-text">
      <p>
        Based in <strong>${escapeHtml(friend.home)}</strong>, ${escapeHtml(friend.name)} has already visited
        <strong>${friend.visited.map(escapeHtml).join(", ")}</strong> and is dreaming about
        <strong>${friend.wishlist.map(escapeHtml).join(", ")}</strong>.
      </p>
    </div>
    <div class="friend-chip-wrap">
      ${shared.length ? shared.map((item) => `<span class="friend-chip shared">${escapeHtml(item)}</span>`).join("") : '<span class="friend-chip">No shared wishlist destinations yet</span>'}
    </div>
  `;

  renderFriendMap(friend);
}

async function loadWorldAtlas() {
  try {
    if (!window.d3 || !window.topojson) {
      throw new Error("Map libraries unavailable");
    }

    const response = await fetch(WORLD_ATLAS_URL);
    const topology = await response.json();
    state.worldFeatures = topojson.feature(topology, topology.objects.countries).features;
    renderWorldMap();
    renderRouteMap();
    renderFriendMap(getSelectedFriend());
  } catch (error) {
    renderMapFallback(ui.worldMap, "The live world atlas could not load. The country lists still reflect the travel footprint.");
    renderMapFallback(ui.routeMap, "The route map could not load. Select a trip to inspect the movement log and gallery.");
    if (getSelectedFriend()) {
      renderMapFallback(ui.friendMap, "The friend map could not load. Friend destinations are still listed above.");
    }
  }
}

function renderWorldMap() {
  if (!state.worldFeatures) {
    return;
  }

  const { svg, width, height, tooltip } = createSvg(ui.worldMap);
  const projection = d3.geoNaturalEarth1().fitExtent(
    [
      [20, 24],
      [width - 20, height - 24],
    ],
    { type: "Sphere" },
  );
  const path = d3.geoPath(projection);
  const graticule = d3.geoGraticule10();

  svg
    .append("path")
    .attr("d", path({ type: "Sphere" }))
    .attr("fill", "rgba(12, 31, 47, 0.82)");

  svg
    .append("path")
    .attr("d", path(graticule))
    .attr("fill", "none")
    .attr("stroke", "rgba(255,255,255,0.07)")
    .attr("stroke-width", 0.6);

  svg
    .append("g")
    .selectAll("path")
    .data(state.worldFeatures)
    .join("path")
    .attr("d", path)
    .attr("fill", (feature) => getCountryFill(feature.id))
    .attr("stroke", "rgba(255,255,255,0.12)")
    .attr("stroke-width", 0.7)
    .attr("stroke-dasharray", null)
    .on("mouseenter", (_, feature) => {
      const details = describeCountry(feature.id);
      tooltip.innerHTML = `<strong>${details.name}</strong><br />${details.label}`;
      tooltip.classList.add("is-visible");
      ui.worldMapCaption.textContent = `${details.name}: ${details.label.toLowerCase()}.`;
    })
    .on("mouseleave", () => {
      tooltip.classList.remove("is-visible");
      ui.worldMapCaption.textContent = "Hover over a highlighted country to inspect your footprint.";
    });
}

function renderRouteMap() {
  const experience = getSelectedExperience();
  if (!experience) {
    return;
  }

  if (!state.worldFeatures) {
    renderMapFallback(ui.routeMap, "Route map loading...");
    return;
  }

  const { svg, width, height } = createSvg(ui.routeMap);
  const features = experience.stops.map((stop) => [stop.lon, stop.lat]);
  const routeGeo = {
    type: "FeatureCollection",
    features: [
      ...experience.segments.map((segment) => {
        const from = experience.stops.find((stop) => stop.city === segment.from);
        const to = experience.stops.find((stop) => stop.city === segment.to);
        return {
          type: "Feature",
          properties: { mode: segment.mode },
          geometry: {
            type: "LineString",
            coordinates: [
              [from.lon, from.lat],
              [to.lon, to.lat],
            ],
          },
        };
      }),
      ...features.map((coordinates) => ({
        type: "Feature",
        geometry: { type: "Point", coordinates },
      })),
    ],
  };

  const projection = d3.geoMercator().fitExtent(
    [
      [34, 24],
      [width - 34, height - 24],
    ],
    routeGeo,
  );
  const path = d3.geoPath(projection);
  const bounds = path.bounds(routeGeo);
  const paddingX = 60;
  const paddingY = 40;
  const clipPolygon = {
    type: "Polygon",
    coordinates: [[
      projection.invert([Math.max(bounds[0][0] - paddingX, 0), Math.max(bounds[0][1] - paddingY, 0)]),
      projection.invert([Math.min(bounds[1][0] + paddingX, width), Math.max(bounds[0][1] - paddingY, 0)]),
      projection.invert([Math.min(bounds[1][0] + paddingX, width), Math.min(bounds[1][1] + paddingY, height)]),
      projection.invert([Math.max(bounds[0][0] - paddingX, 0), Math.min(bounds[1][1] + paddingY, height)]),
      projection.invert([Math.max(bounds[0][0] - paddingX, 0), Math.max(bounds[0][1] - paddingY, 0)]),
    ]],
  };

  svg
    .append("path")
    .attr("d", path({ type: "Sphere" }))
    .attr("fill", "rgba(8, 18, 30, 0.95)");

  svg
    .append("g")
    .selectAll("path")
    .data(state.worldFeatures)
    .join("path")
    .attr("d", path)
    .attr("fill", "rgba(255,255,255,0.03)")
    .attr("stroke", "rgba(255,255,255,0.05)")
    .attr("stroke-width", 0.5)
    .attr("opacity", (feature) => {
      const centroid = path.centroid(feature);
      return centroid[0] > 0 && centroid[0] < width && centroid[1] > 0 && centroid[1] < height ? 1 : 0;
    })
    .attr("clip-path", null);

  svg
    .append("path")
    .attr("d", path(clipPolygon))
    .attr("fill", "rgba(137, 213, 193, 0.03)")
    .attr("stroke", "rgba(137, 213, 193, 0.12)")
    .attr("stroke-width", 1);

  svg
    .append("g")
    .selectAll("path")
    .data(routeGeo.features.filter((feature) => feature.geometry.type === "LineString"))
    .join("path")
    .attr("d", path)
    .attr("fill", "none")
    .attr("stroke", (feature) => getModeColor(feature.properties.mode))
    .attr("stroke-width", 3)
    .attr("stroke-linecap", "round")
    .attr("stroke-dasharray", (feature) => (feature.properties.mode === "Flight" ? "6 5" : null));

  const pointGroup = svg.append("g");
  pointGroup
    .selectAll("circle")
    .data(experience.stops)
    .join("circle")
    .attr("cx", (stop) => projection([stop.lon, stop.lat])[0])
    .attr("cy", (stop) => projection([stop.lon, stop.lat])[1])
    .attr("r", 5.4)
    .attr("fill", "var(--sand)")
    .attr("stroke", "rgba(3, 16, 23, 0.9)")
    .attr("stroke-width", 2);

  pointGroup
    .selectAll("text")
    .data(experience.stops)
    .join("text")
    .attr("x", (stop) => projection([stop.lon, stop.lat])[0] + 10)
    .attr("y", (stop) => projection([stop.lon, stop.lat])[1] - 10)
    .attr("fill", "#f5f1ea")
    .attr("font-size", 12)
    .text((stop) => stop.city);
}

function renderFriendMap(friend) {
  if (!friend) {
    return;
  }

  if (!state.worldFeatures) {
    renderMapFallback(ui.friendMap, "Friend map loading...");
    return;
  }

  const friendVisited = new Set(friend.visited.map(toCountryId).filter(Boolean));
  const friendWishlist = new Set(friend.wishlist.map(toCountryId).filter(Boolean));
  const mappedCount = friendVisited.size + friendWishlist.size;

  const { svg, width, height } = createSvg(ui.friendMap);
  const projection = d3.geoNaturalEarth1().fitExtent(
    [
      [20, 20],
      [width - 20, height - 20],
    ],
    { type: "Sphere" },
  );
  const path = d3.geoPath(projection);

  svg
    .append("path")
    .attr("d", path({ type: "Sphere" }))
    .attr("fill", "rgba(7, 18, 28, 0.95)");

  svg
    .append("g")
    .selectAll("path")
    .data(state.worldFeatures)
    .join("path")
    .attr("d", path)
    .attr("fill", (feature) => {
      const id = Number(feature.id);
      if (friendVisited.has(id)) {
        return friend.color;
      }
      if (friendWishlist.has(id)) {
        return "rgba(242, 194, 134, 0.28)";
      }
      return "rgba(255,255,255,0.04)";
    })
    .attr("stroke", (feature) => (friendWishlist.has(Number(feature.id)) ? "rgba(242, 194, 134, 0.75)" : "rgba(255,255,255,0.1)"))
    .attr("stroke-width", (feature) => (friendWishlist.has(Number(feature.id)) ? 1.1 : 0.7))
    .attr("stroke-dasharray", (feature) => (friendWishlist.has(Number(feature.id)) ? "4 3" : null));

  const coverageNote = document.createElement("div");
  coverageNote.className = "tooltip is-visible";
  coverageNote.innerHTML = `<strong>${mappedCount}</strong> destination countries mapped into the social atlas.`;
  ui.friendMap.append(coverageNote);
}

function setupNavigation() {
  const sections = [...document.querySelectorAll("[data-section]")];
  const observer = new IntersectionObserver(
    (entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!active) {
        return;
      }

      ui.navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${active.target.id}`);
      });
    },
    { threshold: [0.35, 0.6, 0.8] },
  );

  sections.forEach((section) => observer.observe(section));
}

function handleResize() {
  if (state.worldFeatures) {
    renderWorldMap();
    renderRouteMap();
    renderFriendMap(getSelectedFriend());
  }
}

function getSelectedExperience() {
  return experiences.find((item) => item.id === state.selectedExperienceId);
}

function getSelectedFriend() {
  return state.friends.find((item) => item.id === state.selectedFriendId) || state.friends[0] || null;
}

function getCountryFill(id) {
  const numericId = Number(id);
  if (mapSets.visited.has(numericId)) {
    return "rgba(137, 213, 193, 0.75)";
  }
  if (mapSets.wishlist.has(numericId)) {
    return "rgba(222, 90, 84, 0.52)";
  }
  return "rgba(255,255,255,0.04)";
}

function describeCountry(id) {
  const numericId = Number(id);
  const name = countryDirectory[numericId] || "Country";

  if (mapSets.visited.has(numericId)) {
    return { name, label: "Visited and logged in the archive" };
  }
  if (mapSets.wishlist.has(numericId)) {
    return { name, label: "Marked as a future bucket-list destination" };
  }
  return { name, label: "Not highlighted in the current profile" };
}

function createSvg(container) {
  container.innerHTML = "";
  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  container.appendChild(tooltip);

  const { width, height } = container.getBoundingClientRect();
  const svg = d3
    .select(container)
    .append("svg")
    .attr("viewBox", `0 0 ${Math.max(width, 320)} ${Math.max(height, 320)}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

  return { svg, width: Math.max(width, 320), height: Math.max(height, 320), tooltip };
}

function renderMapFallback(container, message) {
  container.innerHTML = `<div class="empty-state">${message}</div>`;
}

function splitInputList(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toCountryId(name) {
  return countryIdByName[normalizeName(name)];
}

function getModeIcon(mode) {
  return {
    Flight: "✈",
    Train: "↔",
    Car: "◦",
    Ferry: "≈",
  }[mode] || "•";
}

function getModeColor(mode) {
  return {
    Flight: "#ff8d6b",
    Train: "#89d5c1",
    Car: "#f2c286",
    Ferry: "#9fb5ff",
  }[mode] || "#f5f1ea";
}

function createFriendColor(seed) {
  const palette = ["#89d5c1", "#f2c286", "#ff8d6b", "#9fb5ff", "#d9c5ff"];
  const total = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return palette[total % palette.length];
}

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function getSharedWishlist(friend) {
  const wishlistCatalog = new Map([...mapSets.wishlist].map((id) => [normalizeName(countryDirectory[id]), countryDirectory[id]]));
  return friend.wishlist.map((item) => wishlistCatalog.get(normalizeName(item))).filter(Boolean);
}

function normalizeName(value) {
  return String(value || "").trim().toLowerCase();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function debounce(callback, wait) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => callback(...args), wait);
  };
}
