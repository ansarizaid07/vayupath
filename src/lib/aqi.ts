/**
 * Pure Dual-Standard Air Quality Engine (India CPCB NAQI + US EPA 2024 AQI)
 * and 24-hour ventilation window analyzer.
 */

import {
  CPCB_BREAKPOINTS,
  GEOCODING_MAX_RESULTS,
  MAX_AQI_SCORE,
  MIN_CITY_QUERY_LENGTH,
  OPEN_METEO_AIR_QUALITY_URL,
  OPEN_METEO_CO_UG_TO_MG,
  OPEN_METEO_FORECAST_DAYS,
  OPEN_METEO_GEOCODING_URL,
  US_EPA_BREAKPOINTS,
} from '@/constants/aqi';
import type {
  AirRhythmAnalysis,
  AqiSubIndex,
  Breakpoint,
  CpcbAqiResult,
  CpcbCategoryId,
  GeocodingResult,
  HourlyAirQualityPoint,
  HourlyChartDatum,
  InitialDashboardSnapshot,
  OpenMeteoAirQualityResponse,
  PollutantConcentrations,
  PollutantKey,
  UsEpaAqiResult,
  UsEpaCategoryId,
  VentilationWindow,
} from '@/types/aqi';

export { CPCB_BREAKPOINTS, US_EPA_BREAKPOINTS } from '@/constants/aqi';
export type {
  AirRhythmAnalysis,
  AqiSubIndex,
  Breakpoint,
  CpcbAqiResult,
  CpcbCategoryId,
  GeocodingResult,
  HourlyAirQualityPoint,
  HourlyChartDatum,
  InitialDashboardSnapshot,
  OpenMeteoAirQualityResponse,
  PollutantConcentrations,
  PollutantKey,
  UsEpaAqiResult,
  UsEpaCategoryId,
  VentilationWindow,
} from '@/types/aqi';

/**
 * Computes an AQI sub-index via piecewise linear interpolation:
 * I = ((I_Hi - I_Lo) / (BP_Hi - BP_Lo)) * (C - BP_Lo) + I_Lo, clamped to [0, 500].
 *
 * @param concentration - Pollutant concentration in the breakpoint table's unit.
 * @param breakpoints - Ordered breakpoint segments for the pollutant.
 * @returns Integer AQI sub-index between 0 and 500.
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
      return Math.min(MAX_AQI_SCORE, Math.max(0, Math.round(raw)));
    }
  }

  return MAX_AQI_SCORE;
}

/**
 * Maps a numeric India CPCB AQI score (0–500) to its official category band.
 *
 * @param aqi - Computed CPCB AQI score.
 * @returns CPCB category identifier.
 */
export function getCpcbCategory(aqi: number): CpcbCategoryId {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'satisfactory';
  if (aqi <= 200) return 'moderate';
  if (aqi <= 300) return 'poor';
  if (aqi <= 400) return 'very_poor';
  return 'severe';
}

/**
 * Maps a numeric US EPA AQI score (0–500) to its category identifier.
 *
 * @param aqi - Computed US EPA AQI score.
 * @returns US EPA category identifier.
 */
export function getUsEpaCategory(aqi: number): UsEpaCategoryId {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'moderate';
  if (aqi <= 150) return 'usg';
  if (aqi <= 200) return 'unhealthy';
  if (aqi <= 300) return 'very_unhealthy';
  return 'hazardous';
}

function findDominantSubIndex(subIndices: readonly AqiSubIndex[]): AqiSubIndex {
  let dominant = subIndices[0];
  for (const item of subIndices) {
    if (item.subIndex > dominant.subIndex) {
      dominant = item;
    }
  }
  return dominant;
}

/**
 * Calculates India CPCB AQI (0–500) across PM2.5, PM10, NO₂, SO₂, CO, and O₃.
 * Converts Open-Meteo CO (µg/m³) into mg/m³ before applying CPCB breakpoints.
 *
 * @param concentrations - Hourly pollutant readings.
 * @returns CPCB AQI result with dominant pollutant and sub-indices, or null if all inputs are missing/invalid.
 */
export function calculateCpcbAqi(
  concentrations: PollutantConcentrations,
): CpcbAqiResult | null {
  const subIndices: AqiSubIndex[] = [];
  const entries: Array<{
    key: PollutantKey;
    scaled: number | null;
    unit: string;
  }> = [
    { key: 'pm2_5', scaled: concentrations.pm2_5, unit: 'µg/m³' },
    { key: 'pm10', scaled: concentrations.pm10, unit: 'µg/m³' },
    { key: 'no2', scaled: concentrations.no2, unit: 'µg/m³' },
    { key: 'so2', scaled: concentrations.so2, unit: 'µg/m³' },
    {
      key: 'co',
      scaled:
        concentrations.co !== null &&
        Number.isFinite(concentrations.co) &&
        concentrations.co >= 0
          ? concentrations.co / OPEN_METEO_CO_UG_TO_MG
          : null,
      unit: 'mg/m³',
    },
    { key: 'o3', scaled: concentrations.o3, unit: 'µg/m³' },
  ];

  for (const entry of entries) {
    if (
      entry.scaled !== null &&
      Number.isFinite(entry.scaled) &&
      entry.scaled >= 0
    ) {
      subIndices.push({
        pollutant: entry.key,
        concentration:
          entry.key === 'co'
            ? Number(entry.scaled.toFixed(2))
            : Number(entry.scaled.toFixed(1)),
        unit: entry.unit,
        subIndex: interpolateAqi(entry.scaled, CPCB_BREAKPOINTS[entry.key]),
      });
    }
  }

  if (subIndices.length === 0) {
    return null;
  }

  const dominant = findDominantSubIndex(subIndices);
  return {
    aqi: dominant.subIndex,
    category: getCpcbCategory(dominant.subIndex),
    dominantPollutant: dominant.pollutant,
    subIndices,
  };
}

