'use client';

import { useState } from 'react';
import { MapPin, RefreshCw, Search } from 'lucide-react';
import { searchCities, type GeocodingResult } from '@/lib/aqi';
import { QUICK_CITIES, type CityOption } from '@/lib/cities';
import type { Language, Translations } from '@/lib/i18n';

interface CitySelectorProps {
  selectedCity: CityOption;
  onSelectCity: (city: CityOption) => void;
  onRefresh: () => void;
  isLoading: boolean;
  language: Language;
  t: Translations;
}

export function CitySelector({
  selectedCity,
  onSelectCity,
  onRefresh,
  isLoading,
  language,
  t,
}: CitySelectorProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    setIsSearching(true);
    setSearchError(null);
    setHasSearched(true);

    try {
      const found = await searchCities(trimmed);
      setResults(found);
    } catch {
      setSearchError(t.searchError);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  }

  function handlePickResult(result: GeocodingResult) {
    const city: CityOption = {
      id: `geo-${result.id}`,
      nameEn: result.name,
      nameHi: result.name,
      stateEn: result.admin1 ? `${result.admin1}, ${result.country}` : result.country,
      stateHi: result.admin1 ? `${result.admin1}, ${result.country}` : result.country,
      latitude: result.latitude,
      longitude: result.longitude,
      country: result.country,
    };
    onSelectCity(city);
    setResults([]);
    setHasSearched(false);
    setQuery('');
  }

  const activeCityName =
    language === 'hi' ? selectedCity.nameHi : selectedCity.nameEn;
  const activeStateName =
    language === 'hi' ? selectedCity.stateHi : selectedCity.stateEn;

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
              {selectedCity.latitude.toFixed(2)}°N, {selectedCity.longitude.toFixed(2)}°E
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

      <form onSubmit={handleSearchSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="city-search-input" className="sr-only">
          {t.citySelectorHeading}
        </label>
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            id="city-search-input"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.trim().length < 2) {
                setResults([]);
                setHasSearched(false);
                setSearchError(null);
              }
            }}
            placeholder={t.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-950 placeholder:text-slate-600 focus:border-slate-900 focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-slate-950"
          />
        </div>
        <button
          type="submit"
          disabled={isSearching || query.trim().length < 2}
          className="min-h-[44px] rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
        >
          {isSearching ? t.searching : t.searchButton}
        </button>
      </form>

      {searchError && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-800">
          {searchError}
        </p>
      )}

      {!searchError && hasSearched && !isSearching && results.length === 0 && (
        <p className="mt-2 text-sm font-medium text-slate-700">
          {t.noCitiesFound}
        </p>
      )}

      {results.length > 0 && (
        <ul
          aria-label={t.citySelectorHeading}
          className="mt-2 divide-y divide-slate-200 rounded-xl border border-slate-300 bg-white shadow-sm"
        >
          {results.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handlePickResult(item)}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-slate-950"
              >
                <span className="font-semibold text-slate-950">{item.name}</span>
                <span className="text-xs font-medium text-slate-700">
                  {[item.admin1, item.country].filter(Boolean).join(', ')}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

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
            const label = language === 'hi' ? city.nameHi : city.nameEn;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  setResults([]);
                  setHasSearched(false);
                  onSelectCity(city);
                }}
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
