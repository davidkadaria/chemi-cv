import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { GoogleAnalytics } from '@next/third-parties/google';
import { i18nConfig, type Locale } from '@/i18nConfig';
import { getDictionary } from '@/get-dictionary';
import { SiteHeader } from '@/components';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { THEME_KEY } from '@/lib/theme';
import '@/styles/reset.css';
import '@/styles/variables.css';
import '@/styles/fonts.css';
import '@/styles/global.css';

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

// Sets the theme before the first paint, so the page does not flash:
// the saved choice if there is one, the system preference otherwise.
const themeScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export function generateStaticParams() {
  return i18nConfig.locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // The name under the icon, when the site is put on a home screen.
  applicationName: SITE_NAME,
  appleWebApp: { title: SITE_NAME },
  // A number in a text is not a phone number: a phone must not make a
  // link of it.
  formatDetection: { telephone: false },
  // The codes by which a search engine knows whose site this is. Each
  // is set in the environment when there is one; see docs/seo.md.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

// The colour a browser paints its own bars in is the ground of the page,
// in the light theme and in the dark one (--color-bg in variables.css).
export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e6e9f4' },
    { media: '(prefers-color-scheme: dark)', color: '#121428' },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!i18nConfig.locales.includes(lang as Locale)) notFound();

  const dictionary = await getDictionary(lang as Locale);

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader
          lang={lang as Locale}
          labels={dictionary.header}
          nav={dictionary.nav}
        />
        {children}
        {/* Google Analytics counts the visits, only where the build has
            the measurement ID. It learns which pages are opened, never
            what is typed into the form. See docs/publishing.md. */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  );
}
