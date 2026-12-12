"use client";

import { useEffect, useRef, useState } from "react";

export type Geo = { lat: number; lon: number; accuracy: number } | null;

/**
 * Live geolocation, only active while `on` is true. Watches position so the
 * dot follows you. Never changes map zoom — the caller just plots the coords.
 */
export function useGeo(on: boolean) {
  const [pos, setPos] = useState<Geo>(null);
  const [error, setError] = useState<string | null>(null);
  const watchId = useRef<number | null>(null);

  useEffect(() => {
    if (!on || typeof navigator === "undefined" || !navigator.geolocation) {
      if (!on) setError(null);
      return;
    }
    setError(null);
    watchId.current = navigator.geolocation.watchPosition(
      (p) =>
        setPos({
          lat: p.coords.latitude,
          lon: p.coords.longitude,
          accuracy: p.coords.accuracy,
        }),
      (e) => setError(e.message || "Location unavailable"),
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 }
    );
    return () => {
      if (watchId.current != null) {
        navigator.geolocation.clearWatch(watchId.current);
        watchId.current = null;
      }
    };
  }, [on]);

  return { pos, error };
}
