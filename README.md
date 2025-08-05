# Keyboard Layout Translator

A powerful web application that translates keyboard input between different keyboard layouts in real-time. Built using the [i18n Layout Template](../i18n-layout-template/), this app provides visual feedback through an interactive virtual keyboard and supports multiple keyboard skins.

## ✨ Features

### ⌨️ Keyboard Layout Translation

- **Real-time translation**: Type on your physical keyboard and see instant translation
- **Multiple layouts supported**: English QWERTY, Spanish QWERTY, Russian QWERTY
- **Bidirectional translation**: Switch between any source and target layouts
- **Accurate mapping**: Precise key-to-key translation based on physical keyboard positions

### 🖥️ Virtual Keyboard Display

- **Interactive virtual keyboard**: Visual representation of the target layout
- **Real-time highlighting**: Keys light up as you type on your physical keyboard
- **Click-to-type**: Click virtual keys to insert characters
- **Shift state visualization**: Shows both normal and shifted characters

### 🎨 Three Visual Skins

- **Modern**: Glass morphism design with backdrop blur effects
- **Classic**: Traditional keyboard appearance with gradient buttons
- **Minimal**: Clean, minimalist design with subtle borders

### 📊 Statistics Tracking

- **Characters typed**: Count of characters entered
- **Words translated**: Number of words processed
- **Keys pressed**: Total key presses tracked
- **Real-time updates**: Statistics update as you type

### 🌍 Internationalization

- **Multi-language UI**: English, Spanish, and Russian interface
- **Automatic detection**: Detects browser language preference
- **Persistent settings**: Remembers language choice

### 🌓 Theme System

- **Light and dark themes**: Beautiful glass morphism in both themes
- **System preference detection**: Automatically matches system theme
- **Manual toggle**: Switch themes with a single click

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome 60+, Firefox 55+, Safari 12+, Edge 79+)
- Local web server (for CORS compliance when loading JSON files)

### Installation

1. Clone or download this repository
2. Ensure the `i18n-layout-template` is in the parent directory
3. Start a local web server in the project root:

   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Node.js (with http-server)
   npx http-server

   # Using PHP
   php -S localhost:8000
   ```

4. Open `http://localhost:8000/layout-translator-app/` in your browser

### Direct Usage

