/**
 * i18n Type Definitions for Cascoin Website
 * 
 * This file contains all TypeScript types for the internationalization system.
 */

/**
 * Supported locale codes following ISO 639-1
 */
export type Locale = 'en' | 'de' | 'es' | 'fr' | 'zh' | 'ja' | 'ko' | 'pt';

/**
 * Array of all supported locales for iteration
 */
export const locales: Locale[] = ['en', 'de', 'es', 'fr', 'zh', 'ja', 'ko', 'pt'];

/**
 * The default locale used when no locale is specified
 */
export const defaultLocale: Locale = 'en';

/**
 * Metadata for each supported language
 */
export interface LocaleInfo {
  /** Display name of the language in its native form */
  name: string;
  /** Flag emoji for visual representation */
  flag: string;
  /** Text direction: 'ltr' for left-to-right, 'rtl' for right-to-left */
  dir: 'ltr' | 'rtl';
}

/**
 * Configuration mapping for all supported locales
 */
export const localeConfig: Record<Locale, LocaleInfo> = {
  en: { name: 'English', flag: '🇬🇧', dir: 'ltr' },
  de: { name: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  es: { name: 'Español', flag: '🇪🇸', dir: 'ltr' },
  fr: { name: 'Français', flag: '🇫🇷', dir: 'ltr' },
  zh: { name: '中文', flag: '🇨🇳', dir: 'ltr' },
  ja: { name: '日本語', flag: '🇯🇵', dir: 'ltr' },
  ko: { name: '한국어', flag: '🇰🇷', dir: 'ltr' },
  pt: { name: 'Português', flag: '🇧🇷', dir: 'ltr' }
};

/**
 * Navigation translation keys
 */
export interface NavTranslations {
  home: string;
  mining: string;
  roadmap: string;
  labyrinth: string;
  impressum: string;
  datenschutz: string;
}

/**
 * Meta/SEO translation keys
 */
export interface MetaTranslations {
  title: string;
  description: string;
}

/**
 * Hero section translation keys
 */
export interface HeroTranslations {
  title: string;
  subtitle: string;
  cta: string;
  learnMore: string;
}

/**
 * Mining section translation keys
 */
export interface MiningTranslations {
  title: string;
  subtitle: string;
  sha256: {
    title: string;
    description: string;
  };
  minotaurx: {
    title: string;
    description: string;
  };
  labyrinth: {
    title: string;
    description: string;
    badge: string;
  };
}

/**
 * Roadmap section translation keys
 */
export interface RoadmapTranslations {
  title: string;
  subtitle: string;
  completed: string;
  inProgress: string;
  planned: string;
}

/**
 * Footer translation keys
 */
export interface FooterTranslations {
  copyright: string;
  disclaimer: string;
  links: {
    impressum: string;
    datenschutz: string;
  };
}

/**
 * Cookie banner translation keys
 */
export interface CookieTranslations {
  title: string;
  description: string;
  acceptAll: string;
  acceptNecessary: string;
  settings: string;
}

/**
 * Complete translation keys structure
 * This interface defines all translatable content in the application
 */
export interface TranslationKeys {
  meta: MetaTranslations;
  nav: NavTranslations;
  hero: HeroTranslations;
  mining: MiningTranslations;
  roadmap: RoadmapTranslations;
  footer: FooterTranslations;
  cookie: CookieTranslations;
  [key: string]: unknown;
}
