import type { CSSProperties } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { TEMPLATE_IDS } from '@/pdf/templates/list';
import './TemplatePicker.css';

type TemplatePickerProps = {
  value: string;
  onChange: (template: string) => void;
  // The small pictures are drawn in this colour.
  accent: string;
};

// One tile for every template: a small drawing of its layout, its name and
// a line about it.
export function TemplatePicker({
  value,
  onChange,
  accent,
}: TemplatePickerProps) {
  const { dictionary } = useDictionary();

  return (
    <div className="TemplatePicker">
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
          <span
            className={`TemplatePicker__page TemplatePicker__page--${id}`}
            style={{ '--page-accent': accent } as CSSProperties}
            aria-hidden="true"
          >
            <span className="TemplatePicker__head">
              <span className="TemplatePicker__name" />
              <span className="TemplatePicker__line TemplatePicker__line--short" />
            </span>
            <span className="TemplatePicker__heading" />
            <span className="TemplatePicker__line" />
            <span className="TemplatePicker__line" />
            <span className="TemplatePicker__line TemplatePicker__line--short" />
            <span className="TemplatePicker__heading" />
            <span className="TemplatePicker__line" />
            <span className="TemplatePicker__line TemplatePicker__line--short" />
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
    </div>
  );
}
