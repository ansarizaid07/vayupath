'use client';

import { useState } from 'react';
import {
  BookOpen,
  Bot,
  Building2,
  CalendarDays,
  Fan,
} from 'lucide-react';
import { pickLocalized, TRANSLATIONS } from '@/lib/i18n';
import type {
  CityOption,
  InitialDashboardSnapshot,
  VentilationWindow,
} from '@/types/aqi';
import type { HouseholdProfile } from '@/types/household';
import type { Language } from '@/types/i18n';
import {
  DynamicAssistantPanel,
  DynamicCommunitySimulator,
  DynamicHouseholdProfiler,
  DynamicIndoorAirHub,
  DynamicRoutinePlanner,
} from './WorkbenchPanels';

type PhaseBTab = 'profile_routine' | 'indoor' | 'community' | 'assistant';

interface WorkbenchSectionProps {
  language: Language;
  selectedCity: CityOption;
  snapshot: InitialDashboardSnapshot | null;
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  householdProfile: HouseholdProfile;
  onProfileChange: (next: HouseholdProfile) => void;
  onOpenMethodology: () => void;
}

export function WorkbenchSection({
  language,
  selectedCity,
  snapshot,
  safestWindow,
  worstWindow,
  householdProfile,
  onProfileChange,
  onOpenMethodology,
}: WorkbenchSectionProps) {
  const [activeTab, setActiveTab] = useState<PhaseBTab>('profile_routine');
  const t = TRANSLATIONS[language];
  const activeCityName = pickLocalized(
    selectedCity.nameEn,
    selectedCity.nameHi,
    language,
  );

  const tabs = [
    {
      id: 'profile_routine',
      label: t.tabs.profileRoutine,
      Icon: CalendarDays,
    },
    { id: 'indoor', label: t.tabs.indoorHub, Icon: Fan },
    { id: 'community', label: t.tabs.community, Icon: Building2 },
    { id: 'assistant', label: t.tabs.assistant, Icon: Bot },
  ] as const;

  return (
    <section aria-labelledby="workbench-heading" className="space-y-4 pt-2">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2
            id="workbench-heading"
            className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl"
          >
            {t.workbenchHeading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-700 sm:text-sm">
            {t.workbenchSubheading}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenMethodology}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:self-auto sm:text-sm"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>{t.methodologyButton}</span>
        </button>
      </div>

      <div
        role="tablist"
        aria-label={t.workbenchHeading}
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {tabs.map(({ id, label, Icon }) => {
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
          <DynamicHouseholdProfiler
            profile={householdProfile}
            onChange={onProfileChange}
            outdoorPm25={snapshot?.currentPm25 ?? 60}
            language={language}
          />
          <DynamicRoutinePlanner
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
          <DynamicIndoorAirHub language={language} />
        </div>
      )}

      {activeTab === 'community' && (
        <div
          id="phaseb-panel-community"
          role="tabpanel"
          aria-labelledby="phaseb-tab-community"
        >
          <DynamicCommunitySimulator
            city={selectedCity}
            cpcbAqi={snapshot?.cpcb?.aqi ?? 100}
            cpcbCategoryId={snapshot?.cpcb?.category ?? 'satisfactory'}
            safestWindow={safestWindow}
            worstWindow={worstWindow}
            language={language}
          />
        </div>
      )}

      {activeTab === 'assistant' && (
        <div
          id="phaseb-panel-assistant"
          role="tabpanel"
          aria-labelledby="phaseb-tab-assistant"
        >
          <DynamicAssistantPanel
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
  );
}
