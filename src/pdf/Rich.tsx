import { Text } from '@react-pdf/renderer';
import type { Style } from '@react-pdf/types';

type Token = { text: string; bold?: boolean; italic?: boolean };

// Small inline markup for resume text: **bold**, *italic*, ***both***.
export function parseInline(text: string): Token[] {
  const tokens: Token[] = [];
  const pattern = /\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      tokens.push({ text: text.slice(last, match.index) });
    }
    if (match[1] !== undefined) {
      tokens.push({ text: match[1], bold: true, italic: true });
    } else if (match[2] !== undefined) {
      tokens.push({ text: match[2], bold: true });
    } else {
      tokens.push({ text: match[3], italic: true });
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) tokens.push({ text: text.slice(last) });

  return tokens;
}

type RichProps = {
  children: string;
  style?: Style;
};

export function Rich({ children, style }: RichProps) {
  return (
    <Text style={style}>
      {parseInline(children).map((token, index) => (
        <Text
          key={index}
          style={{
            ...(token.bold ? { fontWeight: 700 } : null),
            ...(token.italic ? { fontStyle: 'italic' } : null),
          }}
        >
          {token.text}
        </Text>
      ))}
    </Text>
  );
}
