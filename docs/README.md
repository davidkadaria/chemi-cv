# Documentation

How to run, change and publish ChemiCV. Each page covers one kind of work
and can be read alone.

| I want to…                                         | Read                                          |
| -------------------------------------------------- | --------------------------------------------- |
| run the site on my computer                        | [Getting started](./getting-started.md)       |
| understand how a resume becomes a PDF              | [How it works](./how-it-works.md)             |
| add a template                                     | [Adding a template](./adding-a-template.md)   |
| add a field, or a new kind of section, to the form | [Changing the form](./changing-the-form.md)   |
| change a text, a heading, a colour, a link icon    | [Texts and choices](./texts-and-choices.md)   |
| change how the site itself looks                   | [Design](./design.md)                         |
| publish the site, or move it to another address    | [Publishing](./publishing.md)                 |
| fix something that broke                           | [When something breaks](./troubleshooting.md) |

## The short version

- The resume is one document (`src/lib/resume.ts`). The form changes it;
  the templates only read it.
- The PDF is built in the visitor's browser. There is no server and no
  account: the resume is kept in the browser's `localStorage`.
- A template is one file in `src/pdf/templates`. Adding one touches four
  files.
- There are no automated tests. A change to a template is checked by eye:
  `npm run render:sample` writes a PDF of every template to `out/`.
