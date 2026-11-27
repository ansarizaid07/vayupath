/**
 * Pure Dual-Standard Air Quality Engine (India CPCB NAQI + US EPA 2024 AQI)
 * and 24-hour ventilation window analyzer.
 *
 * All calculations are pure functions for deterministic unit testing with Vitest.
 */

export type PollutantKey = 'pm2_5' | 'pm10' | 'no2' | 'so2' | 'co' | 'o3';

export interface PollutantConcentrations {
  /** PM2.5 in µg/m³ */
  pm2_5: number | null;
  /** PM10 in µg/m³ */
  pm10: number | null;
  /** NO2 in µg/m³ */
  no2: number | null;
  /** SO2 in µg/m³ */
  so2: number | null;
  /** Carbon Monoxide in µg/m³ (Open-Meteo raw unit; converted internally to mg/m³ for CPCB) */
  co: number | null;
  /** Ozone in µg/m³ */
  o3: number | null;
}

export interface HourlyAirQualityPoint extends PollutantConcentrations {
  /** ISO-like local timestamp string from Open-Meteo, e.g. "2026-11-27T12:00" */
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
  /** Display end boundary (+1h from second hour slot, e.g. 14:00 to 16:00) */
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

/**
 * Official India CPCB NAQI breakpoints (continuous upper-bound intervals to avoid decimal gaps).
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

/**
 * Standard piecewise linear interpolation for AQI sub-indices, clamped to [0, 500].
 */
export function interpolateAqi(
  concentration: number,
  breakpoints: readonly Breakpoint[],
): number {
  if (!Number.isFinite(concentration) || concentration <= 0) {
    return 0;
  }

  for (const bp of breakpoints) {
    if (concentration <= bp.bpHi) {
      const clampedC = Math.max(concentration, bp.bpLo);
      const raw =
        ((bp.iHi - bp.iLo) / (bp.bpHi - bp.bpLo)) * (clampedC - bp.bpLo) +
        bp.iLo;
      return Math.min(500, Math.max(0, Math.round(raw)));
    }
  }

  return 500;
}

export function getCpcbCategory(aqi: number): CpcbCategoryId {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'satisfactory';
  if (aqi <= 200) return 'moderate';
  if (aqi <= 300) return 'poor';
  if (aqi <= 400) return 'very_poor';
  return 'severe';
}

export function getUsEpaCategory(aqi: number): UsEpaCategoryId {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'moderate';
  if (aqi <= 150) return 'usg';
  if (aqi <= 200) return 'unhealthy';
  if (aqi <= 300) return 'very_unhealthy';
  return 'hazardous';
}

/**
 * Calculates India CPCB AQI (0–500) across PM2.5, PM10, NO2, SO2, CO, and O3.
 * Converts CO from Open-Meteo µg/m³ into mg/m³ before applying CPCB breakpoints.
 */
export function calculateCpcbAqi(
  concentrations: PollutantConcentrations,
): CpcbAqiResult | null {
  const subIndices: AqiSubIndex[] = [];

  const entries: Array<{
    key: PollutantKey;
    raw: number | null;
    scaled: number | null;
    unit: string;
  }> = [
    {
      key: 'pm2_5',
      raw: concentrations.pm2_5,
      scaled: concentrations.pm2_5,
      unit: 'µg/m³',
    },
    {
      key: 'pm10',
      raw: concentrations.pm10,
      scaled: concentrations.pm10,
      unit: 'µg/m³',
    },
    {
      key: 'no2',
      raw: concentrations.no2,
      scaled: concentrations.no2,
      unit: 'µg/m³',
    },
    {
      key: 'so2',
      raw: concentrations.so2,
      scaled: concentrations.so2,
      unit: 'µg/m³',
    },
    {
      key: 'co',
      raw: concentrations.co,
      scaled:
        concentrations.co !== null && Number.isFinite(concentrations.co)
          ? Math.max(0, concentrations.co) / 1000
          : null,
      unit: 'mg/m³',
    },
    {
      key: 'o3',
      raw: concentrations.o3,
      scaled: concentrations.o3,
      unit: 'µg/m³',
    },
  ];

  for (const entry of entries) {
    if (
      entry.scaled !== null &&
      Number.isFinite(entry.scaled) &&
      entry.scaled >= 0
    ) {
      const subIndex = interpolateAqi(entry.scaled, CPCB_BREAKPOINTS[entry.key]);
      subIndices.push({
        pollutant: entry.key,
        concentration:
          entry.key === 'co'
            ? Number(entry.scaled.toFixed(2))
            : Number(entry.scaled.toFixed(1)),
        unit: entry.unit,
        subIndex,
      });
    }
  }

  if (subIndices.length === 0) {
    return null;
  }

  let dominant = subIndices[0];
  for (const item of subIndices) {
    if (item.subIndex > dominant.subIndex) {
      dominant = item;
    }
  }

  return {
    aqi: dominant.subIndex,
    category: getCpcbCategory(dominant.subIndex),
    dominantPollutant: dominant.pollutant,
    subIndices,
  };
}

/**
 * Calculates US EPA AQI (0–500) using 2024 PM2.5 and PM10 breakpoints.
 * Truncates PM2.5 to 0.1 µg/m³ and PM10 to integer µg/m³ per EPA spec.
 */
export function calculateUsEpaAqi(
  concentrations: Pick<PollutantConcentrations, 'pm2_5' | 'pm10'>,
): UsEpaAqiResult | null {
  const subIndices: AqiSubIndex[] = [];

  if (
    concentrations.pm2_5 !== null &&
    Number.isFinite(concentrations.pm2_5) &&
    concentrations.pm2_5 >= 0
  ) {
    const truncatedPm25 = Math.floor(concentrations.pm2_5 * 10) / 10;
    subIndices.push({
      pollutant: 'pm2_5',
      concentration: truncatedPm25,
      unit: 'µg/m³',
      subIndex: interpolateAqi(truncatedPm25, US_EPA_BREAKPOINTS.pm2_5),
    });
  }

  if (
    concentrations.pm10 !== null &&
    Number.isFinite(concentrations.pm10) &&
    concentrations.pm10 >= 0
  ) {
    const truncatedPm10 = Math.floor(concentrations.pm10);
    subIndices.push({
      pollutant: 'pm10',
      concentration: truncatedPm10,
      unit: 'µg/m³',
      subIndex: interpolateAqi(truncatedPm10, US_EPA_BREAKPOINTS.pm10),
    });
  }

  if (subIndices.length === 0) {
    return null;
  }

  let dominant = subIndices[0];
  for (const item of subIndices) {
    if (item.subIndex > dominant.subIndex) {
      dominant = item;
    }
  }

  return {
    aqi: dominant.subIndex,
    category: getUsEpaCategory(dominant.subIndex),
    dominantPollutant: dominant.pollutant as 'pm2_5' | 'pm10',
    subIndices,
  };
}

/**
 * Formats an ISO-like Open-Meteo local timestamp ("2026-11-27T14:00") into "14:00" or "2 PM".
 */
export function formatHourLabel(isoLocalTime: string): string {
  const timePart = isoLocalTime.split('T')[1] ?? '00:00';
  const hourNum = Number.parseInt(timePart.slice(0, 2), 10);
  if (Number.isNaN(hourNum)) return timePart.slice(0, 5);
  const period = hourNum >= 12 ? 'PM' : 'AM';
  const hour12 = hourNum % 12 === 0 ? 12 : hourNum % 12;
  return `${hour12} ${period}`;
}

/**
 * Adds 1 hour to an ISO-like "YYYY-MM-DDTHH:00" string for end-of-window display.
 */
export function addOneHourIsoLocal(isoLocalTime: string): string {
  const [datePart, timePart = '00:00'] = isoLocalTime.split('T');
  const [year, month, day] = datePart.split('-').map(Number);
  const hour = Number.parseInt(timePart.slice(0, 2), 10);
  if ([year, month, day, hour].some((n) => Number.isNaN(n))) {
    return isoLocalTime;
  }
  const dt = new Date(Date.UTC(year, month - 1, day, hour + 1, 0, 0));
  const yyyy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  const hh = String(dt.getUTCHours()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}T${hh}:00`;
}

/**
 * Parses Open-Meteo hourly response into normalized hourly points.
 */
export function parseOpenMeteoHourly(
  response: OpenMeteoAirQualityResponse,
): HourlyAirQualityPoint[] {
  const { hourly } = response;
  const count = hourly?.time?.length ?? 0;
  const points: HourlyAirQualityPoint[] = [];

  for (let i = 0; i < count; i++) {
    points.push({
      time: hourly.time[i],
      pm2_5: hourly.pm2_5?.[i] ?? null,
      pm10: hourly.pm10?.[i] ?? null,
      no2: hourly.nitrogen_dioxide?.[i] ?? null,
      so2: hourly.sulphur_dioxide?.[i] ?? null,
      co: hourly.carbon_monoxide?.[i] ?? null,
      o3: hourly.ozone?.[i] ?? null,
    });
  }

  return points;
}

/**
 * Selects the next 24 hours starting at or closest to `nowLocalIso` (or index 0 if omitted).
 */
export function selectNext24Hours(
  points: HourlyAirQualityPoint[],
  nowLocalHourPrefix?: string,
): HourlyAirQualityPoint[] {
  if (points.length === 0) return [];
  let startIndex = 0;

  if (nowLocalHourPrefix) {
    const exactOrNext = points.findIndex((p) => p.time >= nowLocalHourPrefix);
    if (exactOrNext !== -1) {
      startIndex = exactOrNext;
    }
  }

  const sliced = points.slice(startIndex, startIndex + 24);
  if (sliced.length >= 2 || points.length <= 24) {
    return sliced;
  }
  return points.slice(Math.max(0, points.length - 24));
}

/**
 * Gets current local hour string formatted as "YYYY-MM-DDTHH:00" in a given IANA timezone.
 */
export function getLocalHourPrefix(timeZone: string, date: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date);

    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
    return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:00`;
  } catch {
    return date.toISOString().slice(0, 13) + ':00';
  }
}