/**
 * Calculates US EPA AQI (0–500) using 2024 PM2.5 and PM10 breakpoints.
 * Truncates PM2.5 to 0.1 µg/m³ and PM10 to integer µg/m³ per EPA specification.
 *
 * @param concentrations - PM2.5 and PM10 concentrations in µg/m³.
 * @returns US EPA AQI result or null if neither PM2.5 nor PM10 is valid.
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

  const dominant = findDominantSubIndex(subIndices);
  return {
    aqi: dominant.subIndex,
    category: getUsEpaCategory(dominant.subIndex),
    dominantPollutant: dominant.pollutant as 'pm2_5' | 'pm10',
    subIndices,
  };
}

/**
 * Formats an Open-Meteo local timestamp ("YYYY-MM-DDTHH:00") into 12-hour clock label ("2 PM").
 *
 * @param isoLocalTime - ISO-like local date-time string.
 * @returns Formatted 12-hour display label.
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
 * Advances an ISO-like local timestamp ("YYYY-MM-DDTHH:00") by one hour.
 *
 * @param isoLocalTime - Local timestamp string.
 * @returns Timestamp one hour later in "YYYY-MM-DDTHH:00" format.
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
 * Parses Open-Meteo hourly parallel arrays into normalized hourly objects.
 *
 * @param response - Raw Open-Meteo air quality payload.
 * @returns Array of hourly air quality points.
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
 * Slices up to 24 consecutive hourly readings starting at or after `nowLocalHourPrefix`.
 *
 * @param points - Normalized hourly forecast points.
 * @param nowLocalHourPrefix - Optional "YYYY-MM-DDTHH:00" cutoff in the city's timezone.
 * @returns Slice of up to 24 upcoming hourly points.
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
 * Computes the current local hour prefix ("YYYY-MM-DDTHH:00") for an IANA timezone.
 *
 * @param timeZone - IANA timezone identifier (e.g. "Asia/Kolkata").
 * @param date - Reference Date instance (defaults to current time).
 * @returns Formatted local hour prefix string.
 */
export function getLocalHourPrefix(
  timeZone: string,
  date: Date = new Date(),
): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date);

    const get = (type: string): string =>
      parts.find((p) => p.type === type)?.value ?? '00';
    return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:00`;
  } catch {
    return `${date.toISOString().slice(0, 13)}:00`;
  }
}

/**
 * Analyzes 24 hours of PM2.5 readings to locate the single safest 2-hour ventilation
 * window (lowest 2-hour mean PM2.5) and the worst peak-smog 2-hour window.
 *
 * @param next24Hours - Array of hourly points across a 24-hour horizon.
 * @returns Full chart dataset and window metrics, or null if fewer than 2 valid PM2.5 points exist.
 */
export function analyzeAirRhythm(
  next24Hours: HourlyAirQualityPoint[],
): AirRhythmAnalysis | null {
  const validPoints = next24Hours.filter(
    (p): p is HourlyAirQualityPoint & { pm2_5: number } =>
      p.pm2_5 !== null && Number.isFinite(p.pm2_5) && p.pm2_5 >= 0,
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

/**
 * Pure transformer converting an Open-Meteo air-quality payload into the dashboard snapshot.
 *
 * @param raw - Raw Open-Meteo response.
 * @param referenceDate - Reference timestamp for locating the current local hour.
 * @returns Normalized dashboard snapshot or null if no hourly readings exist.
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
 * Fetches live 2-day hourly air quality data from Open-Meteo (no API key required).
 *
 * @param latitude - Location latitude in decimal degrees.
 * @param longitude - Location longitude in decimal degrees.
 * @param signal - Optional AbortSignal for request cancellation.
 * @param revalidateSeconds - Optional Next.js ISR revalidation interval in seconds.
 * @returns Parsed Open-Meteo air quality JSON response.
 */
export async function fetchAirQualityData(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
  revalidateSeconds?: number,
): Promise<OpenMeteoAirQualityResponse> {
  const url = new URL(OPEN_METEO_AIR_QUALITY_URL);
  url.searchParams.set('latitude', latitude.toFixed(4));
  url.searchParams.set('longitude', longitude.toFixed(4));
  url.searchParams.set(
    'hourly',
    'pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone',
  );
  url.searchParams.set('timezone', 'auto');
  url.searchParams.set('forecast_days', OPEN_METEO_FORECAST_DAYS);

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
 *
 * @param query - User city search query (minimum 2 characters).
 * @param signal - Optional AbortSignal for request cancellation.
 * @returns Matching geocoding results (empty array for queries under 2 characters).
 */
export async function searchCities(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodingResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < MIN_CITY_QUERY_LENGTH) {
    return [];
  }

  const url = new URL(OPEN_METEO_GEOCODING_URL);
  url.searchParams.set('name', trimmed);
  url.searchParams.set('count', GEOCODING_MAX_RESULTS);
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const response = await fetch(url.toString(), { signal });
  if (!response.ok) {
    throw new Error(`Geocoding request failed (${response.status})`);
  }

  const data = (await response.json()) as { results?: GeocodingResult[] };
  return data.results ?? [];
}
