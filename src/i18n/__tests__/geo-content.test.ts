/**
 * Property-Based Tests for GEO i18n Content
 * 
 * Tests i18n content completeness and fallback functionality
 * for GEO-optimized content (FAQ, Glossary, Summary).
 * 
 * @feature geo-optimization
 */

import { describe, expect } from 'vitest';
import { test, fc } from '@fast-check/vitest';
import { locales, defaultLocale, type Locale } from '../types';
import { useTranslations } from '../utils';

// Import all locale files for direct testing
import en from '../locales/en.json';
import de from '../locales/de.json';
import es from '../locales/es.json';
import fr from '../locales/fr.json';
import zh from '../locales/zh.json';
import ja from '../locales/ja.json';
import ko from '../locales/ko.json';
import pt from '../locales/pt.json';

const allTranslations: Record<Locale, Record<string, unknown>> = {
  en: en as Record<string, unknown>,
  de: de as Record<string, unknown>,
  es: es as Record<string, unknown>,
  fr: fr as Record<string, unknown>,
  zh: zh as Record<string, unknown>,
  ja: ja as Record<string, unknown>,
  ko: ko as Record<string, unknown>,
  pt: pt as Record<string, unknown>,
};

// Helper to get nested value from object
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

// GEO content paths that must exist in all locales
const geoFaqCategories = ['home', 'labyrinth', 'mining'] as const;
const geoSummaryPages = ['home', 'labyrinth', 'mining', 'roadmap'] as const;

