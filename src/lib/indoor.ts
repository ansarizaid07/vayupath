/**
 * Pure Indoor Air Quality calculations: Room Air Changes per Hour (ACH),
 * DIY Corsi-Rosenthal box sizing, and 80% PM2.5 decay duration.
 */

import {
  ACH_RATING_THRESHOLDS,
  CFM_TO_M3H,
  FT_TO_M,
  MINUTES_PER_HOUR,
  TARGET_80PCT_DECAY_LN,
} from '@/constants/indoor';
import type { AchRating, RoomAchInput, RoomAchResult } from '@/types/indoor';

export { PURIFIER_PRESETS, ZERO_COST_INDOOR_HACKS } from '@/constants/indoor';
export type {
  AchRating,
  DimensionUnit,
  PurifierPreset,
  PurifierPresetId,
  RoomAchInput,
  RoomAchResult,
  ZeroCostHack,
} from '@/types/indoor';

/**
 * Computes room volume, Air Changes per Hour (ACH), and time for 80% PM2.5 reduction.
 * Uses well-mixed first-order decay: C(t) = C0 * exp(-ACH * t) => t_80% = ln(5) / ACH * 60 mins.
 *
 * @param input - Room dimensions, length unit (`ft` | `m`), and purifier CADR in CFM.
 * @returns Calculated volume, ACH, 80% decay minutes, and rating, or null for non-positive inputs.
 */
export function calculateRoomAch(input: RoomAchInput): RoomAchResult | null {
  const { length, width, height, unit, cadrCfm } = input;
  if (
    !Number.isFinite(length) ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    !Number.isFinite(cadrCfm) ||
    length <= 0 ||
    width <= 0 ||
    height <= 0 ||
    cadrCfm <= 0
  ) {
    return null;
  }

  const lengthM = unit === 'ft' ? length * FT_TO_M : length;
  const widthM = unit === 'ft' ? width * FT_TO_M : width;
  const heightM = unit === 'ft' ? height * FT_TO_M : height;

  const volumeM3 = lengthM * widthM * heightM;
  const volumeFt3 = volumeM3 / (FT_TO_M * FT_TO_M * FT_TO_M);
  const cadrM3h = cadrCfm * CFM_TO_M3H;
  const ach = cadrM3h / volumeM3;
  const minutesTo80PercentReduction =
    (TARGET_80PCT_DECAY_LN / ach) * MINUTES_PER_HOUR;

  let rating: AchRating = 'low';
  if (ach >= ACH_RATING_THRESHOLDS.excellent) rating = 'excellent';
  else if (ach >= ACH_RATING_THRESHOLDS.good) rating = 'good';
  else if (ach >= ACH_RATING_THRESHOLDS.fair) rating = 'fair';

  return {
    volumeM3: Number(volumeM3.toFixed(1)),
    volumeFt3: Math.round(volumeFt3),
    cadrCfm: Math.round(cadrCfm),
    cadrM3h: Math.round(cadrM3h),
    ach: Number(ach.toFixed(2)),
    minutesTo80PercentReduction: Math.max(
      1,
      Math.round(minutesTo80PercentReduction),
    ),
    rating,
  };
}
