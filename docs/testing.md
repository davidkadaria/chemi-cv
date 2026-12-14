# Tests

```
npm test
```

The tests need no browser and take a few seconds. Run them after any
change.

## What they check

**`tests/templates.test.ts`** prints every template with resumes that have
broken a layout before, and reads each PDF back:

- every name, job and heading is in the PDF, and no text starts off the
  page;
- on a resume of three pages, no heading is left alone at the end of a
  page;
- the name is the first text of the file;
- headings are read as words, not as letters set apart;
- the template prints with a photo and without one;
- the ATS check gives the sample 100 (80 for Split, which is known and
  said in its description);
- a word too long for a narrow column is broken.

The resumes are in `tests/resumes.ts`: the full sample in both languages,
long names with a pale colour, a resume with only a name, one of three
pages, and one as the first version of the site saved it.

A template added to `TEMPLATE_IDS` is tested with no test to write.

**`tests/lib.test.ts`** checks the small pieces: colours, dates, links,
the names of saved files, reading an old resume, changing the language of
a resume, the square kept of a photo, and that both dictionaries hold the
same texts.

## What they cannot tell you

- **Whether a page looks right.** A test can say that a heading is on the
  page, not that it is in a good place. Look at the PDFs:
  `npm run render:sample`.
- **Whether the site works in a browser.** The form, the wizard, dragging,
  the photo and the menus are not tested by a program. Try them by hand
  after a change to them, on a phone too.

## Reading a failure

| The test says                             | Look at                                                       |
| ----------------------------------------- | ------------------------------------------------------------- |
| a heading "is alone at the end of a page" | The heading is not inside `Headed`.                           |
| the text does not start with the name     | Something is written before the name in the template.         |
| `E X P E R I E N C E`                     | The letter spacing of a heading is too wide.                  |
| the ATS score is not 100                  | Run the ATS check in the site: it says which rule failed.     |
| a name or heading is not in the PDF       | The template does not print it, or prints it in another form. |
| the dictionaries differ                   | A text was added to one language only.                        |

More in [When something breaks](./troubleshooting.md).
