import type { Metadata } from 'next';
import type { Locale } from '@/i18nConfig';
import { getDictionary } from '@/get-dictionary';
import { About } from '@/components';
import { pageMetadata } from '@/lib/seo';

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return pageMetadata({
    lang,
    path: '/about',
    title: dictionary.about.metaTitle,
    description: dictionary.about.metaDescription,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return (
    <About
      lang={lang as Locale}
      labels={dictionary.about}
      footer={dictionary.footer}
    />
  );
}
