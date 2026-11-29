/**
 * Bilingual localization and WCAG 2.2 AA semantic palette types.
 */

import type { CpcbCategoryId, PollutantKey, UsEpaCategoryId } from './aqi';
import type { CommuteMode, CookingFuel, ExposureRiskTier } from './household';
import type { AchRating } from './indoor';

export type Language = 'en' | 'hi';

export interface SemanticTone {
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accentBar: string;
  cardBorder: string;
  barHex: string;
}

export interface PhaseATranslations {
  appTitle: string;
  appSubtitle: string;
  skipToMain: string;
  languageLabel: string;
  disclaimerBanner: string;
  citySelectorHeading: string;
  searchPlaceholder: string;
  searchButton: string;
  searching: string;
  noCitiesFound: string;
  searchError: string;
  quickCitiesLabel: string;
  refreshButton: string;
  loadingAirQuality: string;
  offlineTitle: string;
  offlineDescription: string;
  errorTitle: string;
  errorDescription: string;
  retryButton: string;
  boundaryErrorTitle: string;
  boundaryErrorDescription: string;
  modeledDataNote: string;
  localTimeLabel: string;
  cpcbCardTitle: string;
  cpcbCardSubtitle: string;
  usEpaCardTitle: string;
  usEpaCardSubtitle: string;
  dominantPollutantLabel: string;
  pollutantBreakdownHeading: string;
  subIndexLabel: string;
  unavailable: string;
  explainerToggleTitle: string;
  explainerIntro: string;
  explainerPoints: Array<{ title: string; body: string }>;
  explainerDisclaimer: string;
  rhythmHeading: string;
  rhythmSubheading: string;
  safestWindowTitle: string;
  safestWindowHint: string;
  worstWindowTitle: string;
  worstWindowHint: string;
  avgPm25Label: string;
  cpcbLabel: string;
  usEpaLabel: string;
  chartInstruction: string;
  chartSummaryTitle: string;
  chartBarAriaPrefix: string;
  selectedHourLabel: string;
  dataSourceFooter: string;
  cpcbCategories: Record<CpcbCategoryId, { label: string; guidance: string }>;
  usEpaCategories: Record<UsEpaCategoryId, { label: string; guidance: string }>;
  pollutants: Record<PollutantKey, { short: string; name: string }>;
}

export interface PhaseBTranslations {
  workbenchHeading: string;
  workbenchSubheading: string;
  methodologyButton: string;
  tabs: {
    profileRoutine: string;
    indoorHub: string;
    community: string;
    assistant: string;
  };
  profiler: {
    heading: string;
    savedNote: string;
    resetButton: string;
    adultsLabel: string;
    childrenLabel: string;
    seniorsLabel: string;
    sensitivityLabel: string;
    sensitivityHint: string;
    purifierLabel: string;
    yesLabel: string;
    noLabel: string;
    cookingLabel: string;
    cookingOptions: Record<CookingFuel, string>;
    commuteLabel: string;
    commuteOptions: Record<CommuteMode, string>;
    estimateHeading: string;
    effective24hLabel: string;
    indoorPmLabel: string;
    dailyMassLabel: string;
    cigaretteEqLabel: string;
    whoRatioLabel: string;
    riskTierLabel: string;
    riskTiers: Record<ExposureRiskTier, string>;
    educationalDisclaimer: string;
  };
  routine: {
    heading: string;
    subheading: string;
    oneDayTab: string;
    sevenDayTab: string;
    exportIcsButton: string;
    exportedNotice: string;
  };
  indoor: {
    heading: string;
    tabSizer: string;
    tabHacks: string;
    unitLabel: string;
    unitFt: string;
    unitM: string;
    lengthLabel: string;
    widthLabel: string;
    heightLabel: string;
    deviceLabel: string;
    customCfmLabel: string;
    achResultLabel: string;
    timeTo80Label: string;
    minutesUnit: string;
    roomVolumeLabel: string;
    targetAchHint: string;
    invalidDimensions: string;
    ratings: Record<AchRating, string>;
  };
  community: {
    heading: string;
    subheading: string;
    familiesLabel: string;
    familiesUnit: string;
    tripsLabel: string;
    tripsUnit: string;
    co2SavedLabel: string;
    pm25AvoidedLabel: string;
    tripsAvoidedLabel: string;
    formulaTitle: string;
    alertCardTitle: string;
    copyAlertButton: string;
    copiedAlertButton: string;
    shareAlertButton: string;
  };
  assistant: {
    heading: string;
    subheading: string;
    inputLabel: string;
    inputPlaceholder: string;
    sendButton: string;
    sending: string;
    quickPromptsLabel: string;
    quickPrompts: string[];
    actionItemsTitle: string;
    citationsTitle: string;
    followUpsTitle: string;
    modeGeminiLabel: string;
    modeFallbackLabel: string;
  };
  methodology: {
    title: string;
    subtitle: string;
    closeButton: string;
    formulasHeading: string;
    sourcesHeading: string;
    formulas: Array<{ name: string; equation: string; note: string }>;
  };
}

export type AppTranslations = PhaseATranslations & PhaseBTranslations;
