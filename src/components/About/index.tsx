import Link from 'next/link';
import type { Dictionary } from '@/get-dictionary';
import type { Locale } from '@/i18nConfig';
import { REPOSITORY_URL } from '@/lib/site';
import { SiteFooter } from '../SiteFooter';
import './About.css';

type AboutProps = {
  lang: Locale;
  labels: Dictionary['about'];
  footer: Dictionary['footer'];
};

// The page that says what the site is. It is plain text made on the
// server, so search engines can read it.
export function About({ lang, labels, footer }: AboutProps) {
  return (
    <>
      <main className="About">
        <h1 className="About__title">{labels.title}</h1>
        <p className="About__lead">{labels.lead}</p>

        <ul className="About__points">
          {labels.points.map((point) => (
            <li key={point.title} className="About__point">
              <h2 className="About__point-title">{point.title}</h2>
              <p className="About__point-text">{point.text}</p>
            </li>
          ))}
        </ul>

        <div className="About__actions">
          <Link href={`/${lang}`} className="About__button">
            {labels.start}
          </Link>
          <a
            href={REPOSITORY_URL}
            className="About__link"
            target="_blank"
            rel="noreferrer"
          >
            {labels.source}
          </a>
        </div>
      </main>
      <SiteFooter labels={footer} />
    </>
  );
}
