# When something breaks

## In a template

| What you see                              | Cause and fix                                                                                                        |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Empty boxes in place of Georgian headings | `toUpperCase()` was used. Use `latinUpper()` from `src/pdf/fonts.ts`.                                                |
| Empty boxes in place of other letters     | The font files do not have them. See the fonts in [Publishing](./publishing.md).                                     |
| Headings or links too pale to read        | `meta.accent` was used for text on white. Use `onPaper(meta.accent)`.                                                |
| A heading alone at the bottom of a page   | The heading is not inside `Headed`.                                                                                  |
| An entry cut in two by the end of a page  | Its `View` lacks `wrap={false}`.                                                                                     |
| Text runs out of a narrow column          | A long word with no spaces, most often an address. Give it a width and let it break; see `Address` in `Sidebar.tsx`. |
| `gap` or a grid does nothing              | react-pdf has flexbox only. Use margins.                                                                             |
| The ATS check lost points for "headings"  | Too much letter spacing, or a heading that shares its line with other text.                                          |
| The ATS check cannot find the name        | Some other text comes before the name in the file.                                                                   |
| The new template is not in the picker     | Its id is missing from `TEMPLATE_IDS` in `src/pdf/templates/list.ts`.                                                |

## In the site

| What you see                                 | Cause and fix                                                                                                                                                  |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The preview says it could not be made        | The template threw an error. Open the browser console: the message is there.                                                                                   |
| The preview does not change                  | It is built 450 ms after the last change. If it stays, look at the console.                                                                                    |
| The wizard does not appear                   | A resume is saved. Delete `chemi-cv-resumes-v2` (and `chemi-cv-resume-v1`, if it is there) from `localStorage`.                                                |
| Opening a data file is refused               | The file is not a resume saved by the site (`isResume` in `src/lib/factory.ts`).                                                                               |
| An old resume breaks after a field was added | Fill the field in `withDefaults` in `src/lib/factory.ts`.                                                                                                      |
| A photo is refused                           | The browser cannot read that kind of picture. JPEG and PNG always work.                                                                                        |
| The resume is gone                           | It lives in one browser. Another browser, a private window or cleared site data starts empty. "Save this CV as a data file" in the "My CVs" menu keeps a copy. |

## A change does not show

Reload the page. If it still does not show, stop the development server,
delete the `.next` folder and start it again.
