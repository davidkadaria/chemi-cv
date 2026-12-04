import { isResume } from './factory';
import type { Resume } from './resume';

// 'Name Surname' -> 'Name_Surname'
function baseName(resume: Resume) {
  return resume.personal.fullName.trim().replace(/\s+/g, '_') || 'resume';
}

export function pdfFilename(resume: Resume) {
  return `${baseName(resume)}_CV.pdf`;
}

export function dataFilename(resume: Resume) {
  return `${baseName(resume)}_CV.json`;
}

// Hands a file to the browser to save, as a download.
export function saveFile(file: Blob, name: string) {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

// Reads a data file the visitor saved earlier. A wrong file gives null.
export async function readResumeFile(file: File): Promise<Resume | null> {
  try {
    const data: unknown = JSON.parse(await file.text());
    return isResume(data) ? data : null;
  } catch {
    return null;
  }
}
