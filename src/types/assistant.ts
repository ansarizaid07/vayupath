/**
 * Grounded GenAI assistant, knowledge base, methodology, and request validation types.
 */

import type { HouseholdProfile } from './household';
import type { Language } from './i18n';

export type KnowledgeTopic =
  | 'cpcb_bands'
  | 'mask_fit'
  | 'ventilation_timing'
  | 'kids_seniors'
  | 'low_emission_swaps'
  | 'indoor_diy';

export interface KnowledgeEntry {
  id: KnowledgeTopic;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  factsEn: string[];
  factsHi: string[];
  sourceLabel: string;
}

export interface MethodologySource {
  id: string;
  organization: string;
  titleEn: string;
  titleHi: string;
  formulaSummaryEn: string;
  formulaSummaryHi: string;
  url: string;
}

export interface AssistantRequestContext {
  question: string;
  language: Language;
  cityName: string;
  cpcbAqi: number;
  usEpaAqi: number;
  pm25: number;
  safestWindowRange: string;
  worstWindowRange: string;
  profile: HouseholdProfile;
}

export interface AssistantStructuredResponse {
  answer: string;
  actionItems: string[];
  citations: string[];
  disclaimer: string;
  suggestedQuestions: string[];
  mode: 'gemini' | 'fallback';
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; details?: string[] };
