
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import Backend from 'i18next-http-backend';

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    lng: 'ar',
    fallbackLng: 'en',
    debug: true,

    interpolation: {
      escapeValue: false,
    },

    backend: {
    loadPath: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/locales/{{lng}}/{{ns}}.json`,
    },

    react: {
      useSuspense: false,
    },
  });

export default i18n;
