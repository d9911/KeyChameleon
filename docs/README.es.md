# KeyChameleon

<img src="../src/img/icon-192x192.png" alt="KeyChameleon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml)

**¿Escribiste `ghbdtn` en lugar de `привет`?** KeyChameleon convierte texto entre distribuciones de teclado en tu navegador. 🦎

**En línea:** [chameleon.d9911.org](https://chameleon.d9911.org/)

![Letras escritas con la distribución equivocada se convierten en palabras rusas](demo.gif)

## Funciones

- Convierte entre diez distribuciones: QWERTY de EE. UU. y británica, alemana, AZERTY francesa, italiana, española, sueca, noruega, rusa y hebrea.
- Muestra la distribución elegida en un teclado virtual con tres aspectos.
- Copia, pega y borra el texto con un botón.
- Mide la velocidad y el tiempo en un modo de juego opcional.
- Habla nueve idiomas; en hebreo la página se invierte de derecha a izquierda.
- Recuerda distribuciones, tema e idioma en el navegador.

## Ejecución local

Es un sitio estático de módulos ES, así que necesita un servidor HTTP; no funciona al abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y referencias a archivos locales
npm test        # pruebas de las reglas
```

Sin Node.js, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
wrangler.jsonc    ajustes de despliegue en Cloudflare
index.html        marcado y metadatos
src/              código de la aplicación
  app/            punto de entrada que conecta las funciones y estilos globales
  features/
    translator/   distribuciones y conversión: domain → ui
    game-mode/    estadísticas de escritura
    language/     menú de idiomas y traducciones
    theme/        temas claro, oscuro y del sistema
  shared/         puntos de ruptura
  vendor/         animación del engranaje
  img/            iconos
tools/            regenera los iconos
```

`domain` contiene reglas sin API del navegador y tiene pruebas. Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga los módulos directamente, sin compilación.

`docs/archive/` guarda notas y páginas de prueba antiguas que el sitio no usa; no se publican.

## Tecnologías

HTML, CSS, JavaScript, Clipboard API y Web Storage API.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Las condiciones completas están en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
