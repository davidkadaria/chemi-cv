// Turns the pages of a PDF into pictures, with pdf.js. The preview and the
// template tiles show these pictures, so they look the same in every
// browser, phones included.

// Loaded on first use: the library is large and only the browser needs it.
async function loadPdfJs() {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();
  return pdfjs;
}

type RasterOptions = {
  // Width of every picture, in pixels.
  width: number;
  // How many pages to draw. All of them when left out.
  maxPages?: number;
};

// Returns one PNG data URL for each page.
export async function pdfToImages(
  pdf: Blob,
  { width, maxPages }: RasterOptions,
): Promise<string[]> {
  const pdfjs = await loadPdfJs();
  const task = pdfjs.getDocument({ data: await pdf.arrayBuffer() });

  try {
    const document = await task.promise;
    const count = Math.min(document.numPages, maxPages ?? document.numPages);
    const images: string[] = [];

    for (let number = 1; number <= count; number += 1) {
      const page = await document.getPage(number);
      const scale = width / page.getViewport({ scale: 1 }).width;
      const viewport = page.getViewport({ scale });

      const canvas = window.document.createElement('canvas');
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);

      await page.render({ canvas, viewport }).promise;
      images.push(canvas.toDataURL('image/png'));
    }

    return images;
  } finally {
    await task.destroy();
  }
}
