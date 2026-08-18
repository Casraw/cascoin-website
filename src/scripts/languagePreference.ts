/**
 * Language Preference Handler
 * 
 * This module handles language preference persistence using localStorage
 * and browser language detection.
 * 
 * Requirements: 7.1, 7.2, 7.3
 */

import { type Locale, locales, defaultLocale } from '../i18n/types';

/**
 * localStorage key for storing language preference
 */
const STORAGE_KEY = 'cascoin-language';

/**
 * Saves the user's language preference to localStorage
 * 
 * @param locale - The locale to save as preference
 * 
 * @example
 * saveLanguagePreference('de'); // Saves German as preferred language
 * 
 * Requirements: 7.1
 */
export function saveLanguagePreference(locale: Locale): void {
  try {
    if (globalThis.window !== undefined && globalThis.localStorage) {
      localStorage.setItem(STORAGE_KEY, locale);
    }
  } catch {
    // localStorage not available (e.g., private browsing mode)
    // Silently fail - preference won't be persisted
  }
}

/**
 * Retrieves the user's saved language preference from localStorage
 * 
 * @returns The saved locale or null if not found/invalid
 * 
 * @example
 * const pref = getLanguagePreference(); // Returns 'de' or null
 * 
 * Requirements: 7.2
 */
export function getLanguagePreference(): Locale | null {
  try {
    if (globalThis.window !== undefined && globalThis.localStorage) {
      const stored = localStorage.getItem(STORAGE_KEY);
      
      // Validate that the stored value is a valid locale
      if (stored && locales.includes(stored as Locale)) {
        return stored as Locale;
      }
    }
  } catch {
    // localStorage not available
  }
  
  return null;
}

/**
 * Detects the user's preferred language from browser settings
 * Uses the Accept-Language header equivalent (navigator.languages)
 * 
 * @returns The detected locale that matches a supported language, or the default locale
 * 
 * @example
 * // If browser is set to German
 * detectBrowserLanguage(); // Returns 'de'
 * 
 * // If browser is set to unsupported language
 * detectBrowserLanguage(); // Returns 'en' (default)
 * 
 * Requirements: 7.3
 */
export function detectBrowserLanguage(): Locale {
  try {
    if (globalThis.window !== undefined && navigator.languages) {
      // Check each browser language preference in order
      for (const browserLang of navigator.languages) {
        // Extract the primary language code (e.g., 'de-DE' -> 'de')
        const primaryLang = browserLang.split('-')[0].toLowerCase();
        
        if (locales.includes(primaryLang as Locale)) {
          return primaryLang as Locale;
        }
      }
    } else if (globalThis.window !== undefined && navigator.language) {
      // Fallback to single language property
      const primaryLang = navigator.language.split('-')[0].toLowerCase();
      
      if (locales.includes(primaryLang as Locale)) {
        return primaryLang as Locale;
      }
    }
  } catch {
    // Navigator not available (SSR context)
  }
  
  return defaultLocale;
}

/**
 * Clears the saved language preference from localStorage
 * Useful for testing or allowing users to reset their preference
 */
export function clearLanguagePreference(): void {
  try {
    if (globalThis.window !== undefined && globalThis.localStorage) {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // localStorage not available
  }
}

/**
 * Gets the recommended locale based on priority:
 * 1. URL locale (highest priority - handled by caller)
 * 2. Saved preference in localStorage
 * 3. Browser language detection
 * 4. Default locale (fallback)
 * 
 * Note: URL locale should be checked by the caller before using this function,
 * as per Requirement 7.4 (URL takes precedence over stored preference)
 * 
 * @returns The recommended locale based on user preferences
 * 
 * Requirements: 7.2, 7.3, 7.4
 */
export function getRecommendedLocale(): Locale {
  // First check saved preference
  const savedPreference = getLanguagePreference();
  if (savedPreference) {
    return savedPreference;
  }
  
  // Then check browser language
  return detectBrowserLanguage();
}
