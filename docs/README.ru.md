# KeyChameleon

<img src="../src/img/icon-192x192.png" alt="KeyChameleon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml)

**Напечатали `ghbdtn` вместо `привет`?** KeyChameleon переводит текст между раскладками клавиатуры прямо в браузере. 🦎

**Сайт:** [chameleon.d9911.org](https://chameleon.d9911.org/)

![Буквы, набранные не в той раскладке, превращаются в русские слова](demo.gif)

## Возможности

- Переводит между десятью раскладками: QWERTY США и Британии, немецкая, французская AZERTY, итальянская, испанская, шведская, норвежская, русская и иврит.
- Показывает выбранную раскладку на виртуальной клавиатуре с тремя видами оформления.
- Копирует, вставляет и очищает текст одной кнопкой.
- Считает скорость печати и время в игровом режиме, который можно отключить.
- Говорит на девяти языках; для иврита страница разворачивается справа налево.
- Запоминает раскладки, тему и язык в браузере.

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
    translator/   раскладки и перевод: domain → ui
    game-mode/    статистика печати
    language/     меню языков и переводы
    theme/        светлая, тёмная и системная темы
  shared/         контрольные точки
  vendor/         анимация шестерёнки
  img/            иконки
tools/            пересборка иконок
```

В `domain` лежат правила без API браузера, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает модули напрямую, без сборки.

В `docs/archive/` лежат старые заметки и тестовые страницы, которые сайт не использует; они не публикуются.

## Технологии

HTML, CSS, JavaScript, Clipboard API и Web Storage API.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
