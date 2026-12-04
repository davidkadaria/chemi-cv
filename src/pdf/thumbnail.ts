import { sampleResume } from '@/data/sample';
import type { ResumeMeta } from '@/lib/resume';
import { buildPdfBlob } from './build';
import { pdfToImages } from './raster';

// Pictures already made, so a tile is drawn once for each combination of
// template, language and colour.
const cache = new Map<string, Promise<string>>();

// A picture of the first page of the sample resume, as the given template
// prints it.
export function templateThumbnail(meta: ResumeMeta): Promise<string> {
  const key = `${meta.template}|${meta.language}|${meta.accent}`;

  let picture = cache.get(key);
  if (!picture) {
    picture = buildPdfBlob({ ...sampleResume(meta.language), meta })
      .then((pdf) => pdfToImages(pdf, { width: 520, maxPages: 1 }))
      .then((images) => images[0]);
    cache.set(key, picture);
  }
  return picture;
}
