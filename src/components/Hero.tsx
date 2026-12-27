import type { Dictionary } from "@/i18n/dictionaries";

import { CoverGallery } from "./CoverGallery";

export function Hero({ t, gallery, photos }: { photos: string[]; t: Dictionary["hero"]; gallery: Dictionary["gallery"] }) {
  return (
    <section id="top" className="cover" aria-labelledby="hero-title">
      <div className="cover-copy" data-enter="">
        <p className="discipline">{t.subtitle}</p>
        <h1 id="hero-title" dir="ltr">Fatih <i>Škrijelj</i></h1>
        <p className="summary">{t.lead}</p>
        <div className="cover-links">
          <a href="#projects">{t.explore} <Arrow /></a>
          <a href="#contact">{t.contact}</a>
        </div>
      </div>
      <CoverGallery key={photos.join()} photos={photos} t={gallery} title={t.subtitle} />
    </section>
  );
}

/** Points forward in the reading direction (mirrored in right-to-left pages by CSS). */
export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="arrow">
      <path
        d="M2 8 H13 M9 4 L13 8 L9 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