1. Open `index.html` in your browser (may require local server for full functionality)
2. Select your source keyboard layout (what you're typing on)
3. Select your target keyboard layout (what you want to see)
4. Choose a keyboard skin (Modern, Classic, or Minimal)
5. Start typing in the input area
6. Watch the real-time translation in the output area and virtual keyboard

## 📁 Project Structure

```
layout-translator-app/
├── index.html                          # Main application file
├── README.md                           # This documentation
├── src/
│   ├── style/
│   │   └── translator/
│   │       ├── keyboard.css            # Virtual keyboard styles (3 skins)
│   │       └── translator.css          # App-specific styles
│   ├── script/
│   │   └── translator/
│   │       ├── keyboard-layouts.js     # Keyboard layout definitions
│   │       ├── virtual-keyboard.js     # Virtual keyboard component
│   │       ├── layout-translator.js    # Translation engine
│   │       └── main.js                 # Main application logic
│   └── i18n/
│       ├── en.json                     # English translations
│       ├── es.json                     # Spanish translations
│       └── ru.json                     # Russian translations
```

## 🛠️ How It Works

### Layout Translation Engine

The app uses a sophisticated mapping system that translates characters based on physical key positions rather than character values. This ensures accurate translation between different keyboard layouts.

```javascript
// Example: Typing 'hello' on English QWERTY with Russian target
// Physical keys: h-e-l-l-o
// Russian output: р-у-д-д-щ
```

### Virtual Keyboard

The virtual keyboard component dynamically generates a visual representation of the target keyboard layout, showing both normal and shifted characters for each key.

### Real-time Processing

As you type, the app:

1. Captures your keystrokes
2. Maps them to physical key positions
3. Translates to target layout characters
4. Updates the output text
5. Highlights corresponding keys on virtual keyboard
6. Updates statistics

## 🎯 Usage Examples

### Learning New Layouts

Perfect for learning to type in different languages:

- Set source to your familiar layout (e.g., English QWERTY)
- Set target to the layout you want to learn (e.g., Russian QWERTY)
- Practice typing while seeing the visual feedback

### Cross-Language Typing

Type in one language while seeing the output in another:

- Useful for transliteration
- Great for language learning
- Helpful for international communication

### Layout Comparison

Compare different keyboard layouts side by side:

- See how characters map between layouts
- Understand the differences between regional variants
- Plan keyboard layout transitions

## ⌨️ Supported Keyboard Shortcuts

- **Ctrl/Cmd + Shift + T**: TogT
- **Ctrl/Cmd + Shift + L**: Cycle through languages
- **Ctrl/Cmd + Shift + S**: Swap source and target layouts
- **Ctrl/Cmd + Shift + R**: Reset statistics and clear text

## 🔧 Customization

### Adding New Keyboard Layouts

1. Edit `src/script/translator/keyboard-layouts.js`
2. Add your layout definition following the existing pattern:

```javascript
getYourCustomLayout() {
    return {
        name: 'Your Layout Name',
        language: 'xx',
        keys: {
            // Normal key mappings
            'a': 'your_character',
            // ... more mappings
        },
        shiftKeys: {
            // Shifted key mappings
            'a': 'YOUR_CHARACTER',
            // ... more mappings
        }
    };
}
```

3. Add the layout to the layouts object and update the HTML select options

### Creating Custom Keyboard Skins

1. Edit `src/style/translator/keyboard.css`
2. Add your skin class following the pattern:

```css
.keyboard-your-skin {
  /* Your custom styles */
}

.keyboard-your-skin .keyboard-key {
  /* Key-specific styles */
}
```

3. Update the skins object in `virtual-keyboard.js`

### Modifying Translations

1. Edit the JSON files in `src/i18n/`
2. Add or modify translation keys
3. Ensure all supported languages have the same keys

## 🌐 Browser Compatibility

- **Chrome**: 60+ (full support)
- **Firefox**: 55+ (full support)
- **Safari**: 12+ (full support)
- **Edge**: 79+ (full support)
- **Mobile browsers**: iOS Safari 12+, Chrome Mobile 60+

### Required Features

- CSS Grid and Flexbox
- CSS Custom Properties
- Backdrop Filter (for glass morphism)
- ES6+ JavaScript features
- Fetch API
- localStorage

## 📱 Mobile Support

- **Touch-optimized**: Virtual keyboard works with touch input
- **Responsive design**: Adapts to all screen sizes
- **Mobile-specific breakpoints**: iPhone, iPad, and Android support
- **Touch targets**: Minimum 44px touch targets for accessibility

## ♿ Accessibility Features

- **Keyboard navigation**: Full keyboard support
- **Screen reader support**: ARIA labels and semantic HTML
- **High contrast mode**: Respects user preferences
- **Focus management**: Clear focus indicators
- **Reduced motion**: Respects prefers-reduced-motion

## 🔧 Development

### Local Development

1. Make changes to CSS/JS files
2. Refresh browser to see changes
3. Use browser dev tools for debugging

### Testing

- Test with different keyboard layouts
- Verify translations work correctly
- Check responsive design on various screen sizes
- Test accessibility features

### Building for Production

1. Minify CSS and JavaScript files
2. Optimize images (if any)
3. Enable gzip compression
4. Set appropriate cache headers

## 🐛 Troubleshooting

### Common Issues

**Virtual keyboard not displaying:**

- Check browser console for JavaScript errors
- Ensure all script files are loading correctly
- Verify local server is running (for JSON file access)

**Translation not working:**

- Check that source and target layouts are different
- Verify keyboard layout files are loading
- Check browser console for mapping errors

**Styling issues:**

- Ensure CSS files are loading in correct order
- Check for CSS custom property support
- Verify backdrop-filter support for glass effects

**Mobile issues:**

- Check viewport meta tag is present
- Verify touch events are working
- Test on actual devices, not just browser dev tools

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Areas for contribution:

- Additional keyboard layouts
- New visual skins
- Improved mobile experience
- Accessibility enhancements
- Performance optimizations

## 📞 Support

- **Email**: admin@d9911.org
- **Issues**: Create an issue on the project repository
- **Documentation**: This README and inline code comments

## 🔗 Related Projects

- [i18n Layout Template](../i18n-layout-template/): The underlying template system
- More projects coming soon!

## 🔄 Version History

- **v1.0.0**: Initial release with English, Spanish, and Russian layouts

---

**Built with ❤️ by Kilo Code using the i18n Layout Template**
