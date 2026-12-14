/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useRef, useState } from 'react';
import { useDictionary } from '@/lib/dictionary';
import type { Resume } from '@/lib/resume';
import { useResume } from '@/lib/store';
import './Preview.css';

// Wait this long after the last change before building the PDF again.
const DELAY = 450;
// Width of the page pictures in pixels: sharp on a large screen too.
const PAGE_WIDTH = 1400;

// True for a resume with nothing written in it yet: its page is white.
function isBlank(resume: Resume) {
  const { fullName, headline, email, phone, location } = resume.personal;
  const written = [fullName, headline, email, phone, location, resume.summary];
  return (
    written.every((text) => !text.trim()) &&
    resume.links.length === 0 &&
    resume.sections.every((section) => section.items.length === 0)
  );
}

type PreviewProps = {
  onBuilt: (pdf: Blob) => void;
};

// The preview shows pictures of the real PDF, the same file the visitor
// downloads.
export function Preview({ onBuilt }: PreviewProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.preview;
  const { resume } = useResume();
  const [pages, setPages] = useState<string[]>([]);
  // The resume the shown pages were made from. While it is not the current
  // one, a build is on its way.
  const [builtFrom, setBuiltFrom] = useState<Resume | null>(null);
  const [failed, setFailed] = useState(false);
  // Counts builds, so a slow old build cannot replace a newer one.
  const latest = useRef(0);

  useEffect(() => {
    const build = ++latest.current;

    const timer = setTimeout(async () => {
      try {
        // The PDF code is large, so it is loaded only here, in the browser.
        const [{ buildPdfBlob }, { pdfToImages }] = await Promise.all([
          import('@/pdf/build'),
          import('@/pdf/raster'),
        ]);
        const pdf = await buildPdfBlob(resume);
        const images = await pdfToImages(pdf, { width: PAGE_WIDTH });
        if (build !== latest.current) return;

        onBuilt(pdf);
        setPages(images);
        setFailed(false);
      } catch (error) {
        console.error('[preview]', error);
        if (build === latest.current) setFailed(true);
      } finally {
        if (build === latest.current) setBuiltFrom(resume);
      }
    }, DELAY);

    return () => clearTimeout(timer);
  }, [resume, onBuilt]);

  const pageCount =
    pages.length === 1
      ? labels.onePage
      : labels.pages.replace('{count}', String(pages.length));

  return (
    <section className="Preview">
      <div className="Preview__bar">
        <h2 className="Preview__title">{labels.title}</h2>
        <span className="Preview__status">
          {builtFrom !== resume
            ? labels.rendering
            : pages.length > 0 && pageCount}
        </span>
      </div>

      {isBlank(resume) && <p className="Preview__hint">{labels.blank}</p>}

      {failed ? (
        <p className="Preview__error">{labels.error}</p>
      ) : (
        <div className="Preview__pages">
          {pages.map((page, index) => (
            <img
              key={index}
              className="Preview__page"
              src={page}
              alt={`${labels.title} ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
