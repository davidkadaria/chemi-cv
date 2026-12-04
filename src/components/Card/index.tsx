'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { Icon } from '../Icon';
import './Card.css';

type CardProps = {
  title: string;
  // Buttons shown in the header, before the open and close button.
  actions?: ReactNode;
  // A hidden section is shown paler.
  muted?: boolean;
  children: ReactNode;
};

// A block of the editor with a header. It can be closed to save space.
export function Card({ title, actions, muted = false, children }: CardProps) {
  const { dictionary } = useDictionary();
  const [open, setOpen] = useState(true);
  const toggleLabel = open ? dictionary.section.close : dictionary.section.open;

  return (
    <section className={muted ? 'Card Card--muted' : 'Card'}>
      <header className="Card__header">
        <h2 className="Card__title">{title}</h2>
        {actions}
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
