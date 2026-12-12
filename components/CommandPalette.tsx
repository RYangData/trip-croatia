"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { navGroups } from "@/lib/nav";
import { places } from "@/lib/places";
import Icon from "@/components/Icon";

type Entry = {
  key: string;
  group: "Sections" | "Places on the map" | "Links";
  label: string;
  hint: string;
  run: () => void;
};

const RECENT_KEY = "holiday-palette-recent";

const go = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  history.replaceState(null, "", `#${id}`);
  el.scrollIntoView({ block: "start" });
};

// Everything here already exists on the page: the nine sections, the places
// on the "Must eat & see" map, and outbound links the page already carries.
function buildEntries(): Entry[] {
  const sections: Entry[] = navGroups.flatMap((g) =>
    g.items.map((i) => ({
      key: `s:${i.id}`,
      group: "Sections" as const,
      label: i.label,
      hint: g.label,
      run: () => go(i.id),
    }))
  );
  const kind = { stay: "Stay", see: "See", eat: "Eat" } as const;
  const spots: Entry[] = places.map((p) => ({
    key: `p:${p.id}`,
    group: "Places on the map" as const,
    label: p.name,
    hint: kind[p.category],
    run: () => {
      go("map");
      window.dispatchEvent(new CustomEvent("holiday:place", { detail: p.id }));
    },
  }));
  const open = (href: string) => () =>
    window.open(href, "_blank", "noopener,noreferrer");
  const links: Entry[] = [
    {
      key: "l:kayak",
      group: "Links",
      label: "Sunset kayak tour page",
      hint: "GetYourGuide",
      run: open(
        "https://www.getyourguide.com/en-gb/dubrovnik-l513/dubrovnik-sunset-sea-kayaking-tour-t177486/"
      ),
    },
    {
      key: "l:walls",
      group: "Links",
      label: "City walls info",
      hint: "wallsofdubrovnik.com",
      run: open("https://www.wallsofdubrovnik.com/"),
    },
    {
      key: "l:ultra",
      group: "Links",
      label: "Ultra Europe site",
      hint: "ultraeurope.com",
      run: open("https://ultraeurope.com/"),
    },
    {
      key: "l:credits",
      group: "Links",
      label: "Photo credits",
      hint: "Wikimedia Commons",
      run: open("/credits.txt"),
    },
  ];
  return [...sections, ...spots, ...links];
}

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

// Fuzzy: letters in order. Consecutive and word-start matches score higher.
function score(query: string, text: string): number {
  const q = fold(query).replace(/\s+/g, "");
  const t = fold(text);
  if (!q) return 1;
  let ti = 0;
  let s = 0;
  let streak = 0;
  for (const ch of q) {
    const at = t.indexOf(ch, ti);
    if (at === -1) return 0;
    streak = at === ti ? streak + 1 : 0;
    s += 1 + streak * 2 + (at === 0 || t[at - 1] === " " ? 3 : 0);
    ti = at + 1;
  }
  return s - t.length * 0.01;
}

