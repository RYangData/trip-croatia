"use client";

import dynamic from "next/dynamic";

const FoodMap = dynamic(() => import("@/components/FoodMap"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto max-w-5xl px-6 py-20" aria-busy="true">
      <p className="t-label text-ink-soft">Loading the map…</p>
      <div className="mt-4 h-[380px] w-full animate-pulse rounded-card bg-stone-deep lg:h-[560px]" />
    </div>
  ),
});

export default function FoodMapSection() {
  return <FoodMap />;
}
