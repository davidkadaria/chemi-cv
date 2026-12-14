import path from 'node:path';
import { renderToBuffer } from '@react-pdf/renderer';
import type { Resume } from '@/lib/resume';
import { registerFonts } from '@/pdf/fonts';
import { renderTemplate } from '@/pdf/templates';
import type { PdfText } from '@/pdf/text';

// Prints a resume and reads the PDF back, as the site does in a browser:
// the pages, and every piece of text with its place on its page.

export type Piece = {
  text: string;
  page: number;
  // From the left and from the top of the page, in points.
  x: number;
  y: number;
};

export type Printed = PdfText & { pieces: Piece[] };

export async function print(resume: Resume): Promise<Printed> {
  registerFonts(path.join(process.cwd(), 'public', 'fonts'));
  const file = await renderToBuffer(renderTemplate(resume));

  // The build of pdf.js that runs outside a browser.
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const task = pdfjs.getDocument({
    data: new Uint8Array(file),
    // The messages of pdf.js about fonts are of no use here.
    verbosity: 0,
  });
  const document = await task.promise;

  let text = '';
  const pieces: Piece[] = [];

  for (let number = 1; number <= document.numPages; number += 1) {
    const page = await document.getPage(number);
    const { height } = page.getViewport({ scale: 1 });
    const content = await page.getTextContent();

    for (const item of content.items) {
      if (!('str' in item)) continue;
      text += item.str;
      if (item.hasEOL) text += '\n';
      if (item.str.trim()) {
        pieces.push({
          text: item.str,
          page: number,
          x: item.transform[4],
          y: height - item.transform[5],
        });
      }
    }
    text += '\n';
  }

  const pages = document.numPages;
  await task.destroy();
  return { text, pages, pieces };
}
