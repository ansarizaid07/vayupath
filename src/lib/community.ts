/**
 * Pure Community & RWA Impact Simulator and Bilingual WhatsApp Smog Alert formatter.
 */

export interface CommunityImpactResult {
  families: number;
  weeklyTripsReplaced: number;
  monthlyTripsAvoided: number;
  monthlyDistanceKmAvoided: number;
  monthlyCo2SavedKg: number;
  monthlyTailpipePm25AvoidedG: number;
  constants: {
    avgTripKm: number;
    co2KgPerKm: number;
    pm25GramsPerKm: number;
    weeksPerMonth: number;
  };
}

export const COMMUNITY_CONSTANTS = {
  avgTripKm: 12,
  /** Weighted Indian urban mixed car/two-wheeler tailpipe CO2 factor (kg/km) */
  co2KgPerKm: 0.145,
  /** Primary exhaust + brake/tire PM2.5 emission factor (g/km) */
  pm25GramsPerKm: 0.045,
  weeksPerMonth: 4.33,
} as const;

/**
 * Calculates transparent monthly CO2 saved (kg) and local tailpipe PM2.5 avoided (g).
 */
export function calculateCommunityImpact(
  families: number,
  weeklyTripsReplaced: number,
): CommunityImpactResult {
  const safeFamilies = Math.min(200, Math.max(10, Math.round(families)));
  const safeTrips = Math.min(10, Math.max(1, Math.round(weeklyTripsReplaced)));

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

export interface SmogAlertCardInput {
  cityNameEn: string;
  cityNameHi: string;
  cpcbAqi: number;
  cpcbCategoryEn: string;
  cpcbCategoryHi: string;
  safestWindowRange: string;
  worstWindowRange: string;
}

/**
 * Formats a clean English + Hindi smog alert message ready for family or RWA WhatsApp groups.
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
