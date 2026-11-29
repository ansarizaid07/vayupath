/**
 * India CPCB NAQI (2014) and US EPA (2024) breakpoint tables,
 * Open-Meteo API endpoints, and Indian city presets.
 */

import type { Breakpoint, CityOption, PollutantKey } from '@/types/aqi';

export const MAX_AQI_SCORE = 500;
export const OPEN_METEO_CO_UG_TO_MG = 1000;
export const OPEN_METEO_FORECAST_DAYS = '2';
export const OPEN_METEO_REVALIDATE_SECONDS = 900;
export const OPEN_METEO_SERVER_TIMEOUT_MS = 5000;
export const MIN_CITY_QUERY_LENGTH = 2;
export const GEOCODING_MAX_RESULTS = '6';

export const OPEN_METEO_AIR_QUALITY_URL =
  'https://air-quality-api.open-meteo.com/v1/air-quality';
export const OPEN_METEO_GEOCODING_URL =
  'https://geocoding-api.open-meteo.com/v1/search';

export const POLLUTANT_DISPLAY_ORDER: readonly PollutantKey[] = [
  'pm2_5',
  'pm10',
  'no2',
  'so2',
  'co',
  'o3',
];

/**
 * Official India CPCB NAQI breakpoints (continuous intervals prevent decimal gaps).
 * Units: PM2.5, PM10, NO2, SO2, O3 in µg/m³; CO in mg/m³.
 */
export const CPCB_BREAKPOINTS: Record<PollutantKey, readonly Breakpoint[]> = {
  pm2_5: [
    { bpLo: 0, bpHi: 30, iLo: 0, iHi: 50 },
    { bpLo: 30, bpHi: 60, iLo: 50, iHi: 100 },
    { bpLo: 60, bpHi: 90, iLo: 100, iHi: 200 },
    { bpLo: 90, bpHi: 120, iLo: 200, iHi: 300 },
    { bpLo: 120, bpHi: 250, iLo: 300, iHi: 400 },
    { bpLo: 250, bpHi: 380, iLo: 400, iHi: 500 },
  ],
  pm10: [
    { bpLo: 0, bpHi: 50, iLo: 0, iHi: 50 },
    { bpLo: 50, bpHi: 100, iLo: 50, iHi: 100 },
    { bpLo: 100, bpHi: 250, iLo: 100, iHi: 200 },
    { bpLo: 250, bpHi: 350, iLo: 200, iHi: 300 },
    { bpLo: 350, bpHi: 430, iLo: 300, iHi: 400 },
    { bpLo: 430, bpHi: 600, iLo: 400, iHi: 500 },
  ],
  no2: [
    { bpLo: 0, bpHi: 40, iLo: 0, iHi: 50 },
    { bpLo: 40, bpHi: 80, iLo: 50, iHi: 100 },
    { bpLo: 80, bpHi: 180, iLo: 100, iHi: 200 },
    { bpLo: 180, bpHi: 280, iLo: 200, iHi: 300 },
    { bpLo: 280, bpHi: 400, iLo: 300, iHi: 400 },
    { bpLo: 400, bpHi: 800, iLo: 400, iHi: 500 },
  ],
  so2: [
    { bpLo: 0, bpHi: 40, iLo: 0, iHi: 50 },
    { bpLo: 40, bpHi: 80, iLo: 50, iHi: 100 },
    { bpLo: 80, bpHi: 380, iLo: 100, iHi: 200 },
    { bpLo: 380, bpHi: 800, iLo: 200, iHi: 300 },
    { bpLo: 800, bpHi: 1600, iLo: 300, iHi: 400 },
    { bpLo: 1600, bpHi: 2100, iLo: 400, iHi: 500 },
  ],
  co: [
    { bpLo: 0, bpHi: 1.0, iLo: 0, iHi: 50 },
    { bpLo: 1.0, bpHi: 2.0, iLo: 50, iHi: 100 },
    { bpLo: 2.0, bpHi: 10.0, iLo: 100, iHi: 200 },
    { bpLo: 10.0, bpHi: 17.0, iLo: 200, iHi: 300 },
    { bpLo: 17.0, bpHi: 34.0, iLo: 300, iHi: 400 },
    { bpLo: 34.0, bpHi: 50.0, iLo: 400, iHi: 500 },
  ],
  o3: [
    { bpLo: 0, bpHi: 50, iLo: 0, iHi: 50 },
    { bpLo: 50, bpHi: 100, iLo: 50, iHi: 100 },
    { bpLo: 100, bpHi: 168, iLo: 100, iHi: 200 },
    { bpLo: 168, bpHi: 208, iLo: 200, iHi: 300 },
    { bpLo: 208, bpHi: 748, iLo: 300, iHi: 400 },
    { bpLo: 748, bpHi: 1000, iLo: 400, iHi: 500 },
  ],
};

