import type { ReactNode } from 'react';
import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import type { Resume, Section } from '@/lib/resume';
import { ensureUrl, formatRange, joinParts } from '@/lib/format';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import type { TemplateProps } from './types';

const INK = '#1a1a1a';
const MUTED = '#555555';
const SEPARATOR = '  ·  ';

// Classic: one column, name on top, a thin rule under every heading.
const styles = StyleSheet.create({
  page: {
    paddingVertical: 36,
    paddingHorizontal: 44,
    fontFamily: 'FiraGO',
    fontSize: 9.5,
    lineHeight: 1.4,
    color: INK,
  },
  name: {
    fontSize: 22,
    fontWeight: 700,
    lineHeight: 1.2,
  },
  headline: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: 500,
  },
  contact: {
    marginTop: 6,
    flexDirection: 'row',
    flexWrap: 'wrap',
    color: MUTED,
  },
  contactLink: {
    color: MUTED,
    textDecoration: 'none',
  },
  section: {
    marginTop: 14,
  },
  heading: {
    marginBottom: 6,
    paddingBottom: 2,
    borderBottomWidth: 0.75,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 0.6,
  },
  item: {
    marginBottom: 7,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemTitle: {
    flex: 1,
    paddingRight: 8,
    fontSize: 10,
    fontWeight: 600,
  },
  itemDate: {
    color: MUTED,
  },
  itemSub: {
    fontStyle: 'italic',
    color: MUTED,
  },
  body: {
    marginTop: 2,
  },
  bulletRow: {
    marginTop: 2,
    flexDirection: 'row',
  },
  bulletDot: {
    width: 10,
  },
  bulletText: {
    flex: 1,
  },
  skillRow: {
    marginBottom: 2,
  },
  skillGroup: {
    fontWeight: 600,
  },
});

type ItemHeaderProps = {
  title: string;
  date?: string;
};

function ItemHeader({ title, date }: ItemHeaderProps) {
  return (
    <View style={styles.itemHeader}>
      <Text style={styles.itemTitle}>{title}</Text>
      {date ? <Text style={styles.itemDate}>{date}</Text> : null}
    </View>
  );
}

function Bullets({ bullets }: { bullets: string[] }) {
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
};

function SectionBody({ section, resume }: SectionBodyProps) {
  const { language } = resume.meta;
  const labels = PDF_LABELS[language];

  switch (section.type) {
    case 'experience':
      return section.items.map((item) => (
        <View key={item.id} style={styles.item} wrap={false}>
          <ItemHeader
            title={item.position}
            date={formatRange(item, language, labels.present)}
          />
          <Text style={styles.itemSub}>
            {joinParts([item.company, item.location])}
          </Text>
          <Bullets bullets={item.bullets} />
        </View>
      ));

    case 'education':
      return section.items.map((item) => (
        <View key={item.id} style={styles.item} wrap={false}>
          <ItemHeader
            title={item.degree}
            date={formatRange(item, language, labels.present)}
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
          <ItemHeader title={item.name} date={item.tech} />
          {item.link ? (
            <Link src={ensureUrl(item.link)} style={styles.contactLink}>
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
            <ItemHeader title={item.title} date={item.date} />
          ) : null}
          {item.subtitle ? (
            <Text style={styles.itemSub}>{item.subtitle}</Text>
          ) : null}
          {item.text ? <Rich style={styles.body}>{item.text}</Rich> : null}
          <Bullets bullets={item.bullets} />
        </View>
      ));
  }
}

export function Classic({ resume }: TemplateProps) {
  const { personal, links, summary, sections, meta } = resume;
  const labels = PDF_LABELS[meta.language];
  const accent = { color: meta.accent, borderBottomColor: meta.accent };

  // One line: location, phone, email, links.
  const contact: ReactNode[] = [personal.location, personal.phone].filter(
    (part) => part.trim(),
  );
  if (personal.email.trim()) {
    contact.push(
      <Link src={`mailto:${personal.email}`} style={styles.contactLink}>
        {personal.email}
      </Link>,
    );
  }
  for (const link of links) {
    if (!link.url.trim()) continue;
    contact.push(
      <Link src={ensureUrl(link.url)} style={styles.contactLink}>
        {link.url}
      </Link>,
    );
  }

  // Sections that are hidden or empty are not printed at all.
  const printed = sections.filter(
    (section) => section.visible && section.items.length > 0,
  );

  return (
    <Document title={personal.fullName} author={personal.fullName}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{personal.fullName}</Text>
        {personal.headline ? (
          <Text style={[styles.headline, { color: meta.accent }]}>
            {personal.headline}
          </Text>
        ) : null}

        <View style={styles.contact}>
          {contact.map((part, index) => (
            <Text key={index}>
              {index > 0 ? SEPARATOR : ''}
              {part}
            </Text>
          ))}
        </View>

        {summary.trim() ? (
          <View style={styles.section}>
            <Text style={[styles.heading, accent]}>
              {latinUpper(labels.summary)}
            </Text>
            <Rich>{summary}</Rich>
          </View>
        ) : null}

        {printed.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={[styles.heading, accent]} minPresenceAhead={40}>
              {latinUpper(section.heading)}
            </Text>
            <SectionBody section={section} resume={resume} />
          </View>
        ))}
      </Page>
    </Document>
  );
}
