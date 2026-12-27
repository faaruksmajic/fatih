"use client";

import Image from "next/image";
import { useState } from "react";
import { fmt } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";


export function CoverGallery({ t, title, photos }: { photos: string[]; t: Dictionary["gallery"]; title: string }) {
  const [index, setIndex] = useState(0);
  const move = (by: number) => setIndex(i => (i + by + photos.length) % photos.length);
  return (
    <div className="cover-art" dir="ltr">
      <Image key={index} src={photos[index]} fill priority={index === 0}
        alt={fmt(t.imageAlt, { title, n: index + 1 })} quality={90}
        sizes="(max-width: 760px) 100vw, 55vw" />
      {photos.length > 1 && <div className="cover-controls">
        <span aria-live="polite">{String(index + 1).padStart(2, "0")} <b style={{right: `calc(30px + (100% - 60px) * ${1 - (index + 1) / photos.length})`}} /> {String(photos.length).padStart(2, "0")}</span>
        {[-1, 1].map(by => (
          <button key={by} aria-label={by < 0 ? t.prev : t.next} onClick={() => move(by)}>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden style={{transform: `scaleX(${by})`}}>
              <path d="M2 12H21M14 5L21 12L14 19" stroke="currentColor" fill="none" strokeWidth="1.4"/>
            </svg>
          </button>
        ))}
      </div>}
    </div>
  );
}
