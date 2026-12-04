// The ids of the templates a resume can use. This file does not load the
// PDF library, so the editor can read it cheaply.
// To add a template: add its id here, its name to the dictionaries and its
// component to this folder (connected in index.ts). Its picture in the
// template picker is made from the sample resume, with no extra work.
export const TEMPLATE_IDS = ['classic', 'modern'] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];
