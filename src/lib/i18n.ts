/**
 * Unified bilingual translation registry, WCAG 2.2 AA semantic palettes,
 * and localized formatting helpers so UI components avoid inline ternary clutter.
 */

import { EN_TRANSLATIONS } from '@/constants/locales/en';
import { HI_TRANSLATIONS } from '@/constants/locales/hi';
import type { AirRhythmAnalysis, CpcbCategoryId, UsEpaCategoryId } from '@/types/aqi';
import type {
  AppTranslations,
  Language,
  SemanticTone,
} from '@/types/i18n';

export type { AppTranslations, Language, SemanticTone } from '@/types/i18n';

export const TRANSLATIONS: Record<Language, AppTranslations> = {
  en: EN_TRANSLATIONS,
  hi: HI_TRANSLATIONS,
};

/**
 * Selects the localized variant (`en` or `hi`) for bilingual data records.
 *
 * @param en - English string.
 * @param hi - Hindi string.
 * @param language - Active UI language.
 * @returns The string matching `language`.
 */
export function pickLocalized(en: string, hi: string, language: Language): string {
  return language === 'hi' ? hi : en;
}

/**
 * Returns the localized CPCB category label for any category identifier.
 *
 * @param category - CPCB category ID.
 * @param language - Target language (`en` or `hi`).
 * @returns Localized label string.
 */
export function getCpcbCategoryLabel(
  category: CpcbCategoryId,
  language: Language,
): string {
  return TRANSLATIONS[language].cpcbCategories[category].label;
}

/**
 * Formats the accessible 24-hour rhythm summary paragraph in English or Hindi.
 *
 * @param analysis - Computed 24-hour rhythm metrics.
 * @param safestRangeText - Formatted safest 2-hour window range.
 * @param worstRangeText - Formatted peak-smog 2-hour window range.
 * @param language - Active UI language.
 * @returns Human-readable summary sentence.
 */
export function format24hSummaryText(
  analysis: AirRhythmAnalysis,
  safestRangeText: string,
  worstRangeText: string,
  language: Language,
): string {
  if (language === 'hi') {
    return `अगले 24 घंटों में PM2.5 का स्तर ${analysis.minPm25} से ${analysis.maxPm25} µg/m³ (औसत ${analysis.averagePm25} µg/m³) के बीच रहेगा। सबसे साफ़ 2-घंटे का वेंटिलेशन समय ${safestRangeText} (औसत ${analysis.safestWindow.averagePm25} µg/m³) और सबसे भारी स्मॉग समय ${worstRangeText} (औसत ${analysis.worstWindow.averagePm25} µg/m³) अनुमानित है।`;
  }
  return `Over the next 24 hours, PM2.5 ranges from ${analysis.minPm25} to ${analysis.maxPm25} µg/m³ (24h average ${analysis.averagePm25} µg/m³). Cleanest 2-hour ventilation window is ${safestRangeText} (avg ${analysis.safestWindow.averagePm25} µg/m³); peak smog window is ${worstRangeText} (avg ${analysis.worstWindow.averagePm25} µg/m³).`;
}

/**
 * Returns WCAG 2.2 AA high-contrast Tailwind/hex color tokens for India CPCB categories.
 *
 * @param category - CPCB AQI band identifier.
 * @returns Semantic badge, bar, and border tokens (>= 4.5:1 text contrast).
 */
export function getCpcbTone(category: CpcbCategoryId): SemanticTone {
  switch (category) {
    case 'good':
      return {
        badgeBg: 'bg-emerald-50',
        badgeText: 'text-emerald-900',
        badgeBorder: 'border-emerald-300',
        accentBar: 'bg-emerald-700',
        cardBorder: 'border-emerald-200',
        barHex: '#047857',
      };
    case 'satisfactory':
      return {
        badgeBg: 'bg-teal-50',
        badgeText: 'text-teal-900',
        badgeBorder: 'border-teal-300',
        accentBar: 'bg-teal-700',
        cardBorder: 'border-teal-200',
        barHex: '#0f766e',
      };
    case 'moderate':
      return {
        badgeBg: 'bg-amber-50',
        badgeText: 'text-amber-950',
        badgeBorder: 'border-amber-400',
        accentBar: 'bg-amber-700',
        cardBorder: 'border-amber-300',
        barHex: '#b45309',
      };
    case 'poor':
      return {
        badgeBg: 'bg-orange-50',
        badgeText: 'text-orange-950',
        badgeBorder: 'border-orange-400',
        accentBar: 'bg-orange-700',
        cardBorder: 'border-orange-300',
        barHex: '#c2410c',
      };
    case 'very_poor':
      return {
        badgeBg: 'bg-red-50',
        badgeText: 'text-red-950',
        badgeBorder: 'border-red-400',
        accentBar: 'bg-red-700',
        cardBorder: 'border-red-300',
        barHex: '#b91c1c',
      };
    case 'severe':
      return {
        badgeBg: 'bg-fuchsia-50',
        badgeText: 'text-fuchsia-950',
        badgeBorder: 'border-fuchsia-400',
        accentBar: 'bg-fuchsia-900',
        cardBorder: 'border-fuchsia-300',
        barHex: '#701a75',
      };
  }
}

/**
 * Returns WCAG 2.2 AA high-contrast Tailwind/hex color tokens for US EPA categories.
 *
 * @param category - US EPA AQI band identifier.
 * @returns Semantic badge, bar, and border tokens.
 */
export function getUsEpaTone(category: UsEpaCategoryId): SemanticTone {
  switch (category) {
    case 'good':
      return getCpcbTone('good');
    case 'moderate':
      return getCpcbTone('moderate');
    case 'usg':
      return getCpcbTone('poor');
    case 'unhealthy':
      return getCpcbTone('very_poor');
    case 'very_unhealthy':
      return {
        badgeBg: 'bg-purple-50',
        badgeText: 'text-purple-950',
        badgeBorder: 'border-purple-400',
        accentBar: 'bg-purple-800',
        cardBorder: 'border-purple-300',
        barHex: '#6b21a8',
      };
    case 'hazardous':
      return getCpcbTone('severe');
  }
}
