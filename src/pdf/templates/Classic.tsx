import { Fragment } from 'react';
import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import { SectionBody, contactParts, printedSections } from './Body';
import type { TemplateProps } from './types';

const INK = '#1a1a1a';
const MUTED = '#555555';
const SEPARATOR = '·';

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
  separator: {
    marginHorizontal: 5,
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
  link: {
    color: MUTED,
    textDecoration: 'none',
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

export function Classic({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const labels = PDF_LABELS[meta.language];
  const accent = { color: meta.accent, borderBottomColor: meta.accent };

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
            <Text style={[styles.heading, accent]} minPresenceAhead={40}>
              {latinUpper(section.heading)}
            </Text>
            <SectionBody section={section} resume={resume} styles={styles} />
          </View>
        ))}
      </Page>
    </Document>
  );
}
