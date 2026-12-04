import type { Metadata } from 'next';
import type { Locale } from '@/i18nConfig';
import { getDictionary } from '@/get-dictionary';
import { Builder } from '@/components';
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
    path: '',
    title: dictionary.meta.title,
    description: dictionary.meta.description,
  });
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return <Builder lang={lang as Locale} dictionary={dictionary} />;
}
