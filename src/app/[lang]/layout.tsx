import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { i18nConfig, type Locale } from '@/i18nConfig';
import { getDictionary } from '@/get-dictionary';
import { SiteHeader } from '@/components';
import '@/styles/reset.css';
import '@/styles/variables.css';
import '@/styles/fonts.css';
import '@/styles/global.css';

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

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
    <html lang={lang}>
      <body>
        <SiteHeader lang={lang as Locale} tagline={dictionary.header.tagline} />
        {children}
      </body>
    </html>
  );
}
