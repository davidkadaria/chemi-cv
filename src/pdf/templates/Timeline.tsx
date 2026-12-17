import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { Document, Link, Page, Text, View } from '@react-pdf/renderer';
import { onPaper } from '@/lib/color';
import { ensureUrl, formatRange, joinParts } from '@/lib/format';
import type { Resume, Section } from '@/lib/resume';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import { Headed, Links, contactParts, printedSections } from './Body';
import { layoutOf, sized } from './layout';
import type { Layout } from './layout';
import type { TemplateProps } from './types';

const INK = '#1a1a1a';
const MUTED = '#555555';
const SEPARATOR = '|';
// The width of the column the dates stand in.
const DATES = 104;

// Timeline: the dates stand in a column of their own on the left, and what
// was done then is on the right. The eye runs down the years. Every
// heading is on a line of its own, so software that reads resumes finds
// it.
//
// The entries are laid out in two columns here and not as the other
// templates do it, so this file prints them itself.
const stylesFor = (layout: Layout) =>
  sized(
    {
      page: {
        paddingTop: layout.top,
        paddingRight: layout.right,
        paddingBottom: layout.bottom,
        paddingLeft: layout.left,
        fontFamily: 'FiraGO',
        fontSize: 9.5,
        lineHeight: 1.5,
        color: INK,
      },
      name: {
        fontSize: 23,
        fontWeight: 700,
        lineHeight: 1.2,
      },
      headline: {
        marginTop: 3,
        fontSize: 11.5,
        fontWeight: 500,
      },
      contact: {
        marginTop: 9,
        flexDirection: 'row',
        flexWrap: 'wrap',
        fontSize: 9,
        color: MUTED,
      },
      // A bar between the contacts, paler than the text it parts.
      separator: {
        marginHorizontal: 8,
        opacity: 0.6,
      },
      section: {
        marginTop: layout.sectionGap,
      },
      heading: {
        marginBottom: layout.headingGap,
        paddingBottom: 3,
        borderBottomWidth: 0.75,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 0.8,
        lineHeight: 1.3,
      },
      row: {
        marginTop: 11,
        flexDirection: 'row',
      },
      // What stands in the column of dates: a date, or the name of a group.
      side: {
        width: DATES,
        paddingRight: 12,
        fontSize: 9,
        lineHeight: 1.6,
        color: MUTED,
      },
      sideName: {
        fontWeight: 600,
        color: INK,
      },
      main: {
        flex: 1,
      },
      title: {
        fontSize: 10.5,
        fontWeight: 600,
        lineHeight: 1.35,
      },
      sub: {
        marginTop: 1,
        color: MUTED,
      },
      body: {
        marginTop: 4,
      },
      link: {
        color: MUTED,
        textDecoration: 'none',
      },
      bulletRow: {
        marginTop: 3,
        flexDirection: 'row',
      },
      bulletDot: {
        width: 11,
      },
      bulletText: {
        flex: 1,
      },
    },
    layout.scale,
  );

type Styles = ReturnType<typeof stylesFor>;

type RowProps = {
  // The first row of a section has nothing above it to keep away from.
  first: boolean;
  side: string;
  // True when the side is a name and not a date: it is written darker.
  named?: boolean;
  styles: Styles;
  children: ReactNode;
};

// One entry: its date on the left, the entry on the right. It is never
// cut in two by the end of a page.
function Row({ first, side, named = false, styles, children }: RowProps) {
  return (
    <View
      style={first ? [styles.row, { marginTop: 0 }] : styles.row}
      wrap={false}
    >
      <Text style={named ? [styles.side, styles.sideName] : styles.side}>
        {side}
      </Text>
      <View style={styles.main}>{children}</View>
    </View>
  );
}

function Bullets({ bullets, styles }: { bullets: string[]; styles: Styles }) {
  return bullets
    .filter((bullet) => bullet.trim())
    .map((bullet, index) => (
      <View key={index} style={styles.bulletRow}>
        <Text style={styles.bulletDot}>•</Text>
        <Rich style={styles.bulletText}>{bullet}</Rich>
      </View>
    ));
}

