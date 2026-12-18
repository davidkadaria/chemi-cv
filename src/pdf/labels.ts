import type { ResumeLanguage } from '@/lib/resume';

// Fixed words printed in the PDF. They follow the language of the resume,
// not the language of the interface.
export const PDF_LABELS: Record<
  ResumeLanguage,
  { present: string; summary: string; contact: string }
> = {
  en: { present: 'Present', summary: 'Summary', contact: 'Contact' },
  ka: {
    present: 'დღემდე',
    summary: 'ჩემ შესახებ',
    contact: 'საკონტაქტო ინფორმაცია',
  },
};
