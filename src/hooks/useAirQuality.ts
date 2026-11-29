'use client';

import { useEffect, useState } from 'react';
import { QUICK_CITIES } from '@/constants/aqi';
import { buildDashboardSnapshot, fetchAirQualityData } from '@/lib/aqi';
import type { CityOption, InitialDashboardSnapshot } from '@/types/aqi';

export interface UseAirQualityResult {
  selectedCity: CityOption;
  setSelectedCity: (city: CityOption) => void;
  refresh: () => void;
  isLoading: boolean;
  snapshot: InitialDashboardSnapshot | null;
  errorKind: 'offline' | 'api' | null;
}

function makeRequestKey(city: CityOption, nonce: number): string {
  return `${city.id}:${city.latitude}:${city.longitude}:${nonce}`;
}

/**
 * Manages active Indian city selection, live Open-Meteo fetching,
 * SSR initial Delhi hydration, offline/online recovery, and request cancellation.
 *
 * @param initialSnapshot - Optional server-fetched snapshot for Delhi to avoid initial client waterfall.
 * @returns Reactive air quality state and city/refresh actions.
 */
export function useAirQuality(
  initialSnapshot: InitialDashboardSnapshot | null = null,
): UseAirQualityResult {
  const defaultCity = QUICK_CITIES[0];
  const initialKey = makeRequestKey(defaultCity, 0);

  const [selectedCity, setSelectedCity] = useState<CityOption>(defaultCity);
  const [reloadNonce, setReloadNonce] = useState<number>(0);
  const [resultState, setResultState] = useState<{
    key: string;
    snapshot: InitialDashboardSnapshot | null;
    errorKind: 'offline' | 'api' | null;
  }>(() => ({
    key: initialSnapshot ? initialKey : '',
    snapshot: initialSnapshot,
    errorKind: null,
  }));

  const requestKey = makeRequestKey(selectedCity, reloadNonce);
  const isLoading = resultState.key !== requestKey;
  const snapshot = resultState.snapshot;
  const errorKind = isLoading ? null : resultState.errorKind;

  useEffect(() => {
    if (resultState.key === requestKey && !resultState.errorKind) {
      return;
    }

    const controller = new AbortController();

    async function run(): Promise<void> {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setResultState((prev) => ({
          key: requestKey,
          snapshot: prev.snapshot,
          errorKind: 'offline',
        }));
        return;
      }

      try {
        const raw = await fetchAirQualityData(
          selectedCity.latitude,
          selectedCity.longitude,
          controller.signal,
        );
        if (controller.signal.aborted) return;

        const nextSnapshot = buildDashboardSnapshot(raw);
        if (!nextSnapshot) {
          throw new Error('No hourly points available');
        }

        setResultState({
          key: requestKey,
          snapshot: nextSnapshot,
          errorKind: null,
        });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        const kind =
          typeof navigator !== 'undefined' && !navigator.onLine
            ? 'offline'
            : 'api';
        setResultState((prev) => ({
          key: requestKey,
          snapshot: prev.snapshot,
          errorKind: kind,
        }));
      }
    }

    void run();
    return () => controller.abort();
  }, [selectedCity, requestKey, resultState.key, resultState.errorKind]);

  useEffect(() => {
    function handleOnline(): void {
      setReloadNonce((n) => n + 1);
    }
    function handleOffline(): void {
      setResultState((prev) => ({
        key: requestKey,
        snapshot: prev.snapshot,
        errorKind: 'offline',
      }));
    }
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [requestKey]);

  return {
    selectedCity,
    setSelectedCity,
    refresh: () => setReloadNonce((n) => n + 1),
    isLoading,
    snapshot,
    errorKind,
  };
}
