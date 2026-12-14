# Publishing

The site is published on Vercel, at `https://chemi-cv.vercel.app`. It is
a Next.js application with no server code of its own, no database and no
environment variables that it needs.

## The address

`src/lib/site.ts` holds:

- `SITE_URL`: the address of the site, used in the sitemap, in canonical
  links and in the pictures of shared links. To publish at another address
  without changing the file, set the environment variable
  `NEXT_PUBLIC_SITE_URL` on the host.
- `SITE_NAME`.
- `AUTHOR_URL`: where the logo in the footer leads.
- `REPOSITORY_URL`: where the "Source code" button of the About page
  leads. The button works for a visitor only while the repository is
  public.

## Before a release

- [ ] `npm run format:check`, `npm run lint` and `npm run build` pass.
- [ ] `npm run render:sample`, and a look at the PDFs in `out/`.
- [ ] The site was tried on a phone: the form, the preview, the download.
- [ ] A resume saved before the change still opens.

## What is already there

An icon, `robots.txt`, `sitemap.xml`, a web manifest and a picture for
shared links, all in `src/app`.

## Fonts

FiraGO is under the SIL Open Font License (`public/fonts/OFL.txt`).

The files in `public/fonts` are subsets: they keep the Latin, Greek,
Cyrillic and Georgian letters, punctuation and common symbols, which makes
them less than half the size. They were made from the original FiraGO
1.001 files with [fonttools](https://github.com/fonttools/fonttools):

```bash
pyftsubset FiraGO-Regular.ttf --layout-features='*' --name-IDs='*' \
  --unicodes="U+0020-007E,U+00A0-024F,U+0300-036F,U+0370-03FF,U+0400-052F,U+10A0-10FF,U+1C90-1CBF,U+2D00-2D2F,U+2000-206F,U+20A0-20BF,U+2100-214F,U+2190-21FF,U+2200-222F,U+25A0-25FF,U+2713-2714"
# add --flavor=woff2 for the WOFF2 files
```

A letter outside these ranges prints as an empty box in the PDF. To
support another script, make the files again with its range added.
