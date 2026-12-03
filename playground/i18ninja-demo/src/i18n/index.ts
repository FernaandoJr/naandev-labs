/// <reference types="vite/client" />

import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import enUS from './locales/en-US/common.json'
import ptBR from './locales/pt-BR/common.json'
import esES from './locales/es-ES/common.json'

const resources = {
  'en-US': { common: enUS },
  'pt-BR': { common: ptBR },
  'es-ES': { common: esES },
} satisfies Record<string, { common: Record<keyof typeof enUS, string> }>

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common'
    resources: (typeof resources)['en-US']
  }
}

export const languages = [
  { code: 'en-US', labelKey: 'english' },
  { code: 'pt-BR', labelKey: 'brazilianPortuguese' },
  { code: 'es-ES', labelKey: 'spanish' },
] as const

export const defaultLanguage = 'en-US'

i18n.on('languageChanged', () => {
  document.documentElement.lang = i18n.resolvedLanguage ?? defaultLanguage
  document.title = i18n.t('cafeName')
})

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: languages.map(({ code }) => code),
    fallbackLng: (language) => {
      if (import.meta.env.DEV && languages.some(({ code }) => code === language)) {
        return []
      }
      return [defaultLanguage]
    },
    defaultNS: 'common',
    ns: ['common'],
    resources,
    interpolation: { escapeValue: false },
    saveMissing: import.meta.env.DEV,
    missingKeyHandler: (_languages, namespace, key) => {
      console.warn(`Missing translation [${i18n.resolvedLanguage ?? i18n.language}] ${namespace}:${key}`)
    },
  })
