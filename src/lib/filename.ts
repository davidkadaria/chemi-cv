import type { Resume } from './resume';

// 'Nino Beridze' -> 'Nino_Beridze_CV.pdf'
export function downloadFilename(resume: Resume) {
  const name = resume.personal.fullName.trim().replace(/\s+/g, '_');
  return `${name || 'resume'}_CV.pdf`;
}
