'use client';

import { useSyncExternalStore } from 'react';
import {
  DEFAULT_HOUSEHOLD_PROFILE,
  HOUSEHOLD_STORAGE_KEY,
  HOUSEHOLD_UPDATED_EVENT,
} from '@/constants/household';
import { sanitizeHouseholdProfile } from '@/lib/household';
import type { HouseholdProfile } from '@/types/household';

export interface UseHouseholdProfileResult {
  profile: HouseholdProfile;
  updateProfile: (next: HouseholdProfile) => void;
  resetProfile: () => void;
}

function subscribeHouseholdStorage(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(HOUSEHOLD_UPDATED_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(HOUSEHOLD_UPDATED_EVENT, onStoreChange);
  };
}

function getHouseholdSnapshot(): string | null {
  try {
    return window.localStorage.getItem(HOUSEHOLD_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getHouseholdServerSnapshot(): string | null {
  return null;
}

/**
 * Hydrates and persists the household risk profile in `localStorage` via
 * React's `useSyncExternalStore`, avoiding hydration mismatches and cascading effects.
 *
 * @returns Current sanitized household profile alongside update and reset handlers.
 */
export function useHouseholdProfile(): UseHouseholdProfileResult {
  const rawProfileJson = useSyncExternalStore(
    subscribeHouseholdStorage,
    getHouseholdSnapshot,
    getHouseholdServerSnapshot,
  );

  let profile: HouseholdProfile = DEFAULT_HOUSEHOLD_PROFILE;
  if (rawProfileJson) {
    try {
      profile = sanitizeHouseholdProfile(
        JSON.parse(rawProfileJson) as Partial<HouseholdProfile>,
      );
    } catch {
      profile = DEFAULT_HOUSEHOLD_PROFILE;
    }
  }

  function updateProfile(next: HouseholdProfile): void {
    try {
      window.localStorage.setItem(
        HOUSEHOLD_STORAGE_KEY,
        JSON.stringify(sanitizeHouseholdProfile(next)),
      );
      window.dispatchEvent(new Event(HOUSEHOLD_UPDATED_EVENT));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }

  function resetProfile(): void {
    updateProfile({ ...DEFAULT_HOUSEHOLD_PROFILE });
  }

  return { profile, updateProfile, resetProfile };
}
