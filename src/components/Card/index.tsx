'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { Icon } from '../Icon';
import './Card.css';

type CardProps = {
  title: string;
  // When given, the title can be edited in place.
  onRename?: (title: string) => void;
  // The button the card is dragged by, shown first in the header.
  handle?: ReactNode;
  // Buttons shown in the header, after the title.
  actions?: ReactNode;
  // A hidden section is shown paler.
  muted?: boolean;
  // Cards start closed, so the form is short enough to take in at once.
  defaultOpen?: boolean;
  children: ReactNode;
};

// A part of the form: a marked title and a body that can be closed.
export function Card({
  title,
  onRename,
  handle,
  actions,
  muted = false,
  defaultOpen = false,
  children,
}: CardProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.section;
  const [open, setOpen] = useState(defaultOpen);
  const toggleLabel = open ? labels.close : labels.open;

  return (
    <section className={muted ? 'Card Card--muted' : 'Card'}>
      <header className="Card__header">
        {handle}
        <button
          type="button"
          className={open ? 'Card__button Card__button--open' : 'Card__button'}
          aria-label={toggleLabel}
          aria-expanded={open}
          title={toggleLabel}
          onClick={() => setOpen(!open)}
        >
          <Icon name="chevron" />
        </button>
        {onRename ? (
          <>
            <input
              className="Card__title Card__title--input"
              aria-label={labels.heading}
              title={labels.heading}
              // For browsers that cannot size a field to its text.
              size={Math.max(title.length, 4)}
              value={title}
              onChange={(event) => onRename(event.target.value)}
            />
            <span className="Card__spacer" />
          </>
        ) : (
          // A click on the title opens and closes the card, like the arrow.
          <h2 className="Card__title" onClick={() => setOpen(!open)}>
            <span className="Card__title-text">{title}</span>
          </h2>
        )}
        {actions}
      </header>
      {open && <div className="Card__body">{children}</div>}
    </section>
  );
}

type CardButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
};

// An icon button for the header of a card or of an entry.
export function CardButton({
  label,
  onClick,
  disabled = false,
  danger = false,
  children,
}: CardButtonProps) {
  return (
    <button
      type="button"
      className={danger ? 'Card__button Card__button--danger' : 'Card__button'}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
