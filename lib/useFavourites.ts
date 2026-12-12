"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "holiday-favourites";

/**
 * Shared "want to see" favourites (starred spots), persisted in localStorage.
 * Keyed by place id.
 */
export function useFavourites() {
  const [favs, setFavs] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setFavs(new Set(JSON.parse(raw)));
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback((id: string) => {
    setFavs((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      try {
        localStorage.setItem(KEY, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const has = useCallback((id: string) => favs.has(id), [favs]);

  return { favs, has, toggle };
}
