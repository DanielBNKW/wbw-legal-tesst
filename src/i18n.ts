export const i18n = {
  defaultLocale: 'pl',
  locales: ['pl', 'en', 'ru'],
} as const;

export type Locale = (typeof i18n)['locales'][number];
