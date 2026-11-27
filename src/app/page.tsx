import { cacheLife } from 'next/cache';
import { VayuPathApp } from '@/components/VayuPathApp';
import {
  buildDashboardSnapshot,
  fetchAirQualityData,
  type InitialDashboardSnapshot,
} from '@/lib/aqi';
import { QUICK_CITIES } from '@/lib/cities';

async function getInitialDelhiSnapshot(): Promise<InitialDashboardSnapshot | null> {
  'use cache';
  cacheLife({
    stale: 300,
    revalidate: 900,
    expire: 3600,
  });

  const delhi = QUICK_CITIES[0];
  try {
    const raw = await fetchAirQualityData(
      delhi.latitude,
      delhi.longitude,
      AbortSignal.timeout(5000),
      900,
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
