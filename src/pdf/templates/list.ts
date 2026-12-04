// The templates a resume can use: only their ids and names. This file does
// not load the PDF library, so the editor can read it cheaply.
// To add a template: list it here, write its component in this folder and
// connect the two in index.ts.
export const TEMPLATES = [
  { id: 'classic', name: { ka: 'კლასიკური', en: 'Classic' } },
] as const;

export type TemplateId = (typeof TEMPLATES)[number]['id'];
