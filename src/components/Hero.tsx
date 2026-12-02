import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

/** Sarajevo, written the way a site plan marks its location. */
const COORDS = "43.856° N · 18.413° E";

/**
 * Opening sheet: the render fills it, blueprint on the left and the finished
 * house on the right. The name sits over the blueprint in two weights (heavy
 * first name, hairline surname), under a dimension line, like the cover of a
 * set of drawings.
 */
export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-photo">
        {/* Half blueprint, half render: the drawing side sits behind the name. */}
        <Image
          src="/images/hero-blueprint.png"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "40% 50%" }}
        />
      </div>
      <div className="hero-shade" />

      <div className="hero-sheet container">
        <div className="hero-dim" aria-hidden>
          <span dir="ltr">{COORDS}</span>
        </div>

        <p className="hero-issue">
          <span className="hero-issue-no">A-00</span>
          {t.subtitle}
        </p>

        <h1 id="hero-title" className="hero-name">
          <bdi className="hero-first">Fatih</bdi>
          <bdi className="hero-last">Škrijelj</bdi>
        </h1>

        <div className="hero-deck">
          <div className="hero-intro">
            <p className="hero-lead">{t.lead}</p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-solid">
                {t.explore} <Arrow />
              </a>
              <a href="#contact" className="text-link">
                {t.contact}
              </a>
            </div>
          </div>
        </div>
      </div>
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
