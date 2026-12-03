# i18ninja demo

A small React café app in US English, Brazilian Portuguese, and European Spanish. The language selector updates the interface and regional formats. Prices stay in USD as the display language changes.

Run `npm ci` and `npm run dev` to explore the app. Run `npm run build` to type-check and build it.

Add translations under `src/i18n/locales/<locale>/common.json` using the same flat lowerCamelCase keys in each locale. Development builds warn with the language and key when a message is missing. Production builds fall back to US English.
