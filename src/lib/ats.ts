import type { PdfText } from '@/pdf/text';
import type { Resume } from './resume';

// Checks how well software can read the finished PDF. Employers often sort
// applications with such software (an "applicant tracking system", ATS)
// before a person sees them.
//
// The checks are simple rules over the text of the PDF. They tell whether
// the parts a program looks for can be found; they are not a real ATS.

export type AtsCheckId =
  'text' | 'name' | 'email' | 'phone' | 'headings' | 'dates' | 'bullets';

export type AtsCheck = {
  id: AtsCheckId;
  pass: boolean;
  // How much of the score the check is worth.
  weight: number;
  // What was found: shown under the name of the check.
  found: string;
};

export type AtsAdviceId = 'pages' | 'summary' | 'shortBullets';

export type AtsReport = {
  // 0 to 100.
  score: number;
  checks: AtsCheck[];
  // Suggestions that do not change the score.
  advice: AtsAdviceId[];
};

// A heading counts only when it stands alone on its line, so the word
// "experience" inside a sentence does not pass for one.
const HEADINGS: Record<string, RegExp[]> = {
  experience: [
    /^\s*(work |professional )?experience\s*$/im,
    /^\s*employment( history)?\s*$/im,
    /^\s*(სამუშაო )?გამოცდილება\s*$/m,
  ],
  education: [/^\s*education\s*$/im, /^\s*განათლება\s*$/m],
  skills: [/^\s*(technical |key )?skills\s*$/im, /^\s*უნარები\s*$/m],
};

export function checkResume(
  { text, pages }: PdfText,
  resume: Resume,
): AtsReport {
  const letters = text.replace(/\s/g, '').length;
  const top = text.slice(0, 300).toLowerCase();
  const nameParts = resume.personal.fullName
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const email = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/)?.[0] ?? '';
  const phone = text.match(/\+?\d[\d\s()-]{7,}\d/)?.[0].trim() ?? '';
  const headings = Object.keys(HEADINGS).filter((name) =>
    HEADINGS[name].some((pattern) => pattern.test(text)),
  );
  const years = text.match(/\b(19|20)\d{2}\b/g)?.length ?? 0;
  const bullets = text.match(/•/g)?.length ?? 0;

  const checks: AtsCheck[] = [
    { id: 'text', weight: 20, pass: letters > 200, found: String(letters) },
    {
      id: 'name',
      weight: 10,
      pass:
        nameParts.length > 0 && nameParts.every((part) => top.includes(part)),
      found: resume.personal.fullName,
    },
    { id: 'email', weight: 15, pass: email !== '', found: email },
    { id: 'phone', weight: 10, pass: phone !== '', found: phone },
    {
      id: 'headings',
      weight: 20,
      pass: headings.length === 3,
      found: `${headings.length} / 3`,
    },
    { id: 'dates', weight: 15, pass: years >= 2, found: String(years) },
    { id: 'bullets', weight: 10, pass: bullets >= 3, found: String(bullets) },
  ];

  const score = checks.reduce(
    (sum, check) => sum + (check.pass ? check.weight : 0),
    0,
  );

  return { score, checks, advice: adviceFor(resume, pages) };
}

function adviceFor(resume: Resume, pages: number): AtsAdviceId[] {
  const advice: AtsAdviceId[] = [];

  if (pages > 2) advice.push('pages');
  if (!resume.summary.trim()) advice.push('summary');

  // A point of three words or fewer says little about the work done.
  const hasShortBullets = resume.sections.some(
    (section) =>
      section.visible &&
      section.type === 'experience' &&
      section.items.some((item) =>
        item.bullets.some((bullet) => {
          const words = bullet.trim().split(/\s+/).filter(Boolean).length;
          return words > 0 && words < 4;
        }),
      ),
  );
  if (hasShortBullets) advice.push('shortBullets');

  return advice;
}
