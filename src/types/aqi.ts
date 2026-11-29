/**
 * Shared TypeScript types for Dual-AQI calculations, Open-Meteo API payloads,
 * 24-hour air rhythm analysis, and Indian city selection.
 */

export type PollutantKey = 'pm2_5' | 'pm10' | 'no2' | 'so2' | 'co' | 'o3';

export interface PollutantConcentrations {
  /** Fine particulate matter (PM2.5) in µg/m³ */
  pm2_5: number | null;
  /** Coarse particulate matter (PM10) in µg/m³ */
  pm10: number | null;
  /** Nitrogen dioxide (NO₂) in µg/m³ */
  no2: number | null;
  /** Sulphur dioxide (SO₂) in µg/m³ */
  so2: number | null;
  /** Carbon monoxide (CO) in µg/m³ (converted internally to mg/m³ for CPCB) */
  co: number | null;
  /** Ozone (O₃) in µg/m³ */
  o3: number | null;
}

export interface HourlyAirQualityPoint extends PollutantConcentrations {
  /** Local ISO-like timestamp from Open-Meteo, e.g. "2026-11-27T12:00" */
  time: string;
}

export type CpcbCategoryId =
  | 'good'
  | 'satisfactory'
  | 'moderate'
  | 'poor'
  | 'very_poor'
  | 'severe';

export type UsEpaCategoryId =
  | 'good'
  | 'moderate'
  | 'usg'
  | 'unhealthy'
  | 'very_unhealthy'
  | 'hazardous';

export interface AqiSubIndex {
  pollutant: PollutantKey;
  concentration: number;
  unit: string;
  subIndex: number;
}

export interface CpcbAqiResult {
  aqi: number;
  category: CpcbCategoryId;
  dominantPollutant: PollutantKey;
  subIndices: AqiSubIndex[];
}

export interface UsEpaAqiResult {
  aqi: number;
  category: UsEpaCategoryId;
  dominantPollutant: 'pm2_5' | 'pm10';
  subIndices: AqiSubIndex[];
}

export interface Breakpoint {
  bpLo: number;
  bpHi: number;
  iLo: number;
  iHi: number;
}

export interface VentilationWindow {
  startIndex: number;
  endIndex: number;
  startTime: string;
  endTime: string;
  /** Display end boundary (+1h after second hour slot, e.g. 14:00 to 16:00) */
  windowEndLabelTime: string;
  averagePm25: number;
  minPm25: number;
  maxPm25: number;
  averageCpcbAqi: number;
  averageUsEpaAqi: number;
}

export interface HourlyChartDatum {
  index: number;
  time: string;
  hourLabel: string;
  pm2_5: number;
  pm10: number | null;
  cpcbAqi: number;
  cpcbCategory: CpcbCategoryId;
  usEpaAqi: number;
  usEpaCategory: UsEpaCategoryId;
  isSafestWindow: boolean;
  isWorstWindow: boolean;
}

export interface AirRhythmAnalysis {
  hours: HourlyChartDatum[];
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  minPm25: number;
  maxPm25: number;
  averagePm25: number;
}

export interface OpenMeteoAirQualityResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation?: string;
  hourly_units?: Record<string, string>;
  hourly: {
    time: string[];
    pm2_5: (number | null)[];
    pm10: (number | null)[];
    nitrogen_dioxide: (number | null)[];
    sulphur_dioxide: (number | null)[];
    carbon_monoxide: (number | null)[];
    ozone: (number | null)[];
  };
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code?: string;
  admin1?: string;
}

export interface InitialDashboardSnapshot {
  cpcb: CpcbAqiResult | null;
  usEpa: UsEpaAqiResult | null;
  rhythm: AirRhythmAnalysis | null;
  currentPm25: number;
  currentTimeIso: string;
  timezoneLabel: string;
}

export interface CityOption {
  id: string;
  nameEn: string;
  nameHi: string;
  stateEn: string;
  stateHi: string;
  latitude: number;
  longitude: number;
  country: string;
}
