import { useDictionary } from '@/lib/dictionary';
import { SelectField, TextField } from '../Field';
import './MonthField.css';

type MonthFieldProps = {
  label: string;
  // 'YYYY-MM', 'YYYY', '-MM' while the year is not written yet, or an
  // empty string.
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

// A month and a year. Two plain fields work in every browser, which the
// built-in month picker does not.
export function MonthField({
  label,
  value,
  onChange,
  disabled = false,
}: MonthFieldProps) {
  const { dictionary } = useDictionary();
  const [year = '', month = ''] = value.split('-');

  // Months are saved as '01' to '12'.
  const months = dictionary.item.months.map((name, index) => ({
    value: String(index + 1).padStart(2, '0'),
    label: name,
  }));

  // The month stands first in the form, so it is often chosen first. It is
  // kept then as '-MM', a date without a year yet, and not thrown away.
  // Nothing is printed for it until the year is written.
  function change(nextYear: string, nextMonth: string) {
    onChange(nextMonth ? `${nextYear}-${nextMonth}` : nextYear);
  }

  return (
    <fieldset className="MonthField" disabled={disabled}>
      <SelectField
        label={label}
        value={month}
        options={[{ value: '', label: '–' }, ...months]}
        onChange={(nextMonth) => change(year, nextMonth)}
      />
      <TextField
        label={dictionary.item.year}
        value={year}
        onChange={(nextYear) =>
          change(nextYear.replace(/\D/g, '').slice(0, 4), month)
        }
      />
    </fieldset>
  );
}