describe('GEO i18n Content', () => {
  /**
   * Property 3: i18n Content Completeness
   * 
   * For all 8 supported languages, the GEO contents (FAQ, Glossary, Summary)
   * must be present in the locale files, or the fallback to English must work correctly.
   * 
   * **Validates: Requirements 9.1, 9.2, 9.3, 9.4**
   */
  describe('Property 3: i18n Content Completeness', () => {
    test.prop(
      [fc.constantFrom(...locales)],
      { numRuns: 100 }
    )(
      'FAQ content exists for all categories in all locales or falls back to English',
      (locale) => {
        const translations = allTranslations[locale];
        const englishTranslations = allTranslations[defaultLocale];
        
        for (const category of geoFaqCategories) {
          const faqPath = `geo.faq.${category}`;
          const localeFaq = getNestedValue(translations, faqPath);
          const englishFaq = getNestedValue(englishTranslations, faqPath);
          
          // Either locale has FAQ content or English fallback exists
          const hasFaqContent = Array.isArray(localeFaq) && localeFaq.length > 0;
          const hasEnglishFallback = Array.isArray(englishFaq) && englishFaq.length > 0;
          
          expect(
            hasFaqContent || hasEnglishFallback,
            `FAQ content for category '${category}' missing in locale '${locale}' and no English fallback`
          ).toBe(true);
          
          // If locale has FAQ, verify structure
          if (hasFaqContent) {
            for (const faq of localeFaq as Array<{ question?: string; answer?: string }>) {
              expect(faq.question, `FAQ question missing in ${locale}.${faqPath}`).toBeDefined();
              expect(faq.answer, `FAQ answer missing in ${locale}.${faqPath}`).toBeDefined();
              expect(typeof faq.question).toBe('string');
              expect(typeof faq.answer).toBe('string');
              expect((faq.question as string).length).toBeGreaterThan(0);
              expect((faq.answer as string).length).toBeGreaterThan(0);
            }
          }
        }
      }
    );

    test.prop(
      [fc.constantFrom(...locales)],
      { numRuns: 100 }
    )(
      'Summary content exists for all pages in all locales or falls back to English',
      (locale) => {
        const translations = allTranslations[locale];
        const englishTranslations = allTranslations[defaultLocale];
        
        for (const page of geoSummaryPages) {
          const summaryPath = `geo.summary.${page}`;
          const localeSummary = getNestedValue(translations, summaryPath);
          const englishSummary = getNestedValue(englishTranslations, summaryPath);
          
          // Either locale has summary or English fallback exists
          const hasSummary = typeof localeSummary === 'string' && localeSummary.length > 0;
          const hasEnglishFallback = typeof englishSummary === 'string' && englishSummary.length > 0;
          
          expect(
            hasSummary || hasEnglishFallback,
            `Summary for page '${page}' missing in locale '${locale}' and no English fallback`
          ).toBe(true);
        }
      }
    );

    test.prop(
      [fc.constantFrom(...locales)],
      { numRuns: 100 }
    )(
      'Glossary terms exist in all locales or fall back to English',
      (locale) => {
        const translations = allTranslations[locale];
        const englishTranslations = allTranslations[defaultLocale];
        
        const glossaryPath = 'geo.glossary.terms';
        const localeGlossary = getNestedValue(translations, glossaryPath);
        const englishGlossary = getNestedValue(englishTranslations, glossaryPath);
        
        // Either locale has glossary or English fallback exists
        const hasGlossary = Array.isArray(localeGlossary) && localeGlossary.length > 0;
        const hasEnglishFallback = Array.isArray(englishGlossary) && englishGlossary.length > 0;
        
        expect(
          hasGlossary || hasEnglishFallback,
          `Glossary terms missing in locale '${locale}' and no English fallback`
        ).toBe(true);
        
        // If locale has glossary, verify structure
        if (hasGlossary) {
          for (const term of localeGlossary as Array<{ term?: string; definition?: string }>) {
            expect(term.term, `Glossary term name missing in ${locale}`).toBeDefined();
            expect(term.definition, `Glossary definition missing in ${locale}`).toBeDefined();
            expect(typeof term.term).toBe('string');
            expect(typeof term.definition).toBe('string');
            expect((term.term as string).length).toBeGreaterThan(0);
            expect((term.definition as string).length).toBeGreaterThan(0);
          }
        }
      }
    );

    test.prop(
      [fc.constantFrom(...locales)],
      { numRuns: 100 }
    )(
      'useTranslations fallback works correctly for GEO content',
      (locale) => {
        const t = useTranslations(locale);
        
        // Test FAQ fallback
        for (const category of geoFaqCategories) {
          const faqKey = `geo.faq.${category}`;
          const result = t(faqKey);
          // Should not return the key itself (which indicates missing translation)
          // unless the content is an array (which can't be returned as string)
          // In this case, we verify the raw data exists
          const translations = allTranslations[locale];
          const faqData = getNestedValue(translations, faqKey);
          expect(
            Array.isArray(faqData) || result !== faqKey,
            `FAQ fallback failed for ${locale}.${faqKey}`
          ).toBe(true);
        }
        
        // Test Summary fallback - these should return actual strings
        for (const page of geoSummaryPages) {
          const summaryKey = `geo.summary.${page}`;
          const result = t(summaryKey);
          expect(
            result !== summaryKey,
            `Summary fallback failed for ${locale}.${summaryKey}`
          ).toBe(true);
          expect(result.length).toBeGreaterThan(0);
        }
      }
    );
  });
});


// Mining guide types for HowTo schema
const miningMethods = ['labyrinth', 'minotaurx', 'sha256'] as const;
type MiningMethod = typeof miningMethods[number];

interface MiningGuide {
  title: string;
  description: string;
  steps: string[];
}

/**
 * Helper function to generate HowTo schema from mining guide data
 * This mirrors the logic in StructuredData.astro
 */
function generateHowToSchemaFromGuide(guide: MiningGuide): {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
} {
  return {
    name: guide.title,
    description: guide.description,
    steps: guide.steps.map((step, index) => ({
      name: `Step ${index + 1}`,
      text: step,
    })),
  };
}

/**
 * Helper function to extract mining guide from locale data
 */
