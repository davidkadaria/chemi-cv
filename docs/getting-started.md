# Getting started

## What you need

Node.js (the site is developed on 24) and npm.

## Run the site

```
npm install
npm run dev
```

Open `http://localhost:3000`. It sends you to `/ka`, the Georgian
interface; the English one is under `/en`.

A first visit opens the wizard. To see it again, clear the saved resume:
in the browser's developer tools, delete `chemi-cv-resumes-v2` from
`localStorage`, or choose "New CV" in the "My CVs" menu.

## Commands

```
npm run dev            # development server, http://localhost:3000
npm run build          # production build
npm run start          # serve the production build
npm run lint           # look for mistakes in the code
npm test               # the tests, a few seconds
npm run test:watch     # the tests, run again on every change
npm run render:sample  # a PDF of every template, in out/
npm run format         # format every file with Prettier
npm run format:check   # say which files are not formatted
```

Before a commit, run `npm run format`, `npm run lint`, `npx tsc --noEmit`
and `npm test`, and look at what you changed. See [Tests](./testing.md).

## Where things are

```
docs/                  this documentation
public/
  fonts/               FiraGO: TTF for the PDF, WOFF2 for the interface
  sample-photo.png     the grey outline shown in the template picker
scripts/
  render-sample.ts     writes sample PDFs to out/
src/
  app/                 the pages and addresses (Next.js App Router)
  components/          every component in its own folder
  data/                the sample resume, section headings, colours
  dictionaries/        the texts of the interface, ka.json and en.json
  lib/                 the resume document, the store, the ATS check…
  pdf/                 everything that builds or reads the PDF
    templates/         one file for each template
  styles/              colours, sizes, fonts of the interface
tests/                 the tests, and the resumes they print
```

## How the code is written

- Every component has a folder with `index.tsx` and a stylesheet of the
  same name: `Card/index.tsx`, `Card/Card.css`.
- Class names start with the name of the component: `.Card`,
  `.Card__title`, `.Card__title--open`.
- Styles are written for a phone first. Wider screens are added with
  `@media (min-width: 576px)`, `768px` and `992px`.
- CSS is indented with four spaces, the rest with two. `npm run format`
  does it.
