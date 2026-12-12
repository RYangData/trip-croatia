# Croatia trip companion

A web app for a five-day trip for two to Dubrovnik and Split (8 to 12 July 2026, ending at the Ultra Europe festival). It covers the airport transfer, where we stayed, flights and buses, a day-by-day plan for each city with route maps, a food guide, a "must eat and see" map, trip questions and a shared packing list. It was the first of several trip apps I built, and the later Paris and Nice apps reuse its pattern. It is a personal side project.

The app was built with coding agents working from a written brief and a design spec (`DESIGN.md`), with the owner reviewing each step in a browser. `MAP_GUIDE.md` is a write-up of how the map was built.

Live: https://holiday-app-tan.vercel.app (Vercel project `holiday-app`)

## Features

- **Map** of 23 hand-picked places with Wikimedia Commons photos, a list that stays in sync with the map, category filters, favourites and "visited" ticks (`localStorage`), and an optional live-location dot.
- **Day by day** for Dubrovnik and Split: each day has a numbered walking route on its own map, with times and short notes.
- **Food guide** and **airport transfer** options with Google Maps links.
- **Packing list** with a separate checklist for each traveller.
- **Trip questions** (money, transport, the festival), a grouped section nav, and a **Cmd/Ctrl+K palette**.
- Booking numbers, PINs, seats, phone numbers, prices and street addresses are replaced in the source with a "hidden for privacy" marker (`components/Hidden.tsx`), so they are not in the page source or the build.

## Stack

Next.js (App Router), React 19, TypeScript, Tailwind CSS 3, Leaflet with OpenStreetMap tiles, and `motion` for transitions. There is no backend, and all data lives in `lib/*.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

No environment variables or keys are needed.

## How it works

- Places, days and food are typed arrays in `lib/`. The map, the lists and the command palette all read the same records.
- Leaflet only runs in the browser, so the map is loaded through a client wrapper with `dynamic(..., { ssr: false })`. `MAP_GUIDE.md` walks through this.
- The photos are stored locally in `public/img` instead of being hotlinked, with per-file credits in `public/credits.txt`.

## Known limits

- The content was written for one trip, and times and prices are from July 2026.
- There are no automated tests. `npm run lint` calls `next lint`, which Next.js 16 removed, so there is no working lint script.

## Credits

Every photograph is from Wikimedia Commons. Author, licence and source for each file are in `public/credits.txt` (see `CREDITS.md`). Map tiles © OpenStreetMap contributors. Code is MIT-licensed (`LICENSE`).
