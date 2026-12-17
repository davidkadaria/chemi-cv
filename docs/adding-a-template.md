# Adding a template

A template is a React component that draws the resume with
[react-pdf](https://react-pdf.org/). Adding one touches five files; the
picker, the wizard, the preview and the download then use it with no more
work.

## The steps

1. **Name it.** In `src/pdf/templates/list.ts`, add its id to
   `TEMPLATE_IDS`. Its place in the list is its place in the picker. If it
   prints the photo, add the id to `WITH_PHOTO` too.
2. **Write it.** Copy the nearest existing template to
   `src/pdf/templates/YourName.tsx` and change it.

   | To make…                      | Copy           |
   | ----------------------------- | -------------- |
   | one column, another look      | `Classic.tsx`  |
   | a coloured band on top        | `Modern.tsx`   |
   | a photo beside the name       | `Profile.tsx`  |
   | two columns                   | `Sidebar.tsx`  |
   | entries laid out its own way  | `Timeline.tsx` |
   | headings drawn as a component | `Centred.tsx`  |

3. **Connect it.** In `src/pdf/templates/index.ts`, import the component
   and add it to `DOCUMENTS`.
4. **Describe it.** In both dictionaries, under `templates`, add its
   `name` and a one-line `blurb`.
5. **Give its spacing.** In `src/pdf/templates/layout.ts`, add a row to
   `OWN`: its four margins, the space above a section and the space under
   a heading, in points. The advanced settings begin with these numbers,
   and the density setting makes them smaller or larger.

TypeScript does not compile until steps 3, 4 and 5 are done.

## Spacing and text size come from the layout

A visitor can change the margins, the two gaps and the text size in the
advanced settings. So a template does not write these numbers itself; it
asks for them:

```tsx
const stylesFor = (layout: Layout) =>
  sized(
    {
      page: {
        paddingTop: layout.top,
        paddingRight: layout.right,
        paddingBottom: layout.bottom,
        paddingLeft: layout.left,
        fontSize: 9.5,
      },
      section: { marginTop: layout.sectionGap },
      heading: { marginBottom: layout.headingGap, fontSize: 10 },
    },
    layout.scale,
  );

export function YourName({ resume }: TemplateProps) {
  const layout = layoutOf(resume.meta);
  const styles = stylesFor(layout);
  …
}
```

- `layoutOf(meta)` gives the numbers in points: what the visitor set, or
  the row of `OWN` at the chosen density when nothing is set.
- `sized` multiplies every `fontSize` by `layout.scale`. Write the sizes
  for body text of 9.5 points, as the other templates do. A size given
  outside the styles is multiplied by hand: `size={9 * layout.scale}`.
- A part drawn by a component of its own gets `styles` as a prop (see
  `Heading` in `Modern`).
- A template with no gap under a heading has `null` for it in `OWN`, and
  the form closes that field (see `split`).

## What a template is made of

```tsx
export function YourName({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const labels = PDF_LABELS[meta.language];
  const ink = onPaper(meta.accent);

  return (
    <Document title={personal.fullName} author={personal.fullName}>
      <Page size="A4" style={styles.page}>
        {/* 1. the name, the job title, the contacts, the links */}
        {/* 2. the summary, when there is one */}
        {/* 3. the sections */}
        {printedSections(resume).map((section) => (
          <View key={section.id} style={styles.section}>
            <Headed
              heading={<Text style={styles.heading}>{…}</Text>}
              entries={sectionEntries({ section, resume, styles })}
            />
          </View>
        ))}
      </Page>
    </Document>
  );
}
```

`src/pdf/templates/Body.tsx` does the shared work, so that a resume means
the same in every template:

| From `Body.tsx`   | What it gives                                                     |
| ----------------- | ----------------------------------------------------------------- |
| `printedSections` | The sections to print: the visible ones that are not empty.       |
| `sectionEntries`  | The entries of a section, each as a ready piece.                  |
| `Headed`          | A heading with its entries; the heading stays with the first one. |
| `contactParts`    | The place, the phone number and the email as a list.              |
| `Links`           | The links in a row, each with the icon of its site.               |

`sectionEntries` asks the template for thirteen styles by name: `item`,
`itemHeader`, `itemTitle`, `itemDate`, `itemSub`, `body`, `link`,
`bullets`, `bulletRow`, `bulletDot`, `bulletText`, `skillRow`,
`skillGroup`. A copied template has them all.

A template that lays a section out its own way draws it itself. `Sidebar`
does so for the skills and the languages in its narrow column, `Split` for
its row of heading and content, and `Timeline` for every entry: a date on
the left, the entry on the right.

## react-pdf is not CSS

- Layout is flexbox only. There is no grid, no float and no `gap`; space
  is made with margins.
- Sizes are in points (72 to an inch). An A4 page is 595 by 842.
- A `View` breaks across pages unless it has `wrap={false}`. Every entry
  has it, so a job is never cut in two.
- A `View` with `fixed` is drawn on every page: the colour of the column
  in `Sidebar`.
- Only the font registered in `src/pdf/fonts.ts`, FiraGO, has Georgian
  letters.

## Rules every template keeps

Each of these was learned from a fault.

1. **Text on white uses `onPaper(meta.accent)`**, not `meta.accent`. A
   visitor may pick a pale colour, and pale text on white cannot be read.
   A filled band or column keeps the colour as picked, and chooses its
   text with `isLight` (see `Modern`).
2. **Capitals are made with `latinUpper()`**, not `toUpperCase()`. The
   font has no Georgian capitals, and they would print as empty boxes.
3. **A heading goes through `Headed`**, so it is never the last line of a
   page with its content on the next.
4. **Letter spacing of a heading stays under 1.** With more, software that
   reads resumes sees "E X P E R I E N C E".
5. **The name is the first text in the file.** The ATS check looks for it
   at the top. In `Sidebar` the name is written before the column for this
   reason, though the column stands to its left.
6. **A heading stands on a line of its own** where the layout allows it.
   `Split` does not, and scores 80 in the ATS check for it; its
   description says so.
7. **An address is one long word.** In a narrow column, give it a width
   and let it break (see `Address` in `Sidebar`), or it runs over the text
   beside it. Any other word of more than 30 letters is broken by
   `src/pdf/fonts.ts`.

## Check it

```
npm test
```

prints the new template with five difficult resumes and reads the PDFs
back: nothing lost, nothing off the page, no heading alone at the end of
a page, the name first, the ATS score. A new template is tested with no
test to write. Then look at it:

```
npm run render:sample
```

writes `out/<template>-ka.pdf` and `out/<template>-en.pdf`. Then try, in
the site itself, the resumes that break a layout:

- [ ] a long name and a long job title, in Georgian;
- [ ] a long email and four links;
- [ ] a pale colour, such as `#ffd84a`;
- [ ] a resume of three pages: look at where each page ends;
- [ ] a resume with only a name and one section;
- [ ] with a photo and without one, if the template prints photos;
- [ ] the ATS check: it should give 100 for the sample resume.

## Remove a template

Take it out of the same four places. A resume saved with a template that
no longer exists is printed with the first one in the list.
