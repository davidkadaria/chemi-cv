import type { Style } from '@react-pdf/types';
import type { ResumeDensity, ResumeLayout, ResumeMeta } from '@/lib/resume';
import { TEMPLATE_IDS } from './list';
import type { TemplateId } from './list';

// The spacing and the text size of a resume: what every template uses by
// itself, and what the visitor has set in its place in the advanced
// settings. This file does not load the PDF library, so the editor can
// read it cheaply.

export type LayoutKey = keyof ResumeLayout;

// Points in a millimetre.
const MM = 72 / 25.4;

// The size of the body text in every template. The other sizes of a
// template are written for this one, and grow and shrink with it.
const BASE_FONT_SIZE = 9.5;

// What each template uses by itself, in points. A null says that the
// template has no such space: in Split a heading stands beside its
// section, not above it.
const OWN: Record<TemplateId, Record<LayoutKey, number | null>> = {
  classic: own(40, 46, 40, 46, 18, 9),
  modern: own(36, 42, 36, 42, 20, 9),
  sidebar: own(38, 30, 36, 30, 18, 9),
  profile: own(38, 44, 38, 44, 18, 9),
  split: own(40, 44, 40, 44, 16, null),
  timeline: own(40, 44, 40, 44, 18, 9),
  centred: own(42, 48, 42, 48, 18, 10),
};

function own(
  marginTop: number,
  marginRight: number,
  marginBottom: number,
  marginLeft: number,
  sectionGap: number,
  headingGap: number | null,
): Record<LayoutKey, number | null> {
  return {
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    sectionGap,
    headingGap,
    fontSize: BASE_FONT_SIZE,
  };
}

// The densities, from tight to loose, and what each does to the numbers
// of a template: the margins and the two gaps are multiplied, the text
// size is set.
export const DENSITIES: ResumeDensity[] = ['compact', 'normal', 'roomy'];

const DENSITY: Record<
  ResumeDensity,
  { margin: number; sectionGap: number; headingGap: number; fontSize: number }
> = {
  compact: { margin: 0.8, sectionGap: 0.75, headingGap: 0.8, fontSize: 9 },
  normal: { margin: 1, sectionGap: 1, headingGap: 1, fontSize: BASE_FONT_SIZE },
  roomy: { margin: 1.15, sectionGap: 1.25, headingGap: 1.2, fontSize: 10 },
};

export function densityOf(meta: Pick<ResumeMeta, 'density'>): ResumeDensity {
  return DENSITIES.includes(meta.density as ResumeDensity)
    ? (meta.density as ResumeDensity)
    : 'normal';
}

// What a field of the advanced settings accepts, in its own unit. A value
// outside is brought to the nearest end: a resume opened from a file may
// hold anything.
type Limit = { min: number; max: number; step: number };

// Many printers cannot print nearer to the edge of the paper than a few
// millimetres, so a margin is never smaller than this.
const MARGIN: Limit = { min: 8, max: 40, step: 1 };

export const LAYOUT_LIMITS: Record<LayoutKey, Limit> = {
  marginTop: MARGIN,
  marginRight: MARGIN,
  marginBottom: MARGIN,
  marginLeft: MARGIN,
  // With less than these a heading touches the text above or under it.
  sectionGap: { min: 6, max: 40, step: 1 },
  headingGap: { min: 2, max: 24, step: 1 },
  fontSize: { min: 8, max: 12, step: 0.5 },
};

export const LAYOUT_KEYS = Object.keys(LAYOUT_LIMITS) as LayoutKey[];

const isMargin = (key: LayoutKey) => key.startsWith('margin');

// What the template uses at a density, in points. The gaps are whole
// numbers, as the form writes them.
function ownOf(template: string, density: ResumeDensity) {
  const points = OWN[template as TemplateId] ?? OWN[TEMPLATE_IDS[0]];
  const change = DENSITY[density];
  const result = { ...points };

  for (const key of LAYOUT_KEYS) {
    const value = points[key];
    if (value === null) continue;
    if (isMargin(key)) {
      result[key] = value * change.margin;
    } else if (key === 'fontSize') {
      result[key] = change.fontSize;
    } else if (key === 'sectionGap' || key === 'headingGap') {
      result[key] = Math.round(value * change[key]);
    }
  }
  return result;
}

// What the template uses at the chosen density, in the units of the
// settings: the form begins with these numbers. A null is a setting the
// template has no use for.
export function ownLayout(
  meta: Pick<ResumeMeta, 'template' | 'density'>,
): Record<LayoutKey, number | null> {
  const points = ownOf(meta.template, densityOf(meta));
  const shown = { ...points };

  for (const key of LAYOUT_KEYS) {
    const value = points[key];
    if (value !== null && isMargin(key)) shown[key] = Math.round(value / MM);
  }
  return shown;
}

// True when the visitor has set anything.
export function hasOwnLayout(layout: ResumeLayout | undefined) {
  return LAYOUT_KEYS.some((key) => typeof layout?.[key] === 'number');
}

// The layout a template prints with, in points.
export type Layout = {
  top: number;
  right: number;
  bottom: number;
  left: number;
  sectionGap: number;
  headingGap: number;
  // How many times the text is larger than the template was drawn with.
  scale: number;
};

export function layoutOf(meta: ResumeMeta): Layout {
  const points = ownOf(meta.template, densityOf(meta));

  // The value of one setting in points: what the visitor set, or what the
  // template uses at the chosen density.
  function value(key: LayoutKey) {
    const set = meta.layout?.[key];
    if (typeof set !== 'number' || !Number.isFinite(set)) {
      return points[key] ?? 0;
    }
    const { min, max } = LAYOUT_LIMITS[key];
    const kept = Math.min(max, Math.max(min, set));
    return isMargin(key) ? kept * MM : kept;
  }

  return {
    top: value('marginTop'),
    right: value('marginRight'),
    bottom: value('marginBottom'),
    left: value('marginLeft'),
    sectionGap: value('sectionGap'),
    headingGap: value('headingGap'),
    scale: value('fontSize') / BASE_FONT_SIZE,
  };
}

// The styles of a template with every text size multiplied. A template
// writes its sizes for the usual body text and passes them through here.
export function sized<Name extends string>(
  styles: Record<Name, Style>,
  scale: number,
): Record<Name, Style> {
  if (scale === 1) return styles;

  const result = {} as Record<Name, Style>;
  for (const name of Object.keys(styles) as Name[]) {
    const style = styles[name];
    result[name] =
      typeof style.fontSize === 'number'
        ? { ...style, fontSize: style.fontSize * scale }
        : style;
  }
  return result;
}
