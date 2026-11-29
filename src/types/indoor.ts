/**
 * Indoor Air Hub types for room ACH sizing and zero-cost indoor air hacks.
 */

export type DimensionUnit = 'ft' | 'm';

export type PurifierPresetId =
  | 'diy_cr_box'
  | 'small_hepa'
  | 'medium_hepa'
  | 'large_hepa'
  | 'custom';

export interface PurifierPreset {
  id: PurifierPresetId;
  cadrCfm: number;
  labelEn: string;
  labelHi: string;
  noteEn: string;
  noteHi: string;
}

export interface RoomAchInput {
  length: number;
  width: number;
  height: number;
  unit: DimensionUnit;
  cadrCfm: number;
}

export type AchRating = 'low' | 'fair' | 'good' | 'excellent';

export interface RoomAchResult {
  volumeM3: number;
  volumeFt3: number;
  cadrCfm: number;
  cadrM3h: number;
  ach: number;
  minutesTo80PercentReduction: number;
  rating: AchRating;
}

export interface ZeroCostHack {
  id: string;
  titleEn: string;
  titleHi: string;
  detailEn: string;
  detailHi: string;
  tagEn: string;
  tagHi: string;
}
