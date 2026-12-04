import Link from 'next/link';
import type { Locale } from '@/i18nConfig';
import { LanguageSwitcher } from '../LanguageSwitcher';
import './SiteHeader.css';

type SiteHeaderProps = {
  lang: Locale;
  tagline: string;
};

export function SiteHeader({ lang, tagline }: SiteHeaderProps) {
  return (
    <header className="SiteHeader">
      <Link href={`/${lang}`} className="SiteHeader__logo">
        Chemi<span className="SiteHeader__logo-accent">CV</span>
      </Link>
      <span className="SiteHeader__tagline">{tagline}</span>
      <LanguageSwitcher currentLang={lang} />
    </header>
  );
}
