import type { ReactNode } from 'react';
import { Document, Link, Page, Text, View } from '@react-pdf/renderer';
import { isLight, onPaper } from '@/lib/color';
import { ensureUrl } from '@/lib/format';
import { detectPlatform, displayUrl } from '@/lib/platform';
import type { Resume, Section } from '@/lib/resume';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { ContactIcon } from '../ContactIcon';
import type { ContactKind } from '../ContactIcon';
import { LinkIcon } from '../LinkIcon';
import { Photo } from '../Photo';
import { Rich } from '../Rich';
import { Headed, printedSections, sectionEntries } from './Body';
import { layoutOf, sized } from './layout';
import type { Layout } from './layout';
import type { TemplateProps } from './types';

const INK = '#1f2227';
const MUTED = '#5b616e';
// The width of the coloured column, and the space at its sides.
const COLUMN = 178;
const COLUMN_SIDE = 20;
const PHOTO = 104;
// The icon of a link in the column, and the space after it.
const LINK_ICON = 9;
const LINK_GAP = 5;

// Sidebar: a coloured column on the left with the photo, the contacts,
// the skills and the languages; the name and the rest of the resume on
// the right.
//
// The colour of the column is drawn on every page. What is written in it
// starts on the first page and goes on to the next when it is long.
const stylesFor = (layout: Layout) =>
  sized(
    {
      page: {
        paddingTop: layout.top,
        paddingBottom: layout.bottom,
        fontFamily: 'FiraGO',
        fontSize: 9.5,
        lineHeight: 1.5,
        color: INK,
      },
      columnColour: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        width: COLUMN,
      },
      column: {
        position: 'absolute',
        top: layout.top,
        left: 0,
        width: COLUMN,
        paddingHorizontal: COLUMN_SIDE,
        fontSize: 9,
      },
      photo: {
        marginBottom: 20,
        alignItems: 'center',
      },
      columnSection: {
        marginBottom: layout.sectionGap,
      },
      // The headings of the column stand a little nearer to their lists than
      // those of the main part.
      columnHeading: {
        marginBottom: Math.max(layout.headingGap - 2, 0),
        paddingBottom: 3,
        borderBottomWidth: 0.75,
        fontSize: 9.5,
        fontWeight: 700,
        letterSpacing: 0.8,
        lineHeight: 1.3,
      },
      columnRow: {
        marginTop: 4,
      },
      firstLinkRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
      },
      linkRow: {
        marginTop: 4,
        flexDirection: 'row',
        // A long address takes two lines; the icon stays beside the first.
        alignItems: 'flex-start',
      },
      linkText: {
        marginLeft: LINK_GAP,
      },
      skillGroupName: {
        fontWeight: 700,
      },
      level: {
        opacity: 0.75,
      },
      main: {
        marginLeft: COLUMN,
        paddingRight: layout.right,
        paddingLeft: layout.left,
      },
      name: {
        fontSize: 24,
        fontWeight: 700,
        lineHeight: 1.2,
      },
      headline: {
        marginTop: 3,
        fontSize: 12,
        fontWeight: 500,
      },
      section: {
        marginTop: layout.sectionGap,
      },
      heading: {
        marginBottom: layout.headingGap,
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

// The room for a line of text in the column, in points.
const COLUMN_TEXT = COLUMN - 2 * COLUMN_SIDE;

// An email or a web address is one long word, and a word is never broken
// here, so a long one would run out of the column and over the text beside
// it. It is cut into pieces after the marks a reader expects a break at;
// the pieces stand in a row that goes on to a next line when it is full.
function pieces(address: string) {
  return address.match(/[^@./_-]+[@./_-]*|[@./_-]+/g) ?? [address];
}

type AddressProps = {
  children: string;
  // Where it leads when it is clicked.
  src: string;
  color: string;
  // The room it has, in points.
  width: number;
  // The size of its letters, in points.
  fontSize: number;
};

// The height of a line of an address, as a share of the size of its
// letters.
const ADDRESS_LINE = 1.5;

// An address that is a little too long for one line is written a little
// smaller, so that it still fits. A letter of this font is a little over
// half as wide as it is high.
function addressSize(address: string, width: number, scale: number) {
  return Math.min(
    9 * scale,
    Math.max(7.8 * scale, width / (address.length * 0.56)),
  );
}

function Address({ children, src, color, width, fontSize }: AddressProps) {
  return (
    <Link src={src} style={{ textDecoration: 'none' }}>
      <View
        style={{
          width,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignContent: 'flex-start',
        }}
      >
        {pieces(children).map((piece, index) => (
          <Text
            key={index}
            style={{ color, fontSize, lineHeight: ADDRESS_LINE }}
          >
            {piece}
          </Text>
        ))}
      </View>
    </Link>
  );
}

// The skills and the languages are short lists, so they stand in the
// column. Everything else needs the width of the main part.
function inColumn(section: Section) {
  return section.type === 'skills' || section.type === 'languages';
}

type ColumnProps = {
  resume: Resume;
  // The colour of the text on the column.
  color: string;
  layout: Layout;
  styles: Styles;
};

function Column({ resume, color, layout, styles }: ColumnProps) {
  const { personal, meta } = resume;
  const labels = PDF_LABELS[meta.language];
  const rule = { borderBottomColor: color };
  const links = resume.links.filter((link) => link.url.trim());
  const room = COLUMN_TEXT - LINK_ICON - LINK_GAP;

  // Every way to reach the person is a row of the same build: an icon,
  // then the text. `src` is where a click on the text leads; the place
  // and the phone number lead nowhere.
  const rows: { icon: ReactNode; text: string; src?: string }[] = [];
  const add = (kind: ContactKind, text: string, src?: string) => {
    if (!text.trim()) return;
    rows.push({
      icon: <ContactIcon kind={kind} color={color} size={LINK_ICON} />,
      text,
      src,
    });
  };
  add('place', personal.location);
  add('phone', personal.phone);
  add('email', personal.email, `mailto:${personal.email}`);
  for (const link of links) {
    rows.push({
      icon: (
        <LinkIcon
          platform={detectPlatform(link.url)}
          color={color}
          size={LINK_ICON}
        />
      ),
      text: displayUrl(link.url),
      src: ensureUrl(link.url),
    });
  }

  // The rows are written in one size: the size the longest address needs
  // to fit, so the column does not mix sizes.
  const fontSize = Math.min(
    ...rows
      .filter((row) => row.src)
      .map((row) => addressSize(row.text, room, layout.scale)),
    9 * layout.scale,
  );
  // An icon stands in the middle of the first line of its text. The
  // letters sit a little above the middle of their line, so the icon is
  // raised by as much.
  const iconTop = (fontSize * ADDRESS_LINE - LINK_ICON) / 2 - 0.5;

  return (
    <View style={[styles.column, { color }]}>
      {personal.photo ? (
        <View style={styles.photo}>
          <Photo src={personal.photo} size={PHOTO} radius={PHOTO / 2} />
        </View>
      ) : null}

      {rows.length > 0 ? (
        <View style={styles.columnSection}>
          <Text style={[styles.columnHeading, rule]}>
            {latinUpper(labels.contact)}
          </Text>
          {rows.map((row, index) => (
            <View
              key={index}
              style={index > 0 ? styles.linkRow : styles.firstLinkRow}
            >
              <View style={{ marginTop: iconTop }}>{row.icon}</View>
              <View style={styles.linkText}>
                {row.src ? (
                  <Address
                    src={row.src}
                    color={color}
                    width={room}
                    fontSize={fontSize}
                  >
                    {row.text}
                  </Address>
                ) : (
                  <Text
                    style={{ width: room, fontSize, lineHeight: ADDRESS_LINE }}
                  >
                    {row.text}
                  </Text>
                )}
              </View>
            </View>
          ))}
        </View>
      ) : null}

      {printedSections(resume)
        .filter(inColumn)
        .map((section) => (
          <View key={section.id} style={styles.columnSection}>
            <Text style={[styles.columnHeading, rule]}>
              {latinUpper(section.heading)}
            </Text>
            {section.type === 'skills'
              ? section.items.map((item, index) => (
                  <View
                    key={item.id}
                    style={index > 0 ? { marginTop: 7 } : undefined}
                  >
                    {item.group ? (
                      <Text style={styles.skillGroupName}>{item.group}</Text>
                    ) : null}
                    <Text>{item.skills}</Text>
                  </View>
                ))
              : null}
            {section.type === 'languages'
              ? section.items
                  .filter((item) => item.language)
                  .map((item, index) => (
                    <Text
                      key={item.id}
                      style={index > 0 ? styles.columnRow : undefined}
                    >
                      {item.language}
                      {item.level ? (
                        <Text style={styles.level}> ({item.level})</Text>
                      ) : null}
                    </Text>
                  ))
              : null}
          </View>
        ))}
    </View>
  );
}

export function Sidebar({ resume }: TemplateProps) {
  const { personal, summary, meta } = resume;
  const layout = layoutOf(meta);
  const styles = stylesFor(layout);
  const labels = PDF_LABELS[meta.language];
  // A light column needs dark text, a dark column white text.
  const onColumn = isLight(meta.accent) ? INK : '#ffffff';
  // The colour of the headings, dark enough to be read on white.
  const accent = { color: onPaper(meta.accent) };

  return (
    <Document title={personal.fullName} author={personal.fullName}>
      <Page size="A4" style={styles.page}>
        <View
          fixed
          style={[styles.columnColour, { backgroundColor: meta.accent }]}
        />

        {/* The name comes first in the file, before the column, so that
            software which reads the resume finds it at the top. */}
        <View style={styles.main}>
          <Text style={styles.name}>{personal.fullName}</Text>
          {personal.headline ? (
            <Text style={[styles.headline, accent]}>{personal.headline}</Text>
          ) : null}
        </View>

        <Column
          resume={resume}
          color={onColumn}
          layout={layout}
          styles={styles}
        />

        <View style={styles.main}>
          {summary.trim() ? (
            <View style={styles.section}>
              <Text style={[styles.heading, accent]}>
                {latinUpper(labels.summary)}
              </Text>
              <Rich>{summary}</Rich>
            </View>
          ) : null}

          {printedSections(resume)
            .filter((section) => !inColumn(section))
            .map((section) => (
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
        </View>
      </Page>
    </Document>
  );
}
