'use client';

import { useDictionary } from '@/lib/dictionary';
import { useResume } from '@/lib/store';
import { Card } from '../Card';
import { TextField } from '../Field';

export function SummaryCard() {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.summary;

  return (
    <Card title={labels.title}>
      <TextField
        label={labels.title}
        rows={5}
        hint={labels.hint}
        value={resume.summary}
        onChange={(value) => set(['summary'], value)}
      />
    </Card>
  );
}
