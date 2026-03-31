import i18next from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";

const resources = {
  en: {
    translation: en,
  },
};

// Initialize once (safe even if module is re-imported).
if (!i18next.isInitialized) {
  i18next.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    // Keep it simple for now; add detection middleware later.
  });
}

export default i18next;

export const t = (...args) => i18next.t(...args);
