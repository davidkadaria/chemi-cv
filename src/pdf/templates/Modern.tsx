import { Fragment } from 'react';
import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { isLight } from '@/lib/color';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import { SectionBody, contactParts, printedSections } from './Body';
import type { TemplateProps } from './types';

const INK = '#1f2227';
const MUTED = '#5b616e';
const SEPARATOR = '|';
const SIDE = 40;
const TOP = 34;

// Modern: a coloured band with the name on top, headings in the same colour
// with a short bar beside them.
const styles = StyleSheet.create({
  page: {
    // The band cancels the top padding on the first page; later pages keep it.
    paddingTop: TOP,
    paddingBottom: 34,
    fontFamily: 'FiraGO',
    fontSize: 9.5,
    lineHeight: 1.4,
    color: INK,
  },
  band: {
    marginTop: -TOP,
    paddingTop: 30,
    paddingBottom: 20,
    paddingHorizontal: SIDE,
  },
  name: {
    fontSize: 24,
    fontWeight: 700,
    lineHeight: 1.2,
  },
  headline: {
    marginTop: 2,
    fontSize: 11.5,
    fontWeight: 500,
    opacity: 0.9,
  },
  contact: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    fontSize: 9,
  },
  contactLink: {
    textDecoration: 'none',
  },
  content: {
    paddingHorizontal: SIDE,
  },
  separator: {
    marginHorizontal: 8,
  },
  section: {
    marginTop: 16,
  },
  headingRow: {
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingBar: {
    width: 14,
    height: 3,
    marginRight: 6,
  },
  heading: {
    fontSize: 10.5,
    fontWeight: 700,
    letterSpacing: 0.8,
  },
  item: {
    marginBottom: 8,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemTitle: {
    flex: 1,
    paddingRight: 8,
    fontSize: 10.5,
    fontWeight: 700,
  },
  itemDate: {
    fontSize: 9,
    fontWeight: 500,
    color: MUTED,
  },
  itemSub: {
    fontWeight: 500,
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
    fontWeight: 700,
  },
});

type HeadingProps = {
  children: string;
  color: string;
};

function Heading({ children, color }: HeadingProps) {
  return (
    <View style={styles.headingRow} minPresenceAhead={40}>
      <View style={[styles.headingBar, { backgroundColor: color }]} />
      <Text style={[styles.heading, { color }]}>{latinUpper(children)}</Text>
    </View>
  );
}

export function Modern({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const labels = PDF_LABELS[meta.language];
  // A light band needs dark text, a dark band white text.
  const onBand = isLight(meta.accent) ? INK : '#ffffff';

  return (
    <Document title={personal.fullName} author={personal.fullName}>
      <Page size="A4" style={styles.page}>
        <View
          style={[styles.band, { backgroundColor: meta.accent, color: onBand }]}
        >
          <Text style={styles.name}>{personal.fullName}</Text>
          {personal.headline ? (
            <Text style={styles.headline}>{personal.headline}</Text>
          ) : null}
          <View style={styles.contact}>
            {contactParts(resume, {
              ...styles.contactLink,
              color: onBand,
            }).map((part, index) => (
              <Fragment key={index}>
                {index > 0 ? (
                  <Text style={styles.separator}>{SEPARATOR}</Text>
                ) : null}
                <Text>{part}</Text>
              </Fragment>
            ))}
          </View>
        </View>

        <View style={styles.content}>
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
        </View>
      </Page>
    </Document>
  );
}
