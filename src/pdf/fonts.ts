import { Font } from '@react-pdf/renderer';

// Uppercases Latin letters only. Georgian capitals (Mtavruli) are missing
// from this FiraGO build and would print as empty boxes.
export const latinUpper = (text: string) =>
  text.replace(/\p{Script=Latin}+/gu, (match) => match.toUpperCase());

// A word of more letters than this may be broken, in pieces of the second
// number of letters.
const LONGEST_WORD = 30;
const WORD_PIECE = 15;

let registered = false;

// `base` is the place the font files are served from. In the browser it is
// the site itself; scripts pass a folder on disk.
export function registerFonts(base = '/fonts') {
  if (registered) return;
  registered = true;

  Font.register({
    family: 'FiraGO',
    fonts: [
      { src: `${base}/FiraGO-Regular.ttf` },
      { src: `${base}/FiraGO-Medium.ttf`, fontWeight: 500 },
      { src: `${base}/FiraGO-SemiBold.ttf`, fontWeight: 600 },
      { src: `${base}/FiraGO-Bold.ttf`, fontWeight: 700 },
      { src: `${base}/FiraGO-Italic.ttf`, fontStyle: 'italic' },
      {
        src: `${base}/FiraGO-BoldItalic.ttf`,
        fontWeight: 700,
        fontStyle: 'italic',
      },
    ],
  });

  // Words are not hyphenated: a broken Georgian word is hard to read and
  // confuses the software that reads resumes. The one exception is a word
  // so long that it could not fit a narrow column at all, most often an
  // address typed among the skills. Such a word may be broken, or it would
  // run over the text beside it.
  Font.registerHyphenationCallback((word) =>
    word.length > LONGEST_WORD
      ? (word.match(new RegExp(`.{1,${WORD_PIECE}}`, 'gu')) ?? [word])
      : [word],
  );
}
