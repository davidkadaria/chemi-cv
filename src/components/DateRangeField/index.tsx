import { useDictionary } from '@/lib/dictionary';
import type { DateRange } from '@/lib/resume';
import { MonthField } from '../MonthField';
import './DateRangeField.css';

type DateRangeFieldProps = {
  value: DateRange;
  onChange: (key: keyof DateRange, value: string | boolean) => void;
};

export function DateRangeField({ value, onChange }: DateRangeFieldProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.item;

  return (
    <div className="DateRangeField">
      <MonthField
        label={labels.start}
        value={value.start}
        onChange={(start) => onChange('start', start)}
      />
      <MonthField
        label={labels.end}
        value={value.current ? '' : value.end}
        disabled={value.current}
        onChange={(end) => onChange('end', end)}
      />
      <label className="DateRangeField__current">
        <input
          type="checkbox"
          checked={value.current}
          onChange={(event) => onChange('current', event.target.checked)}
        />
        {labels.current}
      </label>
    </div>
  );
}
