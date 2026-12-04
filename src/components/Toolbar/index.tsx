'use client';

import type { Dictionary } from '@/get-dictionary';
import { downloadFilename } from '@/lib/filename';
import { useResume } from '@/lib/store';
import './Toolbar.css';

type ToolbarProps = {
  labels: Dictionary['toolbar'];
  pdf: Blob | null;
};

export function Toolbar({ labels, pdf }: ToolbarProps) {
  const { resume, loadSample, clear } = useResume();

  function download() {
    if (!pdf) return;

    const url = URL.createObjectURL(pdf);
    const link = document.createElement('a');
    link.href = url;
    link.download = downloadFilename(resume);
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="Toolbar">
      <button type="button" className="Toolbar__button" onClick={loadSample}>
        {labels.reset}
      </button>
      <button type="button" className="Toolbar__button" onClick={clear}>
        {labels.clear}
      </button>
      <button
        type="button"
        className="Toolbar__button Toolbar__button--primary"
        onClick={download}
        disabled={!pdf}
      >
        {labels.download}
      </button>
    </div>
  );
}
