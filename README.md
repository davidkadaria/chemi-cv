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
- `src/components/Wizard` is shown on a first visit: it asks for the
  language, template and colour of the resume before the editor opens.
- `src/components/Editor` is the form. Each card in it changes one part of
  the document; `ItemEditor` holds the fields of every section type.
- `src/dictionaries/` holds the texts of the interface in both languages.

## Fonts

The PDF and the interface use [FiraGO](https://bboxtype.com/typefaces/FiraGO/),
licensed under the SIL Open Font License (`public/fonts/OFL.txt`).
