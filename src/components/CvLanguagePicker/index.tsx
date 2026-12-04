import type { ResumeLanguage } from '@/lib/resume';
import './CvLanguagePicker.css';

const LANGUAGES: { code: ResumeLanguage; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'ka', name: 'ქართული' },
];

type CvLanguagePickerProps = {
  value: ResumeLanguage;
  onChange: (language: ResumeLanguage) => void;
};

// The language the resume is written in. It is not the language of the site.
export function CvLanguagePicker({ value, onChange }: CvLanguagePickerProps) {
  return (
    <div className="CvLanguagePicker">
      {LANGUAGES.map((language) => (
        <button
          key={language.code}
          type="button"
          className={
            language.code === value
              ? 'CvLanguagePicker__option CvLanguagePicker__option--active'
              : 'CvLanguagePicker__option'
          }
          aria-pressed={language.code === value}
          onClick={() => onChange(language.code)}
        >
          {language.name}
        </button>
      ))}
    </div>
  );
}