/**
 * Analyzes 24 hours of hourly air quality data to find:
 * - Single safest 2-hour ventilation window (lowest 2-hour mean PM2.5)
 * - Worst 2-hour peak-smog window to avoid (highest 2-hour mean PM2.5)
 */
export function analyzeAirRhythm(
  next24Hours: HourlyAirQualityPoint[],
): AirRhythmAnalysis | null {
  const validPoints = next24Hours.filter(
    (p): p is HourlyAirQualityPoint & { pm2_5: number } =>
      p.pm2_5 !== null && Number.isFinite(p.pm2_5),
  );

  if (validPoints.length < 2) {
    return null;
  }

  let safestStart = 0;
  let safestAvg = Number.POSITIVE_INFINITY;
  let worstStart = 0;
  let worstAvg = Number.NEGATIVE_INFINITY;

  for (let i = 0; i < validPoints.length - 1; i++) {
    const pairAvg = (validPoints[i].pm2_5 + validPoints[i + 1].pm2_5) / 2;
    if (pairAvg < safestAvg) {
      safestAvg = pairAvg;
      safestStart = i;
    }
    if (pairAvg > worstAvg) {
      worstAvg = pairAvg;
      worstStart = i;
    }
  }

  let minPm25 = Number.POSITIVE_INFINITY;
  let maxPm25 = Number.NEGATIVE_INFINITY;
  let sumPm25 = 0;

  const chartHours: HourlyChartDatum[] = validPoints.map((point, index) => {
    const cpcb = calculateCpcbAqi(point);
    const usEpa = calculateUsEpaAqi(point);
    const pm25 = Number(point.pm2_5.toFixed(1));

    if (pm25 < minPm25) minPm25 = pm25;
    if (pm25 > maxPm25) maxPm25 = pm25;
    sumPm25 += pm25;

    return {
      index,
      time: point.time,
      hourLabel: formatHourLabel(point.time),
      pm2_5: pm25,
      pm10: point.pm10 !== null ? Number(point.pm10.toFixed(1)) : null,
      cpcbAqi: cpcb?.aqi ?? 0,
      cpcbCategory: cpcb?.category ?? 'good',
      usEpaAqi: usEpa?.aqi ?? 0,
      usEpaCategory: usEpa?.category ?? 'good',
      isSafestWindow: index === safestStart || index === safestStart + 1,
      isWorstWindow: index === worstStart || index === worstStart + 1,
    };
  });

  const buildWindow = (startIdx: number): VentilationWindow => {
    const h1 = chartHours[startIdx];
    const h2 = chartHours[startIdx + 1];
    return {
      startIndex: startIdx,
      endIndex: startIdx + 1,
      startTime: h1.time,
      endTime: h2.time,
      windowEndLabelTime: addOneHourIsoLocal(h2.time),
      averagePm25: Number(((h1.pm2_5 + h2.pm2_5) / 2).toFixed(1)),
      minPm25: Math.min(h1.pm2_5, h2.pm2_5),
      maxPm25: Math.max(h1.pm2_5, h2.pm2_5),
      averageCpcbAqi: Math.round((h1.cpcbAqi + h2.cpcbAqi) / 2),
      averageUsEpaAqi: Math.round((h1.usEpaAqi + h2.usEpaAqi) / 2),
    };
  };

  return {
    hours: chartHours,
    safestWindow: buildWindow(safestStart),
    worstWindow: buildWindow(worstStart),
    minPm25,
    maxPm25,
    averagePm25: Number((sumPm25 / chartHours.length).toFixed(1)),
  };
}

