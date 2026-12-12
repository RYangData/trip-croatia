"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { navGroups, allSections, type NavGroup } from "@/lib/nav";
import Icon from "@/components/Icon";
import CommandPalette from "@/components/CommandPalette";

// Which section is under the top of the viewport right now.
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      let current: string | null = null;
      for (const s of allSections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          // Sections are not in nav order on the page, so keep the lowest one
          // that has already crossed the line.
          if (
            !current ||
            el.offsetTop > (document.getElementById(current)?.offsetTop ?? 0)
          )
            current = s.id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

export default function SiteNav() {
  const active = useActiveSection();
  const activeGroup = navGroups.find((g) =>
    g.items.some((i) => i.id === active)
  )?.id;
  const [openGroup, setOpenGroup] = useState<NavGroup["id"] | null>(null);
  const [palette, setPalette] = useState(false);
  const [mac, setMac] = useState(true);
  const navRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  // Cmd/Ctrl+K from anywhere; Esc closes an open menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpenGroup(null);
        setPalette((p) => !p);
      } else if (e.key === "Escape") {
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Click outside closes an open menu.
  useEffect(() => {
    if (!openGroup) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (navRef.current?.contains(t) || tabsRef.current?.contains(t)) return;
      setOpenGroup(null);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [openGroup]);

  const closePalette = useCallback(() => setPalette(false), []);

  const groupButton = (g: NavGroup, single: boolean) => {
    const on = activeGroup === g.id;
    const cls = `t-label inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 transition-colors ${
      on ? "bg-ink text-stone" : "text-ink hover:bg-ink/10"
    }`;
    if (single)
      return (
        <a
          href={`#${g.items[0].id}`}
          className={cls}
          aria-current={on ? "true" : undefined}
        >
          {g.label}
        </a>
      );
    return (
      <button
        type="button"
        className={cls}
        aria-expanded={openGroup === g.id}
        aria-controls={`menu-${g.id}`}
        onClick={() => setOpenGroup((o) => (o === g.id ? null : g.id))}
      >
        {g.label}
        <Icon
          name="chevron"
          size={14}
          className={`transition-transform ${
            openGroup === g.id ? "rotate-180" : ""
          }`}
        />
      </button>
    );
  };

  const sheetGroup = navGroups.find((g) => g.id === openGroup);

  return (
    <>
      {/* ——— Top bar: wordmark, four groups (desktop), search ——— */}
      <div className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          ref={navRef}
          className="glass mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full py-1.5 pl-5 pr-1.5"
        >
          <a
            href="#top"
            className="t-h3 inline-flex min-h-11 items-center"
            aria-label="Croatia, back to top"
          >
            Croatia
          </a>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navGroups.map((g) => (
                <li key={g.id} className="relative">
                  {groupButton(g, g.items.length === 1)}
                  {g.items.length > 1 && openGroup === g.id && (
                    <ul
                      id={`menu-${g.id}`}
                      className="glass absolute left-0 top-full mt-3 w-60 rounded-card p-2"
                      style={{ background: "rgba(246,244,239,0.96)" }}
                    >
                      {g.items.map((i) => (
                        <li key={i.id}>
                          <a
                            href={`#${i.id}`}
                            onClick={() => setOpenGroup(null)}
                            aria-current={active === i.id ? "true" : undefined}
                            className={`t-caption flex min-h-10 items-center rounded-lg px-3 font-medium transition-colors hover:bg-ink/10 ${
                              active === i.id ? "text-sea" : "text-ink"
                            }`}
                          >
                            {i.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => {
              setOpenGroup(null);
              setPalette(true);
            }}
            className="t-label inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 bg-card/70 px-4 text-ink transition-colors hover:border-sea hover:text-sea"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <Icon name="search" size={16} />
            <span>Search</span>
            <kbd className="hidden font-body text-ink-soft sm:inline">
              {mac ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
        </div>
      </div>

      {/* ——— Phone: bottom tab bar, four tabs ——— */}
      <nav
        ref={tabsRef}
        aria-label="Sections"
        className="fixed inset-x-0 bottom-0 z-50 px-3 md:hidden"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        {sheetGroup && sheetGroup.items.length > 1 && (
          <ul
            id={`sheet-${sheetGroup.id}`}
            className="glass mb-2 rounded-card p-2"
            style={{ background: "rgba(246,244,239,0.96)" }}
          >
            <li className="t-label px-3 pb-1 pt-2 text-ink-soft">
              {sheetGroup.label}
            </li>
            {sheetGroup.items.map((i) => (
              <li key={i.id}>
                <a
                  href={`#${i.id}`}
                  onClick={() => setOpenGroup(null)}
                  aria-current={active === i.id ? "true" : undefined}
                  className={`t-body flex min-h-12 items-center rounded-lg px-3 font-medium ${
                    active === i.id ? "text-sea" : "text-ink"
                  }`}
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <ul className="glass grid grid-cols-4 rounded-[22px] p-1">
          {navGroups.map((g) => {
            const on = activeGroup === g.id;
            const cls = `flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-2xl transition-colors ${
              on ? "bg-ink text-stone" : "text-ink"
            }`;
            const inner = (
              <>
                <Icon name={g.id} size={20} />
                <span className="t-label" style={{ letterSpacing: "0.06em" }}>
                  {g.short}
                </span>
              </>
            );
            return (
              <li key={g.id}>
                {g.items.length === 1 ? (
                  <a
                    href={`#${g.items[0].id}`}
                    className={cls}
                    onClick={() => setOpenGroup(null)}
                    aria-current={on ? "true" : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={cls}
                    aria-expanded={openGroup === g.id}
                    aria-controls={`sheet-${g.id}`}
                    onClick={() =>
                      setOpenGroup((o) => (o === g.id ? null : g.id))
                    }
                  >
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <CommandPalette open={palette} onClose={closePalette} mac={mac} />
    </>
  );
}
