# KeyChameleon

<img src="src/img/icon-192x192.png" alt="KeyChameleon icon" width="96">

English | [Español](README.es.md) | [Русский](README.ru.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)

**Typed `ghbdtn` instead of `привет`?** KeyChameleon converts text between keyboard layouts right in your browser. 🦎

![KeyChameleon interface](docs/screenshot.png)

KeyChameleon is a browser-based keyboard-layout translator with a virtual keyboard and optional typing statistics.

## Purpose

Convert text between supported keyboard layouts while showing the selected target layout on a virtual keyboard.

## Web address

[chameleon.d9911.org](https://chameleon.d9911.org/)

## Confirmed features

- Converts between ten configured layouts: US and British QWERTY, German QWERTY, French AZERTY, Italian, Spanish, Swedish, Norwegian, Russian, and Hebrew QWERTY.
- Provides source and target selectors, text input and output, plus a virtual keyboard.
- Includes optional game-mode tracking for typing speed and session time.
- Keeps translator and game-mode settings in browser local storage.

## Use

1. Choose source and target layouts.
2. Type or paste text into the input area.
3. Read the translated output and use the virtual keyboard if needed.

## Local start

Translations are loaded with `fetch`, so serve the repository over HTTP:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Structure

- `index.html` assembles the application interface.
- `src/script/core/` contains localization, theme, responsive, and language-menu code.
- `src/script/translator/` contains layout mappings, translation, virtual-keyboard, game-mode, and application code.
- `src/i18n/`, `src/style/`, and `src/img/` contain translations, styles, and local visual assets.

## Internationalization and themes

JSON translation files for English, Spanish, Russian, German, French, Italian, Swedish, Norwegian, and Hebrew are loaded from `src/i18n/`; the chosen language is persisted in local storage. The theme control cycles through light, dark, and system modes and persists its selection.

## Deployment

`wrangler.jsonc` declares the `chameleon` application and serves static assets from the repository root (`.`).

## Technology

Static HTML, CSS, and browser JavaScript; no package manifest is present in the repository root.

## License

See [LICENSE](LICENSE) for the complete license text and project-specific terms.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.
