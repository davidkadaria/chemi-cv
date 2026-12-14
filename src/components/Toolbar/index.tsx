'use client';

import { useState } from 'react';
import { checkResume } from '@/lib/ats';
import type { AtsReport } from '@/lib/ats';
import { useDictionary } from '@/lib/dictionary';
import { pdfFilename, saveFile } from '@/lib/files';
import { useResume } from '@/lib/store';
import { AtsDialog } from '../AtsDialog';
import { Icon } from '../Icon';
import { ResumeMenu } from '../ResumeMenu';
import './Toolbar.css';

type ToolbarProps = {
  pdf: Blob | null;
};

// The row above the form: the visitor's resumes on the left, and on the
// right the two buttons about the finished PDF.
export function Toolbar({ pdf }: ToolbarProps) {
  const { dictionary } = useDictionary();
  const { resume } = useResume();
  const labels = dictionary.toolbar;
  const [report, setReport] = useState<AtsReport | null>(null);

  async function runAtsCheck() {
    if (!pdf) return;
    // The PDF reader is large, so it is loaded only when it is needed.
    const { pdfToText } = await import('@/pdf/text');
    setReport(checkResume(await pdfToText(pdf), resume));
  }

  return (
    <div className="Toolbar">
      <ResumeMenu />
      <button
        type="button"
        className="Toolbar__button Toolbar__button--check"
        disabled={!pdf}
        onClick={runAtsCheck}
      >
        <Icon name="check" />
        {dictionary.ats.button}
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
      <AtsDialog report={report} onClose={() => setReport(null)} />
    </div>
  );
}
