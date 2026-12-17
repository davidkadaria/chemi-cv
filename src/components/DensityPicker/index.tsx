import { useDictionary } from '@/lib/dictionary';
import type { ResumeDensity } from '@/lib/resume';
import { DENSITIES } from '@/pdf/templates/layout';
import './DensityPicker.css';

type DensityPickerProps = {
  value: ResumeDensity;
  onChange: (density: ResumeDensity) => void;
};

// How tightly the resume is set on its pages: one click to bring a few
// lines back from a second page, or to fill a page that is half empty.
export function DensityPicker({ value, onChange }: DensityPickerProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.settings.densities;

  return (
    <div className="DensityPicker">
      {DENSITIES.map((density) => (
        <button
          key={density}
          type="button"
          className={
            density === value
              ? 'DensityPicker__option DensityPicker__option--active'
              : 'DensityPicker__option'
          }
          aria-pressed={density === value}
          onClick={() => onChange(density)}
        >
          {labels[density]}
        </button>
      ))}
    </div>
  );
}
