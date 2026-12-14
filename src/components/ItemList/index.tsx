import type { ReactNode } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { moveItem } from '@/lib/list';
import { CardButton } from '../Card';
import { Icon } from '../Icon';
import { SortableList } from '../SortableList';
import { Undo, useUndo } from '../Undo';
import './ItemList.css';

type ItemListProps<T> = {
  items: T[];
  onChange: (items: T[]) => void;
  // Makes an empty entry for the "add" button.
  create: () => T;
  addLabel: string;
  // Draws the fields of one entry.
  children: (item: T, index: number) => ReactNode;
};

// The entries of a section: each one can be dragged or moved with the
// arrows, and deleted. A new one can be added at the end.
export function ItemList<T extends { id: string }>({
  items,
  onChange,
  create,
  addLabel,
  children,
}: ItemListProps<T>) {
  const { dictionary } = useDictionary();
  const labels = dictionary.section;
  const { canUndo, remove, undo } = useUndo(items, onChange);

  return (
    <div className="ItemList">
      {items.length === 0 && <p className="ItemList__empty">{labels.empty}</p>}

      <SortableList items={items} onChange={onChange}>
        {(item, index, handle) => (
          <div className="ItemList__item">
            <div className="ItemList__actions">
              {handle}
              <span className="ItemList__spacer" />
              <CardButton
                label={labels.moveUp}
                disabled={index === 0}
                onClick={() => onChange(moveItem(items, index, index - 1))}
              >
                <Icon name="up" />
              </CardButton>
              <CardButton
                label={labels.moveDown}
                disabled={index === items.length - 1}
                onClick={() => onChange(moveItem(items, index, index + 1))}
              >
                <Icon name="down" />
              </CardButton>
              <CardButton
                label={labels.remove}
                danger
                onClick={() => remove(index)}
              >
                <Icon name="close" />
              </CardButton>
            </div>
            <div className="ItemList__fields">{children(item, index)}</div>
          </div>
        )}
      </SortableList>

      {canUndo && (
        <Undo text={labels.removed} label={labels.undo} onUndo={undo} />
      )}

      <button
        type="button"
        className="ItemList__add"
        onClick={() => onChange([...items, create()])}
      >
        <Icon name="plus" />
        {addLabel}
      </button>
    </div>
  );
}
