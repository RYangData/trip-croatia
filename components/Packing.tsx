"use client";

import { useEffect, useState } from "react";
import { packing } from "@/lib/packing";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { withHidden } from "@/components/Hidden";

const people = ["Tessie", "Richard"] as const;
type Person = (typeof people)[number];
const storeKey = (p: Person) => `holiday-packing-${p.toLowerCase()}`;

export default function Packing() {
  const [who, setWho] = useState<Person>("Tessie");
  const [checked, setChecked] = useState<Set<string>>(new Set());

  // Load the current person's list (and reload when switching person).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storeKey(who));
      setChecked(raw ? new Set(JSON.parse(raw)) : new Set());
    } catch {
      setChecked(new Set());
    }
  }, [who]);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      try {
        localStorage.setItem(storeKey(who), JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const total = packing.reduce((n, g) => n + g.items.length, 0);
  const done = checked.size;

  return (
    <section id="packing" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading
        marker="Before you go"
        title="Packing list"
        intro="Tuned for 5 summer days — beach, the kayak, one smart dinner, and Ultra — with carry-on only on the flight home. Two separate checklists so you pack independently; each saves on this device."
      />

      {/* Whose list */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex gap-2" role="group" aria-label="Whose list">
          {people.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setWho(p)}
              aria-pressed={who === p}
              className="btn btn-quiet"
            >
              {p}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <p className="t-caption text-ink-soft" aria-live="polite">
            <span className="font-semibold tabular-nums text-ink">
              {done}/{total}
            </span>{" "}
            {who} packed
          </p>
          <div
            className="h-1.5 w-28 overflow-hidden rounded-full bg-stone-deep"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-sea transition-all"
              style={{ width: `${total ? (done / total) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {packing.map((g) => (
          <Reveal key={g.title}>
            <h3 className="t-label flex items-center gap-2 border-b border-line pb-2.5 text-ink-soft">
              <span aria-hidden="true">{g.emoji}</span>
              {g.title}
            </h3>
            <ul className="mt-2">
              {g.items.map((it) => {
                const id = `${g.title}:${it.label}`;
                const on = checked.has(id);
                return (
                  <li key={id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => toggle(id)}
                      className="-mx-2 flex min-h-11 w-[calc(100%+1rem)] items-start gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-ink/5"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border text-xs font-bold transition-colors ${
                          on
                            ? "border-sea bg-sea text-white"
                            : "border-ink-soft text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`t-body block ${
                            on ? "text-ink-soft line-through" : "text-ink"
                          }`}
                        >
                          {it.label}
                        </span>
                        {it.note && (
                          <span className="t-caption block text-ink-soft">
                            {withHidden(it.note)}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
