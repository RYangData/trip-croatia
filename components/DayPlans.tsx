"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { days, type Stop } from "@/lib/days";
import Carousel from "@/components/Carousel";
import { useVisited } from "@/lib/useVisited";
import { useGeo } from "@/lib/useGeo";
import SectionHeading from "@/components/SectionHeading";
import { withHidden } from "@/components/Hidden";

const kindStyle: Record<Stop["kind"], { color: string; emoji: string }> = {
  food: { color: "#d46a3c", emoji: "🍴" },
  see: { color: "#1d6a89", emoji: "📸" },
  activity: { color: "#4d7c0f", emoji: "⭐" },
  move: { color: "#64748b", emoji: "🚶" },
  stay: { color: "#7c3aed", emoji: "🏠" },
  run: { color: "#e11d48", emoji: "🏃" },
};

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
// Open Google Maps at the exact coordinates (works anywhere, not just Dubrovnik).
const maps = (lat: number, lon: number) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;

export default function DayPlans({
  city = "dubrovnik",
  sectionId = "days",
  marker = "Day by day",
  title = "Full itinerary",
}: {
  city?: "dubrovnik" | "split";
  sectionId?: string;
  marker?: string;
  title?: string;
} = {}) {
  const cityDays = days.filter((d) => (d.city ?? "dubrovnik") === city);
  const [dayId, setDayId] = useState(cityDays[0].id);
  const day = cityDays.find((d) => d.id === dayId) ?? cityDays[0];
  const reduce = useReducedMotion();

  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const layerRef = useRef<unknown>(null);
  // Markers keyed by the stop's index within day.stops, for list→map focus.
  const markersRef = useRef<Record<number, import("leaflet").Marker>>({});
  const itemRefs = useRef<Record<number, HTMLLIElement | null>>({});
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Visited ticks (persisted) + live location toggle.
  const { has: isVisited, toggle: toggleVisited, visited } = useVisited();
  const [showLoc, setShowLoc] = useState(false);
  const { pos: geo, error: geoError } = useGeo(showLoc);
  const meMarkerRef = useRef<import("leaflet").Marker | null>(null);
  const fittedDayRef = useRef<string | null>(null);
  const key = (idx: number) => `${day.id}:${idx}`;

  // Scroll the active stop's card into view when a pin is clicked on the map.
  useEffect(() => {
    if (activeIdx == null) return;
    itemRefs.current[activeIdx]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [activeIdx]);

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

  // Fly the map to a stop and open its popup (called from list clicks).
  const focusStop = (idx: number) => {
    const m = markersRef.current[idx];
    const s = day.stops[idx];
    if (!m || !mapRef.current || s.lat == null || s.lon == null) return;
    setActiveIdx(idx);
    mapRef.current.flyTo([s.lat, s.lon], 17, { duration: 0.6 });
    m.openPopup();
  };

  // (Re)draw the map whenever the selected day changes.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !mapEl.current) return;

      if (!mapRef.current) {
        mapRef.current = L.map(mapEl.current, { scrollWheelZoom: true });
        L.tileLayer(
          "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
            maxZoom: 19,
          }
        ).addTo(mapRef.current);
      }
      const map = mapRef.current;

      // Clear previous day's layer.
      if (layerRef.current) {
        (layerRef.current as { remove: () => void }).remove();
      }
      const group = L.layerGroup().addTo(map);
      layerRef.current = group;
      markersRef.current = {};

      // Dashed connector through the ordinary (non-route) located stops.
      const stopPts = day.stops
        .filter((s) => s.lat != null && s.lon != null && !s.route)
        .map((s) => [s.lat, s.lon] as [number, number]);
      if (stopPts.length > 1) {
        L.polyline(stopPts, {
          color: "#1d6a89",
          weight: 3,
          opacity: 0.5,
          dashArray: "6 8",
        }).addTo(group);
      }
      // Bounds should also include any route waypoints (they extend furthest).
      const latlngs = [
        ...stopPts,
        ...day.stops.flatMap((s) => s.route ?? []),
      ];

      // Numbered markers with rich image tooltips. Keyed by real stop index.
      let n = 0;
      day.stops.forEach((s, idx) => {
        if (s.lat == null || s.lon == null) return;
        const st = kindStyle[s.kind];
        const done = isVisited(key(idx));

        // Route stop (a run): draw a solid line through its waypoints +
        // small numbered checkpoint dots, and use a runner marker.
        if (s.route && s.route.length > 1) {
          L.polyline(s.route, {
            color: st.color,
            weight: 4,
            opacity: 0.85,
          }).addTo(group);
          s.route.slice(1, -1).forEach((wp, wi) => {
            L.marker(wp, {
              icon: L.divIcon({
                className: "",
                html: `<div style="background:#fff;width:18px;height:18px;border-radius:50%;border:2px solid ${st.color};display:flex;align-items:center;justify-content:center;color:${st.color};font-size:10px;font-weight:700">${wi + 1}</div>`,
                iconSize: [18, 18],
                iconAnchor: [9, 9],
              }),
            }).addTo(group);
          });
          const rIcon = L.divIcon({
            className: "",
            html: `<div style="background:${st.color};width:30px;height:30px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;font-size:16px">🏃</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15],
          });
          const rm = L.marker([s.lat, s.lon], { icon: rIcon })
            .addTo(group)
            .bindPopup(
              `<div style="width:190px"><div style="font-weight:600;color:#16242c">🏃 ${s.title}</div><a href="${s.link?.href}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:#0b5a75;text-decoration:none">📍 Open route in Google Maps →</a></div>`,
              { maxWidth: 210 }
            )
            .on("click", () => setActiveIdx(idx));
          rm.on("mouseover", () => rm.openPopup());
          markersRef.current[idx] = rm;
          return;
        }

        n += 1;
        const icon = L.divIcon({
          className: "",
          html: done
            ? `<div style="background:#1c6b45;width:28px;height:28px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;font-weight:700">✓</div>`
            : `<div style="background:${st.color};width:28px;height:28px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700">${n}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        const img = s.images?.[0]
          ? `<img src="${s.images[0]}" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:8px;margin-bottom:6px" loading="lazy"/>`
          : "";
        const gotTag = s.got
          ? `<div style="font-size:11px;color:#8b1e3f;margin-top:3px">🐉 ${s.got}</div>`
          : "";
        const gmap = `<a href="${maps(s.lat, s.lon)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:#0b5a75;text-decoration:none">📍 Open in Google Maps →</a>`;
        const card = `<div style="width:200px">${img}<div style="font-weight:600;color:#16242c">${st.emoji} ${n}. ${s.title}</div><div style="font-size:11px;color:#4d5b62;margin-top:1px">${s.time}</div>${gotTag}${gmap}</div>`;
        const m = L.marker([s.lat, s.lon], { icon })
          .addTo(group)
          .bindPopup(card, { maxWidth: 220 })
          .on("click", () => setActiveIdx(idx));
        // Hover opens the image tooltip on desktop; tap still works on mobile.
        m.on("mouseover", () => m.openPopup());
        markersRef.current[idx] = m;
      });

      // Only reframe when the DAY changes — not when ticking visited pins.
      if (fittedDayRef.current !== day.id) {
        fittedDayRef.current = day.id;
        if (latlngs.length) {
          map.fitBounds(L.latLngBounds(latlngs).pad(0.2));
        } else {
          map.setView(day.center, day.zoom);
        }
      }
      setTimeout(() => map.invalidateSize(), 50);
    })();
    return () => {
      cancelled = true;
    };
  }, [day, visited]);

  // Number the located stops for the timeline labels too.
  let counter = 0;

  return (
    <section id={sectionId} className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading marker={marker} title={title} />

      {/* Day toggle */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Plan">
        {cityDays.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setDayId(d.id);
              setActiveIdx(null);
            }}
            aria-pressed={dayId === d.id}
            className="btn btn-quiet"
          >
            {d.label}
          </button>
        ))}
      </div>

      <p className="t-body mt-5 max-w-2xl text-ink-soft">{day.subtitle}</p>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        {/* Timeline — scrollable, matched to the map height on desktop */}
        <AnimatePresence mode="wait">
        <motion.ol
          key={dayId}
          className="space-y-3 lg:h-[600px] lg:overflow-y-auto lg:p-0.5 lg:pr-3"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {day.stops.map((s, i) => {
            const st = kindStyle[s.kind];
            const isRoute = !!s.route;
            const hasPin = s.lat != null && s.lon != null;
            if (hasPin && !isRoute) counter += 1;
            const num = hasPin && !isRoute ? counter : null;
            const isActive = activeIdx === i;
            const done = hasPin && !isRoute && isVisited(key(i));
            return (
              <li
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                onClick={hasPin ? () => focusStop(i) : undefined}
                data-state={done ? "done" : isActive ? "active" : undefined}
                className={`card ${hasPin ? "cursor-pointer hover:border-ink-soft" : ""}`}
              >
                <div className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="t-caption flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full font-semibold text-white"
                    style={{ background: done ? "#1c6b45" : st.color }}
                  >
                    {done ? "✓" : num ?? st.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="t-label tabular-nums text-sea">{s.time}</p>
                    <h3 className="t-h3 mt-1">
                      {hasPin ? (
                        <button
                          type="button"
                          className="text-left"
                          onClick={(e) => {
                            e.stopPropagation();
                            focusStop(i);
                          }}
                          aria-label={`${s.title}: show on the map`}
                        >
                          {s.title}
                        </button>
                      ) : (
                        s.title
                      )}
                    </h3>
                    {(s.got || done) && (
                      <p className="mt-2 flex flex-wrap gap-1.5">
                        {done && <span className="tag tag-open">Visited</span>}
                        {s.got && <span className="tag">🐉 {s.got}</span>}
                      </p>
                    )}
                    <p className="t-caption mt-2 text-ink-soft">
                      {withHidden(s.desc)}
                    </p>
                  </div>
                </div>

                {s.images && s.images.length > 0 && (
                  <div className="mt-4">
                    <Carousel
                      images={s.images}
                      alt={s.title}
                      heightClass="h-44"
                    />
                  </div>
                )}

                <div
                  className="mt-4 flex flex-wrap gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {hasPin && !isRoute && (
                    <button
                      type="button"
                      onClick={() => toggleVisited(key(i))}
                      aria-pressed={!!done}
                      data-tone="done"
                      className="btn btn-quiet"
                    >
                      {done ? "✓ Visited" : "Mark visited"}
                    </button>
                  )}
                  {s.link && (
                    <a
                      href={s.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-quiet"
                    >
                      {s.link.label}
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                  {(s.kind === "see" ||
                    s.kind === "activity" ||
                    s.got ||
                    s.kind === "food") && (
                    <a
                      href={yt(
                        s.got
                          ? `${s.title.split("—")[0]} Dubrovnik Game of Thrones filming location`
                          : `${s.title} Dubrovnik`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-quiet"
                      aria-label={`${s.title} on YouTube (opens in a new tab)`}
                    >
                      YouTube
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {s.lat != null && s.lon != null && !isRoute && (
                    <a
                      href={maps(s.lat, s.lon)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-quiet"
                      aria-label={`${s.title} on Google Maps (opens in a new tab)`}
                    >
                      Map
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </motion.ol>
        </AnimatePresence>

        {/* Map */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div
            ref={mapEl}
            role="region"
            aria-label={`Map of ${day.label}`}
            className="h-[420px] w-full overflow-hidden rounded-card border border-line lg:h-[600px]"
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
            Tick <strong>Mark visited</strong> on a card to check it off — the
            pin turns into a green ✓ and it saves on this device. Click a stop to
            zoom to it; hover a pin for a photo.
          </p>
        </div>
      </div>
    </section>
  );
}
