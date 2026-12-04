import { useId } from 'react';
import './Field.css';

type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'tel' | 'url';
  // More than one row turns the field into a text area.
  rows?: number;
  hint?: string;
};

export function TextField({
  label,
  value,
  onChange,
  type = 'text',
  rows = 1,
  hint,
}: TextFieldProps) {
  const id = useId();

  return (
    <div className="Field">
      <label className="Field__label" htmlFor={id}>
        {label}
      </label>
      {rows > 1 ? (
        <textarea
          id={id}
          className="Field__input Field__input--area"
          rows={rows}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          className="Field__input"
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {hint && <p className="Field__hint">{hint}</p>}
    </div>
  );
}
