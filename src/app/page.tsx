import { cacheLife } from 'next/cache';
import { VayuPathApp } from '@/components/VayuPathApp';
import {
  OPEN_METEO_REVALIDATE_SECONDS,
  OPEN_METEO_SERVER_TIMEOUT_MS,
  QUICK_CITIES,
} from '@/constants/aqi';
import { buildDashboardSnapshot, fetchAirQualityData } from '@/lib/aqi';
import type { InitialDashboardSnapshot } from '@/types/aqi';

async function getInitialDelhiSnapshot(): Promise<InitialDashboardSnapshot | null> {
  'use cache';
  cacheLife({
    stale: 300,
    revalidate: OPEN_METEO_REVALIDATE_SECONDS,
    expire: 3600,
  });

  const delhi = QUICK_CITIES[0];
  try {
    const raw = await fetchAirQualityData(
      delhi.latitude,
      delhi.longitude,
      AbortSignal.timeout(OPEN_METEO_SERVER_TIMEOUT_MS),
      OPEN_METEO_REVALIDATE_SECONDS,
    );
    return buildDashboardSnapshot(raw);
  } catch {
    return null;
  }
}

export default async function Home() {
  const initialDelhiSnapshot = await getInitialDelhiSnapshot();
  return <VayuPathApp initialSnapshot={initialDelhiSnapshot} />;
}
