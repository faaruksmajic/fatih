import Image from "next/image";
import Link from "next/link";
import { AfMark } from "@/components/AfMark";
import { SocialIcon } from "@/components/SocialIcon";
import { Arrow } from "@/components/Hero";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { EMAIL, PHONE, PHONE_HREF, SOCIAL } from "@/lib/site";

/**
 * Closing block shared by every page: a head row (the invitation and the main
 * action), the street render as one wide photograph, then the directory (the
 * mark with one line, four link columns) and the legal row.
 */
export function SiteFooter({ lang, t }: { lang: Locale; t: Dictionary }) {
  const href = (path: string) => localePath(lang, path);
  const year = new Date().getFullYear();
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.contact.mailSubject)}`;

  const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: t.footer.navigate,
      links: [
        { label: t.nav.home, href: href("/#top") },
        { label: t.nav.services, href: href("/#services") },
        { label: t.nav.projects, href: href("/#projects") },
      ],
    },
    {
      title: t.nav.about,
      links: [
        { label: t.nav.about, href: href("/#about") },
        { label: t.nav.tools, href: href("/#tools") },
      ],
    },
    {
      title: t.nav.contact,
      links: [
        // The address and number themselves, so they can be read and copied.
        { label: EMAIL, href: mailto, external: true },
        { label: PHONE, href: PHONE_HREF, external: true },
      ],
    },
  ];

  /** Each network's own colour, shown on hover. */
  const brand: Record<(typeof SOCIAL)[number]["id"], string> = {
    instagram: "#e4405f",
    linkedin: "#0a66c2",
    whatsapp: "#25d366",
  };

  return (
    <footer id="contact" className="close-footer container" aria-labelledby="contact-title">
      <div className="close-head">
        <div>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p className="close-lead">{t.contact.lead}</p>
        </div>
        <a href={mailto} className="btn btn-solid">
          {t.contact.getInTouch} <Arrow />
        </a>
      </div>

      <div className="close-media">
        <Image
          src="/images/footer-bg.jpg"
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
          style={{ objectPosition: "58% 60%" }}
        />
      </div>

      <div className="close-directory">
        <div className="close-brand">
          <Link href={href("/#top")} className="close-logo" aria-label={t.nav.homeLabel}>
            <AfMark className="close-logo-mark" line={18} />
            <bdi>Fatih Škrijelj</bdi>
          </Link>
          <p className="close-lede">{t.hero.subtitle}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} className="close-col" aria-label={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {/* Keeps the number and the address left-to-right on Arabic pages. */}
                      <bdi>{l.label}</bdi>
                    </a>
                  ) : (
                    <Link href={l.href}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <nav className="close-col" aria-label={t.footer.social}>
          <h3>{t.footer.social}</h3>
          <ul className="close-social">
            {SOCIAL.filter((s) => s.href).map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  style={{ ["--brand" as string]: brand[s.id] }}
                >
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="close-legal">
        <p>
          © {year} <bdi>Fatih Škrijelj</bdi>. {t.contact.rights}
        </p>
        <a href="#top" className="close-top">
          {t.footer.backToTop} <span aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  );
}
