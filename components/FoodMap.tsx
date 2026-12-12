"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import {
  places,
  priceLabel,
  hoursLabel,
  isOpenNow,
  type Place,
} from "@/lib/places";
import { useVisited } from "@/lib/useVisited";
import { useFavourites } from "@/lib/useFavourites";
import { useGeo } from "@/lib/useGeo";
import SectionHeading from "@/components/SectionHeading";
import { withHidden } from "@/components/Hidden";
import Icon from "@/components/Icon";

// Small open/closed word.
function OpenBadge({ place }: { place: Place }) {
  const open = isOpenNow(place);
  if (open === null) return null;
  return (
    <span className={`tag ${open ? "tag-open" : ""}`}>
      {open ? "Open now" : "Closed"}
    </span>
  );
}

type Filter = "all" | "see" | "eat" | "fav";

const catStyle: Record<Place["category"], { color: string; emoji: string; label: string }> = {
  stay: { color: "#7c3aed", emoji: "🏠", label: "Stay" },
  see: { color: "#1d6a89", emoji: "📸", label: "See" },
  eat: { color: "#d46a3c", emoji: "🍴", label: "Eat" },
};

// Teardrop pin — green ✓ if visited, category color + emoji otherwise.
// A favourite gets a gold ring + a little ⭐ badge so it stands out.
function pinIcon(
  L: typeof import("leaflet"),
  color: string,
  emoji: string,
  done: boolean,
  fav: boolean
) {
  const inner = done
    ? `<span style="transform:rotate(45deg);font-size:15px;color:#fff;font-weight:700">✓</span>`
    : `<span style="transform:rotate(45deg);font-size:14px">${emoji}</span>`;
  const ring = fav ? "border:3px solid #e0a100;" : "border:2px solid #fff;";
  const star = fav
    ? `<div style="position:absolute;top:-8px;right:-8px;transform:rotate(45deg);font-size:14px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))">⭐</div>`
    : "";
  return L.divIcon({
    className: "",
    html: `<div style="position:relative;background:${done ? "#1c6b45" : color};width:30px;height:30px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);${ring}box-shadow:0 1px 4px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center">${inner}${star}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });
}

export default function FoodMap() {
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Record<string, Marker>>({});
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Place | null>(null);

  const { has: isVisited, toggle: toggleVisited, visited } = useVisited();
  const { has: isFav, toggle: toggleFav, favs } = useFavourites();
  const [showLoc, setShowLoc] = useState(false);
  const { pos: geo, error: geoError } = useGeo(showLoc);
  const meMarkerRef = useRef<Marker | null>(null);

  const shown = useMemo(
    () =>
      places.filter((p) =>
        filter === "all"
          ? true
          : filter === "fav"
          ? isFav(p.id)
          : p.category === filter
      ),
    [filter, isFav, favs]
  );

  // Scroll the active place's card into view within the list panel.
  useEffect(() => {
    if (!active) return;
    const item = itemRefs.current[active.id];
    const list = listRef.current;
    if (!item || !list) return;
    if (list.scrollHeight > list.clientHeight + 1) {
      // Desktop: the list scrolls on its own, so the map stays in view.
      list.scrollTo({
        top:
          list.scrollTop +
          item.getBoundingClientRect().top -
          list.getBoundingClientRect().top -
          8,
        behavior: "smooth",
      });
    } else {
      item.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [active]);

  // Init map once.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !mapEl.current || mapRef.current) return;

      const map = L.map(mapEl.current, { scrollWheelZoom: true }).setView(
        [42.6455, 18.1],
        14
      );
      L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }
      ).addTo(map);

      places.forEach((p) => {
        const s = catStyle[p.category];
        const icon = pinIcon(L, s.color, s.emoji, false, false);
        const open = isOpenNow(p);
        const openHtml =
          open === null
            ? ""
            : `<span style="color:${open ? "#1c6b45" : "#4d5b62"};font-weight:700">● ${open ? "Open now" : "Closed"}</span>`;
        const meta = [priceLabel(p), hoursLabel(p), openHtml]
          .filter(Boolean)
          .join(" · ");
        const img = p.img
          ? `<img src="${p.img}" alt="" style="width:100%;height:90px;object-fit:cover;border-radius:6px;margin-bottom:5px" loading="lazy"/>`
          : "";
        const gmap = `<a href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:#0b5a75;text-decoration:none">📍 Open in Google Maps →</a>`;
        const popup = `<div style="width:180px">${img}<div style="font-weight:600;color:#16242c">${s.emoji} ${p.name}</div><div style="font-size:11px;color:#4d5b62;margin-top:2px">${meta}</div>${gmap}</div>`;
        const m = L.marker([p.lat, p.lon], { icon })
          .addTo(map)
          .bindPopup(popup, { maxWidth: 200 })
          .on("click", () => {
            setActive(p);
            map.panTo([p.lat, p.lon]);
          });
        markersRef.current[p.id] = m;
      });

      mapRef.current = map;
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Toggle marker visibility on filter change (incl. favourites filter).
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    places.forEach((p) => {
      const m = markersRef.current[p.id];
      if (!m) return;
      const visible =
        filter === "all"
          ? true
          : filter === "fav"
          ? isFav(p.id)
          : p.category === filter;
      if (visible) m.addTo(map);
      else m.remove();
    });
  }, [filter, favs, isFav]);

  // Refresh pin icons when visited/favourites change (no view change).
  useEffect(() => {
    (async () => {
      const L = (await import("leaflet")).default;
      places.forEach((p) => {
        const m = markersRef.current[p.id];
        if (!m) return;
        const s = catStyle[p.category];
        m.setIcon(pinIcon(L, s.color, s.emoji, isVisited(p.id), isFav(p.id)));
      });
    })();
  }, [visited, isVisited, favs, isFav]);

  // Plot a live "you are here" dot — never changes the map view/zoom.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const map = mapRef.current;
      if (!map) return;
      const L = (await import("leaflet")).default;
      if (cancelled) return;
      if (!showLoc || !geo) {
        if (meMarkerRef.current) {
          meMarkerRef.current.remove();
          meMarkerRef.current = null;
        }
        return;
      }
      const icon = L.divIcon({
        className: "",
        html: `<div style="width:18px;height:18px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 0 0 4px rgba(37,99,235,0.3),0 1px 6px rgba(0,0,0,.4)"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      if (meMarkerRef.current) {
        meMarkerRef.current.setLatLng([geo.lat, geo.lon]);
      } else {
        meMarkerRef.current = L.marker([geo.lat, geo.lon], {
          icon,
          zIndexOffset: 1000,
        })
          .addTo(map)
          .bindPopup("You are here");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [showLoc, geo]);

  const focusPlace = (p: Place) => {
    setActive(p);
    mapRef.current?.flyTo([p.lat, p.lon], 17, { duration: 0.6 });
    markersRef.current[p.id]?.openPopup?.();
  };

  // A place picked in the Cmd/Ctrl+K palette: show it here.
  useEffect(() => {
    const onPick = (e: Event) => {
      const p = places.find((x) => x.id === (e as CustomEvent).detail);
      if (!p) return;
      setFilter("all");
      focusPlace(p);
    };
    window.addEventListener("holiday:place", onPick);
    return () => window.removeEventListener("holiday:place", onPick);
  }, []);

  return (
    <section id="map" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading
        marker={<>Dubrovnik Old Town &amp; surrounds</>}
        title={<>Must eat &amp; see</>}
        intro={
          <>
            Tap a pin for details. Icons: 🏠 our apartment, 📸 sights, 🍴 food
            &amp; drink.
          </>
        }
      />
      <p className="t-caption -mt-4 max-w-2xl text-ink-soft">
        <span className="font-semibold text-ink">$–$$$$</span> = rough price ·{" "}
        <span className="font-semibold text-done">Open now</span> /{" "}
        <span className="font-semibold text-ink">Closed</span> computed live in
        Dubrovnik time. Hours are approximate — confirm before you go.
      </p>

      {/* Filter */}
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Show">
        {(["all", "fav", "see", "eat"] as Filter[]).map((f) => {
          const label =
            f === "all"
              ? "Everything"
              : f === "fav"
              ? `Faves${favs.size ? ` (${favs.size})` : ""}`
              : f === "see"
              ? "See"
              : "Eat";
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className="btn btn-quiet"
            >
              {f === "fav" && <Icon name="star" size={14} filled />}
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        {/* Map */}
        <div className="lg:sticky lg:top-24">
          <div
            ref={mapEl}
            role="region"
            aria-label="Map of places to eat and see in Dubrovnik"
            className="h-[380px] w-full overflow-hidden rounded-card border border-line lg:h-[560px]"
          />
          <label className="t-caption mt-3 flex min-h-11 cursor-pointer items-center gap-2.5 font-medium">
            <input
              type="checkbox"
              checked={showLoc}
              onChange={(e) => setShowLoc(e.target.checked)}
              className="h-5 w-5 accent-[#0b5a75]"
            />
            Show my location
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow"
            />
          </label>
          {showLoc && geoError && (
            <p className="t-caption text-ink" role="status">
              Couldn&apos;t get location: {geoError}
            </p>
          )}
          <p className="t-caption mt-1 text-ink-soft">
            Click a place to zoom to it. Tap the <strong>star</strong> to save
            the ones you two want to see (gold ring on the map, filter with
            Faves). Tick <strong>Visited</strong>{" "}
            once you&apos;ve been — the pin
            turns green ✓. Saved on this device.
          </p>
        </div>

        {/* List */}
        <div
          ref={listRef}
          className="space-y-3 overflow-y-auto lg:h-[560px] lg:p-0.5 lg:pr-3"
        >
          {shown.length === 0 && (
            <p className="t-body text-ink-soft">
              No favourites yet — tap the star on places you two want to
              prioritise.
            </p>
          )}
          {shown.map((p) => {
            const s = catStyle[p.category];
            const done = isVisited(p.id);
            const fav = isFav(p.id);
            return (
              <div
                key={p.id}
                ref={(el) => {
                  itemRefs.current[p.id] = el as unknown as HTMLButtonElement;
                }}
                onClick={() => focusPlace(p)}
                data-state={
                  done
                    ? "done"
                    : active?.id === p.id
                    ? "active"
                    : fav
                    ? "fav"
                    : undefined
                }
                className="card relative flex cursor-pointer gap-4 hover:border-ink-soft"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFav(p.id);
                  }}
                  aria-pressed={fav}
                  aria-label={`Favourite ${p.name}`}
                  className={`absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-ink/5 ${
                    fav ? "text-gold-pin" : "text-ink-soft"
                  }`}
                >
                  <Icon name="star" size={20} filled={fav} />
                </button>
                {p.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.img}
                    alt=""
                    loading="lazy"
                    className="h-16 w-16 flex-shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-stone-deep t-h2"
                  >
                    {s.emoji}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="t-h3 pr-9">
                    <button
                      type="button"
                      className="text-left"
                      onClick={(e) => {
                        e.stopPropagation();
                        focusPlace(p);
                      }}
                      aria-label={`${p.name}: show on the map`}
                    >
                      {p.name}
                    </button>
                  </h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="tag">
                      {done ? "✓ " + s.label : s.label}
                    </span>
                    <OpenBadge place={p} />
                    {priceLabel(p) && (
                      <span className="t-caption font-semibold text-ink-soft">
                        {priceLabel(p)}
                      </span>
                    )}
                  </p>
                  <p className="t-caption mt-2 line-clamp-2 text-ink-soft">
                    {p.blurb}
                  </p>
                  {hoursLabel(p) && (
                    <p className="t-caption mt-1 text-ink-soft">
                      {hoursLabel(p)}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleVisited(p.id);
                      }}
                      aria-pressed={done}
                      data-tone="done"
                      className="btn btn-quiet"
                    >
                      {done ? "✓ Visited" : "Mark visited"}
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="btn btn-quiet"
                      aria-label={`${p.name} on Google Maps (opens in a new tab)`}
                    >
                      Maps
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail card */}
      {active && (
        <div className="card mt-5" aria-live="polite">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex flex-wrap items-center gap-1.5">
                <span className="tag">{catStyle[active.category].label}</span>
                <OpenBadge place={active} />
                {priceLabel(active) && (
                  <span className="t-caption font-semibold text-ink-soft">
                    {priceLabel(active)}
                  </span>
                )}
              </p>
              <h3 className="t-h2 mt-2">{active.name}</h3>
              {hoursLabel(active) && (
                <p className="t-caption mt-1 text-ink-soft">
                  {hoursLabel(active)}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
              aria-label="Close details"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
          {active.img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={active.img.replace("-330.jpg", "-960.jpg")}
              alt={active.name}
              className="mt-4 h-56 w-full rounded-xl object-cover sm:h-72"
            />
          )}
          <p className="t-body mt-4 max-w-3xl">{active.blurb}</p>
          {active.tip && (
            <div className="note mt-4 max-w-3xl">
              <p className="t-label text-sea">Tip</p>
              <p className="t-body mt-1.5">{withHidden(active.tip)}</p>
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                active.name + " Dubrovnik"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Google Maps
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                active.name + " Dubrovnik" + (active.category === "eat" ? " review" : "")
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-quiet"
            >
              YouTube
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
