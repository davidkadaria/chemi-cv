import { SITE_NAME, SITE_URL } from './site';

// What a page says about itself to a search engine, in the words of
// schema.org. The component JsonLd writes it into the page.

export type StructuredData = Record<string, unknown>;

// The builder: an application that runs in the browser and costs nothing.
export function appData(lang: string, description: string): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_NAME,
    url: `${SITE_URL}/${lang}`,
    description,
    inLanguage: lang,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GEL' },
  };
}
