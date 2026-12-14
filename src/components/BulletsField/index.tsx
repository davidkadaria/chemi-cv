'use client';

import { useDictionary } from '@/lib/dictionary';
import { Icon } from '../Icon';
import { Undo, useUndo } from '../Undo';
import './BulletsField.css';

type BulletsFieldProps = {
  bullets: string[];
  onChange: (bullets: string[]) => void;
};

// A list of short points, one field for each.
export function BulletsField({ bullets, onChange }: BulletsFieldProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.item;
  const { canUndo, remove, undo } = useUndo(bullets, onChange);

  function changeOne(index: number, value: string) {
    onChange(
      bullets.map((bullet, position) => (position === index ? value : bullet)),
    );
  }

  return (
    <div className="BulletsField">
      <span className="BulletsField__label">{labels.bullets}</span>
      {bullets.map((bullet, index) => (
        <div key={index} className="BulletsField__row">
          <span className="BulletsField__dot" aria-hidden="true" />
          <textarea
            className="BulletsField__input"
            rows={2}
            aria-label={`${labels.bullets} ${index + 1}`}
            value={bullet}
            onChange={(event) => changeOne(index, event.target.value)}
          />
          <button
            type="button"
            className="BulletsField__remove"
            aria-label={labels.removeBullet}
            title={labels.removeBullet}
            onClick={() => remove(index)}
          >
            <Icon name="close" />
          </button>
        </div>
      ))}
      {canUndo && (
        <Undo
          text={labels.bulletRemoved}
          label={dictionary.section.undo}
          onUndo={undo}
        />
      )}
      <button
        type="button"
        className="BulletsField__add"
        onClick={() => onChange([...bullets, ''])}
      >
        <Icon name="plus" />
        {labels.addBullet}
      </button>
    </div>
  );
}
