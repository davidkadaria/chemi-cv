import { Fragment } from 'react';
import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { isLight, onPaper } from '@/lib/color';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import {
  Headed,
  Links,
  contactParts,
  printedSections,
  sectionEntries,
} from './Body';
import type { TemplateProps } from './types';

const INK = '#1f2227';
const MUTED = '#5b616e';
const SEPARATOR = '|';
const SIDE = 42;
const TOP = 36;

// Modern: a coloured band with the name on top, headings in the same colour
// with a short bar beside them.
//
// Spacing follows one scale, from small to large: between the lines of a
// text, between points, between the parts of an entry, between entries,
// between sections.
const styles = StyleSheet.create({
  page: {
    // The band cancels the top padding on the first page; later pages keep it.
    paddingTop: TOP,
    paddingBottom: 36,
    fontFamily: 'FiraGO',
    fontSize: 9.5,
    lineHeight: 1.5,
    color: INK,
  },
  band: {
    marginTop: -TOP,
    paddingTop: 32,
    paddingBottom: 24,
    paddingHorizontal: SIDE,
  },
  name: {
    fontSize: 25,
    fontWeight: 700,
    lineHeight: 1.2,
  },
  headline: {
    marginTop: 3,
    fontSize: 12,
    fontWeight: 500,
    opacity: 0.9,
  },
  contact: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    fontSize: 9,
  },
  contactLink: {
    textDecoration: 'none',
  },
  separator: {
    marginHorizontal: 8,
    opacity: 0.6,
  },
  content: {
    paddingHorizontal: SIDE,
  },
  section: {
    marginTop: 20,
  },
  headingRow: {
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingBar: {
    width: 14,
    height: 3,
    marginRight: 7,
  },
  heading: {
    fontSize: 10.5,
    fontWeight: 700,
    letterSpacing: 0.9,
    lineHeight: 1.3,
  },
  item: {
    marginTop: 12,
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
    fontWeight: 700,
    lineHeight: 1.35,
  },
  itemDate: {
    fontSize: 9,
    fontWeight: 500,
    color: MUTED,
  },
  itemSub: {
    marginTop: 1,
    fontWeight: 500,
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
    fontWeight: 700,
  },
});

type HeadingProps = {
  children: string;
  color: string;
};

function Heading({ children, color }: HeadingProps) {
  return (
    <View style={styles.headingRow}>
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
  // The colour of the headings, dark enough to be read on white.
  const ink = onPaper(meta.accent);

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
          <Links resume={resume} color={onBand} size={9} />
        </View>

        <View style={styles.content}>
          {summary.trim() ? (
            <View style={styles.section}>
              <Heading color={ink}>{labels.summary}</Heading>
              <Rich>{summary}</Rich>
            </View>
          ) : null}

          {printedSections(resume).map((section) => (
            <View key={section.id} style={styles.section}>
              <Headed
                heading={<Heading color={ink}>{section.heading}</Heading>}
                entries={sectionEntries({ section, resume, styles })}
              />
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
