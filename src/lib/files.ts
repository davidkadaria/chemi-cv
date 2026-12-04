import { isResume } from './factory';
import type { Resume } from './resume';

// Splits a text into its words: runs of letters and digits, in any script.
function words(text: string) {
  return text.match(/[\p{L}\p{N}]+/gu) ?? [];
}

// The name of a saved file, without its ending: the full name as it is
// written, then the position in snake case.
// 'Name Surname', 'Marketing Specialist' -> 'Name_Surname_marketing_specialist'
function baseName(resume: Resume) {
  const name = words(resume.personal.fullName);
  const position = words(resume.personal.headline.toLowerCase());

  return [...name, ...position].join('_') || 'resume';
}

export function pdfFilename(resume: Resume) {
  return `${baseName(resume)}.pdf`;
}

export function dataFilename(resume: Resume) {
  return `${baseName(resume)}.json`;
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
