import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import enUS from "./i18n/locales/en-US/common.json";
import ptBR from "./i18n/locales/pt-BR/common.json";
import esES from "./i18n/locales/es-ES/common.json";
import frFR from "./i18n/locales/fr-FR/common.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en-US",
    supportedLngs: ["en-US", "pt-BR", "es-ES", "fr-FR"],
    defaultNS: "common",
    ns: ["common"],
    resources: {
      "en-US": { common: enUS },
      "pt-BR": { common: ptBR },
      "es-ES": { common: esES },
      "fr-FR": { common: frFR },
    },
    interpolation: { escapeValue: false },
  });

export default i18n;
