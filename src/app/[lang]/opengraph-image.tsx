import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getDictionary } from '@/get-dictionary';
import { i18nConfig, type Locale } from '@/i18nConfig';
import { LOGO_WORD } from '@/lib/logo';

export const alt = 'ChemiCV';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return i18nConfig.locales.map((lang) => ({ lang }));
}

type ImageProps = {
  params: Promise<{ lang: string }>;
};

// The picture shown when a link to the site is shared.
export default async function Image({ params }: ImageProps) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  const fonts = join(process.cwd(), 'public', 'fonts');
  const [regular, bold] = await Promise.all([
    readFile(join(fonts, 'FiraGO-Regular.ttf')),
    readFile(join(fonts, 'FiraGO-Bold.ttf')),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 96px',
        fontFamily: 'FiraGO',
        color: '#eceefb',
        background: '#1d2142',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          fontSize: 84,
          fontWeight: 700,
        }}
      >
        {/* "ჩემი" in Georgian capitals, drawn: see src/lib/logo.ts. */}
        <svg
          width={(LOGO_WORD.width / LOGO_WORD.height) * 60}
          height={60}
          viewBox={LOGO_WORD.viewBox}
        >
          <path d={LOGO_WORD.path} fill="#eceefb" />
        </svg>
        <div
          style={{
            display: 'flex',
            marginLeft: 18,
            padding: '0 18px 0 24px',
            fontSize: 72,
            letterSpacing: 5,
            color: '#1d2142',
            background: '#ffd84a',
            borderRadius: 8,
            transform: 'rotate(-3deg)',
          }}
        >
          CV
        </div>
      </div>
      <div style={{ marginTop: 36, fontSize: 46, fontWeight: 700 }}>
        {dictionary.meta.tagline}
      </div>
      <div
        style={{
          marginTop: 18,
          fontSize: 30,
          lineHeight: 1.4,
          color: '#b9bfdb',
        }}
      >
        {dictionary.meta.description}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'FiraGO', data: regular, weight: 400, style: 'normal' },
        { name: 'FiraGO', data: bold, weight: 700, style: 'normal' },
      ],
    },
  );
}
