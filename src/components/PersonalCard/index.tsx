'use client';

import { useDictionary } from '@/lib/dictionary';
import type { Personal } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { Card } from '../Card';
import { TextField } from '../Field';
import './PersonalCard.css';

export function PersonalCard() {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.personal;
  const { personal } = resume;

  const change = (key: keyof Personal) => (value: string) =>
    set(['personal', key], value);

  return (
    <Card title={labels.title} defaultOpen>
      <div className="PersonalCard">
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
