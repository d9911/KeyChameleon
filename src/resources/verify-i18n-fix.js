/**
 * Verification script for i18n fix
 * This script can be run in the browser console to verify that translations
 * are loading from JSON files instead of hardcoded fallbacks.
 */

async function verifyI18nFix() {
  console.log('🔧 Verifying i18n fix...');

  // Test 1: Check if JSON files are accessible
  console.log('\n📋 Test 1: JSON File Accessibility');
  const languages = ['en', 'es', 'ru'];

  for (const lang of languages) {
    try {
      const response = await fetch(`src/i18n/${lang}.json`);
      if (response.ok) {
        const translations = await response.json();
        console.log(`✅ ${lang}.json accessible (${Object.keys(translations).length} keys)`);
      } else {
        console.log(`❌ ${lang}.json not accessible (HTTP ${response.status})`);
      }
    } catch (error) {
      console.log(`❌ ${lang}.json error: ${error.message}`);
    }
  }

  // Test 2: Check if KeyboardTranslatorApp is available
  console.log('\n📋 Test 2: Application Availability');
  if (typeof KeyboardTranslatorApp !== 'undefined') {
    console.log('✅ KeyboardTranslatorApp is available');

    // Test 3: Check loading behavior
    console.log('\n📋 Test 3: Loading Behavior');
    try {
      const app = new KeyboardTranslatorApp();

      // Check if loadKeyChameleonTranslations method exists
      if (typeof app.loadKeyChameleonTranslations === 'function') {
        console.log('✅ loadKeyChameleonTranslations method exists');

        // Check if it uses JSON loading (by examining the method)
        const methodString = app.loadKeyChameleonTranslations.toString();
        if (methodString.includes('loadTranslationsFromJSON')) {
          console.log('✅ Method uses loadTranslationsFromJSON (JSON-only loading)');
        } else {
          console.log('❌ Method does not use loadTranslationsFromJSON');
        }

        if (methodString.includes('getTranslatorFallbackTranslations')) {
          console.log('❌ Method still references old fallback translations (should be removed)');
        } else {
          console.log('✅ Method does not reference old fallback translations');
        }
      } else {
        console.log('❌ loadKeyChameleonTranslations method not found');
      }

      // Check if new loadTranslationsFromJSON method exists
      if (typeof app.loadTranslationsFromJSON === 'function') {
        console.log('✅ loadTranslationsFromJSON method exists');
      } else {
        console.log('❌ loadTranslationsFromJSON method not found');
      }

      // Check if old fallback method is removed
      if (typeof app.getTranslatorFallbackTranslations === 'function') {
        console.log('❌ Old getTranslatorFallbackTranslations method still exists (should be removed)');
      } else {
        console.log('✅ Old getTranslatorFallbackTranslations method removed');
      }
    } catch (error) {
      console.log(`❌ Error testing application: ${error.message}`);
    }
  } else {
    console.log('❌ KeyboardTranslatorApp not available');
  }

  // Test 4: Check if i18nManager is properly configured
  console.log('\n📋 Test 4: i18nManager Configuration');
  if (typeof I18nManager !== 'undefined') {
    console.log('✅ I18nManager is available');

    try {
      const i18n = new I18nManager();

      // Check if loadTranslation method is overridden
      if (typeof i18n.loadTranslation === 'function') {
        const methodString = i18n.loadTranslation.toString();
        if (methodString.includes('src/i18n/')) {
          console.log('✅ loadTranslation method configured for src/i18n/');
        } else {
          console.log('❌ loadTranslation method not configured for src/i18n/');
        }
      } else {
        console.log('❌ loadTranslation method not found');
      }
    } catch (error) {
      console.log(`❌ Error testing I18nManager: ${error.message}`);
    }
  } else {
    console.log('❌ I18nManager not available');
  }

  console.log('\n✅ Verification complete!');
  console.log('\n📝 Summary:');
  console.log('- JSON files should be accessible from src/i18n/');
  console.log('- loadKeyChameleonTranslations should use loadTranslationsFromJSON method');
  console.log('- No hardcoded fallback translations should exist');
  console.log('- I18nManager should be configured to load from src/i18n/');
  console.log('- Old getTranslatorFallbackTranslations method should be removed');
}

// Auto-run if in browser console
if (typeof window !== 'undefined') {
  console.log('🚀 Running i18n fix verification...');
  verifyI18nFix();
} else {
  console.log('This script should be run in a browser console');
}
