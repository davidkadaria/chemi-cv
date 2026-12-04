'use client';

import { useDictionary } from '@/lib/dictionary';
import { newItem } from '@/lib/factory';
import type { Section } from '@/lib/resume';
import { useResume } from '@/lib/store';
import { BulletsField } from '../BulletsField';
import { DateRangeField } from '../DateRangeField';
import { TextField } from '../Field';
import { ItemList } from '../ItemList';

type ItemEditorProps = {
  section: Section;
  // Position of the section in the resume.
  index: number;
};

// The entries of one section. Every section type has its own fields.
export function ItemEditor({ section, index }: ItemEditorProps) {
  const { dictionary } = useDictionary();
  const { set } = useResume();
  const path = ['sections', index, 'items'];

  // Parts every section type shares.
  const list = {
    onChange: (items: Section['items']) => set(path, items),
    addLabel: dictionary.item.add,
  };
  // field(2, 'company') returns the function that saves that one value.
  const field = (item: number, key: string) => (value: unknown) =>
    set([...path, item, key], value);

  switch (section.type) {
    case 'experience': {
      const labels = dictionary.experience;
      return (
        <ItemList
          {...list}
          items={section.items}
          create={() => newItem('experience') as (typeof section.items)[number]}
        >
          {(item, i) => (
            <>
              <TextField
                label={labels.position}
                value={item.position}
                onChange={field(i, 'position')}
              />
              <TextField
                label={labels.company}
                value={item.company}
                onChange={field(i, 'company')}
              />
              <TextField
                label={labels.location}
                value={item.location}
                onChange={field(i, 'location')}
              />
              <DateRangeField
                value={item}
                onChange={(key, value) => field(i, key)(value)}
              />
              <BulletsField
                bullets={item.bullets}
                onChange={field(i, 'bullets')}
              />
            </>
          )}
        </ItemList>
      );
    }

    case 'education': {
      const labels = dictionary.education;
      return (
        <ItemList
          {...list}
          items={section.items}
          create={() => newItem('education') as (typeof section.items)[number]}
        >
          {(item, i) => (
            <>
              <TextField
                label={labels.degree}
                value={item.degree}
                onChange={field(i, 'degree')}
              />
              <TextField
                label={labels.institution}
                value={item.institution}
                onChange={field(i, 'institution')}
              />
              <TextField
                label={labels.location}
                value={item.location}
                onChange={field(i, 'location')}
              />
              <DateRangeField
                value={item}
                onChange={(key, value) => field(i, key)(value)}
              />
              <TextField
                label={labels.details}
                rows={2}
                value={item.details}
                onChange={field(i, 'details')}
              />
            </>
          )}
        </ItemList>
      );
    }

    case 'projects': {
      const labels = dictionary.projects;
      return (
        <ItemList
          {...list}
          items={section.items}
          create={() => newItem('projects') as (typeof section.items)[number]}
        >
          {(item, i) => (
            <>
              <TextField
                label={labels.name}
                value={item.name}
                onChange={field(i, 'name')}
              />
              <TextField
                label={labels.tech}
                value={item.tech}
                onChange={field(i, 'tech')}
              />
              <div className="ItemList__wide">
                <TextField
                  label={labels.link}
                  type="url"
                  value={item.link}
                  onChange={field(i, 'link')}
                />
              </div>
              <TextField
                label={labels.description}
                rows={3}
                value={item.description}
                onChange={field(i, 'description')}
              />
            </>
          )}
        </ItemList>
      );
    }

    case 'skills': {
      const labels = dictionary.skills;
      return (
        <ItemList
          {...list}
          items={section.items}
          create={() => newItem('skills') as (typeof section.items)[number]}
        >
          {(item, i) => (
            <>
              <div className="ItemList__wide">
                <TextField
                  label={labels.group}
                  value={item.group}
                  onChange={field(i, 'group')}
                />
              </div>
              <TextField
                label={labels.skills}
                rows={2}
                value={item.skills}
                onChange={field(i, 'skills')}
              />
            </>
          )}
        </ItemList>
      );
    }

    case 'languages': {
      const labels = dictionary.languages;
      return (
        <ItemList
          {...list}
          items={section.items}
          create={() => newItem('languages') as (typeof section.items)[number]}
        >
          {(item, i) => (
            <>
              <TextField
                label={labels.language}
                value={item.language}
                onChange={field(i, 'language')}
              />
              <TextField
                label={labels.level}
                value={item.level}
                onChange={field(i, 'level')}
              />
            </>
          )}
        </ItemList>
      );
    }

    case 'custom': {
      const labels = dictionary.custom;
      return (
        <ItemList
          {...list}
          items={section.items}
          create={() => newItem('custom') as (typeof section.items)[number]}
        >
          {(item, i) => (
            <>
              <TextField
                label={labels.title}
                value={item.title}
                onChange={field(i, 'title')}
              />
              <TextField
                label={labels.date}
                value={item.date}
                onChange={field(i, 'date')}
              />
              <div className="ItemList__wide">
                <TextField
                  label={labels.subtitle}
                  value={item.subtitle}
                  onChange={field(i, 'subtitle')}
                />
              </div>
              <TextField
                label={labels.text}
                rows={3}
                value={item.text}
                onChange={field(i, 'text')}
              />
              <BulletsField
                bullets={item.bullets}
                onChange={field(i, 'bullets')}
              />
            </>
          )}
        </ItemList>
      );
    }
  }
}
