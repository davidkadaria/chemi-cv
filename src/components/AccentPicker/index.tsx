import { ACCENTS } from '@/data/accents';
import './AccentPicker.css';

type AccentPickerProps = {
  value: string;
  onChange: (color: string) => void;
};

// The colour the resume uses for its headings and lines.
export function AccentPicker({ value, onChange }: AccentPickerProps) {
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
    </div>
  );
}
