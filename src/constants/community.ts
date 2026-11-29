/**
 * Community & RWA emissions simulator constants and slider bounds.
 */

import type { CommunityConstants } from '@/types/community';

export const COMMUNITY_CONSTANTS: CommunityConstants = {
  avgTripKm: 12,
  /** Weighted Indian urban mixed car/two-wheeler tailpipe CO2 factor (kg/km) */
  co2KgPerKm: 0.145,
  /** Primary exhaust + brake/tire PM2.5 emission factor (g/km) */
  pm25GramsPerKm: 0.045,
  weeksPerMonth: 4.33,
};

export const COMMUNITY_LIMITS = {
  minFamilies: 10,
  maxFamilies: 200,
  familiesStep: 5,
  minTrips: 1,
  maxTrips: 10,
  tripsStep: 1,
  defaultFamilies: 40,
  defaultWeeklyTrips: 4,
} as const;
