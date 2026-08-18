/**
 * i18n Utility Functions for Cascoin Website
 * 
 * This file contains helper functions for internationalization:
 * - Locale extraction from URLs
 * - Translation loading and retrieval
 * - Path localization
 * - String interpolation
 */

import { type Locale, locales, defaultLocale } from './types';

// Import all translation files statically for synchronous access
import en from './locales/en.json';
import de from './locales/de.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import zh from './locales/zh.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';
import pt from './locales/pt.json';

/**
 * All translations loaded statically
 */
const allTranslations: Record<Locale, Record<string, unknown>> = {
  en: en as Record<string, unknown>,
  de: de as Record<string, unknown>,
  es: es as Record<string, unknown>,
  fr: fr as Record<string, unknown>,
  zh: zh as Record<string, unknown>,
  ja: ja as Record<string, unknown>,
  ko: ko as Record<string, unknown>,
  pt: pt as Record<string, unknown>
};

/**
 * Extracts the locale from a URL path
 * 
 * @param url - The URL object to extract locale from
 * @returns The detected locale or the default locale if not found
 * 
 * @example
 * getLocaleFromUrl(new URL('https://example.com/de/mining')) // returns 'de'
 * getLocaleFromUrl(new URL('https://example.com/mining')) // returns 'en'
 */
export function getLocaleFromUrl(url: URL): Locale {
  const pathname = url.pathname;
  const segments = pathname.split('/').filter(Boolean);
  
  if (segments.length === 0) {
    return defaultLocale;
  }
  
  const firstSegment = segments[0];
  
  if (locales.includes(firstSegment as Locale)) {
    return firstSegment as Locale;
  }
  
  return defaultLocale;
}

/**
 * Synchronously loads translations (for use in Astro components)
 * Uses statically imported translation files
 * 
 * @param locale - The locale to get translations for
 * @returns The translation object
 */
function getTranslationsSync(locale: Locale): Record<string, unknown> {
  return allTranslations[locale] || allTranslations[defaultLocale];
}

/**
 * Gets a nested value from an object using dot notation
 * 
 * @param obj - The object to traverse
 * @param path - The dot-notation path (e.g., 'nav.home')
 * @returns The value at the path or undefined
 */
function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  const keys = path.split('.');
  let current: unknown = obj;
  
  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  
  return current;
}


/**
 * Interpolates placeholders in a string with provided values
 * Placeholders use the format {key}
 * 
 * @param text - The text containing placeholders
 * @param values - Object with key-value pairs for replacement
 * @returns The interpolated string
 * 
 * @example
 * interpolate('Hello, {name}!', { name: 'World' }) // returns 'Hello, World!'
 * interpolate('© {year} Cascoin', { year: '2024' }) // returns '© 2024 Cascoin'
 */
export function interpolate(text: string, values: Record<string, string>): string {
  if (!text || typeof text !== 'string') {
    return text;
  }
  
  return text.replaceAll(/\{(\w+)\}/g, (match, key) => {
    return Object.hasOwn(values, key) ? values[key] : match;
  });
}

/**
 * Creates a translation function for a specific locale
 * The returned function retrieves translations by key with fallback support
 * 
 * @param locale - The locale to create translations for
 * @returns A function that takes a key and returns the translated string
 * 
 * @example
 * const t = useTranslations('de');
 * t('nav.home') // returns 'Home'
 * t('nav.nonexistent') // returns 'nav.nonexistent' (key as fallback)
 */
export function useTranslations(locale: Locale): (key: string, values?: Record<string, string>) => string {
  // Load translations synchronously from static imports
  const translations = getTranslationsSync(locale);
  const fallbackTranslations = locale !== defaultLocale ? getTranslationsSync(defaultLocale) : {};
  
  return (key: string, values?: Record<string, string>): string => {
    // Try to get from current locale
    let value = getNestedValue(translations, key);
    
    // Fallback to English if not found
    if (value === undefined && locale !== defaultLocale) {
      value = getNestedValue(fallbackTranslations, key);
    }
    
    // If still not found, return the key itself
    if (value === undefined || typeof value !== 'string') {
      return key;
    }
    
    // Apply interpolation if values provided
    if (values) {
      return interpolate(value, values);
    }
    
    return value;
  };
}

/**
 * Generates a localized path for a given path and locale
 * Handles the default locale (no prefix) and other locales (with prefix)
 * 
 * @param path - The path to localize (e.g., '/mining', '/roadmap')
 * @param locale - The target locale
 * @returns The localized path
 * 
 * @example
 * getLocalizedPath('/mining', 'en') // returns '/mining'
 * getLocalizedPath('/mining', 'de') // returns '/de/mining'
 * getLocalizedPath('/', 'es') // returns '/es'
 */
export function getLocalizedPath(path: string, locale: Locale): string {
  // Normalize the path
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  
  // Remove any existing locale prefix
  const pathWithoutLocale = removeLocaleFromPath(normalizedPath);
  
  // For default locale, don't add prefix
  if (locale === defaultLocale) {
    return pathWithoutLocale || '/';
  }
  
  // For other locales, add the prefix
  if (pathWithoutLocale === '/') {
    return `/${locale}`;
  }
  
  return `/${locale}${pathWithoutLocale}`;
}

/**
 * Removes the locale prefix from a path if present
 * 
 * @param path - The path that may contain a locale prefix
 * @returns The path without the locale prefix
 * 
 * @example
 * removeLocaleFromPath('/de/mining') // returns '/mining'
 * removeLocaleFromPath('/mining') // returns '/mining'
 */
export function removeLocaleFromPath(path: string): string {
  const segments = path.split('/').filter(Boolean);
  
  if (segments.length === 0) {
    return '/';
  }
  
  // Check if first segment is a locale
  if (locales.includes(segments[0] as Locale)) {
    const remainingPath = segments.slice(1).join('/');
    return remainingPath ? `/${remainingPath}` : '/';
  }
  
  return path;
}

/**
 * Gets the path without locale for generating alternate language URLs
 * 
 * @param url - The current URL
 * @returns The path without locale prefix
 */
export function getPathWithoutLocale(url: URL): string {
  return removeLocaleFromPath(url.pathname);
}

/**
 * Checks if a locale is valid/supported
 * 
 * @param locale - The locale string to check
 * @returns True if the locale is supported
 */
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

/**
 * Gets all alternate URLs for a page (for hreflang tags)
 * 
 * @param currentPath - The current page path (without locale)
 * @param baseUrl - The base URL of the site
 * @returns Array of objects with locale and URL
 */
export function getAlternateUrls(currentPath: string, baseUrl: string): Array<{ locale: Locale; url: string }> {
  return locales.map(locale => ({
    locale,
    url: `${baseUrl}${getLocalizedPath(currentPath, locale)}`
  }));
}
