'use client';

import { useDictionary } from '@/lib/dictionary';
import type { Personal } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { printsPhoto } from '@/pdf/templates/list';
import { Card } from '../Card';
import { TextField } from '../Field';
import { PhotoField } from '../PhotoField';
import './PersonalCard.css';

export function PersonalCard() {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.personal;
  const { personal } = resume;

  // Every field of this card but the photo, which has a field of its own.
  const change = (key: Exclude<keyof Personal, 'photo'>) => (value: string) =>
    set(['personal', key], value);

  return (
    <Card title={labels.title} defaultOpen>
      <div className="PersonalCard">
        {/* The photo is asked for only by the templates that print it. A
            photo chosen earlier is kept, and comes back with them. */}
        {printsPhoto(resume.meta.template) && (
          <div className="PersonalCard__wide">
            <PhotoField
              value={personal.photo}
              onChange={(photo) => set(['personal', 'photo'], photo)}
            />
          </div>
        )}
        <TextField
          label={labels.fullName}
          value={personal.fullName}
          onChange={change('fullName')}
        />
        <TextField
          label={labels.headline}
          value={personal.headline}
          onChange={change('headline')}
        />
        <TextField
          label={labels.email}
          type="email"
          value={personal.email}
          onChange={change('email')}
        />
        <TextField
          label={labels.phone}
          type="tel"
          value={personal.phone}
          onChange={change('phone')}
        />
        <TextField
          label={labels.location}
          value={personal.location}
          onChange={change('location')}
        />
      </div>
    </Card>
  );
}
