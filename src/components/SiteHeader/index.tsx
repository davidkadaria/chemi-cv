import Link from 'next/link';
import type { Dictionary } from '@/get-dictionary';
import type { Locale } from '@/i18nConfig';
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
      <Link href={`/${lang}`} className="SiteHeader__logo">
        chemi<span className="SiteHeader__logo-mark">CV</span>
      </Link>
      <span className="SiteHeader__tagline">{labels.tagline}</span>
      <Link href={`/${lang}/about`} className="SiteHeader__link">
        {nav.about}
      </Link>
      <LanguageSwitcher currentLang={lang} />
      <ThemeToggle toLight={labels.toLight} toDark={labels.toDark} />
    </header>
  );
}
