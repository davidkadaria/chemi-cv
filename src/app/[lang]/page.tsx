import type { Locale } from '@/i18nConfig';
import { getDictionary } from '@/get-dictionary';
import { Builder } from '@/components';

type PageProps = {
  params: Promise<{ lang: string }>;
};

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return <Builder lang={lang as Locale} dictionary={dictionary} />;
}
