// The resume document. It is the single source of truth: the editor changes
// it, the templates only read it.

export type ResumeLanguage = 'ka' | 'en';

// What the visitor has set in the advanced settings. A value of null, or
// no layout at all, keeps what the template uses at the chosen density; so
// a resume looks as its template was drawn until the visitor asks for
// something else.
// The margins are in millimetres, the gaps and the text size in points.
export type ResumeLayout = {
  marginTop: number | null;
  marginRight: number | null;
  marginBottom: number | null;
  marginLeft: number | null;
  // The space above a section.
  sectionGap: number | null;
  // The space between the heading of a section and what is under it.
  headingGap: number | null;
  // The size of the body text. Every other size follows it.
  fontSize: number | null;
};

// How tightly the resume is set: one choice that moves the margins, the
// gaps and the text size together. No density is 'normal'.
export type ResumeDensity = 'compact' | 'normal' | 'roomy';

export type ResumeMeta = {
  template: string;
  language: ResumeLanguage;
  accent: string;
  density?: ResumeDensity;
  layout?: ResumeLayout;
};

export type Personal = {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  // A picture of the person, as a data URL ('data:image/jpeg;base64,…'),
  // or '' for none. Only some templates print it.
  photo: string;
};

export type ResumeLink = {
  id: string;
  url: string;
};

// Dates are kept as 'YYYY-MM' (or 'YYYY'); an empty end date with
// `current: true` prints as "Present". While a month is chosen and its year
// is not written yet, the date is '-MM'; it is printed as nothing.
export type DateRange = {
  start: string;
  end: string;
  current: boolean;
};

export type ExperienceItem = DateRange & {
  id: string;
  position: string;
  company: string;
  location: string;
  bullets: string[];
};

export type EducationItem = DateRange & {
  id: string;
  degree: string;
  institution: string;
  location: string;
  details: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  tech: string;
  link: string;
  description: string;
};

export type SkillItem = {
  id: string;
  group: string;
  skills: string;
};

export type LanguageItem = {
  id: string;
  language: string;
  level: string;
};

// An entry of a section the user created. Every field is optional, so the
// same shape fits certificates, awards, volunteering, hobbies and so on.
export type CustomItem = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  text: string;
  bullets: string[];
};

type SectionBase = {
  id: string;
  heading: string;
  visible: boolean;
};

export type Section =
  | (SectionBase & { type: 'experience'; items: ExperienceItem[] })
  | (SectionBase & { type: 'education'; items: EducationItem[] })
  | (SectionBase & { type: 'projects'; items: ProjectItem[] })
  | (SectionBase & { type: 'skills'; items: SkillItem[] })
  | (SectionBase & { type: 'languages'; items: LanguageItem[] })
  | (SectionBase & { type: 'custom'; items: CustomItem[] });

export type SectionType = Section['type'];

export type Resume = {
  meta: ResumeMeta;
  personal: Personal;
  links: ResumeLink[];
  summary: string;
  sections: Section[];
};

let idCounter = 0;

export function uid() {
  idCounter += 1;
  return `id_${Date.now().toString(36)}_${idCounter}`;
}
