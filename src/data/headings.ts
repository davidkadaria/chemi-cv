import type { ResumeLanguage, SectionType } from '@/lib/resume';

// Default section headings. The user can rename every one of them.
export const SECTION_HEADINGS: Record<
  SectionType,
  Record<ResumeLanguage, string>
> = {
  experience: { en: 'Experience', ka: 'სამუშაო გამოცდილება' },
  education: { en: 'Education', ka: 'განათლება' },
  projects: { en: 'Projects', ka: 'პროექტები' },
  skills: { en: 'Skills', ka: 'უნარები' },
  languages: { en: 'Languages', ka: 'ენები' },
  custom: { en: 'New section', ka: 'ახალი სექცია' },
};
