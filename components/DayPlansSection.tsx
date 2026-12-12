"use client";

import dynamic from "next/dynamic";

const DayPlans = dynamic(() => import("@/components/DayPlans"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto max-w-5xl px-6 py-20" aria-busy="true">
      <p className="t-label text-ink-soft">Loading the day plans…</p>
      <div className="mt-4 h-[420px] w-full animate-pulse rounded-card bg-stone-deep lg:h-[600px]" />
    </div>
  ),
});

type Props = {
  city?: "dubrovnik" | "split";
  sectionId?: string;
  marker?: string;
  title?: string;
};

export default function DayPlansSection(props: Props) {
  return <DayPlans {...props} />;
}
