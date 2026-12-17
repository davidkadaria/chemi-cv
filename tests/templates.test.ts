import { describe, expect, it } from 'vitest';
import { sampleResume } from '@/data/sample';
import { checkResume } from '@/lib/ats';
import { latinUpper } from '@/pdf/fonts';
import type { Resume, ResumeDensity, ResumeLayout } from '@/lib/resume';
import { TEMPLATE_IDS } from '@/pdf/templates/list';
import { print } from './pdf';
import { PHOTO, awkward, full, long, minimal } from './resumes';

// Every template is printed with resumes that have broken a layout before,
// and the PDF is read back. These tests cannot say that a page is
// beautiful. They say that nothing is lost, nothing runs off the page and
// the faults that were fixed once have not come back.

const A4 = { width: 595, height: 842 };

const withTemplate = (resume: Resume, template: string): Resume => ({
  ...resume,
  meta: { ...resume.meta, template },
});

// The words a reader must find in the PDF, whatever the template.
function mustHave(resume: Resume) {
  const words = [resume.personal.fullName, resume.personal.headline];
  for (const section of resume.sections) {
    if (!section.visible || section.items.length === 0) continue;
    words.push(latinUpper(section.heading));
    if (section.type === 'experience') {
      words.push(...section.items.map((item) => item.position));
    }
  }
  return words.filter(Boolean);
}

// The text of a PDF with every run of spaces and line ends made one space:
// a long name may be printed on two lines.
const flat = (text: string) => text.replace(/\s+/g, ' ');

describe.each(TEMPLATE_IDS)('the %s template', (template) => {
  it.each([
    ['the full sample in Georgian', () => full('ka')],
    ['the full sample in English', () => full('en')],
    ['long names and a pale colour', awkward],
    ['only a name and one section', minimal],
    ['three pages', long],
  ])('prints %s whole and on the page', async (_, make) => {
    const resume = withTemplate(make(), template);
    const printed = await print(resume);

    expect(printed.pages).toBeGreaterThan(0);
    for (const words of mustHave(resume)) {
      expect(flat(printed.text), words).toContain(flat(words));
    }
    // No text starts off the page.
    for (const piece of printed.pieces) {
      expect(piece.x, piece.text).toBeGreaterThanOrEqual(0);
      expect(piece.x, piece.text).toBeLessThan(A4.width);
      expect(piece.y, piece.text).toBeGreaterThan(0);
      expect(piece.y, piece.text).toBeLessThanOrEqual(A4.height);
    }
  });

  it('keeps every heading with what it heads', async () => {
    const resume = withTemplate(long(), template);
    const printed = await print(resume);
    expect(printed.pages).toBeGreaterThan(1);

    for (const section of resume.sections) {
      const heading = printed.pieces.find(
        (piece) => piece.text.trim() === latinUpper(section.heading),
      );
      expect(heading, section.heading).toBeDefined();
      // Something is printed under the heading, on its own page.
      const under = printed.pieces.some(
        (piece) =>
          piece.page === heading!.page &&
          piece !== heading &&
          piece.y > heading!.y - 2,
      );
      expect(under, `${section.heading} is alone at the end of a page`).toBe(
        true,
      );
    }
  });

  it('puts the name first, where software that reads resumes looks', async () => {
    const resume = withTemplate(full('en'), template);
    const printed = await print(resume);
    expect(printed.text.trimStart().startsWith('Name Surname')).toBe(true);
  });

  it('writes its headings as words, not as letters set apart', async () => {
    const printed = await print(withTemplate(full('en'), template));
    expect(printed.text).not.toMatch(/E X P E R I E N C E/);
    expect(printed.text).toContain('EXPERIENCE');
  });

  it('prints without a photo and with one', async () => {
    const without = sampleResume('en');
    const withPhoto = sampleResume('en');
    withPhoto.personal.photo = PHOTO;

    for (const resume of [without, withPhoto]) {
      const printed = await print(withTemplate(resume, template));
      expect(printed.text).toContain('Name Surname');
    }
  });
});

describe('the ATS check of the sample resume', () => {
  // Split puts a heading on the line of its content; the check takes
  // points off for that, and the description of the template says so.
  const expected: Record<string, number> = { split: 80 };

  it.each(TEMPLATE_IDS)('%s', async (template) => {
    for (const language of ['ka', 'en'] as const) {
      const resume = withTemplate(sampleResume(language), template);
      const report = checkResume(await print(resume), resume);
      expect(report.score, language).toBe(expected[template] ?? 100);
    }
  });
});

