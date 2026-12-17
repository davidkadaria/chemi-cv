import { Fragment } from 'react';
import { Document, Page, Text, View } from '@react-pdf/renderer';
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
import { layoutOf, sized } from './layout';
import type { Layout } from './layout';
import type { TemplateProps } from './types';

const INK = '#1f2227';
const MUTED = '#5b616e';
const SEPARATOR = '|';
// The band begins a little nearer to the top of the page than a later page
// begins its text.
const BAND_RISE = 4;

// Modern: a coloured band with the name on top, headings in the same colour
// with a short bar beside them.
//
// Spacing follows one scale, from small to large: between the lines of a
// text, between points, between the parts of an entry, between entries,
// between sections.
const stylesFor = (layout: Layout) =>
  sized(
    {
      page: {
        // The band cancels the top padding on the first page; later pages keep it.
        paddingTop: layout.top,
        paddingBottom: layout.bottom,
        fontFamily: 'FiraGO',
        fontSize: 9.5,
        lineHeight: 1.5,
        color: INK,
      },
      band: {
        marginTop: -layout.top,
        paddingTop: Math.max(layout.top - BAND_RISE, 0),
        paddingRight: layout.right,
        paddingBottom: 24,
        paddingLeft: layout.left,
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
        paddingRight: layout.right,
        paddingLeft: layout.left,
      },
      section: {
        marginTop: layout.sectionGap,
      },
      headingRow: {
        marginBottom: layout.headingGap,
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
    },
    layout.scale,
  );

type Styles = ReturnType<typeof stylesFor>;

type HeadingProps = {
  children: string;
  color: string;
  styles: Styles;
};

function Heading({ children, color, styles }: HeadingProps) {
  return (
    <View style={styles.headingRow}>
      <View style={[styles.headingBar, { backgroundColor: color }]} />
      <Text style={[styles.heading, { color }]}>{latinUpper(children)}</Text>
    </View>
  );
}

export function Modern({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const layout = layoutOf(meta);
  const styles = stylesFor(layout);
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
          <Links resume={resume} color={onBand} size={9 * layout.scale} />
        </View>

        <View style={styles.content}>
          {summary.trim() ? (
            <View style={styles.section}>
              <Heading color={ink} styles={styles}>
                {labels.summary}
              </Heading>
              <Rich>{summary}</Rich>
            </View>
          ) : null}

          {printedSections(resume).map((section) => (
            <View key={section.id} style={styles.section}>
              <Headed
                heading={
                  <Heading color={ink} styles={styles}>
                    {section.heading}
                  </Heading>
                }
                entries={sectionEntries({ section, resume, styles })}
              />
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
