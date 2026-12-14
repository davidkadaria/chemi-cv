import { SAMPLE_CUSTOM_HEADING, SECTION_HEADINGS } from '@/data/headings';
import { uid } from './resume';
import type {
  Resume,
  ResumeLanguage,
  ResumeLink,
  Section,
  SectionType,
} from './resume';

// Empty entries and sections, ready to be filled in the editor.

export function newLink(): ResumeLink {
  return { id: uid(), url: '' };
}

export function newItem(type: SectionType): Section['items'][number] {
  const id = uid();
  const dates = { start: '', end: '', current: false };

  switch (type) {
    case 'experience':
      return {
        id,
        position: '',
        company: '',
        location: '',
        ...dates,
        bullets: [],
      };
    case 'education':
      return {
        id,
        degree: '',
        institution: '',
        location: '',
        ...dates,
        details: '',
      };
    case 'projects':
      return { id, name: '', tech: '', link: '', description: '' };
    case 'skills':
      return { id, group: '', skills: '' };
    case 'languages':
      return { id, language: '', level: '' };
    case 'custom':
      return { id, title: '', subtitle: '', date: '', text: '', bullets: [] };
  }
}

// Sections added during this visit. Their cards open at once, ready to be
// filled in; the others start closed.
const added = new Set<string>();

export function isJustAdded(id: string) {
  return added.has(id);
}

export function newSection(
  type: SectionType,
  language: ResumeLanguage,
): Section {
  const id = uid();
  added.add(id);

  return {
    id,
    type,
    heading: SECTION_HEADINGS[type][language],
    visible: true,
    items: [newItem(type)],
  } as Section;
}

// Changes the language of the resume. A heading the user has not renamed
// follows the language; a renamed one stays as the user wrote it.
export function withLanguage(resume: Resume, language: ResumeLanguage): Resume {
  const previous = resume.meta.language;

  // The headings the app itself wrote in the previous language, each with
  // its form in the new one.
  function translate(section: Section) {
    if (section.heading === SECTION_HEADINGS[section.type][previous]) {
      return SECTION_HEADINGS[section.type][language];
    }
    if (section.heading === SAMPLE_CUSTOM_HEADING[previous]) {
      return SAMPLE_CUSTOM_HEADING[language];
    }
    return section.heading;
  }

  return {
    ...resume,
    meta: { ...resume.meta, language },
    sections: resume.sections.map((section) => ({
      ...section,
      heading: translate(section),
    })) as Section[],
  };
}

// Fills in what a resume saved by an older version of the app does not
// have yet, so the rest of the code can count on every field.
export function withDefaults(resume: Resume): Resume {
  return {
    ...resume,
    personal: { ...resume.personal, photo: resume.personal.photo ?? '' },
  };
}

// A light check of a file the user opens: enough to refuse a wrong file.
export function isResume(value: unknown): value is Resume {
  if (!value || typeof value !== 'object') return false;

  const resume = value as Partial<Resume>;
  return (
    typeof resume.meta === 'object' &&
    typeof resume.personal === 'object' &&
    typeof resume.summary === 'string' &&
    Array.isArray(resume.links) &&
    Array.isArray(resume.sections)
  );
}
