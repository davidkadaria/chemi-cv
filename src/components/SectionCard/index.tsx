'use client';

import type { ReactNode } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { isJustAdded } from '@/lib/factory';
import { moveItem, removeItem } from '@/lib/list';
import type { Section } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { Card, CardButton } from '../Card';
import { Icon } from '../Icon';
import { ItemEditor } from '../ItemEditor';

type SectionCardProps = {
  section: Section;
  index: number;
  // The button the card is dragged by.
  handle: ReactNode;
};

// One section of the resume: its title, its place, and its entries.
export function SectionCard({ section, index, handle }: SectionCardProps) {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.section;
  const { sections } = resume;

  function remove() {
    if (window.confirm(labels.confirmRemove)) {
      set(['sections'], removeItem(sections, index));
    }
  }

  const actions = (
    <>
      <CardButton
        label={labels.moveUp}
        disabled={index === 0}
        onClick={() => set(['sections'], moveItem(sections, index, index - 1))}
      >
        <Icon name="up" />
      </CardButton>
      <CardButton
        label={labels.moveDown}
        disabled={index === sections.length - 1}
        onClick={() => set(['sections'], moveItem(sections, index, index + 1))}
      >
        <Icon name="down" />
      </CardButton>
      <CardButton
        label={section.visible ? labels.hide : labels.show}
        onClick={() => set(['sections', index, 'visible'], !section.visible)}
      >
        <Icon name={section.visible ? 'eye' : 'eyeOff'} />
      </CardButton>
      <CardButton label={labels.remove} danger onClick={remove}>
        <Icon name="trash" />
      </CardButton>
    </>
  );

  return (
    <Card
      title={section.heading}
      onRename={(value) => set(['sections', index, 'heading'], value)}
      handle={handle}
      actions={actions}
      muted={!section.visible}
      defaultOpen={isJustAdded(section.id)}
    >
      <ItemEditor section={section} index={index} />
    </Card>
  );
}