export default function CommandPalette({
  open,
  onClose,
  mac,
}: {
  open: boolean;
  onClose: () => void;
  mac: boolean;
}) {
  const entries = useMemo(buildEntries, []);
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQ("");
    setCursor(0);
    try {
      setRecent(JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"));
    } catch {
      setRecent([]);
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      returnFocus.current?.focus?.();
    };
  }, [open]);

  // Grouped, in display order. With no query: Recent first, then everything.
  const groups = useMemo(() => {
    const out: { title: string; items: Entry[] }[] = [];
    if (!q.trim()) {
      const rec = recent
        .map((k) => entries.find((e) => e.key === k))
        .filter(Boolean) as Entry[];
      if (rec.length) out.push({ title: "Recent", items: rec });
      for (const title of ["Sections", "Places on the map", "Links"] as const)
        out.push({ title, items: entries.filter((e) => e.group === title) });
      return out;
    }
    const ranked = entries
      .map((e) => ({ e, s: Math.max(score(q, e.label), score(q, e.hint) * 0.6) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s);
    for (const title of ["Sections", "Places on the map", "Links"] as const) {
      const items = ranked.filter((x) => x.e.group === title).map((x) => x.e);
      if (items.length) out.push({ title, items });
    }
    return out;
  }, [q, entries, recent]);

  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  useEffect(() => setCursor(0), [q]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-idx="${cursor}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  if (!open) return null;

  const choose = (e: Entry) => {
    const next = [e.key, ...recent.filter((k) => k !== e.key)].slice(0, 4);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    onClose();
    // Let the dialog unmount and scrolling unlock before moving the page.
    setTimeout(e.run, 0);
  };

  const onKey = (ev: React.KeyboardEvent) => {
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      setCursor((c) => (flat.length ? (c + 1) % flat.length : 0));
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      setCursor((c) => (flat.length ? (c - 1 + flat.length) % flat.length : 0));
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      if (flat[cursor]) choose(flat[cursor]);
    } else if (ev.key === "Escape") {
      ev.preventDefault();
      ev.stopPropagation();
      onClose();
    } else if (ev.key === "Tab") {
      // Two stops only: the field and the close button.
      const els = [inputRef.current, closeRef.current].filter(Boolean) as HTMLElement[];
      const i = els.indexOf(document.activeElement as HTMLElement);
      ev.preventDefault();
      els[(i + 1) % els.length]?.focus();
    }
  };

  let idx = -1;
  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/45 px-3 pt-[10vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={onKey}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the guide"
        className="glass flex max-h-[76vh] w-full max-w-xl flex-col overflow-hidden rounded-card"
        style={{ background: "rgba(250,249,245,0.97)" }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Icon name="search" size={18} className="shrink-0 text-ink-soft" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sections, places and links"
            aria-label="Search sections, places and links"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={flat[cursor] ? `opt-${cursor}` : undefined}
            autoComplete="off"
            spellCheck={false}
            className="t-body min-h-14 w-full bg-transparent text-ink placeholder:text-ink-soft focus:outline-none"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-ink/10 hover:text-ink"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div
          ref={listRef}
          id="palette-list"
          role="listbox"
          aria-label="Results"
          className="min-h-0 flex-1 overflow-y-auto p-2"
        >
          {flat.length === 0 && (
            <p className="t-caption px-3 py-6 text-ink-soft">
              Nothing matches “{q}”. Try a section name such as Packing, or a
              place such as Lokrum.
            </p>
          )}
          {groups.map((g) => (
            <div key={g.title} role="group" aria-label={g.title}>
              <p className="t-label px-3 pb-1 pt-3 text-ink-soft">{g.title}</p>
              {g.items.map((e) => {
                idx += 1;
                const i = idx;
                const on = i === cursor;
                return (
                  <div
                    key={`${g.title}-${e.key}`}
                    id={`opt-${i}`}
                    data-idx={i}
                    role="option"
                    aria-selected={on}
                    onMouseMove={() => setCursor(i)}
                    onClick={() => choose(e)}
                    className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 ${
                      on ? "bg-sea text-white" : "text-ink"
                    }`}
                  >
                    <span className="t-body truncate">{e.label}</span>
                    <span
                      className={`t-caption shrink-0 ${
                        on ? "text-white" : "text-ink-soft"
                      }`}
                    >
                      {e.hint}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <p className="t-caption hidden items-center gap-4 border-t border-line px-4 py-2.5 text-ink-soft sm:flex">
          <span>
            <kbd className="font-body font-semibold text-ink">↑ ↓</kbd> move
          </span>
          <span>
            <kbd className="font-body font-semibold text-ink">Enter</kbd> open
          </span>
          <span>
            <kbd className="font-body font-semibold text-ink">Esc</kbd> close
          </span>
          <span className="ml-auto">
            <kbd className="font-body font-semibold text-ink">
              {mac ? "⌘K" : "Ctrl K"}
            </kbd>{" "}
            from anywhere
          </span>
        </p>
      </div>
    </div>
  );
}
