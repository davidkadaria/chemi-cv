import { ImageResponse } from 'next/og';
import { LOGO_MARK } from '@/lib/logo';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// The same drawing as icon.svg, as a PNG: Apple devices do not take an SVG.
export default function AppleIcon() {
  // The width of the letters in the picture, in pixels.
  const letters = 86;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1d2142',
      }}
    >
      <div
        style={{
          width: 130,
          height: 96,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffd84a',
          borderRadius: 14,
          transform: 'rotate(-4deg)',
        }}
      >
        <svg
          width={letters}
          height={(LOGO_MARK.height / LOGO_MARK.width) * letters}
          viewBox={LOGO_MARK.viewBox}
        >
          <path d={LOGO_MARK.path} fill="#1d2142" />
        </svg>
      </div>
    </div>,
    size,
  );
}
