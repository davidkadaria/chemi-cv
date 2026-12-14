# ChemiCV

A free CV builder. Fill in the form, pick a template and download the PDF.
There is no account and no server: the data stays in the browser.

The interface is in Georgian and English, and every template is tested with
Georgian text.

## Development

```bash
npm install
npm run dev            # http://localhost:3000
npm run render:sample  # sample PDFs of every template in out/
npm run lint
npm run format
```

Styles are plain CSS with BEM names, one file per component, written
mobile-first with breakpoints at 576px, 768px and 992px. Autoprefixer adds
vendor prefixes for the browsers listed in `package.json`.

## How it works

- `src/lib/resume.ts` describes the resume document. The editor changes it;
  the templates only read it.
- `src/lib/store.tsx` keeps the document in React state and saves it to
  `localStorage`.
- `src/pdf/` builds the PDF in the browser with
  [react-pdf](https://react-pdf.org/). `raster.ts` turns its pages into
  pictures with pdf.js: the preview and the template tiles show those, so
  they match the file the visitor downloads.
- `src/pdf/templates/` holds the templates. `Body.tsx` prints the entries of
  a section for all of them; a template brings its own layout and styles.
  The steps to add one are listed in `list.ts`.
- A resume can carry a photo. It is kept inside the resume as text
  (`src/lib/photo.ts` cuts it to a square and makes it small first), so it
  is saved with everything else. Only the templates named in `list.ts`
  print it.
- `src/components/Wizard` is shown on a first visit: it asks for the
  language, template and colour of the resume before the editor opens.
- `src/components/Editor` is the form. Each card in it changes one part of
  the document; `ItemEditor` holds the fields of every section type.
- `src/lib/ats.ts` scores how well software can read the PDF. It works on
  the text that `src/pdf/text.ts` reads back from the finished file.
- `src/dictionaries/` holds the texts of the interface in both languages.

## Address of the site

Absolute links (sitemap, canonical links, social preview pictures) use the
address in `src/lib/site.ts`. Set `NEXT_PUBLIC_SITE_URL` to change it without
touching the code, for example when the site moves to its own domain.

## Fonts

The PDF and the interface use [FiraGO](https://bboxtype.com/typefaces/FiraGO/),
licensed under the SIL Open Font License (`public/fonts/OFL.txt`).

The files in `public/fonts` are subsets: they keep the Latin, Greek, Cyrillic
and Georgian letters, punctuation and common symbols, which makes them less
than half the size. The TTF files are for the PDF, the WOFF2 files for the
interface. They were made from the original FiraGO 1.001 files with
[fonttools](https://github.com/fonttools/fonttools):

```bash
pyftsubset FiraGO-Regular.ttf --layout-features='*' --name-IDs='*' \
  --unicodes="U+0020-007E,U+00A0-024F,U+0300-036F,U+0370-03FF,U+0400-052F,U+10A0-10FF,U+1C90-1CBF,U+2D00-2D2F,U+2000-206F,U+20A0-20BF,U+2100-214F,U+2190-21FF,U+2200-222F,U+25A0-25FF,U+2713-2714"
# add --flavor=woff2 for the WOFF2 files
```
