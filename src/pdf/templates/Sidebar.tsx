import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import { isLight } from '@/lib/color';
import { ensureUrl } from '@/lib/format';
import { detectPlatform, displayUrl } from '@/lib/platform';
import type { Resume, Section } from '@/lib/resume';
import { latinUpper } from '../fonts';
import { PDF_LABELS } from '../labels';
import { LinkIcon } from '../LinkIcon';
import { Photo } from '../Photo';
import { Rich } from '../Rich';
import { SectionBody, printedSections } from './Body';
import type { TemplateProps } from './types';

const INK = '#1f2227';
const MUTED = '#5b616e';
const TOP = 38;
// The width of the coloured column, and the space at its sides.
const COLUMN = 178;
const COLUMN_SIDE = 20;
const SIDE = 30;
const PHOTO = 104;

// Sidebar: a coloured column on the left with the photo, the contacts,
// the skills and the languages; the name and the rest of the resume on
// the right.
//
// The colour of the column is drawn on every page. What is written in it
// is on the first page only, so it should stay short: a column that is
// longer than the page is cut.
const styles = StyleSheet.create({
  page: {
    paddingTop: TOP,
    paddingBottom: 36,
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
    top: TOP,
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
    marginBottom: 18,
  },
  columnHeading: {
    marginBottom: 7,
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
  columnLink: {
    textDecoration: 'none',
  },
  linkRow: {
    marginTop: 5,
    flexDirection: 'row',
    // A long address takes two lines; the icon stays beside the first.
    alignItems: 'flex-start',
  },
  linkText: {
    flex: 1,
    marginTop: -1.5,
    marginLeft: 5,
    lineHeight: 1.3,
    textDecoration: 'none',
  },
  skillGroupName: {
    fontWeight: 700,
  },
  level: {
    opacity: 0.75,
  },
  main: {
    marginLeft: COLUMN,
    paddingHorizontal: SIDE,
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
    marginTop: 18,
  },
  heading: {
    marginBottom: 9,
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

// The skills and the languages are short lists, so they stand in the
// column. Everything else needs the width of the main part.
function inColumn(section: Section) {
  return section.type === 'skills' || section.type === 'languages';
}

type ColumnProps = {
  resume: Resume;
  // The colour of the text on the column.
  color: string;
};

function Column({ resume, color }: ColumnProps) {
  const { personal, meta } = resume;
  const labels = PDF_LABELS[meta.language];
  const rule = { borderBottomColor: color };
  const contacts = [personal.location, personal.phone].filter((part) =>
    part.trim(),
  );
  const links = resume.links.filter((link) => link.url.trim());
  const hasContacts =
    contacts.length > 0 || personal.email.trim() !== '' || links.length > 0;

  return (
    <View style={[styles.column, { color }]}>
      {personal.photo ? (
        <View style={styles.photo}>
          <Photo src={personal.photo} size={PHOTO} radius={PHOTO / 2} />
        </View>
      ) : null}

      {hasContacts ? (
        <View style={styles.columnSection}>
          <Text style={[styles.columnHeading, rule]}>
            {latinUpper(labels.contact)}
          </Text>
          {contacts.map((part, index) => (
            <Text key={index} style={index > 0 ? styles.columnRow : undefined}>
              {part}
            </Text>
          ))}
          {personal.email.trim() ? (
            <Link
              src={`mailto:${personal.email}`}
              style={[styles.columnRow, styles.columnLink, { color }]}
            >
              {personal.email}
            </Link>
          ) : null}
          {links.map((link) => (
            <View key={link.id} style={styles.linkRow}>
              <LinkIcon
                platform={detectPlatform(link.url)}
                color={color}
                size={9}
              />
              <Link
                src={ensureUrl(link.url)}
                style={[styles.linkText, { color }]}
              >
                {displayUrl(link.url)}
              </Link>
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
  const labels = PDF_LABELS[meta.language];
  // A light column needs dark text, a dark column white text.
  const onColumn = isLight(meta.accent) ? INK : '#ffffff';
  const accent = { color: meta.accent };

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

        <Column resume={resume} color={onColumn} />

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
                <Text style={[styles.heading, accent]} minPresenceAhead={40}>
                  {latinUpper(section.heading)}
                </Text>
                <SectionBody
                  section={section}
                  resume={resume}
                  styles={styles}
                />
              </View>
            ))}
        </View>
      </Page>
    </Document>
  );
}
