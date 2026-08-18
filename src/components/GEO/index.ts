/**
 * GEO Components Module
 * 
 * Re-exports all GEO (Generative Engine Optimization) components
 * for easy importing throughout the application.
 */

// Export types from StructuredData
export type {
  FAQItem,
  HowToStep,
  HowToData,
  BreadcrumbItem,
  ArticleData,
  SchemaType
} from './StructuredData.astro';

// Export types from FAQSection
export type { FAQCategory } from './FAQSection.astro';

// Export types from Summary
export type { SummaryPage, SummaryVariant } from './Summary.astro';

// Export types from Glossary
export type { GlossaryCategory, GlossaryTerm } from './Glossary.astro';

// Export types from Breadcrumbs
export type { BreadcrumbItem as BreadcrumbsItem } from './Breadcrumbs.astro';
