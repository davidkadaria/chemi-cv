import { sampleResume } from '@/data/sample';
import type { ResumeMeta } from '@/lib/resume';
import { buildPdfBlob } from './build';
import { pdfToImages } from './raster';

// Pictures already made, so a tile is drawn once for each combination of
// template, language, colour and size.
const cache = new Map<string, Promise<string>>();

// A picture of the first page of the sample resume, as the given template
// prints it. `width` is the width of the picture in pixels.
export function templateThumbnail(
  meta: ResumeMeta,
  width: number,
): Promise<string> {
  const key = `${meta.template}|${meta.language}|${meta.accent}|${width}`;

  let picture = cache.get(key);
  if (!picture) {
    picture = buildPdfBlob({ ...sampleResume(meta.language), meta })
      .then((pdf) => pdfToImages(pdf, { width, maxPages: 1 }))
      .then((images) => images[0]);
    cache.set(key, picture);
  }
  return picture;
}
