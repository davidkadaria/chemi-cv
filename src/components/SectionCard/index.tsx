'use client';

import { useDictionary } from '@/lib/dictionary';
import { moveItem, removeItem } from '@/lib/list';
import type { Section } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { Card, CardButton } from '../Card';
import { TextField } from '../Field';
import { Icon } from '../Icon';
import { ItemEditor } from '../ItemEditor';

type SectionCardProps = {
  section: Section;
  index: number;
};

// One section of the resume: its title, its place, and its entries.
export function SectionCard({ section, index }: SectionCardProps) {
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
    <Card title={section.heading} actions={actions} muted={!section.visible}>
      <TextField
        label={labels.heading}
        value={section.heading}
        onChange={(value) => set(['sections', index, 'heading'], value)}
      />
      <ItemEditor section={section} index={index} />
    </Card>
  );
}
