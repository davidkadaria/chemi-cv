'use client';

import { useState } from 'react';
import type { Locale } from '@/i18nConfig';
import type { Dictionary } from '@/get-dictionary';
import { DictionaryProvider, useDictionary } from '@/lib/dictionary';
import { ResumeProvider, useResume } from '@/lib/store';
import { Editor } from '../Editor';
import { Preview } from '../Preview';
import { Toolbar } from '../Toolbar';
import { Wizard } from '../Wizard';
import './Builder.css';

type BuilderProps = {
  lang: Locale;
  dictionary: Dictionary;
};

export function Builder({ lang, dictionary }: BuilderProps) {
  return (
    <DictionaryProvider lang={lang} dictionary={dictionary}>
      <ResumeProvider language={lang}>
        <main className="Builder">
          <Workspace />
        </main>
      </ResumeProvider>
    </DictionaryProvider>
  );
}

type View = 'edit' | 'preview';

// What the visitor sees: nothing while the saved resume is being read, the
// wizard on a first visit, the editor and the preview after that.
function Workspace() {
  const { dictionary } = useDictionary();
  const { ready, wizard, currentId } = useResume();
  // The newest PDF. The preview builds it, the toolbar downloads it.
  const [pdf, setPdf] = useState<Blob | null>(null);
  // A narrow screen shows one half at a time; a wide one shows both.
  const [view, setView] = useState<View>('edit');

  if (!ready) return null;
  if (wizard) return <Wizard />;

  return (
    <>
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

      <div className={`Builder__panes Builder__panes--${view}`}>
        <div className="Builder__pane Builder__pane--edit">
          {/* Another resume gets a form of its own: its cards closed, and
              nothing left to put back from the one before. */}
          <Editor key={currentId} />
        </div>
        <div className="Builder__pane Builder__pane--preview">
          <Preview onBuilt={setPdf} />
        </div>
      </div>
    </>
  );
}
