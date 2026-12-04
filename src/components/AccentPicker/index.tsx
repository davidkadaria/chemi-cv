import { ACCENTS } from '@/data/accents';
import { useDictionary } from '@/lib/dictionary';
import './AccentPicker.css';

type AccentPickerProps = {
  value: string;
  onChange: (color: string) => void;
};

// The colour the resume uses for its headings and lines: one of the
// suggested ones, or any colour from the browser's own picker.
export function AccentPicker({ value, onChange }: AccentPickerProps) {
  const { dictionary } = useDictionary();
  const isCustom = !ACCENTS.includes(value);

  return (
    <div className="AccentPicker">
      {ACCENTS.map((color) => (
        <button
          key={color}
          type="button"
          className={
            color === value
              ? 'AccentPicker__color AccentPicker__color--active'
              : 'AccentPicker__color'
          }
          style={{ background: color }}
          aria-label={color}
          aria-pressed={color === value}
          onClick={() => onChange(color)}
        />
      ))}

      {/* The last circle opens the colour picker. It shows a rainbow until
          a colour of the user's own is chosen, then that colour. */}
      <label
        className={
          isCustom
            ? 'AccentPicker__color AccentPicker__color--custom AccentPicker__color--active'
            : 'AccentPicker__color AccentPicker__color--custom'
        }
        style={isCustom ? { background: value } : undefined}
        title={dictionary.settings.customAccent}
      >
        <input
          className="AccentPicker__input"
          type="color"
          aria-label={dictionary.settings.customAccent}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}
