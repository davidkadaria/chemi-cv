import Link from 'next/link';
import type { Dictionary } from '@/get-dictionary';
import type { Locale } from '@/i18nConfig';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { ThemeToggle } from '../ThemeToggle';
import './SiteHeader.css';

type SiteHeaderProps = {
  lang: Locale;
  labels: Dictionary['header'];
};

export function SiteHeader({ lang, labels }: SiteHeaderProps) {
  return (
    <header className="SiteHeader">
      <Link href={`/${lang}`} className="SiteHeader__logo">
        Chemi<span className="SiteHeader__logo-accent">CV</span>
      </Link>
      <span className="SiteHeader__tagline">{labels.tagline}</span>
      <LanguageSwitcher currentLang={lang} />
      <ThemeToggle toLight={labels.toLight} toDark={labels.toDark} />
    </header>
  );
}
