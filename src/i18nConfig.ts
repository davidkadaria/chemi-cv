export const i18nConfig = {
  locales: ['ka', 'en'],
  defaultLocale: 'ka',

  prefixDefault: true,
} as const;

export type Locale = (typeof i18nConfig)['locales'][number];
