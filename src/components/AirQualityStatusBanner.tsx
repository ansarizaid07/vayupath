'use client';

import { AlertCircle, WifiOff } from 'lucide-react';
import type { AppTranslations } from '@/types/i18n';

interface AirQualityStatusBannerProps {
  isLoading: boolean;
  errorKind: 'offline' | 'api' | null;
  onRetry: () => void;
  t: AppTranslations;
}

export function AirQualityStatusBanner({
  isLoading,
  errorKind,
  onRetry,
  t,
}: AirQualityStatusBannerProps) {
  if (isLoading) {
    return (
      <div role="status" aria-live="polite" className="space-y-4">
        <p className="text-sm font-semibold text-slate-800">
          {t.loadingAirQuality}
        </p>
        <div
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
          aria-hidden="true"
        >
          <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
        <div
          className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (!errorKind) {
    return null;
  }

  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-300 bg-red-50 p-6 text-red-950"
    >
      <div className="flex items-start gap-3">
        {errorKind === 'offline' ? (
          <WifiOff
            className="mt-0.5 h-6 w-6 shrink-0 text-red-800"
            aria-hidden="true"
          />
        ) : (
          <AlertCircle
            className="mt-0.5 h-6 w-6 shrink-0 text-red-800"
            aria-hidden="true"
          />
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
            onClick={onRetry}
            className="mt-4 min-h-[40px] rounded-lg bg-red-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
          >
            {t.retryButton}
          </button>
        </div>
      </div>
    </div>
  );
}
