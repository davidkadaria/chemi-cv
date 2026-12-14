import { uid } from '@/lib/resume';
import type { Resume, ResumeLanguage } from '@/lib/resume';
import { ACCENTS } from './accents';
import { SAMPLE_CUSTOM_HEADING, SECTION_HEADINGS } from './headings';

// All sample content is fictional.

// The picture the sample resume carries in the tiles of the template
// picker: a grey outline of a person, not a photograph of anyone.
export const SAMPLE_PHOTO = '/sample-photo.png';

function sampleEn(): Resume {
  return {
    meta: { template: 'classic', language: 'en', accent: ACCENTS[0] },
    personal: {
      fullName: 'Name Surname',
      headline: 'Marketing Specialist',
      email: 'name.surname@example.com',
      phone: '+995 555 00 00 00',
      location: 'Tbilisi, Georgia',
      photo: '',
    },
    links: [
      { id: uid(), url: 'linkedin.com/in/name-surname' },
      { id: uid(), url: 'name-surname.example.com' },
    ],
    summary:
      'Marketing specialist with **four years** of experience in digital campaigns and content. I plan campaigns from the brief to the report and like decisions that rest on numbers.',
    sections: [
      {
        id: uid(),
        type: 'experience',
        heading: SECTION_HEADINGS.experience.en,
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Marketing Specialist',
            company: 'Example Company',
            location: 'Tbilisi',
            start: '2023-03',
            end: '',
            current: true,
            bullets: [
              'Planned and ran social media campaigns for three product lines.',
              'Raised newsletter sign-ups by **35%** in one year.',
              'Prepared monthly reports for the management.',
            ],
          },
          {
            id: uid(),
            position: 'Content Manager',
            company: 'Sample Agency',
            location: 'Tbilisi',
            start: '2021-06',
            end: '2023-02',
            current: false,
            bullets: [
              'Wrote and edited texts for the websites of twelve clients.',
              'Kept the content calendar of the agency.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        heading: SECTION_HEADINGS.education.en,
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Bachelor of Business Administration',
            institution: 'Example University',
            location: 'Tbilisi',
            start: '2017-09',
            end: '2021-06',
            current: false,
            details: '',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        heading: SECTION_HEADINGS.skills.en,
        visible: true,
        items: [
          {
            id: uid(),
            group: 'Marketing',
            skills: 'Campaign planning, copywriting, email marketing, SEO',
          },
          {
            id: uid(),
            group: 'Tools',
            skills: 'Google Analytics, Meta Ads, Canva, Excel',
          },
        ],
      },
      {
        id: uid(),
        type: 'languages',
        heading: SECTION_HEADINGS.languages.en,
        visible: true,
        items: [
          { id: uid(), language: 'Georgian', level: 'Native' },
          { id: uid(), language: 'English', level: 'C1' },
          { id: uid(), language: 'Russian', level: 'B1' },
        ],
      },
      {
        id: uid(),
        type: 'custom',
        heading: SAMPLE_CUSTOM_HEADING.en,
        visible: true,
        items: [
          {
            id: uid(),
            title: 'Digital Marketing Fundamentals',
            subtitle: 'Example Academy',
            date: '2022',
            text: '',
            bullets: [],
          },
        ],
      },
    ],
  };
}

function sampleKa(): Resume {
  return {
    meta: { template: 'classic', language: 'ka', accent: ACCENTS[0] },
    personal: {
      fullName: 'სახელი გვარი',
      headline: 'მარკეტინგის სპეციალისტი',
      email: 'name.surname@example.com',
      phone: '+995 555 00 00 00',
      location: 'თბილისი, საქართველო',
      photo: '',
    },
    links: [
      { id: uid(), url: 'linkedin.com/in/name-surname' },
      { id: uid(), url: 'name-surname.example.com' },
    ],
    summary:
      'მარკეტინგის სპეციალისტი ციფრული კამპანიებისა და კონტენტის მიმართულებით **ოთხწლიანი** გამოცდილებით. კამპანიებს ვგეგმავ დავალებიდან ანგარიშამდე და ვამჯობინებ გადაწყვეტილებებს, რომლებიც მონაცემებს ეფუძნება.',
    sections: [
      {
        id: uid(),
        type: 'experience',
        heading: SECTION_HEADINGS.experience.ka,
        visible: true,
        items: [
          {
            id: uid(),
            position: 'მარკეტინგის სპეციალისტი',
            company: 'სანიმუშო კომპანია',
            location: 'თბილისი',
            start: '2023-03',
            end: '',
            current: true,
            bullets: [
              'ვგეგმავდი და ვმართავდი სოციალური ქსელების კამპანიებს სამი პროდუქტისთვის.',
              'ერთ წელიწადში სიახლეების გამომწერთა რაოდენობა **35%-ით** გავზარდე.',
              'ვამზადებდი ყოველთვიურ ანგარიშებს ხელმძღვანელობისთვის.',
            ],
          },
          {
            id: uid(),
            position: 'კონტენტ მენეჯერი',
            company: 'სანიმუშო სააგენტო',
            location: 'თბილისი',
            start: '2021-06',
            end: '2023-02',
            current: false,
            bullets: [
              'ვწერდი და ვარედაქტირებდი ტექსტებს თორმეტი კლიენტის ვებგვერდისთვის.',
              'ვაწარმოებდი სააგენტოს კონტენტის კალენდარს.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        heading: SECTION_HEADINGS.education.ka,
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'ბიზნესის ადმინისტრირების ბაკალავრი',
            institution: 'სანიმუშო უნივერსიტეტი',
            location: 'თბილისი',
            start: '2017-09',
            end: '2021-06',
            current: false,
            details: '',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        heading: SECTION_HEADINGS.skills.ka,
        visible: true,
        items: [
          {
            id: uid(),
            group: 'მარკეტინგი',
            skills:
              'კამპანიების დაგეგმვა, ქოფირაითინგი, ელფოსტის მარკეტინგი, SEO',
          },
          {
            id: uid(),
            group: 'ინსტრუმენტები',
            skills: 'Google Analytics, Meta Ads, Canva, Excel',
          },
        ],
      },
      {
        id: uid(),
        type: 'languages',
        heading: SECTION_HEADINGS.languages.ka,
        visible: true,
        items: [
          { id: uid(), language: 'ქართული', level: 'მშობლიური' },
          { id: uid(), language: 'ინგლისური', level: 'C1' },
          { id: uid(), language: 'რუსული', level: 'B1' },
        ],
      },
      {
        id: uid(),
        type: 'custom',
        heading: SAMPLE_CUSTOM_HEADING.ka,
        visible: true,
        items: [
          {
            id: uid(),
            title: 'ციფრული მარკეტინგის საფუძვლები',
            subtitle: 'სანიმუშო აკადემია',
            date: '2022',
            text: '',
            bullets: [],
          },
        ],
      },
    ],
  };
}

export function sampleResume(language: ResumeLanguage): Resume {
  return language === 'ka' ? sampleKa() : sampleEn();
}

export function emptyResume(language: ResumeLanguage): Resume {
  return {
    meta: { template: 'classic', language, accent: ACCENTS[0] },
    personal: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      photo: '',
    },
    links: [],
    summary: '',
    sections: (['experience', 'education', 'skills', 'languages'] as const).map(
      (type) => ({
        id: uid(),
        type,
        heading: SECTION_HEADINGS[type][language],
        visible: true,
        items: [],
      }),
    ) as Resume['sections'],
  };
}
