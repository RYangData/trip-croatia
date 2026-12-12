"use client";

import { useState } from "react";
import Icon from "@/components/Icon";

export default function Carousel({
  images,
  alt,
  className = "",
  heightClass = "h-56",
}: {
  images: string[];
  alt: string;
  className?: string;
  heightClass?: string;
}) {
  const [i, setI] = useState(0);
  if (!images.length) return null;
  const n = images.length;
  const go = (d: number) => setI((p) => (p + d + n) % n);
  const arrow =
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-white transition-colors hover:bg-ink";

  return (
    <div className={`relative overflow-hidden rounded-xl bg-stone-deep ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={images[i]}
        alt={n > 1 ? `${alt}, photo ${i + 1} of ${n}` : alt}
        loading="lazy"
        className={`w-full ${heightClass} object-cover`}
      />

      {n > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous photo"
            className={`${arrow} left-2`}
          >
            <Icon name="left" size={18} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next photo"
            className={`${arrow} right-2`}
          >
            <Icon name="right" size={18} />
          </button>
          <div
            className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-ink/60 px-2 py-1.5"
            aria-hidden="true"
          >
            {images.map((_, j) => (
              <span
                key={j}
                className={`h-1.5 w-1.5 rounded-full ${
                  j === i ? "bg-white" : "bg-white/45"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
