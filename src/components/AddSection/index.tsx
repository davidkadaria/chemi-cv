'use client';

import { useDictionary } from '@/lib/dictionary';
import { newSection } from '@/lib/factory';
import type { SectionType } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { Icon } from '../Icon';
import './AddSection.css';

const TYPES: SectionType[] = [
  'experience',
  'education',
  'projects',
  'skills',
  'languages',
  'custom',
];

// Buttons that add a section. A ready-made type can be added once; the
// user's own section can be added as many times as needed.
export function AddSection() {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.addSection;

  const available = TYPES.filter(
    (type) =>
      type === 'custom' ||
      !resume.sections.some((section) => section.type === type),
  );

  return (
    <div className="AddSection">
      <h2 className="AddSection__title">{labels.title}</h2>
      <div className="AddSection__list">
        {available.map((type) => (
          <button
            key={type}
            type="button"
            className="AddSection__button"
            onClick={() =>
              set(
                ['sections'],
                [...resume.sections, newSection(type, resume.meta.language)],
              )
            }
          >
            <Icon name="plus" />
            {labels[type]}
          </button>
        ))}
      </div>
    </div>
  );
}
