import type { ReactNode } from 'react';
import { Link, Text, View } from '@react-pdf/renderer';
import type { Style } from '@react-pdf/types';
import type { Resume, Section } from '@/lib/resume';
import { ensureUrl, formatRange, joinParts } from '@/lib/format';
import { detectPlatform, displayUrl } from '@/lib/platform';
import { PDF_LABELS } from '../labels';
import { LinkIcon } from '../LinkIcon';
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
  | 'bullets'
  | 'bulletRow'
  | 'bulletDot'
  | 'bulletText'
  | 'skillRow'
  | 'skillGroup',
  Style
>;

// The space between entries is set as a top margin. The first entry of a
// section has nothing above it to keep away from, so it gets none: the gap
// under a heading is then the same in every section.
function entryStyle(style: Style, index: number): Style {
  return index === 0 ? { ...style, marginTop: 0 } : style;
}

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
  const filled = bullets.filter((bullet) => bullet.trim());
  if (filled.length === 0) return null;

  return (
    <View style={styles.bullets}>
      {filled.map((bullet, index) => (
        <View key={index} style={styles.bulletRow}>
          <Text style={styles.bulletDot}>•</Text>
          <Rich style={styles.bulletText}>{bullet}</Rich>
        </View>
      ))}
    </View>
  );
}

type SectionEntriesProps = {
  section: Section;
  resume: Resume;
  styles: BodyStyles;
};

// The entries of a section, one piece for each: a job, a school, a row of
// skills. A template puts them on the page through `Headed`, below.
export function sectionEntries({
  section,
  resume,
  styles,
}: SectionEntriesProps): ReactNode[] {
  const { language } = resume.meta;
  const labels = PDF_LABELS[language];

  switch (section.type) {
    case 'experience':
      return section.items.map((item, index) => (
        <View key={item.id} style={entryStyle(styles.item, index)} wrap={false}>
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
      return section.items.map((item, index) => (
        <View key={item.id} style={entryStyle(styles.item, index)} wrap={false}>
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
      return section.items.map((item, index) => (
        <View key={item.id} style={entryStyle(styles.item, index)} wrap={false}>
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
      return section.items.map((item, index) => (
        <Text key={item.id} style={entryStyle(styles.skillRow, index)}>
          {item.group ? (
            <Text style={styles.skillGroup}>{item.group}: </Text>
          ) : null}
          {item.skills}
        </Text>
      ));

    case 'languages':
      return [
        <Text key={section.id}>
          {section.items
            .filter((item) => item.language)
            .map((item) =>
              item.level ? `${item.language} (${item.level})` : item.language,
            )
            .join(' | ')}
        </Text>,
      ];

    case 'custom':
      return section.items.map((item, index) => (
        <View key={item.id} style={entryStyle(styles.item, index)} wrap={false}>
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

type HeadedProps = {
  // The heading of the section, as the template draws it.
  heading: ReactNode;
  entries: ReactNode[];
};

// A heading with the entries under it. The heading and the first entry
// are never parted: without this a heading can be the last line of a
// page, with everything it names on the next one.
export function Headed({ heading, entries }: HeadedProps) {
  const [first, ...rest] = entries;

  return (
    <>
      <View wrap={false}>
        {heading}
        {first}
      </View>
      {rest}
    </>
  );
}

// Sections that are hidden or empty are not printed at all.
export function printedSections(resume: Resume) {
  return resume.sections.filter(
    (section) => section.visible && section.items.length > 0,
  );
}

// The contact line: location, phone, email.
export function contactParts(resume: Resume, linkStyle: Style) {
  const { personal } = resume;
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
  return parts;
}

type LinksProps = {
  resume: Resume;
  color: string;
  // Size of the text and of the icons, in points.
  size: number;
};

// The links of the resume in a row, each with the icon of its site.
export function Links({ resume, color, size }: LinksProps) {
  const links = resume.links.filter((link) => link.url.trim());
  if (links.length === 0) return null;

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {links.map((link) => (
        <View
          key={link.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginRight: 14,
            marginTop: 6,
          }}
        >
          <LinkIcon
            platform={detectPlatform(link.url)}
            color={color}
            size={size}
          />
          <Link
            src={ensureUrl(link.url)}
            style={{
              marginLeft: 4,
              fontSize: size,
              // One line high, so the icon is centred on the letters and
              // not on the taller line box of the page.
              lineHeight: 1,
              color,
              textDecoration: 'none',
            }}
          >
            {displayUrl(link.url)}
          </Link>
        </View>
      ))}
    </View>
  );
}
