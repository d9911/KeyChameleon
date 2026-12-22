# KeyChameleon

<img src="../src/img/icon-192x192.png" alt="KeyChameleon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Landscape WebGL](https://img.shields.io/badge/Landscape-WebGL-990000?logo=webgl&logoColor=white)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/KeyChameleon/actions/workflows/check.yml)

**¿Escribiste `ghbdtn` en lugar de `привет`?** KeyChameleon convierte texto entre distribuciones de teclado en tu navegador. 🦎

**En línea:** [chameleon.d9911.org](https://chameleon.d9911.org/)

![Una palabra equivocada está en una tierra, el camaleón la atrapa y la correcta aparece en otra](demo.gif)

## Funciones

- Convierte entre 96 distribuciones: de QWERTY y la rusa a la griega, la georgiana, la tailandesa y la cheroqui. Los acentos esperan a su letra y las letras coreanas se unen en sílabas. Las distribuciones del mundo proceden de [xkeyboard-config](https://www.freedesktop.org/wiki/Software/XKeyboardConfig/) 2.41.
- Detecta un texto que ya está en la distribución de destino y propone intercambiar las dos.
- Muestra la última palabra en letras gigantes mientras escribes.
- Cada distribución tiene su propia tierra: el paisaje, el camaleón y la interfaz cambian de color a la vez, de noche en el tema oscuro y de día en el claro.
- Muestra la distribución elegida en un teclado virtual con tres aspectos: crepúsculo, máquina de escribir y solo letras. La tecla pulsada se ilumina por su lugar, sea cual sea la distribución activa en el sistema.
- Intercambia las distribuciones, copia, pega y borra el texto con un botón.
- Cuenta caracteres, palabras y teclas pulsadas; el modo de juego añade velocidad y tiempo.
- Habla diecinueve idiomas; en hebreo y árabe la página se invierte de derecha a izquierda.
- Recuerda distribuciones, tema e idioma en el navegador.

## Capturas

Cada distribución tiene su propia tierra y su propia palabra. Aquí hay 12 de las 96:

![Doce tierras: ucraniana, kazaja, griega, georgiana, armenia, tailandesa, coreana, birmana, persa, turca, cheroqui y tamil](keychameleon-world.png)

| Rusa: crepúsculo violeta | Española: atardecer rojo |
| --- | --- |
| ![Rusa: crepúsculo violeta](screenshot.png) | ![Española: atardecer rojo](spanish.png) |

| Noruega: aurora boreal | Italiana de día | Teléfono |
| --- | --- | --- |
| ![Noruega: aurora boreal](norwegian.png) | ![Italiana de día](light.png) | <img src="phone.png" alt="Teléfono" width="220"> |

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
    translator/    distribuciones y conversión: domain → ui
    game-mode/     estadísticas de escritura
    chameleon/     el camaleón: ojo y lengua
    landscape/     paisaje con WebGL; colores de cada distribución en palettes.js
    word/          la palabra gigante
    design-prompt/ descripción del diseño
    language/      menú de idiomas y traducciones
    theme/         temas claro, oscuro y del sistema
  shared/         puntos de ruptura, barra de desplazamiento
  fonts/          fuentes (SIL OFL 1.1)
  img/            iconos
tools/            regenera los iconos
```

`domain` contiene reglas sin API del navegador y tiene pruebas. Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga los módulos directamente, sin compilación.

`docs/archive/` guarda notas y páginas de prueba antiguas que el sitio no usa; no se publican.

## Tecnologías

HTML, CSS, JavaScript, WebGL, Clipboard API y Web Storage API.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Las condiciones completas están en [LICENSE](../LICENSE).

Las fuentes se distribuyen bajo la SIL Open Font License 1.1 (textos en [src/fonts](../src/fonts)); las distribuciones del mundo, bajo las licencias permisivas de [xkeyboard-config](../src/features/translator/domain/world-layouts-LICENSE.txt).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
