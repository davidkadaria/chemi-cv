import type { MetadataRoute } from 'next';
import { i18nConfig } from '@/i18nConfig';
import { PAGES, SITE_URL } from '@/lib/site';

// Every page in every language, each with links to its other languages.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) =>
    i18nConfig.locales.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: {
        languages: Object.fromEntries(
          i18nConfig.locales.map((locale) => [
            locale,
            `${SITE_URL}/${locale}${path}`,
          ]),
        ),
      },
    })),
  );
}
