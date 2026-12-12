"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "holiday-visited";

/**
 * Persistent "visited" set, backed by localStorage so ticks survive reloads.
 * Keys are stable strings the caller chooses (place id, or `${dayId}:${title}`).
 */
export function useVisited() {
  const [visited, setVisited] = useState<Set<string>>(new Set());

  // Load once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setVisited(new Set(JSON.parse(raw)));
    } catch {
      /* ignore */
    }
  }, []);

  const persist = (next: Set<string>) => {
    setVisited(next);
    try {
      localStorage.setItem(KEY, JSON.stringify([...next]));
    } catch {
      /* ignore */
    }
  };

  const toggle = useCallback((id: string) => {
    setVisited((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(KEY, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const has = useCallback((id: string) => visited.has(id), [visited]);

  return { visited, has, toggle, persist };
}