export interface InitialDashboardSnapshot {
  cpcb: CpcbAqiResult | null;
  usEpa: UsEpaAqiResult | null;
  rhythm: AirRhythmAnalysis | null;
  currentPm25: number;
  currentTimeIso: string;
  timezoneLabel: string;
}

/**
 * Pure transformer turning an Open-Meteo response into the dashboard snapshot.
 */
export function buildDashboardSnapshot(
  raw: OpenMeteoAirQualityResponse,
  referenceDate: Date = new Date(),
): InitialDashboardSnapshot | null {
  const allHours = parseOpenMeteoHourly(raw);
  const nowPrefix = getLocalHourPrefix(raw.timezone, referenceDate);
  const next24 = selectNext24Hours(allHours, nowPrefix);
  const currentPoint = next24[0] ?? allHours[0];

  if (!currentPoint) {
    return null;
  }

  return {
    cpcb: calculateCpcbAqi(currentPoint),
    usEpa: calculateUsEpaAqi(currentPoint),
    rhythm: analyzeAirRhythm(next24),
    currentPm25:
      currentPoint.pm2_5 !== null && Number.isFinite(currentPoint.pm2_5)
        ? Number(currentPoint.pm2_5.toFixed(1))
        : 0,
    currentTimeIso: currentPoint.time,
    timezoneLabel: raw.timezone_abbreviation ?? raw.timezone,
  };
}

