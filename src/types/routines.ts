/**
 * Routine planner and ICS calendar export types.
 */

import type { VentilationWindow } from './aqi';
import type { HouseholdProfile } from './household';
import type { Language } from './i18n';

export type RoutineHorizon = '1d' | '7d';

export type RoutineSlotCategory =
  | 'ventilation'
  | 'outing'
  | 'commute'
  | 'indoor'
  | 'seal';

export interface RoutineSlot {
  id: string;
  timeWindow: string;
  category: RoutineSlotCategory;
  title: string;
  detail: string;
}

export interface RoutineDayPlan {
  dayIndex: number;
  dateIso: string;
  dayLabel: string;
  theme: string;
  slots: RoutineSlot[];
}

export interface RoutineGeneratorInput {
  profile: HouseholdProfile;
  cpcbAqi: number;
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  cityName: string;
  language: Language;
  /** Optional YYYY-MM-DD override for deterministic testing */
  startDateIso?: string;
}
