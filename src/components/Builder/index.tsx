'use client';

import { useState } from 'react';
import type { Locale } from '@/i18nConfig';
import type { Dictionary } from '@/get-dictionary';
import { ResumeProvider } from '@/lib/store';
import { Preview } from '../Preview';
import { Toolbar } from '../Toolbar';
import './Builder.css';

type BuilderProps = {
  lang: Locale;
  dictionary: Dictionary;
};

export function Builder({ lang, dictionary }: BuilderProps) {
  // The newest PDF. The preview builds it, the toolbar downloads it.
  const [pdf, setPdf] = useState<Blob | null>(null);

  return (
    <ResumeProvider language={lang}>
      <main className="Builder">
        <Toolbar labels={dictionary.toolbar} pdf={pdf} />
        <Preview labels={dictionary.preview} onBuilt={setPdf} />
      </main>
    </ResumeProvider>
  );
}