// The entries of a section, each as a row.
function rows(section: Section, resume: Resume, styles: Styles): ReactNode[] {
  const { language } = resume.meta;
  const labels = PDF_LABELS[language];

  switch (section.type) {
    case 'experience':
      return section.items.map((item, index) => (
        <Row
          key={item.id}
          first={index === 0}
          styles={styles}
          side={formatRange(item, language, labels.present)}
        >
          <Text style={styles.title}>{item.position}</Text>
          <Text style={styles.sub}>
            {joinParts([item.company, item.location])}
          </Text>
          <Bullets bullets={item.bullets} styles={styles} />
        </Row>
      ));

    case 'education':
      return section.items.map((item, index) => (
        <Row
          key={item.id}
          first={index === 0}
          styles={styles}
          side={formatRange(item, language, labels.present)}
        >
          <Text style={styles.title}>{item.degree}</Text>
          <Text style={styles.sub}>
            {joinParts([item.institution, item.location])}
          </Text>
          {item.details ? (
            <Rich style={styles.body}>{item.details}</Rich>
          ) : null}
        </Row>
      ));

    case 'projects':
      return section.items.map((item, index) => (
        <Row key={item.id} first={index === 0} side={item.tech} styles={styles}>
          <Text style={styles.title}>{item.name}</Text>
          {item.link ? (
            <Link src={ensureUrl(item.link)} style={styles.link}>
              {item.link}
            </Link>
          ) : null}
          {item.description ? (
            <Rich style={styles.body}>{item.description}</Rich>
          ) : null}
        </Row>
      ));

    case 'skills':
      return section.items.map((item, index) => (
        <Row
          key={item.id}
          first={index === 0}
          side={item.group}
          named
          styles={styles}
        >
          <Text>{item.skills}</Text>
        </Row>
      ));

    case 'languages':
      return section.items
        .filter((item) => item.language)
        .map((item, index) => (
          <Row
            key={item.id}
            first={index === 0}
            side={item.language}
            named
            styles={styles}
          >
            <Text>{item.level}</Text>
          </Row>
        ));

    case 'custom':
      return section.items.map((item, index) => (
        <Row key={item.id} first={index === 0} side={item.date} styles={styles}>
          {item.title ? <Text style={styles.title}>{item.title}</Text> : null}
          {item.subtitle ? (
            <Text style={styles.sub}>{item.subtitle}</Text>
          ) : null}
          {item.text ? <Rich style={styles.body}>{item.text}</Rich> : null}
          <Bullets bullets={item.bullets} styles={styles} />
        </Row>
      ));
  }
}

export function Timeline({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const layout = layoutOf(meta);
  const styles = stylesFor(layout);
  const labels = PDF_LABELS[meta.language];
  // The colour of the resume, dark enough to be read on white.
  const ink = onPaper(meta.accent);
  const accent = { color: ink, borderBottomColor: ink };

  return (
    <Document title={personal.fullName} author={personal.fullName}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{personal.fullName}</Text>
        {personal.headline ? (
          <Text style={[styles.headline, { color: ink }]}>
            {personal.headline}
          </Text>
        ) : null}

        <View style={styles.contact}>
          {contactParts(resume, styles.link).map((part, index) => (
            <Fragment key={index}>
              {index > 0 ? (
                <Text style={styles.separator}>{SEPARATOR}</Text>
              ) : null}
              <Text>{part}</Text>
            </Fragment>
          ))}
        </View>
        <Links resume={resume} color={ink} size={9 * layout.scale} />

        {summary.trim() ? (
          <View style={styles.section}>
            <Text style={[styles.heading, accent]}>
              {latinUpper(labels.summary)}
            </Text>
            <Rich>{summary}</Rich>
          </View>
        ) : null}

        {printedSections(resume).map((section) => (
          <View key={section.id} style={styles.section}>
            <Headed
              heading={
                <Text style={[styles.heading, accent]}>
                  {latinUpper(section.heading)}
                </Text>
              }
              entries={rows(section, resume, styles)}
            />
          </View>
        ))}
      </Page>
    </Document>
  );
}
