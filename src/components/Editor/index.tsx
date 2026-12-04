'use client';

import { useResume } from '@/lib/store';
import { AddSection } from '../AddSection';
import { LinksCard } from '../LinksCard';
import { PersonalCard } from '../PersonalCard';
import { SectionCard } from '../SectionCard';
import { SettingsCard } from '../SettingsCard';
import { SummaryCard } from '../SummaryCard';
import './Editor.css';

// The form: every card changes one part of the resume.
export function Editor() {
  const { resume, ready } = useResume();

  // Wait for the saved resume, so the sample does not flash before it.
  if (!ready) return <div className="Editor" />;

  return (
    <div className="Editor">
      <SettingsCard />
      <PersonalCard />
      <LinksCard />
      <SummaryCard />
      {resume.sections.map((section, index) => (
        <SectionCard key={section.id} section={section} index={index} />
      ))}
      <AddSection />
    </div>
  );
}
