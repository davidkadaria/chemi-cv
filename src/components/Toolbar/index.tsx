'use client';

import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useDictionary } from '@/lib/dictionary';
import {
  dataFilename,
  pdfFilename,
  readResumeFile,
  saveFile,
} from '@/lib/files';
import { useResume } from '@/lib/store';
import { Icon } from '../Icon';
import './Toolbar.css';

type ToolbarProps = {
  pdf: Blob | null;
};

export function Toolbar({ pdf }: ToolbarProps) {
  const { dictionary } = useDictionary();
  const { resume, replace, openWizard } = useResume();
  const labels = dictionary.toolbar;
  const fileInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');

  function exportData() {
    const json = JSON.stringify(resume, null, 2);
    saveFile(
      new Blob([json], { type: 'application/json' }),
      dataFilename(resume),
    );
  }

  async function importData(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Empty the field, so the same file can be chosen again.
    event.target.value = '';
    if (!file) return;

    const saved = await readResumeFile(file);
    if (saved) replace(saved);
    setError(saved ? '' : labels.importError);
  }

  return (
    <div className="Toolbar">
      <button type="button" className="Toolbar__button" onClick={openWizard}>
        <Icon name="plus" />
        {labels.new}
      </button>
      <button
        type="button"
        className="Toolbar__button"
        onClick={() => fileInput.current?.click()}
      >
        {labels.import}
      </button>
      <button type="button" className="Toolbar__button" onClick={exportData}>
        {labels.export}
      </button>
      <button
        type="button"
        className="Toolbar__button Toolbar__button--primary"
        disabled={!pdf}
        onClick={() => pdf && saveFile(pdf, pdfFilename(resume))}
      >
        <Icon name="download" />
        {labels.download}
      </button>
      <input
        ref={fileInput}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={importData}
      />
      {error && (
        <p className="Toolbar__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
