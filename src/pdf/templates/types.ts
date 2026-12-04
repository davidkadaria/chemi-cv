import type { ComponentType } from 'react';
import type { Resume } from '@/lib/resume';

export type TemplateProps = {
  resume: Resume;
};

export type Template = {
  id: string;
  // Names shown in the template picker.
  name: { ka: string; en: string };
  Document: ComponentType<TemplateProps>;
};
