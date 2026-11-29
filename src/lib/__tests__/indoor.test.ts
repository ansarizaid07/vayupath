import { describe, expect, it } from 'vitest';
import { calculateRoomAch, PURIFIER_PRESETS } from '@/lib/indoor';

describe('calculateRoomAch & DIY Corsi-Rosenthal Box Sizer', () => {
  it('computes exact ACH and 80% PM2.5 decay minutes for a 12x10x10 ft room with a DIY CR Box', () => {
    const diyPreset = PURIFIER_PRESETS.find((p) => p.id === 'diy_cr_box');
    expect(diyPreset?.cadrCfm).toBe(400);

    const result = calculateRoomAch({
      length: 12,
      width: 10,
      height: 10,
      unit: 'ft',
      cadrCfm: 400,
    });

    expect(result).not.toBeNull();
    expect(result?.volumeFt3).toBe(1200);
    // 400 CFM * 60 / 1200 ft3 = 20 ACH
    expect(result?.ach).toBeCloseTo(20, 1);
    // ln(5) / 20 * 60 ≈ 4.83 -> 5 mins
    expect(result?.minutesTo80PercentReduction).toBe(5);
    expect(result?.rating).toBe('excellent');
  });

  it('computes matching ACH in meters', () => {
    // 5m x 4m x 3m = 60 m3; 150 CFM ≈ 254.85 m3/h => ACH ≈ 4.25
    const result = calculateRoomAch({
      length: 5,
      width: 4,
      height: 3,
      unit: 'm',
      cadrCfm: 150,
    });

    expect(result).not.toBeNull();
    expect(result?.volumeM3).toBe(60);
    expect(result?.ach).toBeCloseTo(4.25, 2);
    expect(result?.rating).toBe('good');
    // ln(5) / 4.2475 * 60 ≈ 22.7 -> 23 mins
    expect(result?.minutesTo80PercentReduction).toBe(23);
  });

  it('returns null for zero or negative room dimensions', () => {
    expect(
      calculateRoomAch({
        length: 0,
        width: 10,
        height: 10,
        unit: 'ft',
        cadrCfm: 250,
      }),
    ).toBeNull();
    expect(
      calculateRoomAch({
        length: 10,
        width: -5,
        height: 10,
        unit: 'ft',
        cadrCfm: 250,
      }),
    ).toBeNull();
    expect(
      calculateRoomAch({
        length: 10,
        width: 10,
        height: Number.NaN,
        unit: 'ft',
        cadrCfm: 250,
      }),
    ).toBeNull();
    expect(
      calculateRoomAch({
        length: 10,
        width: 10,
        height: 10,
        unit: 'ft',
        cadrCfm: 0,
      }),
    ).toBeNull();
  });

  it('clamps minimum 80% reduction duration to at least 1 minute for oversized CADR', () => {
    const tinyRoom = calculateRoomAch({
      length: 4,
      width: 4,
      height: 8,
      unit: 'ft',
      cadrCfm: 600,
    });
    expect(tinyRoom?.minutesTo80PercentReduction).toBeGreaterThanOrEqual(1);
    expect(tinyRoom?.rating).toBe('excellent');
  });
});
