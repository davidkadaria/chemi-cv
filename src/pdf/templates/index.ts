import { createElement } from 'react';
import type { ReactElement } from 'react';
import type { DocumentProps } from '@react-pdf/renderer';
import type { Resume } from '@/lib/resume';
import { Classic } from './Classic';
import type { Template } from './types';

// To add a template: write its component in this folder and list it here.
export const TEMPLATES: Template[] = [
  {
    id: 'classic',
    name: { ka: 'კლასიკური', en: 'Classic' },
    Document: Classic,
  },
];

export function getTemplate(id: string): Template {
  return TEMPLATES.find((template) => template.id === id) ?? TEMPLATES[0];
}

// The resume as a react-pdf document, in the template it asks for.
export function renderTemplate(resume: Resume) {
  const template = getTemplate(resume.meta.template);
  return createElement(template.Document, {
    resume,
  }) as ReactElement<DocumentProps>;
}

export type { Template, TemplateProps } from './types';
