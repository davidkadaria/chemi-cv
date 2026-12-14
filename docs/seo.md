# The head of a page: search engines and shared links

What every page carries in its `<head>`, checked against the list at
<https://github.com/joshbuchea/HEAD>. Next writes the tags; this page says
where each comes from.

## Where things are set

| What                                                 | Where                                                                    |
| ---------------------------------------------------- | ------------------------------------------------------------------------ |
| charset, viewport                                    | Next, always                                                             |
| title, description, canonical, languages, Open Graph | `pageMetadata` in `src/lib/seo.ts`                                       |
| theme colour, colour scheme                          | `viewport` in `src/app/[lang]/layout.tsx`                                |
| name on a home screen, no phone links, verification  | `metadata` in the same layout                                            |
| icons                                                | `src/app/icon.svg`, `favicon.ico`, `apple-icon.tsx`, `public/icon-*.png` |
| manifest                                             | `src/app/manifest.ts`                                                    |
| robots.txt, sitemap                                  | `src/app/robots.ts`, `src/app/sitemap.ts`                                |
| what a page says about itself (schema.org)           | `src/lib/structured-data.ts`                                             |

## A new page

Give it `generateMetadata` that returns `pageMetadata({ lang, path, title,
description })`, and add its path to `PAGES` in `src/lib/site.ts` for the
sitemap. Every page is shared with the picture of the site.

**Description: 150 characters at most.** A unit test holds the texts to
it.

## What a page says about itself

Search engines read `<script type="application/ld+json">`. The component
`JsonLd` writes it; the objects are made in `src/lib/structured-data.ts`.

| Page        | Says                                        |
| ----------- | ------------------------------------------- |
| the builder | `WebApplication`, free, runs in the browser |

Check a page with <https://search.google.com/test/rich-results> once the
site is public.

## Icons

`src/app/icon.svg` is the drawing. Four files were made from it, and must
be made again with any picture tool when the drawing changes:

| File                           | Size                  | For                              |
| ------------------------------ | --------------------- | -------------------------------- |
| `public/icon-192.png`          | 192                   | the home screen of a phone       |
| `public/icon-512.png`          | 512                   | the same, large                  |
| `public/icon-maskable-512.png` | 512, no round corners | a phone that cuts its own shape  |
| `src/app/favicon.ico`          | 16, 32, 48            | whatever asks for `/favicon.ico` |

`apple-icon.tsx` repeats the drawing in code; change it too.

## Verification of the site

Google Search Console, Yandex Webmaster and Bing Webmaster Tools each
give a code. Set it in the environment of the published site, only the
code, not the whole tag:

```
GOOGLE_SITE_VERIFICATION=
YANDEX_VERIFICATION=
BING_SITE_VERIFICATION=
```

The tag then appears on every page.

## Left out on purpose

- `keywords`: search engines do not read it.
- `robots: index,follow`: it is what a search engine does with no tag.
- Geo tags, Dublin Core, app links, tags of single browsers: nothing
  here uses them.
- The theme colour follows the theme of the device, not the switch in
  the header.