/**
 * US EPA 2024 AQI breakpoints for PM2.5 (revised May 2024 NAAQS) and PM10.
 */
export const US_EPA_BREAKPOINTS: Record<'pm2_5' | 'pm10', readonly Breakpoint[]> = {
  pm2_5: [
    { bpLo: 0.0, bpHi: 9.0, iLo: 0, iHi: 50 },
    { bpLo: 9.1, bpHi: 35.4, iLo: 51, iHi: 100 },
    { bpLo: 35.5, bpHi: 55.4, iLo: 101, iHi: 150 },
    { bpLo: 55.5, bpHi: 125.4, iLo: 151, iHi: 200 },
    { bpLo: 125.5, bpHi: 225.4, iLo: 201, iHi: 300 },
    { bpLo: 225.5, bpHi: 325.4, iLo: 301, iHi: 500 },
  ],
  pm10: [
    { bpLo: 0, bpHi: 54, iLo: 0, iHi: 50 },
    { bpLo: 55, bpHi: 154, iLo: 51, iHi: 100 },
    { bpLo: 155, bpHi: 254, iLo: 101, iHi: 150 },
    { bpLo: 255, bpHi: 354, iLo: 151, iHi: 200 },
    { bpLo: 355, bpHi: 424, iLo: 201, iHi: 300 },
    { bpLo: 425, bpHi: 504, iLo: 301, iHi: 400 },
    { bpLo: 505, bpHi: 604, iLo: 401, iHi: 500 },
  ],
};

export const QUICK_CITIES: readonly CityOption[] = [
  {
    id: 'delhi',
    nameEn: 'Delhi',
    nameHi: 'दिल्ली',
    stateEn: 'Delhi NCR',
    stateHi: 'दिल्ली एनसीआर',
    latitude: 28.6139,
    longitude: 77.209,
    country: 'India',
  },
  {
    id: 'mumbai',
    nameEn: 'Mumbai',
    nameHi: 'मुंबई',
    stateEn: 'Maharashtra',
    stateHi: 'महाराष्ट्र',
    latitude: 19.076,
    longitude: 72.8777,
    country: 'India',
  },
  {
    id: 'bengaluru',
    nameEn: 'Bengaluru',
    nameHi: 'बेंगलुरु',
    stateEn: 'Karnataka',
    stateHi: 'कर्नाटक',
    latitude: 12.9716,
    longitude: 77.5946,
    country: 'India',
  },
  {
    id: 'kolkata',
    nameEn: 'Kolkata',
    nameHi: 'कोलकाता',
    stateEn: 'West Bengal',
    stateHi: 'पश्चिम बंगाल',
    latitude: 22.5726,
    longitude: 88.3639,
    country: 'India',
  },
  {
    id: 'lucknow',
    nameEn: 'Lucknow',
    nameHi: 'लखनऊ',
    stateEn: 'Uttar Pradesh',
    stateHi: 'उत्तर प्रदेश',
    latitude: 26.8467,
    longitude: 80.9462,
    country: 'India',
  },
  {
    id: 'patna',
    nameEn: 'Patna',
    nameHi: 'पटना',
    stateEn: 'Bihar',
    stateHi: 'बिहार',
    latitude: 25.5941,
    longitude: 85.1376,
    country: 'India',
  },
];
