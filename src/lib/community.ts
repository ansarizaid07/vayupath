/**
 * Pure Community & RWA Impact Simulator and Bilingual WhatsApp Smog Alert formatter.
 */

import { COMMUNITY_CONSTANTS, COMMUNITY_LIMITS } from '@/constants/community';
import type { CommunityImpactResult, SmogAlertCardInput } from '@/types/community';

export { COMMUNITY_CONSTANTS, COMMUNITY_LIMITS } from '@/constants/community';
export type { CommunityImpactResult, SmogAlertCardInput } from '@/types/community';

/**
 * Calculates transparent monthly CO₂ saved (kg) and local tailpipe PM2.5 avoided (g)
 * from colony/RWA participation and weekly private-trip replacements.
 *
 * @param families - Number of participating families (clamped to 10–200).
 * @param weeklyTripsReplaced - Weekly trips replaced per family (clamped to 1–10).
 * @returns Monthly trip, distance, CO₂, and PM2.5 savings breakdown.
 */
export function calculateCommunityImpact(
  families: number,
  weeklyTripsReplaced: number,
): CommunityImpactResult {
  const safeFamilies = Number.isFinite(families)
    ? Math.min(
        COMMUNITY_LIMITS.maxFamilies,
        Math.max(COMMUNITY_LIMITS.minFamilies, Math.round(families)),
      )
    : COMMUNITY_LIMITS.minFamilies;
  const safeTrips = Number.isFinite(weeklyTripsReplaced)
    ? Math.min(
        COMMUNITY_LIMITS.maxTrips,
        Math.max(COMMUNITY_LIMITS.minTrips, Math.round(weeklyTripsReplaced)),
      )
    : COMMUNITY_LIMITS.minTrips;

  const monthlyTripsAvoided = Math.round(
    safeFamilies * safeTrips * COMMUNITY_CONSTANTS.weeksPerMonth,
  );
  const monthlyDistanceKmAvoided = Math.round(
    monthlyTripsAvoided * COMMUNITY_CONSTANTS.avgTripKm,
  );
  const monthlyCo2SavedKg = Math.round(
    monthlyDistanceKmAvoided * COMMUNITY_CONSTANTS.co2KgPerKm,
  );
  const monthlyTailpipePm25AvoidedG = Number(
    (
      monthlyDistanceKmAvoided * COMMUNITY_CONSTANTS.pm25GramsPerKm
    ).toFixed(1),
  );

  return {
    families: safeFamilies,
    weeklyTripsReplaced: safeTrips,
    monthlyTripsAvoided,
    monthlyDistanceKmAvoided,
    monthlyCo2SavedKg,
    monthlyTailpipePm25AvoidedG,
    constants: { ...COMMUNITY_CONSTANTS },
  };
}

/**
 * Formats a clean English + Hindi smog alert card ready to paste into WhatsApp groups.
 *
 * @param input - City names, live CPCB score/labels, and safest/worst 2-hour windows.
 * @returns Formatted multiline bilingual alert message.
 */
export function formatBilingualSmogAlert(input: SmogAlertCardInput): string {
  const {
    cityNameEn,
    cityNameHi,
    cpcbAqi,
    cpcbCategoryEn,
    cpcbCategoryHi,
    safestWindowRange,
    worstWindowRange,
  } = input;

  return [
    `VayuPath Daily Air Alert — ${cityNameEn} (${cityNameHi})`,
    `• Live CPCB AQI: ${cpcbAqi} (${cpcbCategoryEn} / ${cpcbCategoryHi})`,
    `• Safest 2h Ventilation Window: ${safestWindowRange}`,
    `• Peak-Smog Window to Seal Doors: ${worstWindowRange}`,
    '',
    'Top 3 Family & RWA Actions Today:',
    `1. Ventilate & step out only in ${safestWindowRange}; avoid dry sweeping (use wet mop).`,
    '2. Swap short car/2-wheeler trips for Metro, carpool, or WFH; wear sealed N95/N99 outdoors.',
    '3. Keep incense/dhoop off indoors and protect children, seniors & sensitive members.',
    '',
    'हिंदी सारांश:',
    `• आज का CPCB AQI: ${cpcbAqi} (${cpcbCategoryHi}) | सबसे साफ़ 2-घंटे समय: ${safestWindowRange}`,
    `• केवल ${safestWindowRange} में खिड़कियाँ खोलें, गीला पोंछा लगाएं, और पीक-स्मॉग (${worstWindowRange}) में घर बंद रखें।`,
    '• बाहर जाते समय N95 मास्क पहनें और छोटी यात्राओं के लिए मेट्रो/कारपूल अपनाएं।',
    '',
    '(For awareness & daily planning only — not medical advice.)',
  ].join('\n');
}
