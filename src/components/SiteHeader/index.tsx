import Link from 'next/link';
import type { Dictionary } from '@/get-dictionary';
import type { Locale } from '@/i18nConfig';
import { LOGO_WORD } from '@/lib/logo';
import { SITE_NAME } from '@/lib/site';
import { HeaderNav } from '../HeaderNav';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { ThemeToggle } from '../ThemeToggle';
import './SiteHeader.css';

type SiteHeaderProps = {
  lang: Locale;
  labels: Dictionary['header'];
  nav: Dictionary['nav'];
};

export function SiteHeader({ lang, labels, nav }: SiteHeaderProps) {
  return (
    <header className="SiteHeader">
      <Link
        href={`/${lang}`}
        className="SiteHeader__logo"
        aria-label={SITE_NAME}
      >
        {/* "ჩემი" in Georgian capitals, drawn: see src/lib/logo.ts. */}
        <svg
          className="SiteHeader__logo-word"
          viewBox={LOGO_WORD.viewBox}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={LOGO_WORD.path} />
        </svg>
        <span className="SiteHeader__logo-mark" aria-hidden="true">
          CV
        </span>
      </Link>
      <HeaderNav lang={lang} labels={nav} />
      {/* The language and the theme stand at the right edge. */}
      <div className="SiteHeader__tools">
        <LanguageSwitcher currentLang={lang} />
        <ThemeToggle toLight={labels.toLight} toDark={labels.toDark} />
      </div>
    </header>
  );
}
