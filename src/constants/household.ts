/**
 * Household exposure model reference constants and localStorage identifiers.
 */

import type {
  CommuteExposureParams,
  CommuteMode,
  HouseholdProfile,
} from '@/types/household';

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
export const HOUSEHOLD_UPDATED_EVENT = 'vayupath-profile-updated';

export const HOUSEHOLD_LIMITS = {
  maxAdults: 12,
  maxChildren: 10,
  maxSeniors: 10,
} as const;

/** WHO 2021 24-hour PM2.5 Air Quality Guideline (µg/m³). */
export const WHO_24H_PM25_GUIDELINE = 15;

/** Berkeley Earth educational equivalence: ~22 µg/m³ 24h PM2.5 ≈ 1 cigarette/day. */
export const BERKELEY_EARTH_PM25_PER_CIGARETTE = 22;

export const INDOOR_INFILTRATION_FACTORS = {
  withPurifier: 0.38,
  withoutPurifier: 0.72,
  purifierCookingMitigation: 0.55,
} as const;

export const COOKING_PM25_INCREMENTS = {
  lpg_induction: 6,
  biomass: 45,
} as const;

export const SENSITIVITY_WEIGHTS = {
  children: 0.15,
  seniors: 0.15,
  respiratory: 0.25,
} as const;

export const RISK_TIER_THRESHOLDS = {
  moderate: 25,
  elevated: 50,
  high: 90,
} as const;

export const COMMUTE_EXPOSURE_PARAMS: Record<CommuteMode, CommuteExposureParams> = {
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
