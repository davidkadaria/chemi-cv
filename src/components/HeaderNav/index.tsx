'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Dictionary } from '@/get-dictionary';
import type { Locale } from '@/i18nConfig';
import './HeaderNav.css';

type HeaderNavProps = {
  lang: Locale;
  labels: Dictionary['nav'];
};

// The pages of the site as links in the header. The one that is open is
// marked with the highlighter.
export function HeaderNav({ lang, labels }: HeaderNavProps) {
  const pathname = usePathname();

  const links = [
    { href: `/${lang}`, text: labels.builder },
    { href: `/${lang}/about`, text: labels.about },
  ];

  return (
    <nav className="HeaderNav" aria-label={labels.label}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={
            pathname === link.href
              ? 'HeaderNav__link HeaderNav__link--active'
              : 'HeaderNav__link'
          }
          aria-current={pathname === link.href ? 'page' : undefined}
        >
          {link.text}
        </Link>
      ))}
    </nav>
  );
}
