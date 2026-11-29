/**
 * Community & RWA Impact Simulator and Smog Alert Card types.
 */

export interface CommunityConstants {
  avgTripKm: number;
  co2KgPerKm: number;
  pm25GramsPerKm: number;
  weeksPerMonth: number;
}

export interface CommunityImpactResult {
  families: number;
  weeklyTripsReplaced: number;
  monthlyTripsAvoided: number;
  monthlyDistanceKmAvoided: number;
  monthlyCo2SavedKg: number;
  monthlyTailpipePm25AvoidedG: number;
  constants: CommunityConstants;
}

export interface SmogAlertCardInput {
  cityNameEn: string;
  cityNameHi: string;
  cpcbAqi: number;
  cpcbCategoryEn: string;
  cpcbCategoryHi: string;
  safestWindowRange: string;
  worstWindowRange: string;
}
