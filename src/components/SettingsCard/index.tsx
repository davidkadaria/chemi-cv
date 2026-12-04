'use client';

import { useId } from 'react';
import { ACCENTS } from '@/data/accents';
import { useDictionary } from '@/lib/dictionary';
import { withLanguage } from '@/lib/factory';
import type { ResumeLanguage } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { TEMPLATES } from '@/pdf/templates/list';
import { Card } from '../Card';
import '../Field/Field.css';
import './SettingsCard.css';

const LANGUAGES: Record<ResumeLanguage, string> = {
  ka: 'ქართული',
  en: 'English',
};

// Settings of the whole resume: its language, template and colour.
export function SettingsCard() {
  const { lang, dictionary } = useDictionary();
  const { resume, set, replace } = useResume();
  const labels = dictionary.settings;
  const languageId = useId();
  const templateId = useId();

  return (
    <Card title={labels.title}>
      <div className="SettingsCard">
        <div className="Field">
          <label className="Field__label" htmlFor={languageId}>
            {labels.language}
          </label>
          <select
            id={languageId}
            className="Field__input"
            value={resume.meta.language}
            onChange={(event) =>
              replace(
                withLanguage(resume, event.target.value as ResumeLanguage),
              )
            }
          >
            {Object.entries(LANGUAGES).map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="Field">
          <label className="Field__label" htmlFor={templateId}>
            {labels.template}
          </label>
          <select
            id={templateId}
            className="Field__input"
            value={resume.meta.template}
            onChange={(event) => set(['meta', 'template'], event.target.value)}
          >
            {TEMPLATES.map((template) => (
              <option key={template.id} value={template.id}>
                {template.name[lang]}
              </option>
            ))}
          </select>
        </div>

        <div className="Field SettingsCard__wide">
          <span className="Field__label">{labels.accent}</span>
          <div className="SettingsCard__colors">
            {ACCENTS.map((color) => (
              <button
                key={color}
                type="button"
                className={
                  color === resume.meta.accent
                    ? 'SettingsCard__color SettingsCard__color--active'
                    : 'SettingsCard__color'
                }
                style={{ background: color }}
                aria-label={color}
                aria-pressed={color === resume.meta.accent}
                onClick={() => set(['meta', 'accent'], color)}
              />
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
