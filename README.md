# KeyChameleon

English | [Español](README.es.md) | [Русский](README.ru.md)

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

English, Spanish, and Russian JSON translation files are loaded from `src/i18n/`; the chosen language is persisted in local storage. The theme control cycles through light, dark, and system modes and persists its selection.

## Deployment

`wrangler.jsonc` declares the `chameleon` application and serves static assets from the repository root (`.`).

## Technology

Static HTML, CSS, and browser JavaScript; no package manifest is present in the repository root.

## License

See [LICENSE](LICENSE) for the complete license text and project-specific terms.

## Author

[Denis Gutsuliak](https://d9911.org/)
