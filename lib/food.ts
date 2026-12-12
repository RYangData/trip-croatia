export type Meal = "breakfast" | "lunch" | "dinner";
export type Tier = "michelin" | "special" | "view" | "local";

export type Eatery = {
  name: string;
  meals: Meal[];
  tier: Tier;
  blurb: string;
  price: string; // €, €€, €€€, €€€€
  note?: string;
  open?: number; // opening hour, 24h Croatia local
  close?: number; // closing hour, 24h (may exceed 24 for after-midnight)
};

export const tierMeta: Record<Tier, { label: string; color: string; emoji: string }> = {
  michelin: { label: "Michelin / fine dining", color: "#8b1e3f", emoji: "⭐" },
  special: { label: "Special occasion", color: "#b45309", emoji: "🥂" },
  view: { label: "Instagrammable / sea view", color: "#0e7490", emoji: "📸" },
  local: { label: "Local & casual", color: "#4d7c0f", emoji: "🍴" },
};

// Hours string, e.g. "08:00–23:00".
export function eateryHours(e: Eatery): string {
  if (e.open == null || e.close == null) return "";
  const fmt = (h: number) => `${String(h % 24).padStart(2, "0")}:00`;
  return `${fmt(e.open)}–${e.close === 24 ? "24:00" : fmt(e.close)}`;
}

// Open-now in Croatia local time (UTC+2 in July). null when no hours.
export function eateryOpenNow(e: Eatery, now: Date = new Date()): boolean | null {
  if (e.open == null || e.close == null) return null;
  const h = (now.getUTCHours() + now.getUTCMinutes() / 60 + 2 + 24) % 24;
  if (e.close > 24) return h >= e.open || h <= e.close - 24;
  return h >= e.open && h < e.close;
}

// Curated for the Dubrovnik Old Town & surrounds. Prices are rough per-person.
export const eateries: Eatery[] = [
  // ————— Breakfast —————
  {
    name: "Cogito Coffee (Old Town)",
    meals: ["breakfast"],
    tier: "local",
    blurb:
      "Croatia's cult specialty-coffee roaster. Grab a flat white and a pastry — the go-to caffeine start before hitting the walls.",
    price: "€",
    open: 8,
    close: 20,
  },
  {
    name: "Local bakery (pekara)",
    meals: ["breakfast"],
    tier: "local",
    blurb:
      "Cheapest, most authentic start: burek (flaky meat/cheese pastry) and a coffee. Several along the way into the Old Town.",
    price: "€",
    open: 7,
    close: 20,
  },
  {
    name: "Dalmatino / Corner Café",
    meals: ["breakfast", "lunch"],
    tier: "local",
    blurb:
      "Sit-down full breakfast/brunch — eggs, avocado toast, fresh juice — a short walk off Stradun.",
    price: "€€",
    open: 8,
    close: 22,
  },
  {
    name: "Gradska Kavana Arsenal",
    meals: ["breakfast", "lunch", "dinner"],
    tier: "view",
    blurb:
      "Grand café on Luža Square with a rear terrace right over the Old Port. Lovely spot for a harbour-view morning coffee.",
    price: "€€",
    note: "Terrace faces the old harbour — great photos.",
    open: 8,
    close: 24,
  },

  // ————— Lunch —————
  {
    name: "Barba",
    meals: ["lunch", "dinner"],
    tier: "local",
    blurb:
      "Fun modern street-food joint famed for the octopus burger and seafood in a bun. Quick, tasty, cheap.",
    price: "€",
    open: 11,
    close: 23,
  },
  {
    name: "Lady Pi-Pi",
    meals: ["lunch", "dinner"],
    tier: "view",
    blurb:
      "Vine-shaded terrace high in the upper town — charcoal-grilled meat & fish with a rooftop-and-sea outlook.",
    price: "€€",
    note: "No reservations, always a queue — arrive early.",
    open: 11,
    close: 23,
  },
  {
    name: "Tabasco Pizzeria",
    meals: ["lunch", "dinner"],
    tier: "view",
    blurb:
      "Casual pizza with a terrace looking straight up at the Srđ cable car and city walls. Handy near Pile.",
    price: "€€",
    open: 11,
    close: 23,
  },
  {
    name: "Kamenice",
    meals: ["lunch", "dinner"],
    tier: "local",
    blurb:
      "No-frills Gundulić Square institution for fresh oysters, mussels and fried squid. Great value seafood.",
    price: "€€",
    open: 8,
    close: 22,
  },

  // ————— Dinner —————
  {
    name: "Restaurant 360",
    meals: ["dinner"],
    tier: "michelin",
    blurb:
      "Dubrovnik's Michelin star, set into the ramparts above the Old Port. Modern tasting menus, harbour views.",
    price: "€€€€",
    note: "The big splurge — reserve well ahead, smart dress.",
    open: 18,
    close: 24,
  },
  {
    name: "Nautika",
    meals: ["dinner"],
    tier: "special",
    blurb:
      "The grande-dame fine-diner just outside Pile Gate, terraces facing Fort Lovrijenac and the sea. Classic romantic dinner.",
    price: "€€€€",
    note: "Book ahead; the 'Penatur' terrace has the best view.",
    open: 11,
    close: 24,
  },
  {
    name: "Proto",
    meals: ["lunch", "dinner"],
    tier: "special",
    blurb:
      "Historic seafood house (since 1886) just off Stradun with a leafy upper terrace. Polished Dalmatian fish.",
    price: "€€€",
    open: 11,
    close: 23,
  },
  {
    name: "Restaurant Dubrovnik",
    meals: ["dinner"],
    tier: "special",
    blurb:
      "Refined rooftop dining hidden above Stradun — elegant plates on a quiet terrace among the rooftops.",
    price: "€€€",
    open: 17,
    close: 24,
  },
  {
    name: "Azur",
    meals: ["dinner"],
    tier: "local",
    blurb:
      "Mediterranean-meets-Asian fusion in a pretty little Old Town corner. A fresh change from all the seafood.",
    price: "€€",
    open: 12,
    close: 23,
  },

  // ————— Views / drinks / dessert —————
  {
    name: "Buža Bar",
    meals: ["dinner"],
    tier: "view",
    blurb:
      "The famous 'hole in the wall' — a cliff bar on the rocks outside the south walls. Sunset drinks (and a swim). The photo everyone wants.",
    price: "€€",
    note: "Cash, drinks only. Follow the 'Cold Drinks' signs through the wall.",
    open: 9,
    close: 24,
  },
  {
    name: "Peppino's Gelato",
    meals: ["lunch", "dinner"],
    tier: "local",
    blurb:
      "The Old Town's favourite artisan gelato — the classic Stradun stroll treat.",
    price: "€",
    open: 10,
    close: 24,
  },
];
