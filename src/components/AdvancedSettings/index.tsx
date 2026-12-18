'use client';

import { useState } from 'react';
import { useDictionary } from '@/lib/dictionary';
import type { ResumeLayout, ResumeMeta } from '@/lib/resume';
import { LAYOUT_LIMITS, hasOwnLayout, ownLayout } from '@/pdf/templates/layout';
import type { LayoutKey } from '@/pdf/templates/layout';
import { NumberField } from '../Field';
import { Icon } from '../Icon';
import './AdvancedSettings.css';

// Nothing set: every value is the template's own.
const NOTHING: ResumeLayout = {
  marginTop: null,
  marginRight: null,
  marginBottom: null,
  marginLeft: null,
  sectionGap: null,
  headingGap: null,
  fontSize: null,
};

const MARGINS: LayoutKey[] = [
  'marginTop',
  'marginRight',
  'marginBottom',
  'marginLeft',
];
const GAPS: LayoutKey[] = ['sectionGap', 'headingGap'];

type AdvancedSettingsProps = {
  meta: ResumeMeta;
  // Called with the whole layout, or with nothing when all of it is the
  // template's own again.
  onChange: (layout: ResumeLayout | undefined) => void;
};

// The margins, the gaps and the text size of the resume. They are closed
// until asked for: most visitors never need them. Every field begins with
// what the template itself uses; only a number that differs from it is
// kept in the resume, so a resume follows its template until it is told
// otherwise. The numbers of a template depend on the density chosen above
// these fields.
export function AdvancedSettings({ meta, onChange }: AdvancedSettingsProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.settings.advanced;
  const layout = meta.layout ?? NOTHING;
  const own = ownLayout(meta);
  // It starts open when the resume already has settings of its own here.
  const [open, setOpen] = useState(() => hasOwnLayout(meta.layout));

  function change(key: LayoutKey, value: number) {
    const next = {
      ...NOTHING,
      ...layout,
      [key]: value === own[key] ? null : value,
    };
    onChange(hasOwnLayout(next) ? next : undefined);
  }

  const field = (key: LayoutKey) => (
    <NumberField
      key={key}
      label={labels[key]}
      value={layout[key] ?? own[key]}
      // A setting the template has no use for cannot be written.
      disabled={own[key] === null}
      onChange={(value) => change(key, value)}
      {...LAYOUT_LIMITS[key]}
    />
  );

  return (
    <div className="AdvancedSettings">
      <button
        type="button"
        className={
          open
            ? 'AdvancedSettings__toggle AdvancedSettings__toggle--open'
            : 'AdvancedSettings__toggle'
        }
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <Icon name="chevron" />
        {labels.title}
      </button>

      {open && (
        <div className="AdvancedSettings__body">
          <p className="AdvancedSettings__hint">{labels.hint}</p>

          <fieldset className="AdvancedSettings__group">
            <legend className="AdvancedSettings__legend">
              {labels.margins}
            </legend>
            <div className="AdvancedSettings__fields">{MARGINS.map(field)}</div>
          </fieldset>

          <fieldset className="AdvancedSettings__group">
            <legend className="AdvancedSettings__legend">{labels.gaps}</legend>
            <div className="AdvancedSettings__fields AdvancedSettings__fields--wide">
              {GAPS.map(field)}
            </div>
          </fieldset>

          <fieldset className="AdvancedSettings__group">
            <legend className="AdvancedSettings__legend">{labels.text}</legend>
            <div className="AdvancedSettings__fields">{field('fontSize')}</div>
          </fieldset>

          {/* Shown once anything differs from the template. */}
          {hasOwnLayout(meta.layout) && (
            <button
              type="button"
              className="AdvancedSettings__reset"
              onClick={() => onChange(undefined)}
            >
              {labels.reset}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
