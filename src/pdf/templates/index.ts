import { createElement } from 'react';
import type { ComponentType, ReactElement } from 'react';
import type { DocumentProps } from '@react-pdf/renderer';
import type { Resume } from '@/lib/resume';
import { Classic } from './Classic';
import { Centred } from './Centred';
import { Modern } from './Modern';
import { Profile } from './Profile';
import { Sidebar } from './Sidebar';
import { Split } from './Split';
import { Timeline } from './Timeline';
import { TEMPLATE_IDS } from './list';
import type { TemplateId } from './list';
import type { TemplateProps } from './types';

const DOCUMENTS: Record<TemplateId, ComponentType<TemplateProps>> = {
  classic: Classic,
  modern: Modern,
  sidebar: Sidebar,
  profile: Profile,
  split: Split,
  timeline: Timeline,
  centred: Centred,
};

// The resume as a react-pdf document, in the template it asks for.
// An unknown template falls back to the first one.
export function renderTemplate(resume: Resume) {
  const id = resume.meta.template as TemplateId;
  const Document = DOCUMENTS[id] ?? DOCUMENTS[TEMPLATE_IDS[0]];

  return createElement(Document, { resume }) as ReactElement<DocumentProps>;
}

export { TEMPLATE_IDS };
export type { TemplateProps };
