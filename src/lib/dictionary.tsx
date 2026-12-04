'use client';

import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { Dictionary } from '@/get-dictionary';
import type { Locale } from '@/i18nConfig';

type DictionaryValue = {
  lang: Locale;
  dictionary: Dictionary;
};

const DictionaryContext = createContext<DictionaryValue | null>(null);

type DictionaryProviderProps = DictionaryValue & {
  children: ReactNode;
};

// Hands the texts of the interface to every client component, so they do
// not have to be passed down through props.
export function DictionaryProvider({
  lang,
  dictionary,
  children,
}: DictionaryProviderProps) {
  return (
    <DictionaryContext.Provider value={{ lang, dictionary }}>
      {children}
    </DictionaryContext.Provider>
  );
}

export function useDictionary() {
  const value = useContext(DictionaryContext);
  if (!value) {
    throw new Error('useDictionary must be used inside DictionaryProvider');
  }
  return value;
}
