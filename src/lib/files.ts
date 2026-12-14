import { isResume, withDefaults } from './factory';
import type { Resume } from './resume';

// The name of a saved file, without its ending: the full name as it is
// written, in its own script, then 'CV'.
// 'Name Surname' -> 'Name_Surname_CV', 'სახელი გვარი' -> 'სახელი_გვარი_CV'
function baseName(resume: Resume) {
  // Words are runs of letters and digits, in any script.
  const name = resume.personal.fullName.match(/[\p{L}\p{N}]+/gu) ?? [];

  return [...name, 'CV'].join('_');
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
    return isResume(data) ? withDefaults(data) : null;
  } catch {
    return null;
  }
}
