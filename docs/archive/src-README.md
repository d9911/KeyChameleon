# Keyboard layout translator with virtual keyboard - PWA Icons

Этот архив содержит полный набор иконок для PWA приложения "Keyboard layout translator with virtual keyboard".

## Содержимое

### Иконки (папка icons/)
- icon-16x16.png
- icon-32x32.png
- icon-48x48.png
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-256x256.png
- icon-384x384.png
- icon-512x512.png

### Файлы конфигурации
- manifest.json - Манифест PWA приложения
- favicon.ico - Favicon для браузеров (16x16, 32x32)

## Установка

1. Скопируйте папку `icons/` в корень вашего проекта
2. Скопируйте `manifest.json` в корень проекта
3. Скопируйте `favicon.ico` в корень проекта
4. Добавьте в HTML:
   ```html
   <link rel="manifest" href="/manifest.json">
   <link rel="icon" href="/favicon.ico" type="image/x-icon">
   ```

## Размеры иконок

- **16x16, 32x32** - Favicon (также включены в favicon.ico)
- **48x48, 72x72, 96x96** - Android Chrome
- **128x128, 144x144, 152x152** - Android/Windows
- **192x192, 384x384, 512x512** - PWA стандарт

## Favicon

Файл `favicon.ico` содержит иконки размером 16x16 и 32x32 пикселей в формате ICO для максимальной совместимости с браузерами.

## Поддержка

Иконки созданы с помощью PWA Icon Generator для MarkMirror Mobile.
