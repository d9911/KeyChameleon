# KeyChameleon

<img src="src/img/icon-192x192.png" alt="KeyChameleon icon" width="96">

[English](README.md) | Español | [Русский](README.ru.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)

**¿Escribiste `ghbdtn` en vez de `привет`?** KeyChameleon convierte texto entre distribuciones de teclado en el navegador. 🦎

![Interfaz de KeyChameleon](docs/screenshot.png)

KeyChameleon es un traductor de distribuciones de teclado para el navegador con teclado virtual y estadísticas de escritura opcionales.

## Propósito

Convierte texto entre las distribuciones de teclado compatibles y muestra la distribución de destino elegida en un teclado virtual.

## Dirección web

[chameleon.d9911.org](https://chameleon.d9911.org/)

## Funciones confirmadas

- Convierte entre diez distribuciones configuradas: QWERTY de EE. UU. y británico, QWERTY alemán, AZERTY francés, y QWERTY italiano, español, sueco, noruego, ruso y hebreo.
- Ofrece selectores de origen y destino, entrada y salida de texto, y un teclado virtual.
- Incluye seguimiento opcional en modo de juego de velocidad de escritura y tiempo de sesión.
- Conserva los ajustes del traductor y del modo de juego en el almacenamiento local del navegador.

## Uso

1. Elige las distribuciones de origen y destino.
2. Escribe o pega texto en el área de entrada.
3. Lee la salida traducida y usa el teclado virtual si es necesario.

## Inicio local

Las traducciones se cargan con `fetch`; por ello, sirve el repositorio mediante HTTP:

```bash
python3 -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000).

## Estructura

- `index.html` compone la interfaz de la aplicación.
- `src/script/core/` contiene el código de localización, tema, adaptación y menú de idioma.
- `src/script/translator/` contiene los mapeos de distribuciones, la conversión, el teclado virtual, el modo de juego y el código de la aplicación.
- `src/i18n/`, `src/style/` y `src/img/` contienen las traducciones, los estilos y los recursos visuales locales.

## Internacionalización y temas

Los archivos JSON en inglés, español, ruso, alemán, francés, italiano, sueco, noruego y hebreo se cargan desde `src/i18n/`; el idioma elegido se guarda en el almacenamiento local. El control de tema alterna entre los modos claro, oscuro y del sistema, y conserva la selección.

## Despliegue

`wrangler.jsonc` declara la aplicación `chameleon` y sirve recursos estáticos desde la raíz del repositorio (`.`).

## Tecnología

HTML estático, CSS y JavaScript de navegador; no hay manifiesto de paquetes en la raíz del repositorio.

## Licencia

Consulta [LICENSE](LICENSE) para el texto completo de la licencia y los términos específicos del proyecto.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.
