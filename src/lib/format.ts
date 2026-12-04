import type { DateRange, ResumeLanguage } from './resume';

const MONTHS: Record<ResumeLanguage, string[]> = {
  en: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
  ka: [
    'იან',
    'თებ',
    'მარ',
    'აპრ',
    'მაი',
    'ივნ',
    'ივლ',
    'აგვ',
    'სექ',
    'ოქტ',
    'ნოე',
    'დეკ',
  ],
};

// 'YYYY-MM' -> 'Mar 2024'; 'YYYY' stays as it is.
export function formatDate(value: string, language: ResumeLanguage) {
  const [year, month] = value.split('-');
  if (!year) return '';
  if (!month) return year;
  return `${MONTHS[language][Number(month) - 1] ?? ''} ${year}`.trim();
}

export function formatRange(
  range: DateRange,
  language: ResumeLanguage,
  presentLabel: string,
) {
  const start = formatDate(range.start, language);
  const end = range.current ? presentLabel : formatDate(range.end, language);
  return [start, end].filter(Boolean).join(' – ');
}

// 'github.com/user' -> 'https://github.com/user'
export function ensureUrl(url: string) {
  return /^[a-z]+:/i.test(url) ? url : `https://${url}`;
}

export function joinParts(parts: string[], separator = ' · ') {
  return parts.filter((part) => part.trim()).join(separator);
}
