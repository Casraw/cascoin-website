/**
 * i18n Module Entry Point
 * 
 * Re-exports all types and utilities for easy importing
 */

// Types
export type { Locale, LocaleInfo, TranslationKeys } from './types';
export { locales, defaultLocale, localeConfig } from './types';

// Utilities
export {
  getLocaleFromUrl,
  useTranslations,
  getLocalizedPath,
  interpolate,
  removeLocaleFromPath,
  getPathWithoutLocale,
  isValidLocale,
  getAlternateUrls
} from './utils';
