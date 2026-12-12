export type Place = {
  id: string;
  name: string;
  category: "see" | "eat" | "stay";
  lat: number;
  lon: number;
  blurb: string;
  tip?: string;
  img?: string; // Wikimedia Commons thumbnail (see spots only)
  price?: 1 | 2 | 3 | 4; // → "$".."$$$$" (approx per-person / entry)
  open?: number; // opening hour, 24h local (Croatia) — e.g. 8
  close?: number; // closing hour, 24h local; may be >24 for after-midnight
  hoursNote?: string; // free-text override, e.g. "24/7" or "Ferry only"
};

// "$" repeated for the price tier.
export function priceLabel(p: Place): string {
  return p.price ? "$".repeat(p.price) : "";
}

// Human-readable hours string, e.g. "08:00–24:00".
export function hoursLabel(p: Place): string {
  if (p.hoursNote) return p.hoursNote;
  if (p.open == null || p.close == null) return "";
  const fmt = (h: number) => `${String(h % 24).padStart(2, "0")}:00`;
  const close = p.close === 24 ? "24:00" : fmt(p.close);
  return `${fmt(p.open)}–${close}`;
}

// Open-now status computed in Croatia local time (CEST, UTC+2 in July).
// Returns null when we have no hours data (e.g. streets, beaches).
export function isOpenNow(p: Place, now: Date = new Date()): boolean | null {
  if (p.hoursNote) return null; // special cases like "24/7" / "Ferry only"
  if (p.open == null || p.close == null) return null;
  // Convert to Croatia local (UTC+2). getTimezoneOffset handles the viewer's TZ.
  const utcH = now.getUTCHours() + now.getUTCMinutes() / 60;
  const croatiaH = (utcH + 2 + 24) % 24;
  const nowMin = croatiaH;
  const openMin = p.open;
  const closeMin = p.close;
  if (closeMin > 24) {
    // spans midnight
    return nowMin >= openMin || nowMin <= closeMin - 24;
  }
  return nowMin >= openMin && nowMin < closeMin;
}

