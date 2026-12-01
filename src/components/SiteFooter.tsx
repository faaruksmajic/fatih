import Image from "next/image";
import Link from "next/link";
import { AfMark } from "@/components/AfMark";
import { Arrow } from "@/components/Hero";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { EMAIL, PHONE_HREF, SOCIAL } from "@/lib/site";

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
        { label: t.contact.email, href: mailto, external: true },
        { label: t.contact.phone, href: PHONE_HREF, external: true },
      ],
    },
    {
      title: t.footer.social,
      links: SOCIAL.filter((s) => s.href).map((s) => ({ label: s.label, href: s.href, external: true })),
    },
  ];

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
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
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
