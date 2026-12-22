# KeyChameleon

<img src="src/img/icon-192x192.png" alt="KeyChameleon" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Landscape WebGL](https://img.shields.io/badge/Landscape-WebGL-990000?logo=webgl&logoColor=white)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml)

**Typed `ghbdtn` instead of `привет`?** KeyChameleon converts text between keyboard layouts right in your browser. 🦎

**Live:** [chameleon.d9911.org](https://chameleon.d9911.org/)

![A wrong word stands in one land, the chameleon catches it, and the right word appears in another](docs/demo.gif)

## Features

- Converts between 96 layouts, from US QWERTY and Russian to Greek, Georgian, Thai, and Cherokee. Accents wait for their letter, and Korean letters join into syllables. The world layouts come from [xkeyboard-config](https://www.freedesktop.org/wiki/Software/XKeyboardConfig/) 2.41.
- Notices a text that is already in the target layout and offers to swap the two.
- Shows the last word in giant letters while you type.
- Gives every layout its own land: the landscape, the chameleon, and the interface change colours together, by night in the dark theme and by day in the light one.
- Shows the target layout on a virtual keyboard with three skins: dusk, typewriter, and letters only. The pressed key lights up by its place, whatever layout is switched on in the system.
- Swaps the layouts, copies, pastes, and clears the text with one button.
- Counts characters, words, and pressed keys; the game mode adds typing speed and time.
- Speaks nineteen interface languages; the page mirrors itself for Hebrew and Arabic.
- Remembers layouts, theme, and language in the browser.

## Screenshots

Every layout has its own land and its own word. Here are 12 of the 96:

![Twelve lands: Ukrainian, Kazakh, Greek, Georgian, Armenian, Thai, Korean, Burmese, Persian, Turkish, Cherokee, and Tamil](docs/keychameleon-world.png)

| Russian: purple dusk | Spanish: red sunset |
| --- | --- |
| ![Russian: purple dusk](docs/screenshot.png) | ![Spanish: red sunset](docs/spanish.png) |

| Norwegian: northern lights | Italian by day | Phone |
| --- | --- | --- |
| ![Norwegian: northern lights](docs/norwegian.png) | ![Italian by day](docs/light.png) | <img src="docs/phone.png" alt="Phone" width="220"> |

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
    translator/    layouts and conversion: domain → ui
    game-mode/     typing statistics
    chameleon/     the animal: eye and tongue
    landscape/     WebGL land; colours of every layout in palettes.js
    word/          the giant word
    design-prompt/ description of the design
    language/      language menu and translations
    theme/         light, dark and system themes
  shared/         breakpoints, scrollbar
  fonts/          fonts (SIL OFL 1.1)
  img/            icons
tools/            rebuilds the icons
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

`docs/archive/` keeps old notes and test pages that the site does not use; it is not published.

## Technologies

HTML, CSS, JavaScript, WebGL, Clipboard API, and Web Storage API.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

Fonts are under the SIL Open Font License 1.1 (texts in [src/fonts](src/fonts)); the world layouts are under the permissive licences of [xkeyboard-config](src/features/translator/domain/world-layouts-LICENSE.txt).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
