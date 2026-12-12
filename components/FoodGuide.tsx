"use client";

import { useMemo, useState } from "react";
import {
  eateries,
  tierMeta,
  eateryHours,
  eateryOpenNow,
  type Meal,
  type Tier,
} from "@/lib/food";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";

const meals: { key: Meal | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },
];

const tierOrder: Tier[] = ["michelin", "special", "view", "local"];

export default function FoodGuide() {
  const [meal, setMeal] = useState<Meal | "all">("all");

  const shown = useMemo(
    () =>
      eateries.filter((e) => meal === "all" || e.meals.includes(meal as Meal)),
    [meal]
  );

  return (
    <section id="food" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading
        marker="Where to eat"
        title="Food guide"
        intro={
          <>
            From a Michelin star down to a burek on the go — filter by meal,
            browse by vibe.{" "}
            <span className="font-semibold text-done">Open now</span> is
            computed live in Dubrovnik time; hours are approximate.
          </>
        }
      />

      {/* Meal filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Meal">
        {meals.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setMeal(m.key)}
            aria-pressed={meal === m.key}
            className="btn btn-quiet"
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Grouped by tier */}
      <div className="mt-10 space-y-12">
        {tierOrder.map((tier) => {
          const items = shown.filter((e) => e.tier === tier);
          if (!items.length) return null;
          const t = tierMeta[tier];
          return (
            <Reveal key={tier}>
              <h3 className="t-label flex items-center gap-2 border-b border-line pb-2.5 text-ink-soft">
                <span aria-hidden="true">{t.emoji}</span>
                {t.label}
              </h3>
              <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {items.map((e) => {
                  const open = eateryOpenNow(e);
                  return (
                    <div key={e.name}>
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="t-h3">{e.name}</h4>
                        <span className="t-caption font-semibold text-ink-soft">
                          <span className="sr-only">Price: </span>
                          {e.price}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        {open !== null && (
                          <span
                            className={`tag ${open ? "tag-open" : ""}`}
                            suppressHydrationWarning
                          >
                            {open ? "Open now" : "Closed"}
                          </span>
                        )}
                        {eateryHours(e) && (
                          <span className="t-caption text-ink-soft">
                            {eateryHours(e)}
                          </span>
                        )}
                      </div>
                      <p className="t-body mt-2">{e.blurb}</p>
                      {e.note && (
                        <p className="t-caption mt-2 text-ink-soft">{e.note}</p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-x-5">
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            e.name + " Dubrovnik"
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link t-caption inline-flex min-h-11 items-center"
                          aria-label={`${e.name} on Google Maps (opens in a new tab)`}
                        >
                          Map ↗
                        </a>
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                            e.name + " Dubrovnik restaurant review"
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link t-caption inline-flex min-h-11 items-center"
                          aria-label={`${e.name} reviews on YouTube (opens in a new tab)`}
                        >
                          YouTube ↗
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
