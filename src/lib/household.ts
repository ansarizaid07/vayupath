/**
 * Pure household risk profiler and indicative daily PM2.5 inhalation estimator.
 * Educational model referencing Berkeley Earth (~22 µg/m³ ≈ 1 cigarette/day)
 * and WHO 2021 Air Quality Guideline benchmarks — NOT medical advice.
 */

import {
  BERKELEY_EARTH_PM25_PER_CIGARETTE,
  COMMUTE_EXPOSURE_PARAMS,
  COOKING_PM25_INCREMENTS,
  DEFAULT_HOUSEHOLD_PROFILE,
  HOUSEHOLD_LIMITS,
  INDOOR_INFILTRATION_FACTORS,
  RISK_TIER_THRESHOLDS,
  SENSITIVITY_WEIGHTS,
  WHO_24H_PM25_GUIDELINE,
} from '@/constants/household';
import type {
  CommuteMode,
  CookingFuel,
  ExposureRiskTier,
  HouseholdExposureEstimate,
  HouseholdProfile,
} from '@/types/household';

export {
  BERKELEY_EARTH_PM25_PER_CIGARETTE,
  DEFAULT_HOUSEHOLD_PROFILE,
  HOUSEHOLD_STORAGE_KEY,
  WHO_24H_PM25_GUIDELINE,
} from '@/constants/household';
export type {
  CommuteMode,
  CookingFuel,
  ExposureRiskTier,
  HouseholdExposureEstimate,
  HouseholdProfile,
} from '@/types/household';

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

/**
 * Sanitizes and bounds a partial household profile read from storage or API payloads.
 *
 * @param raw - Partial or untrusted household profile fields.
 * @returns Validated, bounded HouseholdProfile with safe defaults.
 */
export function sanitizeHouseholdProfile(
  raw: Partial<HouseholdProfile> | null | undefined,
): HouseholdProfile {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_HOUSEHOLD_PROFILE };
  }
  const validFuels: CookingFuel[] = ['lpg_induction', 'biomass'];
  const validCommutes: CommuteMode[] = [
    'car',
    'two_wheeler',
    'public_transit',
    'walk_cycle',
    'wfh',
  ];

  return {
    adults: clampInt(
      raw.adults ?? DEFAULT_HOUSEHOLD_PROFILE.adults,
      0,
      HOUSEHOLD_LIMITS.maxAdults,
    ),
    childrenUnder12: clampInt(
      raw.childrenUnder12 ?? DEFAULT_HOUSEHOLD_PROFILE.childrenUnder12,
      0,
      HOUSEHOLD_LIMITS.maxChildren,
    ),
    seniors60Plus: clampInt(
      raw.seniors60Plus ?? DEFAULT_HOUSEHOLD_PROFILE.seniors60Plus,
      0,
      HOUSEHOLD_LIMITS.maxSeniors,
    ),
    asthmaOrRespiratorySensitivity: Boolean(
      raw.asthmaOrRespiratorySensitivity,
    ),
    hasAirPurifier: Boolean(raw.hasAirPurifier),
    cookingFuel: validFuels.includes(raw.cookingFuel as CookingFuel)
      ? (raw.cookingFuel as CookingFuel)
      : DEFAULT_HOUSEHOLD_PROFILE.cookingFuel,
    commuteMode: validCommutes.includes(raw.commuteMode as CommuteMode)
      ? (raw.commuteMode as CommuteMode)
      : DEFAULT_HOUSEHOLD_PROFILE.commuteMode,
  };
}

/**
 * Estimates indicative 24-hour PM2.5 inhalation per adult-equivalent profile.
 * Formula: indoor = outdoor * infiltration + cookingIncrement;
 * effective24h = (indoor * indoorH + commute * commuteH + outdoor * ambientH) / 24.
 *
 * @param profile - Sanitized household profile.
 * @param outdoorPm25 - Current outdoor ambient PM2.5 (µg/m³).
 * @returns Educational exposure metrics, WHO ratio, and Berkeley Earth equivalence.
 */
export function estimateDailyPm25Inhalation(
  profile: HouseholdProfile,
  outdoorPm25: number,
): HouseholdExposureEstimate {
  const safeOutdoor =
    Number.isFinite(outdoorPm25) && outdoorPm25 > 0 ? outdoorPm25 : 0;

  const infiltrationFactor = profile.hasAirPurifier
    ? INDOOR_INFILTRATION_FACTORS.withPurifier
    : INDOOR_INFILTRATION_FACTORS.withoutPurifier;
  const rawCookingIncrement = COOKING_PM25_INCREMENTS[profile.cookingFuel];
  const cookingIncrement = profile.hasAirPurifier
    ? rawCookingIncrement * INDOOR_INFILTRATION_FACTORS.purifierCookingMitigation
    : rawCookingIncrement;

  const indoorPm25 = Number(
    (safeOutdoor * infiltrationFactor + cookingIncrement).toFixed(1),
  );

  const params = COMMUTE_EXPOSURE_PARAMS[profile.commuteMode];
  const commutePm = safeOutdoor * params.commutePmFactor;
  const effective24hPm25 = Number(
    (
      (indoorPm25 * params.indoorHours +
        commutePm * params.commuteHours +
        safeOutdoor * params.ambientHours) /
      24
    ).toFixed(1),
  );

  let sensitivityMultiplier = 1.0;
  if (profile.childrenUnder12 > 0) {
    sensitivityMultiplier += SENSITIVITY_WEIGHTS.children;
  }
  if (profile.seniors60Plus > 0) {
    sensitivityMultiplier += SENSITIVITY_WEIGHTS.seniors;
  }
  if (profile.asthmaOrRespiratorySensitivity) {
    sensitivityMultiplier += SENSITIVITY_WEIGHTS.respiratory;
  }
  sensitivityMultiplier = Number(sensitivityMultiplier.toFixed(2));

  const estimatedDailyMicrograms = Math.round(
    effective24hPm25 * params.dailyVentilationM3,
  );
  const berkeleyEarthCigaretteEq = Number(
    (effective24hPm25 / BERKELEY_EARTH_PM25_PER_CIGARETTE).toFixed(1),
  );
  const whoGuidelineRatio = Number(
    (effective24hPm25 / WHO_24H_PM25_GUIDELINE).toFixed(1),
  );

  const weightedExposure = effective24hPm25 * sensitivityMultiplier;
  let riskTier: ExposureRiskTier = 'low';
  if (weightedExposure >= RISK_TIER_THRESHOLDS.high) riskTier = 'high';
  else if (weightedExposure >= RISK_TIER_THRESHOLDS.elevated)
    riskTier = 'elevated';
  else if (weightedExposure >= RISK_TIER_THRESHOLDS.moderate)
    riskTier = 'moderate';

  return {
    totalMembers:
      profile.adults + profile.childrenUnder12 + profile.seniors60Plus,
    indoorPm25,
    effective24hPm25,
    estimatedDailyMicrograms,
    berkeleyEarthCigaretteEq,
    whoGuidelineRatio,
    sensitivityMultiplier,
    riskTier,
  };
}
