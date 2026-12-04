import { useId } from 'react';
import { useDictionary } from '@/lib/dictionary';
import '../Field/Field.css';
import './MonthField.css';

type MonthFieldProps = {
  label: string;
  // 'YYYY-MM', 'YYYY' or an empty string.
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
  const id = useId();
  const { dictionary } = useDictionary();
  const [year = '', month = ''] = value.split('-');

  function change(nextYear: string, nextMonth: string) {
    onChange(nextMonth && nextYear ? `${nextYear}-${nextMonth}` : nextYear);
  }

  return (
    <div className="Field">
      <label className="Field__label" htmlFor={id}>
        {label}
      </label>
      <div className="MonthField">
        <select
          className="Field__input"
          aria-label={dictionary.item.month}
          value={month}
          disabled={disabled}
          onChange={(event) => change(year, event.target.value)}
        >
          <option value="">{dictionary.item.month}</option>
          {dictionary.item.months.map((name, index) => (
            // Months are saved as '01' to '12'.
            <option key={name} value={String(index + 1).padStart(2, '0')}>
              {name}
            </option>
          ))}
        </select>
        <input
          id={id}
          className="Field__input"
          inputMode="numeric"
          maxLength={4}
          placeholder={dictionary.item.year}
          value={year}
          disabled={disabled}
          onChange={(event) =>
            change(event.target.value.replace(/\D/g, ''), month)
          }
        />
      </div>
    </div>
  );
}
