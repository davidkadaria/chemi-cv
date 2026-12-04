import { useDictionary } from '@/lib/dictionary';
import { removeItem } from '@/lib/list';
import { Icon } from '../Icon';
import '../Field/Field.css';
import './BulletsField.css';

type BulletsFieldProps = {
  bullets: string[];
  onChange: (bullets: string[]) => void;
};

// A list of short points, one field for each.
export function BulletsField({ bullets, onChange }: BulletsFieldProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.item;

  function changeOne(index: number, value: string) {
    onChange(
      bullets.map((bullet, position) => (position === index ? value : bullet)),
    );
  }

  return (
    <div className="BulletsField">
      <span className="Field__label">{labels.bullets}</span>
      {bullets.map((bullet, index) => (
        <div key={index} className="BulletsField__row">
          <textarea
            className="Field__input Field__input--area"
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
            onClick={() => onChange(removeItem(bullets, index))}
          >
            <Icon name="close" />
          </button>
        </div>
      ))}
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
