'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  AlertCircle,
  BookOpen,
  Bot,
  Building2,
  CalendarDays,
  Fan,
  WifiOff,
} from 'lucide-react';
import {
  buildDashboardSnapshot,
  fetchAirQualityData,
  type InitialDashboardSnapshot,
} from '@/lib/aqi';
import { QUICK_CITIES, type CityOption } from '@/lib/cities';
import {
  DEFAULT_HOUSEHOLD_PROFILE,
  HOUSEHOLD_STORAGE_KEY,
  sanitizeHouseholdProfile,
  type HouseholdProfile,
} from '@/lib/household';
import { TRANSLATIONS, type Language } from '@/lib/i18n';
import { PHASE_B_TRANSLATIONS } from '@/lib/i18nPhaseB';
import { AirRhythmChart } from './AirRhythmChart';
import { CitySelector } from './CitySelector';
import { DualAqiDashboard } from './DualAqiDashboard';
import { TopBar } from './TopBar';

const HouseholdProfiler = dynamic(
  () => import('./HouseholdProfiler').then((m) => m.HouseholdProfiler),
  {
    loading: () => (
      <div
        className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
        aria-hidden="true"
      />
    ),
  },
);

const RoutinePlanner = dynamic(
  () => import('./RoutinePlanner').then((m) => m.RoutinePlanner),
  {
    loading: () => (
      <div
        className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
        aria-hidden="true"
      />
    ),
  },
);

const IndoorAirHub = dynamic(
  () => import('./IndoorAirHub').then((m) => m.IndoorAirHub),
  {
    loading: () => (
      <div
        className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
        aria-hidden="true"
      />
    ),
  },
);

const CommunitySimulator = dynamic(
  () => import('./CommunitySimulator').then((m) => m.CommunitySimulator),
  {
    loading: () => (
      <div
        className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
        aria-hidden="true"
      />
    ),
  },
);

const AssistantPanel = dynamic(
  () => import('./AssistantPanel').then((m) => m.AssistantPanel),
  {
    loading: () => (
      <div
        className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
        aria-hidden="true"
      />
    ),
  },
);

const MethodologyDrawer = dynamic(
  () => import('./MethodologyDrawer').then((m) => m.MethodologyDrawer),
  { ssr: false },
);

type PhaseBTab = 'profile_routine' | 'indoor' | 'community' | 'assistant';

const HOUSEHOLD_EVENT = 'vayupath-profile-updated';

