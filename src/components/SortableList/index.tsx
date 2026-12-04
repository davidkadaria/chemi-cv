'use client';

import { useId } from 'react';
import type { ReactNode } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useDictionary } from '@/lib/dictionary';
import { Icon } from '../Icon';
import './SortableList.css';

type SortableListProps<T> = {
  items: T[];
  onChange: (items: T[]) => void;
  // Draws one row. `handle` is the button the row is dragged by: put it
  // wherever it fits in the row.
  children: (item: T, index: number, handle: ReactNode) => ReactNode;
};

// A list whose rows can be dragged up and down to change their order.
// It works with a mouse, a finger and the keyboard (Space, then arrows).
export function SortableList<T extends { id: string }>({
  items,
  onChange,
  children,
}: SortableListProps<T>) {
  const id = useId();
  const sensors = useSensors(
    // A small move starts the drag, so a plain click still works.
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;

    const from = items.findIndex((item) => item.id === active.id);
    const to = items.findIndex((item) => item.id === over.id);
    onChange(arrayMove(items, from, to));
  }

  return (
    <DndContext
      id={id}
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        {items.map((item, index) => (
          <SortableRow key={item.id} id={item.id}>
            {(handle) => children(item, index, handle)}
          </SortableRow>
        ))}
      </SortableContext>
    </DndContext>
  );
}

type SortableRowProps = {
  id: string;
  children: (handle: ReactNode) => ReactNode;
};

function SortableRow({ id, children }: SortableRowProps) {
  const { dictionary } = useDictionary();
  const label = dictionary.section.drag;
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const handle = (
    <button
      ref={setActivatorNodeRef}
      type="button"
      className="SortableList__handle"
      title={label}
      {...attributes}
      {...listeners}
      aria-label={label}
    >
      <Icon name="grip" />
    </button>
  );

  return (
    <div
      ref={setNodeRef}
      className={
        isDragging
          ? 'SortableList__row SortableList__row--dragging'
          : 'SortableList__row'
      }
      style={{ transform: CSS.Translate.toString(transform), transition }}
    >
      {children(handle)}
    </div>
  );
}
