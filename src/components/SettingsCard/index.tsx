'use client';

import { useDictionary } from '@/lib/dictionary';
import { withLanguage } from '@/lib/factory';
import { useResume } from '@/lib/store';
import { densityOf } from '@/pdf/templates/layout';
import { AccentPicker } from '../AccentPicker';
import { AdvancedSettings } from '../AdvancedSettings';
import { Card } from '../Card';
import { CvLanguagePicker } from '../CvLanguagePicker';
import { DensityPicker } from '../DensityPicker';
import { TemplatePicker } from '../TemplatePicker';
import './SettingsCard.css';

// Settings of the whole resume: its template, colour, language and
// density, and, closed at the bottom, its exact spacing and text size.
export function SettingsCard() {
  const { dictionary } = useDictionary();
  const { resume, set, replace } = useResume();
  const labels = dictionary.settings;
  const { meta } = resume;

  return (
    <Card title={labels.title}>
      <div className="SettingsCard">
        <span className="SettingsCard__label">{labels.template}</span>
        <TemplatePicker
          value={meta.template}
          language={meta.language}
          accent={meta.accent}
          layout="tiles"
          onChange={(template) => set(['meta', 'template'], template)}
        />
      </div>
      <div className="SettingsCard SettingsCard--row">
        <div className="SettingsCard">
          <span className="SettingsCard__label">{labels.accent}</span>
          <AccentPicker
            value={meta.accent}
            onChange={(color) => set(['meta', 'accent'], color)}
          />
        </div>
        <div className="SettingsCard">
          <span className="SettingsCard__label">{labels.language}</span>
          <CvLanguagePicker
            value={meta.language}
            onChange={(language) => replace(withLanguage(resume, language))}
          />
        </div>
        <div className="SettingsCard">
          <span className="SettingsCard__label">{labels.density}</span>
          <DensityPicker
            value={densityOf(meta)}
            onChange={(density) => set(['meta', 'density'], density)}
          />
        </div>
      </div>
      <AdvancedSettings
        meta={meta}
        onChange={(layout) => set(['meta', 'layout'], layout)}
      />
    </Card>
  );
}
