'use client';

import { useEffect, useState } from 'react';
import './Undo.css';

// How long a deleted thing can be put back, in milliseconds.
const UNDO_TIME = 8000;

// What was just deleted from a list, and the place it had.
type Removed<T> = { item: T; index: number };

// Deleting from a list with a way back. Nothing is asked before a
// deletion; for a short while after it, the deleted thing can be put back
// where it was. One wrong click should not cost a paragraph of writing,
// and a question before every deletion is tiring. A browser can also be
// told to show no questions at all, and then nothing could be deleted.
export function useUndo<T>(items: T[], onChange: (items: T[]) => void) {
  const [removed, setRemoved] = useState<Removed<T> | null>(null);

  useEffect(() => {
    if (!removed) return;
    const timer = setTimeout(() => setRemoved(null), UNDO_TIME);
    return () => clearTimeout(timer);
  }, [removed]);

  return {
    // True while there is something to put back.
    canUndo: removed !== null,
    remove(index: number) {
      setRemoved({ item: items[index], index });
      onChange(items.filter((_, position) => position !== index));
    },
    undo() {
      if (!removed) return;
      const copy = [...items];
      copy.splice(Math.min(removed.index, copy.length), 0, removed.item);
      onChange(copy);
      setRemoved(null);
    },
  };
}

type UndoProps = {
  // What happened: 'The entry was deleted.'
  text: string;
  // The name of the button that puts it back.
  label: string;
  onUndo: () => void;
};

// The line shown after a deletion, with the button that takes it back.
export function Undo({ text, label, onUndo }: UndoProps) {
  return (
    <p className="Undo" role="status">
      {text}
      <button type="button" className="Undo__button" onClick={onUndo}>
        {label}
      </button>
    </p>
  );
}
