/* eslint-disable @next/next/no-img-element */
'use client';

import { useRef, useState } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { readPhoto } from '@/lib/photo';
import './PhotoField.css';

type PhotoFieldProps = {
  // A data URL, or '' for no photo.
  value: string;
  onChange: (photo: string) => void;
  // False when the chosen template leaves the photo out.
  printed: boolean;
};

// The photo of the person: a small picture of it, a button to choose a
// file and one to take the photo away.
export function PhotoField({ value, onChange, printed }: PhotoFieldProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.personal.photo;
  const input = useRef<HTMLInputElement>(null);
  const [refused, setRefused] = useState(false);

  async function choose(file: File | undefined) {
    if (!file) return;

    const photo = await readPhoto(file);
    setRefused(photo === null);
    if (photo) onChange(photo);
  }

  return (
    <div className="PhotoField">
      <span className="PhotoField__picture">
        {value && <img src={value} alt="" />}
      </span>

      <div className="PhotoField__side">
        <span className="PhotoField__label">{labels.label}</span>
        <div className="PhotoField__actions">
          <button
            type="button"
            className="PhotoField__button"
            onClick={() => input.current?.click()}
          >
            {value ? labels.change : labels.add}
          </button>
          {value && (
            <button
              type="button"
              className="PhotoField__button PhotoField__button--quiet"
              onClick={() => onChange('')}
            >
              {labels.remove}
            </button>
          )}
        </div>
        {refused ? (
          <p
            className="PhotoField__hint PhotoField__hint--problem"
            role="alert"
          >
            {labels.refused}
          </p>
        ) : (
          <p className="PhotoField__hint">
            {!printed ? labels.notPrinted : value ? labels.hint : labels.wanted}
          </p>
        )}
      </div>

      {/* The real file field is hidden; the button above opens it. */}
      <input
        ref={input}
        className="PhotoField__file"
        type="file"
        accept="image/*"
        aria-label={labels.label}
        onChange={(event) => {
          choose(event.target.files?.[0]);
          // The same file can be chosen again after it was taken away.
          event.target.value = '';
        }}
      />
    </div>
  );
}
