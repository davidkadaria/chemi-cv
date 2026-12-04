// The ids of the templates a resume can use. This file does not load the
// PDF library, so the editor can read it cheaply.
// To add a template: add its id here, its name to the dictionaries, its
// component to this folder (connected in index.ts) and its small picture to
// components/TemplatePicker.
export const TEMPLATE_IDS = ['classic', 'modern'] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];
