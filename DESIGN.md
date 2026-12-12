---
name: Bura Light
idea: A pocket guide read in the hard, clear light that follows the bura wind. Limestone paper, Adriatic ink, one deep-sea blue for everything you can press, frosted paper over the view from Mount Srđ.
fonts:
  display: Literata (variable, weights 200-900, roman and italic, optical sizes). SIL OFL 1.1, Google Fonts via next/font. Used at 400 and 500 only.
  text: Outfit (variable, weights 100-900, roman only). SIL OFL 1.1, Google Fonts via next/font. Used at 400, 500 and 600.
  note: font-synthesis is off. Outfit has no italic, so <em> and the hero line use Literata italic instead of a faked slant. No monospace; times and booking numbers use Outfit with tabular figures.
  why: Literata was drawn for long reading on small screens (it is the Google Play Books face), which is what a trip guide is on a phone at a bus stop. Outfit is a plain geometric sans that stays legible at 12px in labels and buttons. The pairing is not used by any of the owner's other apps.
colours:
  stone: "#f6f4ef  page background"
  stone-deep: "#ebe7de  tags, image placeholders, progress track"
  card: "#fffefb  the one card surface"
  ink: "#16242c  headings and body (14.4:1 on stone, 15.7:1 on card)"
  ink-soft: "#4d5b62  secondary text (6.4:1 on stone, 7.0:1 on card, 5.7:1 on stone-deep)"
  sea: "#0b5a75  the one accent: primary button, pressed state, links, labels (7.0:1 on stone; white on sea 7.7:1)"
  sea-deep: "#084559  primary button hover (white on it 10.5:1)"
  line: "#dcd6c8  hairlines and card borders"
  done: "#1c6b45  visited and open-now (5.6:1 on its tint #e4f1ea; white on it 6.5:1)"
  gold-pin: "#e0a100  favourite star and ring, never text"
  map-kinds: "food #d46a3c, see #1d6a89, activity #4d7c0f, move #64748b, stay #7c3aed, run #e11d48. Pin colours on the maps only; they were in the app before and tell stop kinds apart."
type:
  display: Literata 400, clamp(3.5rem, 13vw, 8rem), line-height 0.95, tracking -0.02em
  h1: Literata 400, clamp(2rem, 4.5vw, 3rem), line-height 1.08, tracking -0.015em
  h2: Literata 500, 1.375rem, line-height 1.2
  h3: Literata 500, 1.125rem, line-height 1.3
  body: Outfit 400, 1rem, line-height 1.6
  caption: Outfit 400, 0.875rem, line-height 1.5
  label: Outfit 600, 0.75rem, uppercase, tracking 0.12em, line-height 1.3
shape:
  radius: 16px for the card, maps, menus and the palette; 12px for photographs inside a card; 999px for buttons, tags and the nav
  card: "#fffefb, 1px line border, 20px padding, no shadow. Selected, visited and favourite change the border colour only."
  glass: stone at 84% (96% for menus, 97% for the palette), blur 18px, saturate 1.3, 1px inner highlight, two-layer shadow
  buttons: one pill, 40px tall (44px on touch screens). Primary is solid sea. Quiet is an outline that fills with sea when pressed.
motion:
  ease: cubic-bezier(0.22, 1, 0.36, 1)
  ui: 180-300 ms
  scroll: sections rise in once as they enter the view
  reduced: with reduced motion on, nothing animates and everything is visible
---

# Bura Light

The trip guide for Richard and Tessie's five days in Dubrovnik and Split, 8-12 July 2026. It is a single page used on a phone during the trip: how to get in from the airport, where the beds are, what to do each day, where to eat, the map, travel legs, questions and a packing list.

The earlier look (pink and lavender glows drifting behind the page, a grid overlay, film grain, glowing pill buttons, Fraunces with Instrument Sans) is gone. The content, the order of sections and every feature are the same.

## What makes it this page

1. The view of the Old Town and Lokrum from Mount Srđ, full width, with the cover of the guide on a sheet of frosted paper over it.
2. One deep-sea blue. If something is blue you can press it or it is telling you where you are.
3. Literata for names of places and days; Outfit for everything you scan.
4. A floating pill of navigation: four groups on a desktop, four tabs at the bottom of a phone, and a search that knows every section and every place on the map.

## Rules

- Seven text styles (`.t-display`, `.t-h1`, `.t-h2`, `.t-h3`, `.t-body`, `.t-caption`, `.t-label`). Nothing else, and no arbitrary pixel sizes in components.
- One card (`.card`). Emphasis comes from type, a tag or spacing. State (selected, visited, favourite) changes the border colour, not the card.
- Glass only over the hero photograph, as the navigation, and as the search palette. Text on glass must stay at 7:1 or better; if it drops, raise the opacity.
- One primary button per view. Everything else is the quiet pill or a text link.
- Interface icons come from one set (Lucide, 24px grid, 1.75 stroke) in `components/Icon.tsx`. Emoji stay only where they are data: map pins and their legend, packing groups, food tiers, travel modes.
- The hero button's hover text is counted from `lib/days.ts` (plans and stops). Add a plan there and it updates.
- Navigation groups live in `lib/nav.ts` and feed the top bar, the tab bar and the palette.
- Every photograph is a file in `public/img`. Add its author, licence and source to `public/credits.txt` in the same change.
- Touch targets are at least 44px on touch screens. Keyboard focus is a 2px sea outline.

## Private details

Booking references, PINs, phone numbers, street addresses, seat numbers and prices paid are not in the source. The data carries a marker such as `[[hidden:booking reference]]` and `components/Hidden.tsx` draws it as a dashed chip reading "booking reference hidden" (screen readers hear "hidden for privacy"). Never put a real value back and blur it; a blurred value is still in the page.

## Never

- Purple, pink or blue gradients, glows, drifting blobs, grid overlays, numbered section labels.
- A second card style, a second accent, or a size outside the scale.
- Hotlinked photographs.
- Invented numbers, names, prices or reviews. Every figure on the page comes from the trip data.

## Navigation

| Group | Sections |
|---|---|
| Getting there | Airport transfer, Where we're staying, Travel & flights |
| Dubrovnik | Day by day, Food guide, Must eat & see map |
| Split & Ultra | Split, day by day |
| Before you go | Trip questions, Packing list |

Search opens with the Search button or Cmd/Ctrl+K. It lists Recent, Sections, Places on the map (choosing one opens it on the map) and Links the page already carries.

## Maps

Leaflet 1.9 with the standard OpenStreetMap tiles (no key). The CARTO Voyager tiles the app used before now return an "API key required" image, so they were replaced. Attribution is shown on each map: © OpenStreetMap contributors (ODbL).

## Credits and licences

- Literata and Outfit: SIL Open Font License 1.1.
- Icons: Lucide, ISC licence.
- Map data: © OpenStreetMap contributors, ODbL.
- Photographs: 61 images from Wikimedia Commons, downloaded on 25 November 2026 and stored in `public/img`. Licences are CC BY-SA 4.0 (27), CC BY-SA 3.0 (11), CC BY 2.0 (7), public domain (5), CC BY 3.0 (4), CC BY 4.0 (3) and CC BY-SA 2.0 (2). Author, licence and source page for each file are in `public/credits.txt`, which the page footer links to. Files were resized by Wikimedia's thumbnailer and not otherwise changed.

| File | Subject | Author | Licence |
|---|---|---|---|
| panorama-of-dubrovnik-as-seen-from-sr-september-2017-*.jpg (hero) | Dubrovnik from Mount Srđ | Martin Falbisoner | CC BY-SA 4.0 |
