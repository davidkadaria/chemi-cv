# How it works

## The resume document

Everything a visitor types is one object, described in
`src/lib/resume.ts`:

```ts
type Resume = {
  meta: { template; language; accent }; // how it is printed
  personal: { fullName; headline; email; phone; location; photo };
  links: { id; url }[];
  summary: string;
  sections: Section[]; // experience, education, projects, skills,
  //                      languages, and the visitor's own
};
```

It is the single source of truth. The form changes it, the templates only
read it, and the saved file is this object as JSON.

- Dates are kept as `'YYYY-MM'` or `'YYYY'`. An entry that still goes on
  has `current: true`.
- Text can carry `**bold**` and `*italic*`. `src/pdf/Rich.tsx` prints it.
- The photo is a data URL inside the document, or `''`.
  `src/lib/photo.ts` cuts it to a square and makes it small before it is
  kept, so it fits in the browser's storage.

## Where it is kept

`src/lib/store.tsx` holds the document in React state and writes it to
`localStorage` under `chemi-cv-resume-v1` after every change. Nothing is
sent anywhere.

A component changes one value by its path:

```ts
set(['personal', 'email'], value);
set(['sections', 0, 'items', 2, 'position'], value);
```

"Save data" in the toolbar downloads the document as a `.json` file, and
"Open data" reads one back (`src/lib/files.ts`).

A resume saved by an older version of the site may lack a field that was
added later. `withDefaults` in `src/lib/factory.ts` fills such fields in
when a resume is loaded. See [Changing the form](./changing-the-form.md).

## From the document to the PDF

```
resume ──► renderTemplate ──► react-pdf ──► PDF (a Blob)
                                              │
                    ┌─────────────────────────┼───────────────────┐
                    ▼                         ▼                   ▼
              download                pictures of pages      text of pages
                                      (preview, tiles)       (ATS check)
```

- `src/pdf/templates/index.ts` chooses the template the resume asks for.
- `src/pdf/build.ts` builds the PDF with
  [react-pdf](https://react-pdf.org/), in the browser.
- **The preview is not HTML.** `src/pdf/raster.ts` turns the pages of the
  real PDF into pictures with pdf.js, and the preview shows those. What
  the visitor sees is the file they download. The preview is built again
  450 ms after the last change.
- The tiles of the template picker are made the same way, from the sample
  resume (`src/pdf/thumbnail.ts`), in the chosen language and colour.
- The PDF code is large. It is loaded only when it is needed, with
  `import()`, never with the page.

## The form

`src/components/Builder` puts the form and the preview side by side.
`src/components/Editor` is the form: a list of cards, one for each part of
the document. `src/components/ItemEditor` holds the fields of every kind
of section. The sections can be dragged into another order
(`src/components/SortableList`).

Nothing is asked before a section or an entry is deleted. For eight
seconds after it, a line offers to put it back (`src/components/Undo`).

`src/components/Wizard` is shown on a first visit. It asks for the
language, the template and the colour, and how to start: with the
sample, with an empty resume, or from a data file saved earlier.

## The ATS check

Employers often sort applications with software before a person reads
them. `src/lib/ats.ts` scores how well such software could read the
finished PDF. It works on the text that `src/pdf/text.ts` reads back from
the file, so it judges the real result and not the form.

It is a set of simple rules (is there real text, is the name near the top,
can an email, a phone number, dates and the usual headings be found). It
is not a real ATS, and the site says so.

## Languages

There are two, and they are separate things:

- **The language of the interface** is in the address (`/ka`, `/en`). Its
  texts are in `src/dictionaries`.
- **The language of the resume** is `meta.language`. It decides the
  default headings, the names of months and the words "Present" and
  "Summary" in the PDF. A visitor can use the Georgian interface to write
  an English resume.
