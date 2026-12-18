'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { Icon } from '../Icon';
import './Card.css';

type CardProps = {
  title: string;
  // When given, a pencil button lets the user rename the card.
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
  // True while the title is a field the user is typing a new name into.
  const [renaming, setRenaming] = useState(false);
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
        {renaming && onRename ? (
          <input
            className="Card__title Card__title--input"
            aria-label={labels.heading}
            autoFocus
            value={title}
            onChange={(event) => onRename(event.target.value)}
            // Leaving the field or pressing Enter ends the renaming.
            onBlur={() => setRenaming(false)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === 'Escape') {
                setRenaming(false);
              }
            }}
          />
        ) : (
          // A click on the title opens and closes the card, like the arrow.
          <h2 className="Card__title" onClick={() => setOpen(!open)}>
            {title}
          </h2>
        )}
        {(onRename || actions) && (
          <div className="Card__actions">
            {onRename && (
              <CardButton
                label={labels.heading}
                onClick={() => setRenaming(true)}
              >
                <Icon name="pencil" />
              </CardButton>
            )}
            {actions}
          </div>
        )}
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
