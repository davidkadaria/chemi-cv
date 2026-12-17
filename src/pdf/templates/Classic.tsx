import { Fragment } from 'react';
import { Document, Page, Text, View } from '@react-pdf/renderer';
import { onPaper } from '@/lib/color';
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
import { layoutOf, sized } from './layout';
import type { Layout } from './layout';
import type { TemplateProps } from './types';

const INK = '#1a1a1a';
const MUTED = '#555555';
const SEPARATOR = '|';

// Classic: one column, name on top, a thin rule under every heading.
//
// Spacing follows one scale, from small to large: between the lines of a
// text, between points, between the parts of an entry, between entries,
// between sections.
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
    },
    layout.scale,
  );

export function Classic({ resume }: TemplateProps) {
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
              entries={sectionEntries({ section, resume, styles })}
            />
          </View>
        ))}
      </Page>
    </Document>
  );
}
