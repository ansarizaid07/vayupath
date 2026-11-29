'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useAirQuality } from '@/hooks/useAirQuality';
import { useHouseholdProfile } from '@/hooks/useHouseholdProfile';
import { TRANSLATIONS } from '@/lib/i18n';
import type { InitialDashboardSnapshot, VentilationWindow } from '@/types/aqi';
import type { Language } from '@/types/i18n';
import { AirQualityStatusBanner } from './AirQualityStatusBanner';
import { AirRhythmChart } from './AirRhythmChart';
import { CitySelector } from './CitySelector';
import { DualAqiDashboard } from './DualAqiDashboard';
import { TopBar } from './TopBar';
import { WorkbenchSection } from './WorkbenchSection';

const MethodologyDrawer = dynamic(
  () => import('./MethodologyDrawer').then((m) => m.MethodologyDrawer),
  { ssr: false },
);

interface VayuPathAppProps {
  initialSnapshot?: InitialDashboardSnapshot | null;
}

export function VayuPathApp({ initialSnapshot = null }: VayuPathAppProps) {
  const [language, setLanguage] = useState<Language>('en');
  const [methodologyOpen, setMethodologyOpen] = useState<boolean>(false);

  const {
    selectedCity,
    setSelectedCity,
    refresh,
    isLoading,
    snapshot,
    errorKind,
  } = useAirQuality(initialSnapshot);

  const { profile: householdProfile, updateProfile } = useHouseholdProfile();
  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const baseDate = snapshot?.currentTimeIso.slice(0, 10) ?? '2026-11-27';
  const fallbackWindow: VentilationWindow = {
    startIndex: 14,
    endIndex: 15,
    startTime: `${baseDate}T14:00`,
    endTime: `${baseDate}T15:00`,
    windowEndLabelTime: `${baseDate}T16:00`,
    averagePm25: snapshot?.currentPm25 ?? 60,
    minPm25: snapshot?.currentPm25 ?? 60,
    maxPm25: snapshot?.currentPm25 ?? 60,
    averageCpcbAqi: snapshot?.cpcb?.aqi ?? 100,
    averageUsEpaAqi: snapshot?.usEpa?.aqi ?? 154,
  };

  const safestWindow = snapshot?.rhythm?.safestWindow ?? fallbackWindow;
  const worstWindow = snapshot?.rhythm?.worstWindow ?? {
    ...fallbackWindow,
    startIndex: 7,
    endIndex: 8,
    startTime: `${baseDate}T07:00`,
    endTime: `${baseDate}T08:00`,
    windowEndLabelTime: `${baseDate}T09:00`,
  };

  return (
    <div
      lang={language}
      className="flex min-h-screen flex-col bg-slate-50 text-slate-950"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.skipToMain}
      </a>

      <TopBar language={language} onLanguageChange={setLanguage} t={t} />

      <main
        id="main-content"
        className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8"
      >
        <CitySelector
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          onRefresh={refresh}
          isLoading={isLoading}
          language={language}
          t={t}
        />

        <AirQualityStatusBanner
          isLoading={isLoading}
          errorKind={errorKind}
          onRetry={refresh}
          t={t}
        />

        {!isLoading && !errorKind && snapshot && (
          <>
            <DualAqiDashboard
              cpcb={snapshot.cpcb}
              usEpa={snapshot.usEpa}
              currentTimeIso={snapshot.currentTimeIso}
              timezoneLabel={snapshot.timezoneLabel}
              t={t}
            />

            {snapshot.rhythm && (
              <AirRhythmChart
                analysis={snapshot.rhythm}
                language={language}
                t={t}
              />
            )}
          </>
        )}

        <WorkbenchSection
          language={language}
          selectedCity={selectedCity}
          snapshot={snapshot}
          safestWindow={safestWindow}
          worstWindow={worstWindow}
          householdProfile={householdProfile}
          onProfileChange={updateProfile}
          onOpenMethodology={() => setMethodologyOpen(true)}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center text-xs font-medium text-slate-700 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3">
          <span>{t.dataSourceFooter}</span>
          <button
            type="button"
            onClick={() => setMethodologyOpen(true)}
            className="font-bold text-slate-950 underline hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-slate-950"
          >
            {t.methodologyButton}
          </button>
        </div>
      </footer>

      {methodologyOpen && (
        <MethodologyDrawer
          isOpen={methodologyOpen}
          onClose={() => setMethodologyOpen(false)}
          language={language}
        />
      )}
    </div>
  );
}
