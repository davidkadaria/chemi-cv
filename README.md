# ChemiCV

A free CV builder. Fill in the form, pick a template and download the PDF.
There is no account and no server: the data stays in the browser.

The interface is in Georgian and English, and every template is tested with
Georgian text.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run render:sample  # sample PDFs of every template in out/
npm test               # the tests
```

## Documentation

Everything is in [`docs`](./docs/README.md):

- [Getting started](./docs/getting-started.md): commands, and where things
  are.
- [How it works](./docs/how-it-works.md): the resume document, the PDF, the
  preview, the ATS check.
- [Adding a template](./docs/adding-a-template.md): the steps, and the rules
  every template keeps.
- [Changing the form](./docs/changing-the-form.md): a new field, a new kind
  of section.
- [Texts and choices](./docs/texts-and-choices.md): dictionaries, headings,
  colours, link icons, languages.
- [Design](./docs/design.md): how the site itself looks.
- [Tests](./docs/testing.md): what is checked, and what is not.
- [Publishing](./docs/publishing.md): the address, a release, the fonts.
- [When something breaks](./docs/troubleshooting.md).

## In short

- The resume is one document (`src/lib/resume.ts`). The form changes it; the
  templates only read it.
- The PDF is built in the browser with [react-pdf](https://react-pdf.org/).
  The preview shows pictures of that same PDF, so it matches the download.
- The resume is kept in the browser's `localStorage`. There is no server.
- The font is [FiraGO](https://bboxtype.com/typefaces/FiraGO/), under the SIL
  Open Font License.

## Licence

The code is under the [MIT License](./LICENSE). The font keeps its own
licence, in `public/fonts/OFL.txt`.
