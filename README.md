# KeyChameleon

<img src="src/img/icon-192x192.png" alt="KeyChameleon" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml)

**Typed `ghbdtn` instead of `привет`?** KeyChameleon converts text between keyboard layouts right in your browser. 🦎

**Live:** [chameleon.d9911.org](https://chameleon.d9911.org/)

![Letters typed in the wrong layout turn into Russian words](docs/demo.gif)

## Features

- Converts between ten layouts: US and British QWERTY, German, French AZERTY, Italian, Spanish, Swedish, Norwegian, Russian, and Hebrew.
- Shows the target layout on a virtual keyboard with three skins.
- Copies, pastes, and clears the text with one button.
- Tracks typing speed and session time in the optional game mode.
- Speaks nine interface languages; the page mirrors itself for Hebrew.
- Remembers layouts, theme, and language in the browser.

## Run locally

This is a static site made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # domain tests
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

## Structure

```text
wrangler.jsonc    Cloudflare deployment settings
index.html        markup and metadata
src/              application code
  app/            entry point that connects the features, global styles
  features/
    translator/   layouts and conversion: domain → ui
    game-mode/    typing statistics
    language/     language menu and translations
    theme/        light, dark and system themes
  shared/         breakpoints
  vendor/         gear animation
  img/            icons
tools/            rebuilds the icons
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

`docs/archive/` keeps old notes and test pages that the site does not use; it is not published.

## Technologies

HTML, CSS, JavaScript, Clipboard API, and Web Storage API.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