function subscribeHouseholdStorage(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(HOUSEHOLD_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(HOUSEHOLD_EVENT, onStoreChange);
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

interface VayuPathAppProps {
  initialSnapshot?: InitialDashboardSnapshot | null;
}

function makeRequestKey(city: CityOption, nonce: number): string {
  return `${city.id}:${city.latitude}:${city.longitude}:${nonce}`;
}

export function VayuPathApp({ initialSnapshot = null }: VayuPathAppProps) {
  const defaultCity = QUICK_CITIES[0];
  const initialRequestKey = makeRequestKey(defaultCity, 0);

  const [language, setLanguage] = useState<Language>('en');
  const [selectedCity, setSelectedCity] = useState<CityOption>(defaultCity);
  const [reloadNonce, setReloadNonce] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<PhaseBTab>('profile_routine');
  const [methodologyOpen, setMethodologyOpen] = useState<boolean>(false);
  const [resultState, setResultState] = useState<{
    key: string;
    snapshot: InitialDashboardSnapshot | null;
    errorKind: 'offline' | 'api' | null;
  }>(() => ({
    key: initialSnapshot ? initialRequestKey : '',
    snapshot: initialSnapshot,
    errorKind: null,
  }));

  const rawProfileJson = useSyncExternalStore(
    subscribeHouseholdStorage,
    getHouseholdSnapshot,
    getHouseholdServerSnapshot,
  );

  let householdProfile: HouseholdProfile = DEFAULT_HOUSEHOLD_PROFILE;
  if (rawProfileJson) {
    try {
      householdProfile = sanitizeHouseholdProfile(
        JSON.parse(rawProfileJson) as Partial<HouseholdProfile>,
      );
    } catch {
      householdProfile = DEFAULT_HOUSEHOLD_PROFILE;
    }
  }

  function handleProfileChange(next: HouseholdProfile) {
    try {
      window.localStorage.setItem(
        HOUSEHOLD_STORAGE_KEY,
        JSON.stringify(sanitizeHouseholdProfile(next)),
      );
      window.dispatchEvent(new Event(HOUSEHOLD_EVENT));
    } catch {
      // Ignore storage quota / privacy mode errors cleanly
    }
  }

  const t = TRANSLATIONS[language];
  const tb = PHASE_B_TRANSLATIONS[language];
  const requestKey = makeRequestKey(selectedCity, reloadNonce);
  const isLoading = resultState.key !== requestKey;
  const snapshot = resultState.snapshot;
  const errorKind = isLoading ? null : resultState.errorKind;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (resultState.key === requestKey && !resultState.errorKind) {
      return;
    }

    const controller = new AbortController();

    async function run() {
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
    function handleOnline() {
      setReloadNonce((n) => n + 1);
    }
    function handleOffline() {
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

  const activeCityName =
    language === 'hi' ? selectedCity.nameHi : selectedCity.nameEn;

  const fallbackWindow = {
    startIndex: 14,
    endIndex: 15,
    startTime: `${snapshot?.currentTimeIso.slice(0, 10) ?? '2026-11-27'}T14:00`,
    endTime: `${snapshot?.currentTimeIso.slice(0, 10) ?? '2026-11-27'}T15:00`,
    windowEndLabelTime: `${snapshot?.currentTimeIso.slice(0, 10) ?? '2026-11-27'}T16:00`,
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
    startTime: `${snapshot?.currentTimeIso.slice(0, 10) ?? '2026-11-27'}T07:00`,
    endTime: `${snapshot?.currentTimeIso.slice(0, 10) ?? '2026-11-27'}T08:00`,
    windowEndLabelTime: `${snapshot?.currentTimeIso.slice(0, 10) ?? '2026-11-27'}T09:00`,
  };

  return (
    <div lang={language} className="flex min-h-screen flex-col bg-slate-50 text-slate-950">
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
          onSelectCity={(city) => setSelectedCity(city)}
          onRefresh={() => setReloadNonce((n) => n + 1)}
          isLoading={isLoading}
          language={language}
          t={t}
        />

        {isLoading && (
          <div role="status" aria-live="polite" className="space-y-4">
            <p className="text-sm font-semibold text-slate-800">
              {t.loadingAirQuality}
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2" aria-hidden="true">
              <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />
              <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            </div>
            <div
              className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
              aria-hidden="true"
            />
          </div>
        )}

        {!isLoading && errorKind && (
          <div
            role="alert"
            className="rounded-2xl border border-red-300 bg-red-50 p-6 text-red-950"
          >
            <div className="flex items-start gap-3">
              {errorKind === 'offline' ? (
                <WifiOff className="mt-0.5 h-6 w-6 shrink-0 text-red-800" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-red-800" aria-hidden="true" />
              )}
              <div>
                <h2 className="text-base font-bold">
                  {errorKind === 'offline' ? t.offlineTitle : t.errorTitle}
                </h2>
                <p className="mt-1 text-sm text-red-900">
                  {errorKind === 'offline'
                    ? t.offlineDescription
                    : t.errorDescription}
                </p>
                <button
                  type="button"
                  onClick={() => setReloadNonce((n) => n + 1)}
                  className="mt-4 min-h-[40px] rounded-lg bg-red-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
                >
                  {t.retryButton}
                </button>
              </div>
            </div>
          </div>
        )}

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

        {/* Phase B Action, Indoor, Community & AI Workbench */}
        <section aria-labelledby="workbench-heading" className="space-y-4 pt-2">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <h2
                id="workbench-heading"
                className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl"
              >
                {tb.workbenchHeading}
              </h2>
              <p className="mt-0.5 text-xs text-slate-700 sm:text-sm">
                {tb.workbenchSubheading}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMethodologyOpen(true)}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:self-auto sm:text-sm"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{tb.methodologyButton}</span>
            </button>
          </div>

          <div
            role="tablist"
            aria-label={tb.workbenchHeading}
            className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {(
              [
                {
                  id: 'profile_routine',
                  label: tb.tabs.profileRoutine,
                  Icon: CalendarDays,
                },
                {
                  id: 'indoor',
                  label: tb.tabs.indoorHub,
                  Icon: Fan,
                },
                {
                  id: 'community',
                  label: tb.tabs.community,
                  Icon: Building2,
                },
                {
                  id: 'assistant',
                  label: tb.tabs.assistant,
                  Icon: Bot,
                },
              ] as const
            ).map(({ id, label, Icon }) => {
              const selected = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`phaseb-tab-${id}`}
                  aria-selected={selected}
                  aria-controls={`phaseb-panel-${id}`}
                  onClick={() => setActiveTab(id)}
                  className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:text-sm ${
                    selected
                      ? 'border-slate-950 bg-slate-900 text-white shadow-xs'
                      : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'profile_routine' && (
            <div
              id="phaseb-panel-profile_routine"
              role="tabpanel"
              aria-labelledby="phaseb-tab-profile_routine"
              className="space-y-4"
            >
              <HouseholdProfiler
                profile={householdProfile}
                onChange={handleProfileChange}
                outdoorPm25={snapshot?.currentPm25 ?? 60}
                language={language}
              />
              <RoutinePlanner
                profile={householdProfile}
                cpcbAqi={snapshot?.cpcb?.aqi ?? 100}
                safestWindow={safestWindow}
                worstWindow={worstWindow}
                cityName={activeCityName}
                language={language}
              />
            </div>
          )}

          {activeTab === 'indoor' && (
            <div
              id="phaseb-panel-indoor"
              role="tabpanel"
              aria-labelledby="phaseb-tab-indoor"
            >
              <IndoorAirHub language={language} />
            </div>
          )}

          {activeTab === 'community' && (
            <div
              id="phaseb-panel-community"
              role="tabpanel"
              aria-labelledby="phaseb-tab-community"
            >
              <CommunitySimulator
                city={selectedCity}
                cpcbAqi={snapshot?.cpcb?.aqi ?? 100}
                cpcbCategoryId={snapshot?.cpcb?.category ?? 'satisfactory'}
                safestWindow={safestWindow}
                worstWindow={worstWindow}
                language={language}
                tPhaseA={t}
              />
            </div>
          )}

          {activeTab === 'assistant' && (
            <div
              id="phaseb-panel-assistant"
              role="tabpanel"
              aria-labelledby="phaseb-tab-assistant"
            >
              <AssistantPanel
                cityName={activeCityName}
                cpcbAqi={snapshot?.cpcb?.aqi ?? 100}
                usEpaAqi={snapshot?.usEpa?.aqi ?? 154}
                pm25={snapshot?.currentPm25 ?? 60}
                safestWindow={safestWindow}
                worstWindow={worstWindow}
                profile={householdProfile}
                language={language}
              />
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center text-xs font-medium text-slate-700 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3">
          <span>{t.dataSourceFooter}</span>
          <button
            type="button"
            onClick={() => setMethodologyOpen(true)}
            className="font-bold text-slate-950 underline hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-slate-950"
          >
            {tb.methodologyButton}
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
