import type { ReactNode } from 'react';
import { Link, Text, View } from '@react-pdf/renderer';
import type { Style } from '@react-pdf/types';
import type { Resume, Section } from '@/lib/resume';
import { ensureUrl, formatRange, joinParts } from '@/lib/format';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';

// Every template prints the entries of a section through this file, so the
// resume document means the same thing in all of them. A template only
// brings its own styles for these parts.
export type BodyStyles = Record<
  | 'item'
  | 'itemHeader'
  | 'itemTitle'
  | 'itemDate'
  | 'itemSub'
  | 'body'
  | 'link'
  | 'bulletRow'
  | 'bulletDot'
  | 'bulletText'
  | 'skillRow'
  | 'skillGroup',
  Style
>;

type ItemHeaderProps = {
  title: string;
  date?: string;
  styles: BodyStyles;
};

function ItemHeader({ title, date, styles }: ItemHeaderProps) {
  return (
    <View style={styles.itemHeader}>
      <Text style={styles.itemTitle}>{title}</Text>
      {date ? <Text style={styles.itemDate}>{date}</Text> : null}
    </View>
  );
}

type BulletsProps = {
  bullets: string[];
  styles: BodyStyles;
};

function Bullets({ bullets, styles }: BulletsProps) {
  return bullets
    .filter((bullet) => bullet.trim())
    .map((bullet, index) => (
      <View key={index} style={styles.bulletRow}>
        <Text style={styles.bulletDot}>•</Text>
        <Rich style={styles.bulletText}>{bullet}</Rich>
      </View>
    ));
}

type SectionBodyProps = {
  section: Section;
  resume: Resume;
  styles: BodyStyles;
};

export function SectionBody({ section, resume, styles }: SectionBodyProps) {
  const { language } = resume.meta;
  const labels = PDF_LABELS[language];

  switch (section.type) {
    case 'experience':
      return section.items.map((item) => (
        <View key={item.id} style={styles.item} wrap={false}>
          <ItemHeader
            title={item.position}
            date={formatRange(item, language, labels.present)}
            styles={styles}
          />
          <Text style={styles.itemSub}>
            {joinParts([item.company, item.location])}
          </Text>
          <Bullets bullets={item.bullets} styles={styles} />
        </View>
      ));

    case 'education':
      return section.items.map((item) => (
        <View key={item.id} style={styles.item} wrap={false}>
          <ItemHeader
            title={item.degree}
            date={formatRange(item, language, labels.present)}
            styles={styles}
          />
          <Text style={styles.itemSub}>
            {joinParts([item.institution, item.location])}
          </Text>
          {item.details ? (
            <Rich style={styles.body}>{item.details}</Rich>
          ) : null}
        </View>
      ));

    case 'projects':
      return section.items.map((item) => (
        <View key={item.id} style={styles.item} wrap={false}>
          <ItemHeader title={item.name} date={item.tech} styles={styles} />
          {item.link ? (
            <Link src={ensureUrl(item.link)} style={styles.link}>
              {item.link}
            </Link>
          ) : null}
          {item.description ? (
            <Rich style={styles.body}>{item.description}</Rich>
          ) : null}
        </View>
      ));

    case 'skills':
      return section.items.map((item) => (
        <Text key={item.id} style={styles.skillRow}>
          {item.group ? (
            <Text style={styles.skillGroup}>{item.group}: </Text>
          ) : null}
          {item.skills}
        </Text>
      ));

    case 'languages':
      return (
        <Text>
          {section.items
            .filter((item) => item.language)
            .map((item) =>
              item.level ? `${item.language} (${item.level})` : item.language,
            )
            .join(' · ')}
        </Text>
      );

    case 'custom':
      return section.items.map((item) => (
        <View key={item.id} style={styles.item} wrap={false}>
          {item.title ? (
            <ItemHeader title={item.title} date={item.date} styles={styles} />
          ) : null}
          {item.subtitle ? (
            <Text style={styles.itemSub}>{item.subtitle}</Text>
          ) : null}
          {item.text ? <Rich style={styles.body}>{item.text}</Rich> : null}
          <Bullets bullets={item.bullets} styles={styles} />
        </View>
      ));
  }
}

// Sections that are hidden or empty are not printed at all.
export function printedSections(resume: Resume) {
  return resume.sections.filter(
    (section) => section.visible && section.items.length > 0,
  );
}

// The contact line: location, phone, email, links.
export function contactParts(resume: Resume, linkStyle: Style) {
  const { personal, links } = resume;
  const parts: ReactNode[] = [personal.location, personal.phone].filter(
    (part) => part.trim(),
  );

  if (personal.email.trim()) {
    parts.push(
      <Link src={`mailto:${personal.email}`} style={linkStyle}>
        {personal.email}
      </Link>,
    );
  }
  for (const link of links) {
    if (!link.url.trim()) continue;
    parts.push(
      <Link src={ensureUrl(link.url)} style={linkStyle}>
        {link.url}
      </Link>,
    );
  }
  return parts;
}
