# KeyChameleon

<img src="../src/img/icon-192x192.png" alt="KeyChameleon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Landscape WebGL](https://img.shields.io/badge/Landscape-WebGL-990000?logo=webgl&logoColor=white)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml)

**Напечатали `ghbdtn` вместо `привет`?** KeyChameleon переводит текст между раскладками клавиатуры прямо в браузере. 🦎

**Сайт:** [chameleon.d9911.org](https://chameleon.d9911.org/)

![Неверное слово стоит в одном краю, хамелеон ловит его языком, и верное слово появляется в другом](demo.gif)

## Возможности

- Переводит между 96 раскладками: от QWERTY и русской до греческой, грузинской, тайской и чероки. Знаки ударения ждут свою букву, а корейские буквы складываются в слоги. Раскладки мира взяты из [xkeyboard-config](https://www.freedesktop.org/wiki/Software/XKeyboardConfig/) 2.41.
- Замечает, что текст уже набран в целевой раскладке, и предлагает поменять их местами.
- Показывает последнее слово гигантскими буквами, пока вы печатаете.
- У каждой раскладки свой край: пейзаж, хамелеон и интерфейс меняют цвета вместе. В тёмной теме там ночь, в светлой — день.
- Показывает выбранную раскладку на виртуальной клавиатуре с тремя видами: сумерки, печатная машинка и только буквы. Нажатая клавиша подсвечивается по своему месту, какая бы раскладка ни была включена в системе.
- Меняет раскладки местами, копирует, вставляет и очищает текст одной кнопкой.
- Считает символы, слова и нажатые клавиши; игровой режим добавляет скорость печати и время.
- Говорит на девятнадцати языках; для иврита и арабского страница разворачивается справа налево.
- Запоминает раскладки, тему и язык в браузере.

## Скриншоты

У каждой раскладки свой край и своё слово. Вот 12 из 96:

![Двенадцать краёв: украинский, казахский, греческий, грузинский, армянский, тайский, корейский, бирманский, персидский, турецкий, чероки и тамильский](keychameleon-world.png)

| Русская: лиловые сумерки | Испанская: красный закат |
| --- | --- |
| ![Русская: лиловые сумерки](screenshot.png) | ![Испанская: красный закат](spanish.png) |

| Норвежская: северное сияние | Итальянская днём | Телефон |
| --- | --- | --- |
| ![Норвежская: северное сияние](norwegian.png) | ![Итальянская днём](light.png) | <img src="phone.png" alt="Телефон" width="220"> |

## Локальный запуск

Это статический сайт из ES-модулей, поэтому ему нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
npm test        # тесты правил
```

Без Node.js запустите `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000).

## Структура

```text
wrangler.jsonc    настройки публикации в Cloudflare
index.html        разметка и метаданные
src/              код приложения
  app/            точка входа, которая соединяет функции, и общие стили
  features/
    translator/    раскладки и перевод: domain → ui
    game-mode/     статистика печати
    chameleon/     хамелеон: глаз и язык
    landscape/     пейзаж на WebGL; цвета раскладок — в palettes.js
    word/          гигантское слово
    design-prompt/ описание дизайна
    language/      меню языков и переводы
    theme/         светлая, тёмная и системная темы
  shared/         контрольные точки, полоса прокрутки
  fonts/          шрифты (SIL OFL 1.1)
  img/            иконки
tools/            пересборка иконок
```

В `domain` лежат правила без API браузера, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает модули напрямую, без сборки.

В `docs/archive/` лежат старые заметки и тестовые страницы, которые сайт не использует; они не публикуются.

## Технологии

HTML, CSS, JavaScript, WebGL, Clipboard API и Web Storage API.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

Шрифты распространяются по SIL Open Font License 1.1 (тексты в [src/fonts](../src/fonts)), раскладки мира — по свободным лицензиям [xkeyboard-config](../src/features/translator/domain/world-layouts-LICENSE.txt).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