function getMiningGuide(translations: Record<string, unknown>, method: MiningMethod): MiningGuide | null {
  const guidePath = `mining.guides.${method}`;
  const guide = getNestedValue(translations, guidePath) as MiningGuide | undefined;
  
  if (!guide || !guide.title || !guide.description || !Array.isArray(guide.steps)) {
    return null;
  }
  
  return guide;
}

describe('HowTo Schema', () => {
  /**
   * Property 10: HowTo Schema Round-Trip
   * 
   * For all mining guides, the steps in the HowTo schema must match
   * the steps in the i18n mining guide data.
   * 
   * **Validates: Requirements 3.3, 3.4**
   */
  describe('Property 10: HowTo Schema Round-Trip', () => {
    test.prop(
      [fc.constantFrom(...locales), fc.constantFrom(...miningMethods)],
      { numRuns: 100 }
    )(
      'HowTo schema steps match i18n mining guide steps',
      (locale, method) => {
        const translations = allTranslations[locale];
        const englishTranslations = allTranslations[defaultLocale];
        
        // Get guide from locale or fallback to English
        let guide = getMiningGuide(translations, method);
        if (!guide) {
          guide = getMiningGuide(englishTranslations, method);
        }
        
        // Guide must exist in at least one locale
        expect(guide, `Mining guide for ${method} not found in ${locale} or English`).not.toBeNull();
        
        if (guide) {
          // Generate HowTo schema
          const howToSchema = generateHowToSchemaFromGuide(guide);
          
          // Verify round-trip: schema steps match original guide steps
          expect(howToSchema.name).toBe(guide.title);
          expect(howToSchema.description).toBe(guide.description);
          expect(howToSchema.steps.length).toBe(guide.steps.length);
          
          // Each step text should match the original
          for (let i = 0; i < guide.steps.length; i++) {
            expect(howToSchema.steps[i].text).toBe(guide.steps[i]);
          }
        }
      }
    );

    test.prop(
      [fc.constantFrom(...locales)],
      { numRuns: 100 }
    )(
      'All mining methods have valid guide data in locale or English fallback',
      (locale) => {
        const translations = allTranslations[locale];
        const englishTranslations = allTranslations[defaultLocale];
        
        for (const method of miningMethods) {
          let guide = getMiningGuide(translations, method);
          if (!guide) {
            guide = getMiningGuide(englishTranslations, method);
          }
          
          expect(guide, `Mining guide for ${method} not found`).not.toBeNull();
          
          if (guide) {
            // Verify guide has required fields
            expect(guide.title.length).toBeGreaterThan(0);
            expect(guide.description.length).toBeGreaterThan(0);
            expect(guide.steps.length).toBeGreaterThan(0);
            
            // Verify all steps are non-empty strings
            for (const step of guide.steps) {
              expect(typeof step).toBe('string');
              expect(step.length).toBeGreaterThan(0);
            }
          }
        }
      }
    );

    test.prop(
      [fc.constantFrom(...locales), fc.constantFrom(...miningMethods)],
      { numRuns: 100 }
    )(
      'HowTo schema preserves step order from i18n data',
      (locale, method) => {
        const translations = allTranslations[locale];
        const englishTranslations = allTranslations[defaultLocale];
        
        let guide = getMiningGuide(translations, method);
        if (!guide) {
          guide = getMiningGuide(englishTranslations, method);
        }
        
        if (guide) {
          const howToSchema = generateHowToSchemaFromGuide(guide);
          
          // Verify step positions are sequential
          for (let i = 0; i < howToSchema.steps.length; i++) {
            expect(howToSchema.steps[i].name).toBe(`Step ${i + 1}`);
          }
          
          // Verify step content matches in order
          const originalSteps = guide.steps;
          const schemaSteps = howToSchema.steps.map(s => s.text);
          
          expect(schemaSteps).toEqual(originalSteps);
        }
      }
    );
  });
});
