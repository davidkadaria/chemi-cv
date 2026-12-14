import { describe, expect, it } from 'vitest';
import { emptyResume, sampleResume } from '@/data/sample';
import { isLight, onPaper } from '@/lib/color';
import { isResume, withDefaults, withLanguage } from '@/lib/factory';
import { dataFilename, pdfFilename } from '@/lib/files';
import { ensureUrl, formatDate, formatRange, joinParts } from '@/lib/format';
import { moveItem } from '@/lib/list';
import { MIDDLE, cropSquare } from '@/lib/photo';
import { detectPlatform, displayUrl } from '@/lib/platform';
import type { Resume } from '@/lib/resume';
import { printsPhoto, TEMPLATE_IDS } from '@/pdf/templates/list';
import en from '@/dictionaries/en.json';
import ka from '@/dictionaries/ka.json';
import { savedByOldVersion } from './resumes';

// How bright the eye finds a colour, from 0 to 255.
function brightness(color: string) {
  const [red, green, blue] = [1, 3, 5].map((start) =>
    parseInt(color.slice(start, start + 2), 16),
  );
  return 0.299 * red + 0.587 * green + 0.114 * blue;
}

describe('colours', () => {
  it('tell a light colour from a dark one', () => {
    expect(isLight('#ffd84a')).toBe(true);
    expect(isLight('#ffffff')).toBe(true);
    expect(isLight('#1f3a5f')).toBe(false);
    expect(isLight('#000000')).toBe(false);
  });

  it('leave a dark colour as it is on paper', () => {
    expect(onPaper('#1f3a5f')).toBe('#1f3a5f');
    expect(onPaper('#000000')).toBe('#000000');
  });

  it('darken a pale colour until it can be read on paper', () => {
    for (const pale of ['#ffd84a', '#ffffff', '#a0e0ff', '#ffb0c0']) {
      const dark = onPaper(pale);
      expect(dark).toMatch(/^#[0-9a-f]{6}$/);
      expect(brightness(dark), pale).toBeLessThanOrEqual(125);
    }
  });
});

describe('dates', () => {
  it('are written with the month of the language', () => {
    expect(formatDate('2024-03', 'en')).toBe('Mar 2024');
    expect(formatDate('2024-03', 'ka')).toBe('მარ 2024');
    expect(formatDate('2024', 'en')).toBe('2024');
    expect(formatDate('', 'en')).toBe('');
    // A month whose year is not written yet prints as nothing.
    expect(formatDate('-03', 'en')).toBe('');
  });

  it('make a range, open when the work goes on', () => {
    const range = { start: '2021-06', end: '2023-02', current: false };
    expect(formatRange(range, 'en', 'Present')).toBe('Jun 2021 – Feb 2023');
    expect(
      formatRange({ ...range, end: '', current: true }, 'en', 'Present'),
    ).toBe('Jun 2021 – Present');
    expect(
      formatRange({ start: '', end: '', current: false }, 'en', 'Present'),
    ).toBe('');
  });
});

describe('small helpers', () => {
  it('join the parts that are filled in', () => {
    expect(joinParts(['Company', 'Tbilisi'])).toBe('Company | Tbilisi');
    expect(joinParts(['Company', ' '])).toBe('Company');
    expect(joinParts(['', ''])).toBe('');
  });

  it('make an address a browser can open', () => {
    expect(ensureUrl('github.com/user')).toBe('https://github.com/user');
    expect(ensureUrl('http://example.com')).toBe('http://example.com');
  });

  it('move without touching the old list', () => {
    const list = ['a', 'b', 'c'];
    expect(moveItem(list, 0, 2)).toEqual(['b', 'c', 'a']);
    expect(moveItem(list, 0, 5)).toBe(list);
    expect(list).toEqual(['a', 'b', 'c']);
  });
});

describe('links', () => {
  it('are recognised by their site', () => {
    expect(detectPlatform('https://www.linkedin.com/in/user')).toBe('linkedin');
    expect(detectPlatform('github.com/user')).toBe('github');
    expect(detectPlatform('user.github.io')).toBe('github');
    expect(detectPlatform('twitter.com/user')).toBe('x');
    expect(detectPlatform('example.com')).toBe('website');
    // A site whose name only ends like a known one is not that one.
    expect(detectPlatform('notgithub.com/user')).toBe('website');
  });

  it('are printed in their short form', () => {
    expect(displayUrl('https://www.github.com/user/')).toBe('github.com/user');
  });
});

describe('the names of saved files', () => {
  it('are made of the name, in its own script', () => {
    const resume = sampleResume('en');
    expect(pdfFilename(resume)).toBe('Name_Surname_CV.pdf');
    expect(dataFilename(resume)).toBe('Name_Surname_CV.json');
    expect(pdfFilename(sampleResume('ka'))).toBe('სახელი_გვარი_CV.pdf');
  });

  it('are still a name when the resume has none', () => {
    expect(pdfFilename(emptyResume('en'))).toBe('CV.pdf');
  });
});

describe('a resume read from storage or from a file', () => {
  it('is refused when it is not a resume', () => {
    for (const wrong of [null, 'text', 42, {}, { meta: {} }, []]) {
      expect(isResume(wrong)).toBe(false);
    }
    expect(isResume(sampleResume('en'))).toBe(true);
  });

  it('gets the fields an older version did not have', () => {
    const old = savedByOldVersion();
    expect(isResume(old)).toBe(true);
    expect(withDefaults(old as Resume).personal.photo).toBe('');
  });

  it('keeps the photo it has', () => {
    const resume = sampleResume('en');
    resume.personal.photo = 'data:image/jpeg;base64,AAAA';
    expect(withDefaults(resume).personal.photo).toBe(
      'data:image/jpeg;base64,AAAA',
    );
  });
});

describe('changing the language of a resume', () => {
  it('translates the headings the site wrote', () => {
    const georgian = withLanguage(sampleResume('en'), 'ka');
    expect(georgian.meta.language).toBe('ka');
    expect(georgian.sections[0].heading).toBe('სამუშაო გამოცდილება');
  });

  it('leaves a heading the visitor renamed', () => {
    const resume = sampleResume('en');
    resume.sections[0].heading = 'Where I worked';
    expect(withLanguage(resume, 'ka').sections[0].heading).toBe(
      'Where I worked',
    );
  });
});

describe('the templates', () => {
  it('each have a name and a line about them, in both languages', () => {
    for (const id of TEMPLATE_IDS) {
      for (const dictionary of [en, ka]) {
        expect(dictionary.templates[id].name, id).toBeTruthy();
        expect(dictionary.templates[id].blurb, id).toBeTruthy();
      }
    }
  });

  it('say which of them print a photo', () => {
    expect(TEMPLATE_IDS.filter(printsPhoto)).toEqual(['sidebar', 'profile']);
    expect(printsPhoto('gone')).toBe(false);
  });
});

// Every text of a dictionary by its path: 'toolbar.download'.
function paths(texts: object, prefix = ''): string[] {
  return Object.entries(texts).flatMap(([key, value]) =>
    value !== null && typeof value === 'object'
      ? paths(value, `${prefix}${key}.`)
      : [prefix + key],
  );
}

describe('the dictionaries', () => {
  it('have the same texts in both languages', () => {
    expect(paths(ka).sort()).toEqual(paths(en).sort());
  });
});

describe('the square that is kept of a photo', () => {
  const wide = { width: 1600, height: 900 };

  it('is the largest one, in the middle, to begin with', () => {
    expect(cropSquare(wide, MIDDLE)).toEqual({ left: 350, top: 0, side: 900 });
    expect(cropSquare({ width: 900, height: 1600 }, MIDDLE)).toEqual({
      left: 0,
      top: 350,
      side: 900,
    });
  });

  it('moves to the edges and never past them', () => {
    expect(cropSquare(wide, { x: 0, y: 0.5, zoom: 1 }).left).toBe(0);
    const right = cropSquare(wide, { x: 1, y: 0.5, zoom: 1 });
    expect(right.left + right.side).toBe(wide.width);
  });

  it('is smaller when the picture is made larger', () => {
    const half = cropSquare(wide, { x: 0.5, y: 0.5, zoom: 2 });
    expect(half.side).toBe(450);
    // Still around the middle of the picture.
    expect(half.left + half.side / 2).toBe(800);
    expect(half.top + half.side / 2).toBe(450);
  });
});
