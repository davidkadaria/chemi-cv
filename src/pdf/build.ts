import { pdf } from '@react-pdf/renderer';
import type { Resume } from '@/lib/resume';
import { registerFonts } from './fonts';
import { renderTemplate } from './templates';

// Builds the PDF in the browser. The preview and the download both use this
// file, so they can never differ.
export async function buildPdfBlob(resume: Resume): Promise<Blob> {
  registerFonts();
  return pdf(renderTemplate(resume)).toBlob();
}
