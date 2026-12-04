'use client';

import { useEffect, useRef, useState } from 'react';
import { useDictionary } from '@/lib/dictionary';
import type { Resume } from '@/lib/resume';
import { useResume } from '@/lib/store';
import './Preview.css';

// Wait this long after the last change before building the PDF again.
const DELAY = 450;

type PreviewProps = {
  onBuilt: (pdf: Blob) => void;
};

// The preview shows the real PDF, the same file the visitor downloads.
export function Preview({ onBuilt }: PreviewProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.preview;
  const { resume, ready } = useResume();
  const [url, setUrl] = useState<string | null>(null);
  // The resume the shown PDF was built from. While it is not the current
  // one, a build is on its way.
  const [builtFrom, setBuiltFrom] = useState<Resume | null>(null);
  const [failed, setFailed] = useState(false);
  // Counts builds, so a slow old build cannot replace a newer one.
  const latest = useRef(0);

  useEffect(() => {
    if (!ready) return;

    const build = ++latest.current;

    const timer = setTimeout(async () => {
      try {
        // The PDF library is large, so it is loaded only here, in the browser.
        const { buildPdfBlob } = await import('@/pdf/build');
        const pdf = await buildPdfBlob(resume);
        if (build !== latest.current) return;

        onBuilt(pdf);
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(pdf);
        });
        setFailed(false);
      } catch (error) {
        console.error('[preview]', error);
        if (build === latest.current) setFailed(true);
      } finally {
        if (build === latest.current) setBuiltFrom(resume);
      }
    }, DELAY);

    return () => clearTimeout(timer);
  }, [resume, ready, onBuilt]);

  return (
    <section className="Preview">
      <div className="Preview__bar">
        <h2 className="Preview__title">{labels.title}</h2>
        {builtFrom !== resume && (
          <span className="Preview__status">{labels.rendering}</span>
        )}
      </div>

      {failed ? (
        <p className="Preview__error">{labels.error}</p>
      ) : (
        url && (
          <iframe
            className="Preview__frame"
            title={labels.title}
            src={`${url}#toolbar=0&navpanes=0&view=FitH`}
          />
        )
      )}
    </section>
  );
}
