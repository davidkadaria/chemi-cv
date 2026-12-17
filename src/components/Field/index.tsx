import { useId, useState } from 'react';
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

// A filled field with its label inside, in the top left corner.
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

type NumberFieldProps = {
  label: string;
  // Null is shown as an empty field; only a disabled field has it.
  value: number | null;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
};

// A field for a number. It always shows one: while it is being written in
// it may be empty or half-written, and when it is left so, the number it
// had comes back.
export function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  disabled = false,
}: NumberFieldProps) {
  const id = useId();
  // What is typed, from the first key until the field is left.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div className="Field">
      <label className="Field__label" htmlFor={id} title={label}>
        {label}
      </label>
      <input
        id={id}
        className="Field__input"
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={draft ?? (value === null ? '' : String(value))}
        onChange={(event) => {
          setDraft(event.target.value);
          const number = event.target.valueAsNumber;
          if (Number.isFinite(number)) onChange(number);
        }}
        onBlur={() => setDraft(null)}
      />
    </div>
  );
}

type SelectFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
};

export function SelectField({
  label,
  value,
  onChange,
  options,
  disabled = false,
}: SelectFieldProps) {
  const id = useId();

  return (
    <div className="Field">
      <label className="Field__label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="Field__input"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
