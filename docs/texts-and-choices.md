# Texts and choices

## The texts of the interface

```
src/dictionaries/ka.json
src/dictionaries/en.json
```

The two files have the same keys. A key missing from one of them stops the
TypeScript check, because the code reads it.

`"{value} pts"` is filled by the code: keep the name in curly brackets and
move it where the sentence needs it.

The page about the site is the `about` part of the dictionaries.

## The words printed in the PDF

They follow the language of the resume, not of the interface, so they are
not in the dictionaries:

| What                                 | Where                  |
| ------------------------------------ | ---------------------- |
| "Present", "Summary", "Contact"      | `src/pdf/labels.ts`    |
| The default headings of the sections | `src/data/headings.ts` |
| The short names of the months        | `src/lib/format.ts`    |
| The sample resume                    | `src/data/sample.ts`   |

All sample content is made up. Keep it so: no name, company or address of
a real person.

## The suggested colours

`src/data/accents.ts`. Each should be dark enough to carry white text. A
visitor can also pick any colour of their own; the templates darken a pale
one where it is text on white (`onPaper` in `src/lib/color.ts`).

## The icons of links

A link is printed with the mark of its site.

- `src/lib/platform.ts` lists the sites and the hosts that belong to each.
- `src/pdf/LinkIcon.tsx` holds the marks, from
  [Simple Icons](https://simpleicons.org/).

To add a site: add a line to `PLATFORMS`, import its mark in
`LinkIcon.tsx` and add it to `BRANDS`. A link to any other site gets a
globe.

## Add a language of the interface

1. Add it to `locales` in `src/i18nConfig.ts`.
2. Copy `src/dictionaries/en.json`, translate it, and add the file to
   `src/get-dictionary.ts`.
3. Add its short name to `src/components/LanguageSwitcher`.

## Add a language of the resume

This is more work: `ResumeLanguage` in `src/lib/resume.ts`, and then every
place TypeScript points at: the PDF labels, the headings, the months, the
sample resume and the language picker. The font must have its letters; see
[Publishing](./publishing.md) for how the font files were made.
