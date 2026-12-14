import { describe, expect, it } from 'vitest';
import en from '@/dictionaries/en.json';
import ka from '@/dictionaries/ka.json';
import { pageMetadata } from '@/lib/seo';
import { appData } from '@/lib/structured-data';

// What every page carries in its head. See docs/seo.md.

describe('the head of a page', () => {
  it('has descriptions that fit a search result', () => {
    for (const dictionary of [en, ka]) {
      for (const text of [
        dictionary.meta.description,
        dictionary.about.metaDescription,
      ]) {
        expect(text.length, text).toBeLessThanOrEqual(150);
      }
    }
  });

  it('names the page in both languages', () => {
    const { alternates } = pageMetadata({
      lang: 'en',
      path: '/about',
      title: 'T',
      description: 'D',
    });
    expect(alternates?.canonical).toBe('/en/about');
    expect(alternates?.languages).toEqual({
      ka: '/ka/about',
      en: '/en/about',
      'x-default': '/ka/about',
    });
  });

  it('shares every page with the picture of the site', () => {
    for (const path of ['', '/about']) {
      const metadata = pageMetadata({
        lang: 'ka',
        path,
        title: 'T',
        description: 'D',
      });
      for (const images of [
        metadata.openGraph?.images,
        metadata.twitter?.images,
      ]) {
        expect((images as { url: string }[])[0].url).toBe(
          '/ka/opengraph-image',
        );
      }
    }
  });

  it('says to search engines that the builder is a free application', () => {
    const data = appData('ka', 'D') as {
      url: string;
      offers: { price: string };
    };
    expect(data['@type' as keyof typeof data]).toBe('WebApplication');
    expect(data.url).toMatch(/\/ka$/);
    expect(data.offers.price).toBe('0');
  });
});
