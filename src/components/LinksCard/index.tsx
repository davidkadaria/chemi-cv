'use client';

import { useDictionary } from '@/lib/dictionary';
import { newLink } from '@/lib/factory';
import { useResume } from '@/lib/store';
import { Card } from '../Card';
import { TextField } from '../Field';
import { ItemList } from '../ItemList';

export function LinksCard() {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.links;

  return (
    <Card title={labels.title}>
      <ItemList
        items={resume.links}
        onChange={(links) => set(['links'], links)}
        create={newLink}
        addLabel={labels.add}
      >
        {(link, index) => (
          <>
            <TextField
              label={labels.label}
              value={link.label}
              onChange={(value) => set(['links', index, 'label'], value)}
            />
            <TextField
              label={labels.url}
              type="url"
              value={link.url}
              onChange={(value) => set(['links', index, 'url'], value)}
            />
          </>
        )}
      </ItemList>
    </Card>
  );
}
