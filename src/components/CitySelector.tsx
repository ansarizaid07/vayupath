'use client';

import { MapPin, RefreshCw } from 'lucide-react';
import { QUICK_CITIES } from '@/constants/aqi';
import { pickLocalized } from '@/lib/i18n';
import type { CityOption } from '@/types/aqi';
import type { AppTranslations, Language } from '@/types/i18n';
import { CitySearchForm } from './CitySearchForm';

interface CitySelectorProps {
  selectedCity: CityOption;
  onSelectCity: (city: CityOption) => void;
  onRefresh: () => void;
  isLoading: boolean;
  language: Language;
  t: AppTranslations;
}

export function CitySelector({
  selectedCity,
  onSelectCity,
  onRefresh,
  isLoading,
  language,
  t,
}: CitySelectorProps) {
  const activeCityName = pickLocalized(
    selectedCity.nameEn,
    selectedCity.nameHi,
    language,
  );
  const activeStateName = pickLocalized(
    selectedCity.stateEn,
    selectedCity.stateHi,
    language,
  );

  return (
    <section
      aria-labelledby="city-selector-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            id="city-selector-heading"
            className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
          >
            {activeCityName}
          </h1>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <MapPin className="h-4 w-4 text-slate-600" aria-hidden="true" />
            <span>{activeStateName}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs text-slate-600">
              {selectedCity.latitude.toFixed(2)}°N,{' '}
              {selectedCity.longitude.toFixed(2)}°E
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:self-auto"
        >
          <RefreshCw
            className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>{t.refreshButton}</span>
        </button>
      </div>

      <CitySearchForm onSelectCity={onSelectCity} t={t} />

      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold tracking-wide text-slate-700 uppercase">
          {t.quickCitiesLabel}
        </p>
        <div
          role="group"
          aria-label={t.quickCitiesLabel}
          className="flex flex-wrap gap-2"
        >
          {QUICK_CITIES.map((city) => {
            const isActive = city.id === selectedCity.id;
            const label = pickLocalized(city.nameEn, city.nameHi, language);
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city)}
                aria-pressed={isActive}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 ${
                  isActive
                    ? 'border-slate-950 bg-slate-900 text-white'
                    : 'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
