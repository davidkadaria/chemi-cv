'use client';

import { useResume } from '@/lib/store';
import { AddSection } from '../AddSection';
import { LinksCard } from '../LinksCard';
import { PersonalCard } from '../PersonalCard';
import { SectionCard } from '../SectionCard';
import { SettingsCard } from '../SettingsCard';
import { SortableList } from '../SortableList';
import { SummaryCard } from '../SummaryCard';
import './Editor.css';

// The form: every card changes one part of the resume.
export function Editor() {
  const { resume, set } = useResume();

  return (
    <div className="Editor">
      <div className="Editor__sheet">
        <SettingsCard />
        <PersonalCard />
        <LinksCard />
        <SummaryCard />
        <SortableList
          items={resume.sections}
          onChange={(sections) => set(['sections'], sections)}
        >
          {(section, index, handle) => (
            <SectionCard section={section} index={index} handle={handle} />
          )}
        </SortableList>
        <AddSection />
      </div>
    </div>
  );
}
