'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { MIN_CITY_QUERY_LENGTH } from '@/constants/aqi';
import { searchCities } from '@/lib/aqi';
import type { CityOption, GeocodingResult } from '@/types/aqi';
import type { AppTranslations } from '@/types/i18n';

interface CitySearchFormProps {
  onSelectCity: (city: CityOption) => void;
  t: AppTranslations;
}

export function CitySearchForm({ onSelectCity, t }: CitySearchFormProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearchSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed.length < MIN_CITY_QUERY_LENGTH) return;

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

  function handlePickResult(result: GeocodingResult): void {
    const stateLabel = result.admin1
      ? `${result.admin1}, ${result.country}`
      : result.country;

    onSelectCity({
      id: `geo-${result.id}`,
      nameEn: result.name,
      nameHi: result.name,
      stateEn: stateLabel,
      stateHi: stateLabel,
      latitude: result.latitude,
      longitude: result.longitude,
      country: result.country,
    });
    setResults([]);
    setHasSearched(false);
    setQuery('');
  }

  return (
    <div>
      <form
        onSubmit={handleSearchSubmit}
        className="mt-4 flex flex-col gap-2 sm:flex-row"
      >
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
              const next = e.target.value;
              setQuery(next);
              if (next.trim().length < MIN_CITY_QUERY_LENGTH) {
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
          disabled={isSearching || query.trim().length < MIN_CITY_QUERY_LENGTH}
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
                <span className="font-semibold text-slate-950">
                  {item.name}
                </span>
                <span className="text-xs font-medium text-slate-700">
                  {[item.admin1, item.country].filter(Boolean).join(', ')}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