// Coordinates are hand-verified for Dubrovnik Old Town & surrounds.
// Images are Wikimedia Commons thumbnails (freely hotlinkable).
export const places: Place[] = [
  // ————————————————————————— STAY —————————————————————————
  {
    id: "apartment",
    name: "City Residences (our apartment)",
    category: "stay",
    lat: 42.6521,
    lon: 18.0881,
    blurb:
      "Home base for the Dubrovnik nights — in Montovjerna, ~1.9 km northwest of Pile Gate (a 20-min walk or short drive to the Old Town).",
    tip: "A car can drive right to the door. Call the host ([[hidden:phone]]) to arrange late-night key pickup after our 00:25 arrival.",
    hoursNote: "Check-in 15:00–22:00",
  },

  // ————————————————————————— SEE —————————————————————————
  {
    id: "city-walls",
    name: "City Walls",
    category: "see",
    lat: 42.6407,
    lon: 18.1077,
    blurb:
      "The unmissable one. A ~2 km loop atop the medieval ramparts with jaw-dropping views over the terracotta rooftops and the Adriatic.",
    tip: "Go early (opens ~8:00) or near sunset to dodge heat and crowds. Allow 1.5–2 hrs. Enter near Pile Gate.",
    img: "/img/dubrovnik-s-24-330.jpg",
    price: 3,
    open: 8,
    close: 19,
  },
  {
    id: "stradun",
    name: "Stradun (Placa)",
    category: "see",
    lat: 42.6413,
    lon: 18.1094,
    blurb:
      "The polished-limestone main street running the length of the Old Town — the heart of the evening passeggiata.",
    tip: "Best atmosphere after dark when the stone glows. Free.",
    hoursNote: "Always open · free",
  },
  {
    id: "lovrijenac",
    name: "Fort Lovrijenac",
    category: "see",
    lat: 42.6404,
    lon: 18.1057,
    blurb:
      "Dramatic clifftop fortress outside the western wall — 'Dubrovnik's Gibraltar' and a Game of Thrones filming spot (the Red Keep).",
    tip: "Entry included with the City Walls ticket. Great sunset views.",
    img: "/img/city-walls-panoramio-raki-man-330.jpg",
    price: 3,
    open: 8,
    close: 19,
  },
  {
    id: "rectors-palace",
    name: "Rector's Palace",
    category: "see",
    lat: 42.6403,
    lon: 18.1108,
    blurb:
      "Gothic-Renaissance palace that once housed the Rector of the Ragusan Republic; now the Cultural History Museum.",
    img: "/img/museo-cultural-historico-de-dubrovnik-exterior-001-330.jpg",
    price: 2,
    open: 9,
    close: 18,
  },
  {
    id: "sponza-palace",
    name: "Sponza Palace",
    category: "see",
    lat: 42.6411,
    lon: 18.1106,
    blurb:
      "16th-century palace mixing Gothic and Renaissance styles, once the customs house and mint. Beautiful courtyard.",
    img: "/img/2011-dubrownik-pa-ac-sponza-01-330.jpg",
    price: 1,
    open: 9,
    close: 22,
  },
  {
    id: "franciscan",
    name: "Franciscan Monastery",
    category: "see",
    lat: 42.6418,
    lon: 18.1078,
    blurb:
      "Home to one of the oldest working pharmacies in Europe (since 1317) and a serene Romanesque cloister.",
    img: "/img/dubrovnik-57-330.jpg",
    price: 1,
    open: 9,
    close: 18,
  },
  {
    id: "st-blaise",
    name: "Church of St Blaise",
    category: "see",
    lat: 42.6407,
    lon: 18.1103,
    blurb:
      "Baroque church dedicated to Dubrovnik's patron saint, standing over Luža Square.",
    img: "/img/saint-blaise-s-church-dubrovnik-september-2017-330.jpg",
    hoursNote: "Free · daytime",
  },
  {
    id: "cathedral",
    name: "Dubrovnik Cathedral",
    category: "see",
    lat: 42.6399,
    lon: 18.1104,
    blurb:
      "Baroque cathedral with a treasury of relics. Built over earlier churches, one reputedly funded by Richard the Lionheart.",
    img: "/img/cattedrale-di-dubrovnik-ext-01-330.jpg",
    hoursNote: "Free entry · treasury small fee",
  },
  {
    id: "srd",
    name: "Mount Srđ & Cable Car",
    category: "see",
    lat: 42.6501,
    lon: 18.111,
    blurb:
      "Ride the cable car (or hike) to the summit for the definitive panorama over the walled city and islands.",
    tip: "Sunset is spectacular. There's a restaurant and the Homeland War museum at the top.",
    img: "/img/view-of-dubrovnik-from-atop-the-city-walls-43-30084998281-330.jpg",
    price: 3,
    open: 9,
    close: 24,
  },
  {
    id: "lokrum",
    name: "Lokrum Island",
    category: "see",
    lat: 42.6333,
    lon: 18.1167,
    blurb:
      "Lush car-free island 10 min by ferry from the Old Port — botanical gardens, peacocks, a monastery, and a saltwater 'Dead Sea' swimming spot.",
    tip: "Ferries run regularly in summer from the Old Port. Bring swim gear.",
    img: "/img/isla-de-lokrum-croacia-2014-04-14-dd-01-330.jpg",
    price: 2,
    open: 9,
    close: 20,
    hoursNote: "Ferry from Old Port · ~09:00–20:00",
  },
  {
    id: "banje",
    name: "Banje Beach",
    category: "see",
    lat: 42.642,
    lon: 18.114,
    blurb:
      "The closest beach to the Old Town — a pebble cove with a classic postcard view back to the city walls.",
    tip: "5-min walk from Ploče Gate. Public section is free; sunbeds cost extra.",
    hoursNote: "Public beach · always open",
  },
  {
    id: "cavtat",
    name: "Cavtat",
    category: "see",
    lat: 42.5794,
    lon: 18.2208,
    blurb:
      "Pretty seaside town ~30 min south (near the airport) — a calmer, palm-lined waterfront and easy day trip by boat or bus.",
    img: "/img/cavtat-330.jpg",
    hoursNote: "Day trip · town always open",
  },
  {
    id: "trsteno",
    name: "Trsteno Arboretum",
    category: "see",
    lat: 42.7167,
    lon: 17.9833,
    blurb:
      "Renaissance arboretum ~20 km up the coast — 15th-century gardens and another Game of Thrones location (the Red Keep gardens).",
    img: "/img/arboretum-trsteno-by-pudelek-330.jpg",
    price: 1,
    open: 8,
    close: 19,
  },

  // ————————————————————————— EAT —————————————————————————
  {
    id: "nautika",
    name: "Nautika",
    category: "eat",
    lat: 42.6412,
    lon: 18.1058,
    blurb:
      "Dubrovnik's grande-dame fine-dining spot just outside Pile Gate, with terraces facing Lovrijenac and the sea.",
    tip: "Special-occasion dinner — book ahead. Seafood-forward, smart dress.",
    price: 4,
    open: 11,
    close: 24,
  },
  {
    id: "restaurant-360",
    name: "Restaurant 360",
    category: "eat",
    lat: 42.6423,
    lon: 18.1116,
    blurb:
      "Michelin-starred, set into the city walls above the Old Port. Modern tasting menus with a view over the harbour.",
    tip: "The big-splurge meal. Reserve well in advance; dress up.",
    price: 4,
    open: 18,
    close: 24,
  },
  {
    id: "proto",
    name: "Proto",
    category: "eat",
    lat: 42.6414,
    lon: 18.109,
    blurb:
      "Historic seafood restaurant (since 1886) just off Stradun, with a lovely upper terrace. Classic Dalmatian fish.",
    price: 3,
    open: 11,
    close: 23,
  },
  {
    id: "barba",
    name: "Barba",
    category: "eat",
    lat: 42.6416,
    lon: 18.1088,
    blurb:
      "Casual, fun street-food joint famous for its octopus burger and fresh seafood in a bun. Great cheap-eat.",
    price: 1,
    open: 11,
    close: 23,
  },
  {
    id: "lady-pipi",
    name: "Lady Pi-Pi",
    category: "eat",
    lat: 42.6421,
    lon: 18.1103,
    blurb:
      "Beloved terrace grill high in the upper Old Town — charcoal-grilled meat & fish under a vine canopy.",
    tip: "No reservations and always a queue — arrive early. Worth it for the setting.",
    price: 2,
    open: 11,
    close: 23,
  },
  {
    id: "buza",
    name: "Buža Bar",
    category: "eat",
    lat: 42.6398,
    lon: 18.1102,
    blurb:
      "Literally a 'hole in the wall' — a cliff bar perched on the rocks outside the south walls. Drinks with a swim and sunset.",
    tip: "Cash, drinks only. Follow the 'Cold Drinks' signs through the wall.",
    price: 2,
    open: 9,
    close: 24,
  },
  {
    id: "peppinos",
    name: "Peppino's Gelato",
    category: "eat",
    lat: 42.641,
    lon: 18.1096,
    blurb:
      "The Old Town's favourite artisan gelato — a must for a stroll down Stradun.",
    price: 1,
    open: 10,
    close: 24,
  },
  {
    id: "dolce-vita",
    name: "Dolce Vita",
    category: "eat",
    lat: 42.6414,
    lon: 18.109,
    blurb:
      "Cheerful dessert spot for crêpes, waffles and ice cream just off the main street.",
    price: 1,
    open: 9,
    close: 23,
  },
];
