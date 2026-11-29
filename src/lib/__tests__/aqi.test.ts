import { describe, expect, it } from 'vitest';
import {
  analyzeAirRhythm,
  calculateCpcbAqi,
  calculateUsEpaAqi,
  type HourlyAirQualityPoint,
} from '@/lib/aqi';

describe('calculateCpcbAqi', () => {
  it('computes Good (0-50) for low PM2.5 and clean multi-pollutant air', () => {
    const res = calculateCpcbAqi({
      pm2_5: 15,
      pm10: 30,
      no2: 20,
      so2: 10,
      co: 500, // 0.5 mg/m3
      o3: 25,
    });
    expect(res).not.toBeNull();
    expect(res?.aqi).toBe(30);
    expect(res?.category).toBe('good');
    expect(res?.dominantPollutant).toBe('pm10');
  });

  it('computes Satisfactory (100) at 60 µg/m³ PM2.5', () => {
    const res = calculateCpcbAqi({
      pm2_5: 60,
      pm10: null,
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(res?.aqi).toBe(100);
    expect(res?.category).toBe('satisfactory');
  });

  it('computes Moderate (101-200) for PM2.5 = 75 µg/m³', () => {
    const res = calculateCpcbAqi({
      pm2_5: 75,
      pm10: null,
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(res?.aqi).toBe(150);
    expect(res?.category).toBe('moderate');
  });

  it('computes Poor (201-300) for PM2.5 = 105 µg/m³', () => {
    const res = calculateCpcbAqi({
      pm2_5: 105,
      pm10: null,
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(res?.aqi).toBe(250);
    expect(res?.category).toBe('poor');
  });

  it('computes Very Poor (301-400) for PM2.5 = 185 µg/m³', () => {
    const res = calculateCpcbAqi({
      pm2_5: 185,
      pm10: null,
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(res?.aqi).toBe(350);
    expect(res?.category).toBe('very_poor');
  });

  it('computes Severe (401-500) for PM2.5 = 315 µg/m³ and caps at 500', () => {
    const severe = calculateCpcbAqi({
      pm2_5: 315,
      pm10: null,
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(severe?.aqi).toBe(450);
    expect(severe?.category).toBe('severe');

    const capped = calculateCpcbAqi({
      pm2_5: 500,
      pm10: null,
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(capped?.aqi).toBe(500);
    expect(capped?.category).toBe('severe');
  });

  it('converts Open-Meteo CO from µg/m³ to mg/m³ before CPCB sub-index', () => {
    const res = calculateCpcbAqi({
      pm2_5: 10,
      pm10: 20,
      no2: 10,
      so2: 10,
      co: 1500, // 1.5 mg/m3 -> 75 sub-index
      o3: 20,
    });
    expect(res?.dominantPollutant).toBe('co');
    expect(res?.aqi).toBe(75);
  });

  it('handles PM10 dominance across breakpoints', () => {
    const res = calculateCpcbAqi({
      pm2_5: 20,
      pm10: 300, // 250
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(res?.dominantPollutant).toBe('pm10');
    expect(res?.aqi).toBe(250);
    expect(res?.category).toBe('poor');
  });
});

describe('calculateUsEpaAqi', () => {
  it('computes Good (0-50) for PM2.5 <= 9.0 µg/m³ (2024 EPA standard)', () => {
    const res = calculateUsEpaAqi({ pm2_5: 9.0, pm10: 30 });
    expect(res?.aqi).toBe(50);
    expect(res?.category).toBe('good');
  });

  it('computes Moderate (51-100) for PM2.5 = 22.25 µg/m³ (truncated to 22.2 per EPA spec)', () => {
    const res = calculateUsEpaAqi({ pm2_5: 22.25, pm10: null });
    expect(res?.aqi).toBe(75);
    expect(res?.category).toBe('moderate');
  });

  it('diverges sharply from CPCB at 60 µg/m³ PM2.5 (Unhealthy 154 vs CPCB 100)', () => {
    const epa = calculateUsEpaAqi({ pm2_5: 60, pm10: null });
    const cpcb = calculateCpcbAqi({
      pm2_5: 60,
      pm10: null,
      no2: null,
      so2: null,
      co: null,
      o3: null,
    });
    expect(cpcb?.aqi).toBe(100);
    expect(epa?.aqi).toBe(154);
    expect(epa?.category).toBe('unhealthy');
  });

  it('computes Very Unhealthy and Hazardous categories cleanly', () => {
    const veryUnhealthy = calculateUsEpaAqi({ pm2_5: 175.5, pm10: null });
    expect(veryUnhealthy?.category).toBe('very_unhealthy');
    expect(veryUnhealthy?.aqi).toBe(251);

    const hazardous = calculateUsEpaAqi({ pm2_5: 325.4, pm10: null });
    expect(hazardous?.category).toBe('hazardous');
    expect(hazardous?.aqi).toBe(500);
  });

  it('uses PM10 when PM10 sub-index exceeds PM2.5 sub-index', () => {
    const res = calculateUsEpaAqi({ pm2_5: 8, pm10: 254 });
    expect(res?.dominantPollutant).toBe('pm10');
    expect(res?.aqi).toBe(150);
    expect(res?.category).toBe('usg');
  });
});

describe('analyzeAirRhythm', () => {
  it('detects the single safest 2-hour window and worst peak-smog 2-hour window', () => {
    const hours: HourlyAirQualityPoint[] = Array.from(
      { length: 24 },
      (_, idx) => ({
        time: `2026-11-27T${String(idx).padStart(2, '0')}:00`,
        pm2_5:
          idx === 14 || idx === 15
            ? 28
            : idx === 7 || idx === 8
              ? 240
              : 110,
        pm10: 150,
        no2: 30,
        so2: 12,
        co: 700,
        o3: 35,
      }),
    );

    const analysis = analyzeAirRhythm(hours);
    expect(analysis).not.toBeNull();
    expect(analysis?.safestWindow.startIndex).toBe(14);
    expect(analysis?.safestWindow.endIndex).toBe(15);
    expect(analysis?.safestWindow.averagePm25).toBe(28);
    expect(analysis?.safestWindow.windowEndLabelTime).toBe('2026-11-27T16:00');

    expect(analysis?.worstWindow.startIndex).toBe(7);
    expect(analysis?.worstWindow.endIndex).toBe(8);
    expect(analysis?.worstWindow.averagePm25).toBe(240);
    expect(analysis?.hours[14].isSafestWindow).toBe(true);
    expect(analysis?.hours[15].isSafestWindow).toBe(true);
    expect(analysis?.hours[7].isWorstWindow).toBe(true);
  });

  it('handles extreme >500 concentrations, negative/null values, and short series gracefully', () => {
    const extremeCpcb = calculateCpcbAqi({
      pm2_5: 850,
      pm10: 1200,
      no2: 900,
      so2: 2500,
      co: 60000,
      o3: 1100,
    });
    expect(extremeCpcb?.aqi).toBe(500);
    expect(extremeCpcb?.category).toBe('severe');

    const extremeEpa = calculateUsEpaAqi({ pm2_5: 700, pm10: 900 });
    expect(extremeEpa?.aqi).toBe(500);
    expect(extremeEpa?.category).toBe('hazardous');

    expect(
      calculateCpcbAqi({
        pm2_5: null,
        pm10: null,
        no2: null,
        so2: null,
        co: null,
        o3: null,
      }),
    ).toBeNull();
    expect(calculateUsEpaAqi({ pm2_5: -10, pm10: Number.NaN })).toBeNull();
    expect(
      analyzeAirRhythm([
        {
          time: '2026-11-27T00:00',
          pm2_5: 40,
          pm10: null,
          no2: null,
          so2: null,
          co: null,
          o3: null,
        },
      ]),
    ).toBeNull();
  });
});
