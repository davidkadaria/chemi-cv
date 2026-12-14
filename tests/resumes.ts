import path from 'node:path';
import { sampleResume } from '@/data/sample';
import type { Resume, ResumeLanguage } from '@/lib/resume';

// Resumes that have broken a template before. Every template is printed
// with each of them. All of their content is made up.

let count = 0;
const id = () => `test_${count++}`;

export const PHOTO = path.join(process.cwd(), 'public', 'sample-photo.png');

// The sample with every kind of section and a photo.
export function full(language: ResumeLanguage): Resume {
  const resume = sampleResume(language);
  resume.personal.photo = PHOTO;
  resume.sections.splice(2, 0, {
    id: id(),
    type: 'projects',
    heading: language === 'ka' ? 'პროექტები' : 'Projects',
    visible: true,
    items: [
      {
        id: id(),
        name: 'Spring campaign',
        tech: 'Meta Ads, Canva',
        link: 'example.com/spring-campaign',
        description:
          'A six-week campaign for a new product line, with **three** landing pages.',
      },
    ],
  });
  resume.sections.push({
    id: id(),
    type: 'custom',
    heading: language === 'ka' ? 'მოხალისეობა' : 'Volunteering',
    visible: true,
    items: [
      {
        id: id(),
        title: 'Mentor',
        subtitle: 'Example Youth Centre',
        date: '2020 – 2022',
        text: 'Weekly sessions for students who look for a first job.',
        bullets: ['Prepared twelve workshops.', 'Reviewed forty resumes.'],
      },
    ],
  });
  return resume;
}

// Long names, a long email, four links and a colour too pale for white
// paper.
export function awkward(): Resume {
  const resume = sampleResume('ka');
  resume.meta.accent = '#ffd84a';
  resume.personal.fullName = 'ალექსანდრე-კონსტანტინე მაღლაკელიძე-ჯავახიშვილი';
  resume.personal.headline =
    'ციფრული მარკეტინგისა და კომუნიკაციების მიმართულების უფროსი სპეციალისტი';
  resume.personal.email =
    'aleksandre.konstantine.maghlakelidze@example-company.com';
  resume.links = [
    'linkedin.com/in/aleksandre-konstantine-maghlakelidze',
    'github.com/name-surname',
    'behance.net/name-surname',
    'a-very-long-personal-website-address.example.com/portfolio',
  ].map((url) => ({ id: id(), url }));
  return resume;
}

// Only a name and one section.
export function minimal(): Resume {
  const resume = sampleResume('en');
  resume.personal = {
    fullName: 'Name Surname',
    headline: '',
    email: '',
    phone: '',
    location: '',
    photo: '',
  };
  resume.links = [];
  resume.summary = '';
  resume.sections = resume.sections.filter(
    (section) => section.type === 'education',
  );
  return resume;
}

// Enough for three pages, with long lists for a narrow column.
export function long(): Resume {
  const resume = full('en');
  for (const section of resume.sections) {
    if (section.type === 'experience') {
      const [first] = section.items;
      section.items = Array.from({ length: 7 }, (_, index) => ({
        ...first,
        id: id(),
        position: `Marketing Specialist ${index + 1}`,
        bullets: [
          ...first.bullets,
          'Worked with the sales team on the yearly plan and the budget of every campaign.',
        ],
      }));
    }
    if (section.type === 'skills') {
      section.items = Array.from({ length: 9 }, (_, index) => ({
        id: id(),
        group: `Group ${index + 1}`,
        skills: 'Campaign planning, copywriting, email marketing, SEO',
      }));
    }
  }
  return resume;
}

// A resume as the first version of the site saved it: no photo field.
export function savedByOldVersion(): unknown {
  const resume = sampleResume('en') as unknown as {
    personal: Record<string, unknown>;
  };
  delete resume.personal.photo;
  return JSON.parse(JSON.stringify(resume));
}
