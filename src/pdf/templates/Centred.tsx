import { Fragment } from 'react';
import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import { Links, SectionBody, contactParts, printedSections } from './Body';
import type { TemplateProps } from './types';

const INK = '#1a1a1a';
const MUTED = '#555555';
const RULE = '#c9cdd4';
const SEPARATOR = '·';

// Centred: the name and the contacts in the middle of the page, and every
// heading in the middle of a thin line. Quiet and formal.
const styles = StyleSheet.create({
  page: {
    paddingVertical: 42,
    paddingHorizontal: 48,
    fontFamily: 'FiraGO',
    fontSize: 9.5,
    lineHeight: 1.5,
    color: INK,
  },
  top: {
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 700,
    letterSpacing: 0.6,
    lineHeight: 1.2,
    textAlign: 'center',
  },
  headline: {
    marginTop: 4,
    fontSize: 11.5,
    fontWeight: 500,
    textAlign: 'center',
  },
  contact: {
    marginTop: 9,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    fontSize: 9,
    color: MUTED,
  },
  separator: {
    marginHorizontal: 6,
  },
  section: {
    marginTop: 18,
  },
  headingRow: {
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingRule: {
    flex: 1,
    height: 0.75,
    backgroundColor: RULE,
  },
  heading: {
    marginHorizontal: 12,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 0.9,
    lineHeight: 1.3,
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
    fontStyle: 'italic',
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

type HeadingProps = {
  children: string;
  color: string;
};

function Heading({ children, color }: HeadingProps) {
  return (
    <View style={styles.headingRow} minPresenceAhead={40}>
      <View style={styles.headingRule} />
      <Text style={[styles.heading, { color }]}>{latinUpper(children)}</Text>
      <View style={styles.headingRule} />
    </View>
  );
}

export function Centred({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const labels = PDF_LABELS[meta.language];

  return (
    <Document title={personal.fullName} author={personal.fullName}>
      <Page size="A4" style={styles.page}>
        <View style={styles.top}>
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
        </View>

        {summary.trim() ? (
          <View style={styles.section}>
            <Heading color={meta.accent}>{labels.summary}</Heading>
            <Rich>{summary}</Rich>
          </View>
        ) : null}

        {printedSections(resume).map((section) => (
          <View key={section.id} style={styles.section}>
            <Heading color={meta.accent}>{section.heading}</Heading>
            <SectionBody section={section} resume={resume} styles={styles} />
          </View>
        ))}
      </Page>
    </Document>
  );
}
