import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { Document, Page, Text, View } from '@react-pdf/renderer';
import { onPaper } from '@/lib/color';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { Rich } from '../Rich';
import { Links, contactParts, printedSections, sectionEntries } from './Body';
import { layoutOf, sized } from './layout';
import type { Layout } from './layout';
import type { TemplateProps } from './types';

const INK = '#1a1a1a';
const MUTED = '#555555';
const SEPARATOR = '|';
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
      // The entries after the first: under it, clear of the headings.
      more: {
        marginLeft: HEADINGS,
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
    },
    layout.scale,
  );

type Styles = ReturnType<typeof stylesFor>;

type RowProps = {
  heading: string;
  color: string;
  styles: Styles;
  entries: ReactNode[];
};

// One section: its heading on the left, its entries on the right. The
// heading and the first entry are never parted by the end of a page.
function Row({ heading, color, styles, entries }: RowProps) {
  const [first, ...rest] = entries;

  return (
    <>
      <View style={styles.section} wrap={false}>
        <Text style={[styles.heading, { color }]}>{latinUpper(heading)}</Text>
        <View style={styles.content}>{first}</View>
      </View>
      {rest.length > 0 ? <View style={styles.more}>{rest}</View> : null}
    </>
  );
}

export function Split({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const layout = layoutOf(meta);
  const styles = stylesFor(layout);
  const labels = PDF_LABELS[meta.language];
  // The colour of the resume, dark enough to be read on white.
  const ink = onPaper(meta.accent);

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
          <Row
            heading={labels.summary}
            color={ink}
            styles={styles}
            entries={[<Rich key="summary">{summary}</Rich>]}
          />
        ) : null}

        {printedSections(resume).map((section) => (
          <Row
            key={section.id}
            heading={section.heading}
            color={ink}
            styles={styles}
            entries={sectionEntries({ section, resume, styles })}
          />
        ))}
      </Page>
    </Document>
  );
}
