import { Font } from '@react-pdf/renderer';

// Uppercases Latin letters only. Georgian capitals (Mtavruli) are missing
// from this FiraGO build and would print as empty boxes.
export const latinUpper = (text: string) =>
  text.replace(/\p{Script=Latin}+/gu, (match) => match.toUpperCase());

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

  // Never hyphenate: a broken Georgian word is hard to read and confuses
  // the software that reads resumes.
  Font.registerHyphenationCallback((word) => [word]);
}
