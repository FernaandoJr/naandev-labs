---
name: i18ninja
description: Implement or improve application internationalization. Use when adding languages, auditing untranslated text, or fixing locale-aware behavior.
---

# i18ninja

Use an internationalization library that fits the project's framework and follow its existing conventions where they fit these guidelines.

- Store each language in a separate JSON file. Keep keys flat under `common`, such as `common.welcomeUser`. Do not use nested objects or sub-namespaces like `common.hero.title`.
- Keep i18n configuration and locale files together in a dedicated folder, following the project's existing structure when it has one.
- Name keys in lower camel case after the message's meaning, not its UI role. Use `common.welcomeUser`, not `common.title` or `common.description2`.
- Reuse a key when the same message has the same meaning. Avoid duplicate translations and needless repeated wording.
- Translate every user-visible string, including labels, errors, accessibility text, and strings in arrays. Keep arrays in code when useful, but translate every displayed item.
- Preserve the source meaning and useful detail. Long text may be shortened if it stays clear and specific. Never replace it with vague filler.
- Use locale-aware formatting for dates, numbers, currencies, and plural forms when relevant.
- Configure clear development warnings for missing translations, including the active language and key.
- Use one translation function throughout the application. Do not add wrappers, aliases, or duplicate translation helpers.
- Run the Node checker for JavaScript/TypeScript, JSX/TSX, HTML, Vue, or Svelte projects, passing paths from the project structure. For other UI formats, or when TypeScript is unavailable for JavaScript/TypeScript parsing, manually audit hardcoded UI text and missing catalog keys.

Before finishing, search for hardcoded user-visible text and missing keys in every supported language. Fix omissions and check that translated text reads naturally and fits the UI.
