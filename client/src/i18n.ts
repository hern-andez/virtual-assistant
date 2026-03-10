import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";

i18n
  .use(LanguageDetector)
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    supportedLngs: ["en", "es"],
    ns: ["home"],
    // ns: ["home", "common"],
    // defaultNS: 'common',

    backend: { loadPath: "/locales/{{lng}}/{{ns}}.json" },

    // evita doble escape; React ya protege contra XSS
    interpolation: {
      escapeValue: false,
      format: function (value, format, lng) {
        if (format === "currency") {
          return new Intl.NumberFormat(lng, {
            style: "currency",
            currency: "USD",
          }).format(value);
        }
        if (format === "datetime") {
          return new Intl.DateTimeFormat(lng).format(value);
        }
        return value;
      },
    },

    detection: {
      order: ["querystring", "localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },

    // desactiva suspense si no usas <Suspense> en el árbol
    react: { useSuspense: false },

    saveMissing: true, // Logea las claves no encontradas
  });

export default i18n;
