import type { LocalePrefixMode } from 'next-intl/routing';

/** Locale prefix strategy for next-intl routing. */
const localePrefix: LocalePrefixMode = 'as-needed';

export const AppConfig = {
  name: 'KIAYA Inc.',
  logo: '/assets/logo/kiayaIncLogo.svg',
  i18n: {
    locales: ['en', 'ja'],
    defaultLocale: 'en',
    localePrefix,
  },
};