describe('a word too long for a narrow column', () => {
  it('is broken and stays in the column of the Sidebar', async () => {
    const resume = withTemplate(sampleResume('en'), 'sidebar');
    for (const section of resume.sections) {
      if (section.type === 'skills') {
        section.items[0].skills =
          'Unbrokenlongwordwithoutanyspacesinsideitatallnotone';
      }
    }
    const printed = await print(resume);
    // The column is 178 points wide. No piece of the word starts in it
    // and then goes on past its edge: the pieces are short.
    const pieces = printed.pieces.filter((piece) =>
      piece.text.startsWith('Unbroken'),
    );
    expect(pieces.length).toBeGreaterThan(0);
    for (const piece of pieces) {
      expect(piece.text.length).toBeLessThan(30);
    }
  });

  it('leaves an ordinary word whole', async () => {
    const printed = await print(withTemplate(sampleResume('en'), 'sidebar'));
    expect(printed.text).toContain('copywriting');
    expect(printed.text).toContain('name.surname@example.com');
  });
});

describe('a template that does not exist', () => {
  it('is printed with the first one', async () => {
    const printed = await print(withTemplate(sampleResume('en'), 'gone'));
    expect(printed.text).toContain('Name Surname');
  });
});

describe.each(TEMPLATE_IDS)('the advanced settings in %s', (template) => {
  const MM = 72 / 25.4;
  const NOTHING: ResumeLayout = {
    marginTop: null,
    marginRight: null,
    marginBottom: null,
    marginLeft: null,
    sectionGap: null,
    headingGap: null,
    fontSize: null,
  };

  const withLayout = (layout: Partial<ResumeLayout>): Resume => {
    const resume = withTemplate(long(), template);
    return {
      ...resume,
      meta: { ...resume.meta, layout: { ...NOTHING, ...layout } },
    };
  };

  it('change nothing while every field is empty', async () => {
    const plain = await print(withTemplate(long(), template));
    const empty = await print(withLayout({}));
    expect(empty.pieces).toEqual(plain.pieces);
  });

  it('keep the text inside the margins that are set', async () => {
    const printed = await print(
      withLayout({
        marginTop: 30,
        marginRight: 30,
        marginBottom: 30,
        marginLeft: 30,
      }),
    );
    // The coloured column of the Sidebar stands in the left margin, and
    // the band of Modern begins above the top one, on the first page.
    const main = printed.pieces.filter(
      (piece) => template !== 'sidebar' || piece.x > 178,
    );
    const left = template === 'sidebar' ? 178 + 30 * MM : 30 * MM;

    for (const piece of main) {
      expect(piece.x, piece.text).toBeGreaterThanOrEqual(left - 0.5);
      expect(piece.y, piece.text).toBeLessThanOrEqual(A4.height - 30 * MM);
      if (piece.page > 1) {
        expect(piece.y, piece.text).toBeGreaterThanOrEqual(30 * MM);
      }
    }
  });

  it('take more paper with wider gaps and larger text', async () => {
    const plain = await print(withTemplate(long(), template));
    const lowest = (printed: Awaited<ReturnType<typeof print>>) =>
      (printed.pages - 1) * A4.height +
      Math.max(
        ...printed.pieces
          .filter((piece) => piece.page === printed.pages)
          .map((piece) => piece.y),
      );

    const layouts: Partial<ResumeLayout>[] = [
      { sectionGap: 40 },
      { fontSize: 12 },
      // Split has no gap under a heading: the heading stands beside.
      ...(template === 'split' ? [] : [{ headingGap: 24 }]),
    ];
    for (const layout of layouts) {
      const printed = await print(withLayout(layout));
      expect(lowest(printed), JSON.stringify(layout)).toBeGreaterThan(
        lowest(plain),
      );
    }
  });

  it('bring a value from outside its limits to the nearest end', async () => {
    const wild = await print(withLayout({ marginLeft: 900, fontSize: 500 }));
    const most = await print(withLayout({ marginLeft: 40, fontSize: 12 }));
    expect(wild.pieces).toEqual(most.pieces);

    // No margin is smaller than a printer can keep.
    const none = await print(withLayout({ marginLeft: 0, marginTop: 0 }));
    const least = await print(withLayout({ marginLeft: 8, marginTop: 8 }));
    expect(none.pieces).toEqual(least.pieces);
  });

  it('take less paper when compact and more when roomy', async () => {
    const withDensity = (density: ResumeDensity): Resume => {
      const resume = withTemplate(long(), template);
      return { ...resume, meta: { ...resume.meta, density } };
    };
    const length = async (resume: Resume) => {
      const printed = await print(resume);
      return (
        (printed.pages - 1) * A4.height +
        Math.max(
          ...printed.pieces
            .filter((piece) => piece.page === printed.pages)
            .map((piece) => piece.y),
        )
      );
    };

    const compact = await length(withDensity('compact'));
    const normal = await length(withDensity('normal'));
    const roomy = await length(withDensity('roomy'));
    expect(compact).toBeLessThan(normal);
    expect(roomy).toBeGreaterThan(normal);
    // A resume with no density is a normal one.
    expect(await length(withTemplate(long(), template))).toBe(normal);
  });
});
