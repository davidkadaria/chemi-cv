import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { i18nConfig, type Locale } from '@/i18nConfig';
import { getDictionary } from '@/get-dictionary';
import { SiteHeader } from '@/components';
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

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return {
    title: dictionary.meta.title,
    description: dictionary.meta.description,
  };
}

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
        <SiteHeader lang={lang as Locale} labels={dictionary.header} />
        {children}
      </body>
    </html>
  );
}
