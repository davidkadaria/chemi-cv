import type { Metadata } from 'next';
import { i18nConfig } from '@/i18nConfig';
import { SITE_NAME } from './site';

// Canonical URL and hreflang alternates of one page.
// `path` is the part after the language: '' for the builder, '/about'.
// Every page must set its own: a child page does not inherit a correct
// canonical from the layout.
export function localizedAlternates(lang: string, path = '') {
  const languages: Record<string, string> = {};
  for (const locale of i18nConfig.locales) {
    languages[locale] = `/${locale}${path}`;
  }
  languages['x-default'] = `/${i18nConfig.defaultLocale}${path}`;

  return { canonical: `/${lang}${path}`, languages };
}

type PageMetadata = {
  lang: string;
  path: string;
  title: string;
  description: string;
};

// The metadata every page needs: title, description, canonical link and the
// texts shown when the page is shared.
export function pageMetadata({
  lang,
  path,
  title,
  description,
}: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: localizedAlternates(lang, path),
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: `/${lang}${path}`,
      locale: lang === 'ka' ? 'ka_GE' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
