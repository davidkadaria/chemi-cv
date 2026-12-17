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
const RULE = '#c9cdd4';
const SEPARATOR = '|';

// Centred: the name and the contacts in the middle of the page, and every
// heading in the middle of a thin line. Quiet and formal.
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
      // A bar between the contacts, paler than the text it parts.
      separator: {
        marginHorizontal: 8,
        opacity: 0.6,
      },
      section: {
        marginTop: layout.sectionGap,
      },
      headingRow: {
        marginBottom: layout.headingGap,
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
      <View style={styles.headingRule} />
      <Text style={[styles.heading, { color }]}>{latinUpper(children)}</Text>
      <View style={styles.headingRule} />
    </View>
  );
}

export function Centred({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const layout = layoutOf(meta);
  const styles = stylesFor(layout);
  const labels = PDF_LABELS[meta.language];
  // The colour of the resume, dark enough to be read on white.
  const ink = onPaper(meta.accent);

  return (
    <Document title={personal.fullName} author={personal.fullName}>
      <Page size="A4" style={styles.page}>
        <View style={styles.top}>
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
        </View>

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
      </Page>
    </Document>
  );
}
