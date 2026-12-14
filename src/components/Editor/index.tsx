'use client';

import { useDictionary } from '@/lib/dictionary';
import type { Section } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { AddSection } from '../AddSection';
import { LinksCard } from '../LinksCard';
import { PersonalCard } from '../PersonalCard';
import { SectionCard } from '../SectionCard';
import { SettingsCard } from '../SettingsCard';
import { SortableList } from '../SortableList';
import { SiteFooter } from '../SiteFooter';
import { SummaryCard } from '../SummaryCard';
import { Undo, useUndo } from '../Undo';
import './Editor.css';

// The form: every card changes one part of the resume.
export function Editor() {
  const { dictionary } = useDictionary();
  const { resume, set } = useResume();
  const labels = dictionary.section;
  const { canUndo, remove, undo } = useUndo<Section>(
    resume.sections,
    (sections) => set(['sections'], sections),
  );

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
            <SectionCard
              section={section}
              index={index}
              handle={handle}
              onRemove={() => remove(index)}
            />
          )}
        </SortableList>
        {canUndo && (
          <div className="Editor__undo">
            <Undo
              text={labels.sectionRemoved}
              label={labels.undo}
              onUndo={undo}
            />
          </div>
        )}
        <AddSection />
      </div>
      <SiteFooter labels={dictionary.footer} />
    </div>
  );
}
