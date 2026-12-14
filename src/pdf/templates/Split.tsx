import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import { Links, SectionBody, contactParts, printedSections } from './Body';
import type { TemplateProps } from './types';

const INK = '#1a1a1a';
const MUTED = '#555555';
const SEPARATOR = '·';
// The width of the column the headings stand in.
const HEADINGS = 112;

// Split: every heading stands to the left of its section, in a column of
// its own, with a thin line above the two. The eye finds a section by
// running down the left edge.
//
// A heading here shares its line with the first line of its section, and
// software that reads resumes joins the two: "EXPERIENCE Marketing
// Specialist". The ATS check of the app takes points off for it. That is
// the price of this layout; the other templates do not pay it.
const styles = StyleSheet.create({
  page: {
    paddingVertical: 40,
    paddingHorizontal: 44,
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
  separator: {
    marginHorizontal: 6,
  },
  section: {
    marginTop: 16,
    paddingTop: 12,
    flexDirection: 'row',
    borderTopWidth: 0.75,
    borderTopColor: '#cfd3da',
  },
  heading: {
    width: HEADINGS,
    paddingRight: 14,
    fontSize: 9.5,
    fontWeight: 700,
    letterSpacing: 0.7,
    lineHeight: 1.45,
  },
  content: {
    flex: 1,
  },
  item: {
    marginTop: 11,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  itemTitle: {
    flex: 1,
    paddingRight: 8,
    fontSize: 10.5,
    fontWeight: 600,
    lineHeight: 1.35,
  },
  itemDate: {
    fontSize: 9,
    color: MUTED,
  },
  itemSub: {
    marginTop: 1,
    color: MUTED,
  },
  body: {
    marginTop: 5,
  },
  link: {
    color: MUTED,
    textDecoration: 'none',
  },
  bullets: {
    marginTop: 3,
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
  skillRow: {
    marginTop: 4,
  },
  skillGroup: {
    fontWeight: 600,
  },
});

type RowProps = {
  heading: string;
  color: string;
  children: ReactNode;
};

// One section: its heading on the left, its content on the right.
function Row({ heading, color, children }: RowProps) {
  return (
    <View style={styles.section}>
      <Text style={[styles.heading, { color }]}>{latinUpper(heading)}</Text>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

export function Split({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const labels = PDF_LABELS[meta.language];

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
          {contactParts(resume, styles.link).map((part, index) => (
            <Fragment key={index}>
              {index > 0 ? (
                <Text style={styles.separator}>{SEPARATOR}</Text>
              ) : null}
              <Text>{part}</Text>
            </Fragment>
          ))}
        </View>
        <Links resume={resume} color={meta.accent} size={9} />

        {summary.trim() ? (
          <Row heading={labels.summary} color={meta.accent}>
            <Rich>{summary}</Rich>
          </Row>
        ) : null}

        {printedSections(resume).map((section) => (
          <Row key={section.id} heading={section.heading} color={meta.accent}>
            <SectionBody section={section} resume={resume} styles={styles} />
          </Row>
        ))}
      </Page>
    </Document>
  );
}
