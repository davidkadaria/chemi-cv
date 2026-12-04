'use client';

import { useState } from 'react';
import type { Locale } from '@/i18nConfig';
import type { Dictionary } from '@/get-dictionary';
import { DictionaryProvider } from '@/lib/dictionary';
import { ResumeProvider } from '@/lib/store';
import { Editor } from '../Editor';
import { Preview } from '../Preview';
import { Toolbar } from '../Toolbar';
import './Builder.css';

type BuilderProps = {
  lang: Locale;
  dictionary: Dictionary;
};

type View = 'edit' | 'preview';

export function Builder({ lang, dictionary }: BuilderProps) {
  // The newest PDF. The preview builds it, the toolbar downloads it.
  const [pdf, setPdf] = useState<Blob | null>(null);
  // A narrow screen shows one half at a time; a wide one shows both.
  const [view, setView] = useState<View>('edit');

  return (
    <DictionaryProvider lang={lang} dictionary={dictionary}>
      <ResumeProvider language={lang}>
        <main className={`Builder Builder--${view}`}>
          <Toolbar pdf={pdf} />

          <div className="Builder__tabs">
            {(['edit', 'preview'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={
                  tab === view
                    ? 'Builder__tab Builder__tab--active'
                    : 'Builder__tab'
                }
                aria-pressed={tab === view}
                onClick={() => setView(tab)}
              >
                {dictionary.tabs[tab]}
              </button>
            ))}
          </div>

          <div className="Builder__panes">
            <div className="Builder__pane Builder__pane--edit">
              <Editor />
            </div>
            <div className="Builder__pane Builder__pane--preview">
              <Preview onBuilt={setPdf} />
            </div>
          </div>
        </main>
      </ResumeProvider>
    </DictionaryProvider>
  );
}
