# Design

This page is about the site. How a resume looks is the work of the
templates; see [Adding a template](./adding-a-template.md).

## The idea

A paper form on a desk, filled in with ink, with a yellow highlighter for
what is chosen and what matters. A field is a blank of a form: a label
above and a line to write on. The line being written on is drawn over with
the highlighter.

The dark theme keeps the same parts on a dark desk.

## Change a colour, a size, a spacing

All of them are named once, in `src/styles/variables.css`: first the light
theme, then the dark one. A component uses the names:

```css
color: var(--color-muted);
padding: var(--space-md);
```

| Names                 | What they are             |
| --------------------- | ------------------------- |
| `--color-bg`          | The desk.                 |
| `--color-surface`     | The paper.                |
| `--color-field`       | A blank to write in.      |
| `--color-text`        | The ink.                  |
| `--color-muted`       | Quieter text.             |
| `--color-border`      | A printed line.           |
| `--color-accent`      | Main buttons.             |
| `--color-marker`      | The highlighter.          |
| `--color-accent-soft` | A highlighted background. |
| `--color-danger`      | Removing, and problems.   |

Change a colour in both themes.

These are the colours of the site. The colour of a resume is the visitor's
choice and is kept in the resume (`meta.accent`).

## Fonts

FiraGO, for the interface and for the PDF, so a resume looks in the file
as it does on the screen. `src/styles/fonts.css` names the WOFF2 files for
the interface; `src/pdf/fonts.ts` registers the TTF files for the PDF.
