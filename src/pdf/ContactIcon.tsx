import { Circle, Path, Svg } from '@react-pdf/renderer';

// The small pictures printed before a place, a phone number and an email
// address. They are drawn as lines on a 24 by 24 grid, like the globe of
// a plain website in LinkIcon.
const SHAPES = {
  place: 'M12 22s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z',
  phone:
    'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  email: 'M3 5h18v14H3zM3 6l9 7 9-7',
};

export type ContactKind = keyof typeof SHAPES;

type ContactIconProps = {
  kind: ContactKind;
  color: string;
  // Width and height in points.
  size: number;
};

export function ContactIcon({ kind, color, size }: ContactIconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <Path
        d={SHAPES[kind]}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        fill="none"
      />
      {kind === 'place' ? (
        <Circle
          cx="12"
          cy="10"
          r="2.5"
          stroke={color}
          strokeWidth={2}
          fill="none"
        />
      ) : null}
    </Svg>
  );
}
