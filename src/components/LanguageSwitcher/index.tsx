'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { i18nConfig, type Locale } from '@/i18nConfig';
import './LanguageSwitcher.css';

const NAMES: Record<Locale, string> = { ka: 'ქარ', en: 'ENG' };

type LanguageSwitcherProps = {
  currentLang: Locale;
};

export function LanguageSwitcher({ currentLang }: LanguageSwitcherProps) {
  const pathname = usePathname();
  // Remove the current language prefix from the start of the path.
  const pathWithoutLang = pathname.replace(new RegExp(`^/${currentLang}`), '');

  return (
    <nav className="LanguageSwitcher">
      {i18nConfig.locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${pathWithoutLang}`}
          className={
            locale === currentLang
              ? 'LanguageSwitcher__link LanguageSwitcher__link--active'
              : 'LanguageSwitcher__link'
          }
        >
          {NAMES[locale]}
        </Link>
      ))}
    </nav>
  );
}
