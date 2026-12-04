import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// The same drawing as icon.svg, as a PNG: Apple devices do not take an SVG.
export default function AppleIcon() {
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
          width: 84,
          height: 112,
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
          padding: '20px 14px',
          background: '#ffffff',
          borderRadius: 8,
        }}
      >
        <div
          style={{
            width: 42,
            height: 16,
            background: '#ffd84a',
            borderRadius: 3,
          }}
        />
        <div
          style={{
            width: 56,
            height: 7,
            background: '#b9bfdb',
            borderRadius: 4,
          }}
        />
        <div
          style={{
            width: 56,
            height: 7,
            background: '#b9bfdb',
            borderRadius: 4,
          }}
        />
        <div
          style={{
            width: 36,
            height: 7,
            background: '#b9bfdb',
            borderRadius: 4,
          }}
        />
      </div>
    </div>,
    size,
  );
}
