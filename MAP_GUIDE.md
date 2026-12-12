# How the map is built (and how to replicate it)

This app's map uses **100% free, open-source tooling — no Google/Mapbox, no API keys, no billing.**

## The stack

| Layer | Choice | Why |
|---|---|---|
| Map engine | **Leaflet** (`leaflet@1.9.4`) | Tiny, open-source, no key |
| Tiles (imagery) | **CARTO Voyager** on **OpenStreetMap** | Free, attractive, no key |
| Place data | Local **TypeScript array** (`lib/places.ts`) | No external DB needed |
| Images | **Wikimedia Commons** thumbnails | Free to hotlink |
| Markers / popups / legend | Custom `L.divIcon` + `bindPopup` + React state | Full control |

Relevant files:
- `lib/places.ts` — the data (id, name, category, lat, lon, blurb, tip, img)
- `components/FoodMap.tsx` — the map, markers, filter legend, list↔map sync, popups
- `components/FoodMapSection.tsx` — a client wrapper that dynamic-imports the map with `ssr:false`

## 1. Install

```bash
npm install leaflet
npm install -D @types/leaflet
```

## 2. Render the map (client component only)

Leaflet touches `window`, so it must run client-side. In Next.js App Router:

```tsx
// FoodMapSection.tsx  — wrapper
"use client";
import dynamic from "next/dynamic";
const FoodMap = dynamic(() => import("./FoodMap"), { ssr: false });
export default function FoodMapSection() { return <FoodMap />; }
```

```tsx
// FoodMap.tsx  — the map itself
"use client";
import { useEffect, useRef } from "react";

useEffect(() => {
  (async () => {
    const L = (await import("leaflet")).default;
    await import("leaflet/dist/leaflet.css");         // the CSS is required
    const map = L.map(el, { scrollWheelZoom: true }).setView([42.6415, 18.108], 15);
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      { attribution: "© OpenStreetMap © CARTO", maxZoom: 19 }
    ).addTo(map);
  })();
}, []);
```

That alone gives you a full pannable/zoomable map. Swap the tile URL to restyle:
- CARTO Positron (light): `.../rastertiles/light_all/...`
- CARTO Dark: `.../rastertiles/dark_all/...`
- Plain OSM: `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`

## 3. Custom pins (the coloured icons)

Instead of the default marker image, use a `divIcon` (pure HTML/CSS) so you can colour
by category and put an emoji inside:

```tsx
const icon = L.divIcon({
  className: "",
  html: `<div style="background:${color};width:30px;height:30px;border-radius:50% 50% 50% 0;
          transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4);
          display:flex;align-items:center;justify-content:center">
          <span style="transform:rotate(45deg)">${emoji}</span></div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});
L.marker([lat, lon], { icon }).addTo(map);
```

## 4. Pop-up on click (and hover)

```tsx
const m = L.marker([lat, lon], { icon })
  .addTo(map)
  .bindPopup(`<strong>${name}</strong><br/>${blurb}`, { maxWidth: 220 });

m.on("click", () => setActive(place));   // drive a React detail card
m.on("mouseover", () => m.openPopup());  // optional: open on hover (desktop)
```

You can put an `<img>` straight into the popup HTML for a photo tooltip — that's how the
image cards on the itinerary map work.

## 5. The legend / filter

The legend is just a `Record` mapping each category to a colour + emoji + label, rendered
as buttons. Clicking a button sets React state that adds/removes markers:

```tsx
const catStyle = {
  see:  { color: "#1d6a89", emoji: "📸", label: "See" },
  eat:  { color: "#d46a3c", emoji: "🍴", label: "Eat" },
  stay: { color: "#7c3aed", emoji: "🏠", label: "Stay" },
};

// toggle visibility when the filter changes
places.forEach((p) => {
  const visible = filter === "all" || p.category === filter;
  visible ? marker.addTo(map) : marker.remove();
});
```

## 6. List ↔ map sync

Clicking a list card flies the map to that pin and opens its popup:

```tsx
onClick={() => {
  setActive(p);
  map.setView([p.lat, p.lon], 16);
  markersById[p.id].openPopup();
}}
```

---

## Adding a "$ price + open/closed" legend (the Meta-style version)

Leaflet has **no places database**, so static data can't know if somewhere is "open now."
Two options:

### Option A — static, free (recommended for a personal trip app)
Add fields to your data and render them yourself. No API, no cost:

```ts
type Place = {
  // ...existing...
  price?: 1 | 2 | 3 | 4;          // → "$", "$$", "$$$", "$$$$"
  hours?: string;                 // e.g. "08:00–24:00" (display only)
};
```
Then in the marker/popup: ``"$".repeat(place.price ?? 0)`` and show the hours text.
You already have `price` strings (€/€€) in `lib/food.ts` — same idea.

### Option B — live "open now" via Google Places (costs money + a key)
Only this gives real-time open/closed. Flow:
1. Get a Google Maps Platform key, enable **Places API**.
2. Server-side, call Place Details with `fields=price_level,opening_hours,geometry`:
   ```
   GET https://maps.googleapis.com/maps/api/place/details/json
       ?place_id=...&fields=name,price_level,opening_hours&key=KEY
   ```
3. Map the response: `price_level` (0–4) → `$`–`$$$$`;
   `opening_hours.open_now` (bool) → green "Open" / grey "Closed" dot.
4. **Cache** results — Place Details is ~$17 / 1000 calls. Never call it from the browser
   (your key would leak); proxy through an API route and cache daily.

Gotchas: not every place has `price_level` (fall back to hiding it); `open_now` can be
wrong on holidays — use `opening_hours.periods` for the real schedule.

You can keep Leaflet for the map and just layer this data on top — you do **not** need to
switch to the Google Maps SDK to get $ and open/closed.