/**
 * Fetches hourly air quality forecast from Open-Meteo (no API key required).
 */
export async function fetchAirQualityData(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
  revalidateSeconds?: number,
): Promise<OpenMeteoAirQualityResponse> {
  const url = new URL('https://air-quality-api.open-meteo.com/v1/air-quality');
  url.searchParams.set('latitude', latitude.toFixed(4));
  url.searchParams.set('longitude', longitude.toFixed(4));
  url.searchParams.set(
    'hourly',
    'pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone',
  );
  url.searchParams.set('timezone', 'auto');
  url.searchParams.set('forecast_days', '2');

  const fetchInit: RequestInit & { next?: { revalidate: number } } =
    typeof revalidateSeconds === 'number'
      ? { signal, next: { revalidate: revalidateSeconds } }
      : { signal, cache: 'no-store' };

  const response = await fetch(url.toString(), fetchInit);

  if (!response.ok) {
    throw new Error(`Air quality request failed (${response.status})`);
  }

  const data = (await response.json()) as OpenMeteoAirQualityResponse;
  if (!data?.hourly?.time || data.hourly.time.length === 0) {
    throw new Error('No hourly air quality readings returned');
  }

  return data;
}

/**
 * Searches cities via Open-Meteo Geocoding API (no API key required).
 */
export async function searchCities(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodingResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.searchParams.set('name', trimmed);
  url.searchParams.set('count', '6');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const response = await fetch(url.toString(), { signal });
  if (!response.ok) {
    throw new Error(`Geocoding request failed (${response.status})`);
  }

  const data = (await response.json()) as { results?: GeocodingResult[] };
  return data.results ?? [];
}
