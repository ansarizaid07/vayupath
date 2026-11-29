/**
 * Household profile and indicative PM2.5 inhalation estimation types.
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

export interface CommuteExposureParams {
  indoorHours: number;
  commuteHours: number;
  commutePmFactor: number;
  ambientHours: number;
  dailyVentilationM3: number;
}
