/**
 * Pure household risk profiler and indicative daily PM2.5 inhalation estimator.
 * Educational model referencing Berkeley Earth (~22 µg/m³ ≈ 1 cigarette/day)
 * and WHO Air Quality Guideline sensitivity considerations — NOT medical advice.
 */

export type CookingFuel = 'lpg_induction' | 'biomass';
export type CommuteMode =
  | 'car'
  | 'two_wheeler'
  | 'public_transit'
  | 'walk_cycle'
  | 'wfh';

export interface HouseholdProfile {
  adults: number;
  childrenUnder12: number;
  seniors60Plus: number;
  asthmaOrRespiratorySensitivity: boolean;
  hasAirPurifier: boolean;
  cookingFuel: CookingFuel;
  commuteMode: CommuteMode;
}

export type ExposureRiskTier = 'low' | 'moderate' | 'elevated' | 'high';

export interface HouseholdExposureEstimate {
  totalMembers: number;
  indoorPm25: number;
  effective24hPm25: number;
  estimatedDailyMicrograms: number;
  berkeleyEarthCigaretteEq: number;
  whoGuidelineRatio: number;
  sensitivityMultiplier: number;
  riskTier: ExposureRiskTier;
}

export const DEFAULT_HOUSEHOLD_PROFILE: HouseholdProfile = {
  adults: 2,
  childrenUnder12: 1,
  seniors60Plus: 1,
  asthmaOrRespiratorySensitivity: false,
  hasAirPurifier: false,
  cookingFuel: 'lpg_induction',
  commuteMode: 'public_transit',
};

export const HOUSEHOLD_STORAGE_KEY = 'vayupath_household_profile_v1';

/**
 * WHO 2021 24-hour PM2.5 AQG reference value (15 µg/m³).
 */
export const WHO_24H_PM25_GUIDELINE = 15;

/**
 * Berkeley Earth educational equivalence: ~22 µg/m³ 24-hour PM2.5 ≈ 1 cigarette/day.
 */
export const BERKELEY_EARTH_PM25_PER_CIGARETTE = 22;

const COMMUTE_EXPOSURE_PARAMS: Record<
  CommuteMode,
  {
    indoorHours: number;
    commuteHours: number;
    commutePmFactor: number;
    ambientHours: number;
    dailyVentilationM3: number;
  }
> = {
  wfh: {
    indoorHours: 23,
    commuteHours: 0,
    commutePmFactor: 1,
    ambientHours: 1,
    dailyVentilationM3: 10.5,
  },
  car: {
    indoorHours: 21.5,
    commuteHours: 1.5,
    commutePmFactor: 0.85,
    ambientHours: 1,
    dailyVentilationM3: 11.0,
  },
  public_transit: {
    indoorHours: 21,
    commuteHours: 1.5,
    commutePmFactor: 1.15,
    ambientHours: 1.5,
    dailyVentilationM3: 11.5,
  },
  two_wheeler: {
    indoorHours: 21,
    commuteHours: 2,
    commutePmFactor: 1.45,
    ambientHours: 1,
    dailyVentilationM3: 12.0,
  },
  walk_cycle: {
    indoorHours: 20.5,
    commuteHours: 2,
    commutePmFactor: 1.35,
    ambientHours: 1.5,
    dailyVentilationM3: 13.8,
  },
};

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function sanitizeHouseholdProfile(
  raw: Partial<HouseholdProfile> | null | undefined,
): HouseholdProfile {
  if (!raw) return { ...DEFAULT_HOUSEHOLD_PROFILE };
  const validFuels: CookingFuel[] = ['lpg_induction', 'biomass'];
  const validCommutes: CommuteMode[] = [
    'car',
    'two_wheeler',
    'public_transit',
    'walk_cycle',
    'wfh',
  ];

  return {
    adults: clampInt(raw.adults ?? DEFAULT_HOUSEHOLD_PROFILE.adults, 0, 12),
    childrenUnder12: clampInt(
      raw.childrenUnder12 ?? DEFAULT_HOUSEHOLD_PROFILE.childrenUnder12,
      0,
      10,
    ),
    seniors60Plus: clampInt(
      raw.seniors60Plus ?? DEFAULT_HOUSEHOLD_PROFILE.seniors60Plus,
      0,
      10,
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
 * Pure deterministic educational calculation (no medical claims).
 */
export function estimateDailyPm25Inhalation(
  profile: HouseholdProfile,
  outdoorPm25: number,
): HouseholdExposureEstimate {
  const safeOutdoor =
    Number.isFinite(outdoorPm25) && outdoorPm25 > 0 ? outdoorPm25 : 0;

  // Typical urban indoor infiltration factor (0.72 unpurified, 0.38 with HEPA purifier)
  const infiltrationFactor = profile.hasAirPurifier ? 0.38 : 0.72;
  // Cooking PM2.5 indoor residual addition (biomass elevated vs LPG/induction)
  const rawCookingIncrement = profile.cookingFuel === 'biomass' ? 45 : 6;
  const cookingIncrement = profile.hasAirPurifier
    ? rawCookingIncrement * 0.55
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
  if (profile.childrenUnder12 > 0) sensitivityMultiplier += 0.15;
  if (profile.seniors60Plus > 0) sensitivityMultiplier += 0.15;
  if (profile.asthmaOrRespiratorySensitivity) sensitivityMultiplier += 0.25;
  sensitivityMultiplier = Number(sensitivityMultiplier.toFixed(2));

  // Daily inhaled PM2.5 mass (µg/day = effective µg/m³ * m³/day)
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
  if (weightedExposure >= 90) riskTier = 'high';
  else if (weightedExposure >= 50) riskTier = 'elevated';
  else if (weightedExposure >= 25) riskTier = 'moderate';

  const totalMembers =
    profile.adults + profile.childrenUnder12 + profile.seniors60Plus;

  return {
    totalMembers,
    indoorPm25,
    effective24hPm25,
    estimatedDailyMicrograms,
    berkeleyEarthCigaretteEq,
    whoGuidelineRatio,
    sensitivityMultiplier,
    riskTier,
  };
}
