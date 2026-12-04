import { loadPdfJs } from './pdfjs';

export type PdfText = {
  // The text of all pages, one line of the page on each line.
  text: string;
  pages: number;
};

// Reads the text of a PDF the way software that sorts job applications
// does: only the text layer, in reading order.
export async function pdfToText(pdf: Blob): Promise<PdfText> {
  const pdfjs = await loadPdfJs();
  const task = pdfjs.getDocument({ data: await pdf.arrayBuffer() });

  try {
    const document = await task.promise;
    let text = '';

    for (let number = 1; number <= document.numPages; number += 1) {
      const page = await document.getPage(number);
      const content = await page.getTextContent();

      for (const item of content.items) {
        // Marks without text carry no words.
        if (!('str' in item)) continue;
        text += item.str;
        if (item.hasEOL) text += '\n';
      }
      text += '\n';
    }

    return { text, pages: document.numPages };
  } finally {
    await task.destroy();
  }
}
