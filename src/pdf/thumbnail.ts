import { SAMPLE_PHOTO, sampleResume } from '@/data/sample';
import type { ResumeMeta } from '@/lib/resume';
import { buildPdfBlob } from './build';
import { pdfToImages } from './raster';

// Pictures already made, so a tile is drawn once for each combination of
// template, language, colour and size.
const cache = new Map<string, Promise<string>>();
// Dragging in the colour picker asks for many colours; the oldest pictures
// are dropped so they do not pile up.
const CACHE_LIMIT = 40;

// A picture of the first page of the sample resume, as the given template
// prints it. `width` is the width of the picture in pixels.
export function templateThumbnail(
  meta: ResumeMeta,
  width: number,
): Promise<string> {
  const key = `${meta.template}|${meta.language}|${meta.accent}|${width}`;

  let picture = cache.get(key);
  if (!picture) {
    const sample = sampleResume(meta.language);
    picture = buildPdfBlob({
      ...sample,
      // The sample has a picture here, to show where a template puts it.
      personal: { ...sample.personal, photo: SAMPLE_PHOTO },
      meta,
    })
      .then((pdf) => pdfToImages(pdf, { width, maxPages: 1 }))
      .then((images) => images[0]);
    cache.set(key, picture);
    if (cache.size > CACHE_LIMIT) {
      cache.delete(cache.keys().next().value as string);
    }
  }
  return picture;
}
