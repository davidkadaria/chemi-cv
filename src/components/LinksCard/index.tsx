'use client';

import { useDictionary } from '@/lib/dictionary';
import { newLink } from '@/lib/factory';
import { useResume } from '@/lib/store';
import { Card } from '../Card';
import { TextField } from '../Field';
import { ItemList } from '../ItemList';
import './LinksCard.css';

export function LinksCard() {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.links;

  return (
    <Card title={labels.title}>
      <p className="LinksCard__hint">{labels.hint}</p>
      <ItemList
        items={resume.links}
        onChange={(links) => set(['links'], links)}
        create={newLink}
        addLabel={labels.add}
      >
        {(link, index) => (
          <div className="ItemList__wide">
            <TextField
              label={labels.url}
              type="url"
              value={link.url}
              onChange={(value) => set(['links', index, 'url'], value)}
            />
          </div>
        )}
      </ItemList>
    </Card>
  );
}
