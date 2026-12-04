import type { Resume } from './resume';

// 'Name Surname' -> 'Name_Surname_CV.pdf'
export function downloadFilename(resume: Resume) {
  const name = resume.personal.fullName.trim().replace(/\s+/g, '_');
  return `${name || 'resume'}_CV.pdf`;
}
