/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { useDictionary } from '@/lib/dictionary';
import type { ResumeLanguage } from '@/lib/resume';
import { TEMPLATE_IDS } from '@/pdf/templates/list';
import type { TemplateId } from '@/pdf/templates/list';
import './TemplatePicker.css';

type TemplatePickerProps = {
  value: string;
  onChange: (template: string) => void;
  // The pictures show the sample resume in this language and colour.
  language: ResumeLanguage;
  accent: string;
  // 'grid' puts the tiles side by side, 'list' one under another. 'tiles'
  // shows only pictures and names, several in a row, with the line about
  // the chosen template under them: all templates are seen at once.
  layout?: 'grid' | 'list' | 'tiles';
};

// One tile for every template: a picture of the sample resume printed with
// it, its name and a line about it.
export function TemplatePicker({
  value,
  onChange,
  language,
  accent,
  layout = 'grid',
}: TemplatePickerProps) {
  const { dictionary } = useDictionary();

  return (
    <div className={`TemplatePicker TemplatePicker--${layout}`}>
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
          <span className="TemplatePicker__thumbnail">
            <TemplateThumbnail
              template={id}
              language={language}
              accent={accent}
              width={320}
            />
          </span>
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
      {layout === 'tiles' && value in dictionary.templates && (
        <p className="TemplatePicker__chosen">
          {dictionary.templates[value as TemplateId].blurb}
        </p>
      )}
    </div>
  );
}

type TemplateThumbnailProps = {
  template: string;
  language: ResumeLanguage;
  accent: string;
  // Width of the picture in pixels. The box itself fills its parent.
  width: number;
};

// A picture of the sample resume printed with one template.
export function TemplateThumbnail({
  template,
  language,
  accent,
  width,
}: TemplateThumbnailProps) {
  const [picture, setPicture] = useState<string | null>(null);

  useEffect(() => {
    let current = true;

    // A short wait: while a colour is dragged in the picker, only the
    // colour it stops on is drawn.
    const timer = setTimeout(() => {
      // The PDF code is large, so it is loaded only here, in the browser.
      import('@/pdf/thumbnail')
        .then(({ templateThumbnail }) =>
          templateThumbnail({ template, language, accent }, width),
        )
        .then((url) => {
          if (current) setPicture(url);
        })
        .catch((error) => console.error('[thumbnail]', error));
    }, 150);

    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [template, language, accent, width]);

  return (
    <span className="TemplatePicker__page">
      {/* The old picture stays until the new one is ready. */}
      {picture && <img src={picture} alt="" />}
    </span>
  );
}
