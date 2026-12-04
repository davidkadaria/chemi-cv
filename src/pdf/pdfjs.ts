// pdf.js reads a PDF back: its pages as pictures, and its text.
// Loaded on first use: the library is large and only the browser needs it.
export async function loadPdfJs() {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();
  return pdfjs;
}
