# 🚨 CORS Error Solution

## Проблема
При открытии KeyChameleon через `file://` протокол браузер блокирует загрузку JSON файлов переводов из-за CORS policy.

## ✅ Решения

### 🎯 Решение 1: Локальный HTTP сервер (Рекомендуется)

#### Python 3:
```bash
cd f:\project
python -m http.server 8000
```

#### Python 2:
```bash
cd f:\project
python -m SimpleHTTPServer 8000
```

#### Node.js:
```bash
cd f:\project
npx http-server
```

#### PHP:
```bash
cd f:\project
php -S localhost:8000
```

**Затем откройте:** `http://localhost:8000/KeyChameleon/index.html`

### 🔧 Решение 2: Загрузка только из JSON файлов (Исправлено)

**ВАЖНО:** Полностью удалены жёстко зашитые переводы. Теперь приложение загружает переводы **только** из JSON файлов.

Приложение теперь:
1. **Загружает переводы только из `src/i18n/*.json`**
2. **Не содержит жёстко зашитых переводов**
3. **Показывает ошибки, если JSON файлы недоступны**

```javascript
// Новая логика загрузки (только JSON)
async loadKeyChameleonTranslations() {
  for (const lang of languages) {
    try {
      // Загружаем только из JSON файлов
      const translations = await this.loadTranslationsFromJSON(lang);
      this.i18nManager.translations[lang] = translations;
      console.log(`✅ Loaded translations for ${lang} from JSON`);
    } catch (error) {
      console.error(`❌ Failed to load ${lang} translations from JSON:`, error);
      console.warn(`⚠️ No translations available for ${lang}. Please ensure src/i18n/${lang}.json exists and is accessible.`);
      // Не устанавливаем переводы при ошибке - приложение покажет проблему
    }
  }
}
```

### 🌐 Решение 3: Настройки браузера (Не рекомендуется)

#### Chrome:
```bash
chrome.exe --disable-web-security --user-data-dir="C:/temp/chrome_dev"
```

#### Firefox:
1. Введите `about:config` в адресной строке
2. Найдите `security.fileuri.strict_origin_policy`
3. Установите значение `false`

**⚠️ Внимание:** Это снижает безопасность браузера!

## 🧪 Тестирование

### Проверьте, что работает:
- ✅ Переводы отображаются (не ключи)
- ✅ Переключение языков работает
- ✅ Игровой режим функционирует

### 🔧 Тестирование исправления i18n:

#### 1. Проверка загрузки из JSON:
```bash
# Откройте в браузере:
http://localhost:8000/KeyChameleon/src/resources/simple-json-test.html
```

#### 2. Проверка в консоли браузера:
```javascript
// Загрузите скрипт проверки:
fetch('src/resources/verify-i18n-fix.js').then(r => r.text()).then(eval);
```

#### 3. Проверка изменений в JSON:
- Измените любой перевод в `src/i18n/en.json`
- Обновите страницу
- Перевод должен измениться без правки `main.js`

### ✅ Критерии успеха:
- [ ] JSON файлы загружаются при наличии HTTP сервера
- [ ] Нет жёстко зашитых переводов в main.js
- [ ] Изменения в JSON файлах отражаются в приложении
- [ ] Приложение показывает ошибки, если JSON файлы недоступны
- [ ] Все тесты проходят успешно

### Если проблемы остались:
1. Откройте Developer Tools (F12)
2. Проверьте Console на ошибки
3. Убедитесь, что запущен HTTP сервер (не file://)
4. Проверьте, что JSON файлы доступны по URL
5. Убедитесь, что `window.i18nManager.translations` содержит переводы
- ✅ **CORS обнаружение** - автоматическое переключение на fallback
- ✅ **Метод t()** - добавлен алиас для getTranslation()
- ✅ **Игровой режим** - переводы включены в fallback
- ✅ **Совместимость** - работает с базовой системой i18n

## 🎯 Рекомендация

**Используйте локальный HTTP сервер** для полной функциональности. Встроенные переводы - это fallback решение для случаев, когда сервер недоступен.

---

**Создано для решения CORS проблем в KeyChameleon** 🌐✨
