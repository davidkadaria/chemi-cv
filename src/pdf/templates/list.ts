// The ids of the templates a resume can use. This file does not load the
// PDF library, so the editor can read it cheaply.
// To add a template: add its id here, its name to the dictionaries and its
// component to this folder (connected in index.ts). Its picture in the
// template picker is made from the sample resume, with no extra work.
// The steps in full, and the rules a template keeps, are in
// docs/adding-a-template.md.
export const TEMPLATE_IDS = [
  'classic',
  'modern',
  'sidebar',
  'profile',
  'split',
  'timeline',
  'centred',
] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];

// The templates that print the photo of the person. The others leave it
// out, whether the resume has one or not.
const WITH_PHOTO: readonly string[] = ['sidebar', 'profile'];

export function printsPhoto(template: string) {
  return WITH_PHOTO.includes(template);
}
