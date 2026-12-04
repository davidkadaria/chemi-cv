/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { useDictionary } from '@/lib/dictionary';
import type { ResumeLanguage } from '@/lib/resume';
import { TEMPLATE_IDS } from '@/pdf/templates/list';
import './TemplatePicker.css';

type TemplatePickerProps = {
  value: string;
  onChange: (template: string) => void;
  // The pictures show the sample resume in this language and colour.
  language: ResumeLanguage;
  accent: string;
  // Large pictures for the wizard, small ones for the settings card.
  size?: 'small' | 'large';
};

// One tile for every template: a picture of the sample resume printed with
// it, its name and a line about it.
export function TemplatePicker({
  value,
  onChange,
  language,
  accent,
  size = 'small',
}: TemplatePickerProps) {
  const { dictionary } = useDictionary();

  return (
    <div className={`TemplatePicker TemplatePicker--${size}`}>
      {TEMPLATE_IDS.map((id) => (
        <button
          key={id}
          type="button"
          className={
            id === value
              ? 'TemplatePicker__tile TemplatePicker__tile--active'
              : 'TemplatePicker__tile'
          }
          aria-pressed={id === value}
          onClick={() => onChange(id)}
        >
          <Thumbnail template={id} language={language} accent={accent} />
          <span className="TemplatePicker__text">
            <span className="TemplatePicker__title">
              {dictionary.templates[id].name}
            </span>
            <span className="TemplatePicker__blurb">
              {dictionary.templates[id].blurb}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

type ThumbnailProps = {
  template: string;
  language: ResumeLanguage;
  accent: string;
};

function Thumbnail({ template, language, accent }: ThumbnailProps) {
  const [picture, setPicture] = useState<string | null>(null);

  useEffect(() => {
    let current = true;

    // The PDF code is large, so it is loaded only here, in the browser.
    import('@/pdf/thumbnail')
      .then(({ templateThumbnail }) =>
        templateThumbnail({ template, language, accent }),
      )
      .then((url) => {
        if (current) setPicture(url);
      })
      .catch((error) => console.error('[thumbnail]', error));

    return () => {
      current = false;
    };
  }, [template, language, accent]);

  return (
    <span className="TemplatePicker__page">
      {/* The old picture stays until the new one is ready. */}
      {picture && <img src={picture} alt="" />}
    </span>
  );
}
