# Changing the form

## Add a field to an existing part

Say every job should have a field "Team".

1. **The document.** In `src/lib/resume.ts`, add `team: string` to
   `ExperienceItem`.
2. **An empty entry.** In `src/lib/factory.ts`, add `team: ''` to the
   `experience` case of `newItem`.
3. **The sample.** In `src/data/sample.ts`, give the sample entries a
   value, in both languages.
4. **The form.** In `src/components/ItemEditor`, add a field to the
   `experience` case, and its label to `experience` in both dictionaries.
5. **The PDF.** In `src/pdf/templates/Body.tsx`, print it in the
   `experience` case of `sectionEntries`. Every template then shows it.
6. **Old resumes.** A resume saved before this change has no `team`. If
   the code would break on `undefined`, fill it in `withDefaults` in
   `src/lib/factory.ts`, as it is done for `personal.photo`.

TypeScript points at most of these places once step 1 is done.

## Add a kind of section

The visitor can already add sections of their own, with a title, a
subtitle, a date, a text and points. A new built-in kind is worth it only
when it needs other fields.

1. `src/lib/resume.ts`: the type of its entries, and a line in `Section`.
2. `src/lib/factory.ts`: its case in `newItem`.
3. `src/data/headings.ts`: its default heading in both languages.
4. `src/components/AddSection`: its name in `TYPES`, and the text of its
   button in `addSection` in both dictionaries.
5. `src/components/ItemEditor`: its fields, with labels in the
   dictionaries.
6. `src/pdf/templates/Body.tsx`: its case in `sectionEntries`.
7. `src/pdf/templates/Sidebar.tsx`: decide whether it stands in the
   column (`inColumn`).

## Change the key the resume is saved under

`STORAGE_KEY` in `src/lib/store.tsx`. Changing it makes every visitor
start again with no resumes, unless the old key is still read: see how
`loadSaved` reads `OLD_STORAGE_KEY`. Do it only when what is saved changes
so much that the old form cannot be read as it is.
