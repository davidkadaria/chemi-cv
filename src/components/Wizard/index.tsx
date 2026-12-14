'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { emptyResume, sampleResume } from '@/data/sample';
import { useDictionary } from '@/lib/dictionary';
import { readResumeFile } from '@/lib/files';
import type { ResumeMeta } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { AccentPicker } from '../AccentPicker';
import { CvLanguagePicker } from '../CvLanguagePicker';
import { SiteFooter } from '../SiteFooter';
import { TemplatePicker, TemplateThumbnail } from '../TemplatePicker';
import './Wizard.css';

const STEPS = ['language', 'template', 'accent', 'content'] as const;

// The first steps of a new resume: its language, template and colour, then
// what it starts with. The editor opens after the last step.
export function Wizard() {
  const { dictionary } = useDictionary();
  const { resume, started, replace, closeWizard } = useResume();
  const labels = dictionary.wizard;
  const fileInput = useRef<HTMLInputElement>(null);

  const [position, setPosition] = useState(0);
  // The choices made so far. Nothing changes in the resume until the end.
  const [meta, setMeta] = useState<ResumeMeta>(resume.meta);
  const [error, setError] = useState('');

  // Every step begins at its top, wherever the step before was left.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }, [position]);

  const step = STEPS[position];
  const isLast = position === STEPS.length - 1;

  function choose<Key extends keyof ResumeMeta>(
    key: Key,
    value: ResumeMeta[Key],
  ) {
    setMeta({ ...meta, [key]: value });
  }

  function finish(content: 'sample' | 'empty') {
    const base =
      content === 'sample'
        ? sampleResume(meta.language)
        : emptyResume(meta.language);
    replace({ ...base, meta });
  }

  async function openFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Empty the field, so the same file can be chosen again.
    event.target.value = '';
    if (!file) return;

    const saved = await readResumeFile(file);
    if (saved) replace(saved);
    else setError(dictionary.toolbar.importError);
  }

  return (
    <div className="Wizard" ref={box}>
      <div className={isLast ? 'Wizard__box' : 'Wizard__box Wizard__box--wide'}>
        <div className="Wizard__main">
          <div className="Wizard__progress" aria-hidden="true">
            {STEPS.map((name, index) => (
              <span
                key={name}
                className={
                  index <= position
                    ? 'Wizard__dot Wizard__dot--done'
                    : 'Wizard__dot'
                }
              />
            ))}
          </div>
          <p className="Wizard__count">
            {labels.step
              .replace('{current}', String(position + 1))
              .replace('{total}', String(STEPS.length))}
          </p>
          <h1 className="Wizard__title">{labels[step].title}</h1>
          {'text' in labels[step] && (
            <p className="Wizard__text">
              {(labels[step] as { text: string }).text}
            </p>
          )}

          <div className="Wizard__body">
            {step === 'language' && (
              <CvLanguagePicker
                value={meta.language}
                onChange={(language) => choose('language', language)}
              />
            )}

            {step === 'template' && (
              <TemplatePicker
                value={meta.template}
                language={meta.language}
                accent={meta.accent}
                layout="tiles"
                onChange={(template) => choose('template', template)}
              />
            )}

            {step === 'accent' && (
              <AccentPicker
                value={meta.accent}
                onChange={(color) => choose('accent', color)}
              />
            )}

            {step === 'content' && (
              <>
                {started && (
                  <p className="Wizard__note">{labels.content.replaceNote}</p>
                )}
                <button
                  type="button"
                  className="Wizard__option"
                  onClick={() => finish('sample')}
                >
                  <span className="Wizard__option-title">
                    {labels.content.sample}
                  </span>
                  <span className="Wizard__option-text">
                    {labels.content.sampleText}
                  </span>
                </button>
                <button
                  type="button"
                  className="Wizard__option"
                  onClick={() => finish('empty')}
                >
                  <span className="Wizard__option-title">
                    {labels.content.empty}
                  </span>
                  <span className="Wizard__option-text">
                    {labels.content.emptyText}
                  </span>
                </button>
                <button
                  type="button"
                  className="Wizard__option"
                  onClick={() => fileInput.current?.click()}
                >
                  <span className="Wizard__option-title">
                    {labels.content.file}
                  </span>
                  <span className="Wizard__option-text">
                    {labels.content.fileText}
                  </span>
                </button>
                <input
                  ref={fileInput}
                  type="file"
                  accept="application/json,.json"
                  hidden
                  onChange={openFile}
                />
                {error && (
                  <p className="Wizard__error" role="alert">
                    {error}
                  </p>
                )}
              </>
            )}
          </div>

          <div className="Wizard__actions">
            {started && (
              <button
                type="button"
                className="Wizard__button Wizard__button--quiet"
                onClick={closeWizard}
              >
                {labels.cancel}
              </button>
            )}
            <span className="Wizard__spacer" />
            {position > 0 && (
              <button
                type="button"
                className="Wizard__button"
                onClick={() => setPosition(position - 1)}
              >
                {labels.back}
              </button>
            )}
            {!isLast && (
              <button
                type="button"
                className="Wizard__button Wizard__button--primary"
                onClick={() => setPosition(position + 1)}
              >
                {labels.next}
              </button>
            )}
          </div>
        </div>

        {/* A large picture of the choices made so far. */}
        {!isLast && (
          <div className="Wizard__preview">
            <TemplateThumbnail
              template={meta.template}
              language={meta.language}
              accent={meta.accent}
              width={1100}
            />
          </div>
        )}
      </div>
      <SiteFooter labels={dictionary.footer} />
    </div>
  );
}
