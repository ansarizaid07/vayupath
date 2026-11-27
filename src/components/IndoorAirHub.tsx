'use client';

import { useState } from 'react';
import { Fan, Sparkles } from 'lucide-react';
import type { Language } from '@/lib/i18n';
import { PHASE_B_TRANSLATIONS } from '@/lib/i18nPhaseB';
import {
  calculateRoomAch,
  PURIFIER_PRESETS,
  ZERO_COST_INDOOR_HACKS,
  type DimensionUnit,
  type PurifierPresetId,
} from '@/lib/indoor';

interface IndoorAirHubProps {
  language: Language;
}

export function IndoorAirHub({ language }: IndoorAirHubProps) {
  const [activeTab, setActiveTab] = useState<'sizer' | 'hacks'>('sizer');
  const [unit, setUnit] = useState<DimensionUnit>('ft');
  const [length, setLength] = useState<string>('12');
  const [width, setWidth] = useState<string>('10');
  const [height, setHeight] = useState<string>('10');
  const [presetId, setPresetId] = useState<PurifierPresetId>('diy_cr_box');
  const [customCfm, setCustomCfm] = useState<string>('220');

  const t = PHASE_B_TRANSLATIONS[language].indoor;
  const activePreset =
    PURIFIER_PRESETS.find((p) => p.id === presetId) ?? PURIFIER_PRESETS[0];

  const effectiveCfm =
    presetId === 'custom' ? Number(customCfm) : activePreset.cadrCfm;

  const achResult = calculateRoomAch({
    length: Number(length),
    width: Number(width),
    height: Number(height),
    unit,
    cadrCfm: effectiveCfm,
  });

  function handleUnitSwitch(nextUnit: DimensionUnit) {
    if (nextUnit === unit) return;
    const factor = nextUnit === 'm' ? 0.3048 : 1 / 0.3048;
    const convert = (val: string) => {
      const n = Number(val);
      return Number.isFinite(n) && n > 0 ? (n * factor).toFixed(1) : val;
    };
    setLength(convert(length));
    setWidth(convert(width));
    setHeight(convert(height));
    setUnit(nextUnit);
  }

  return (
    <section
      aria-labelledby="indoor-hub-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3
          id="indoor-hub-heading"
          className="text-lg font-bold text-slate-950"
        >
          {t.heading}
        </h3>

        <div
          role="tablist"
          aria-label={t.heading}
          className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-0.5"
        >
          <button
            type="button"
            role="tab"
            id="indoor-tab-sizer"
            aria-selected={activeTab === 'sizer'}
            aria-controls="indoor-panel-sizer"
            onClick={() => setActiveTab('sizer')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 sm:text-sm ${
              activeTab === 'sizer'
                ? 'bg-slate-900 text-white'
                : 'text-slate-800 hover:bg-slate-200'
            }`}
          >
            <Fan className="h-4 w-4" aria-hidden="true" />
            <span>{t.tabSizer}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="indoor-tab-hacks"
            aria-selected={activeTab === 'hacks'}
            aria-controls="indoor-panel-hacks"
            onClick={() => setActiveTab('hacks')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 sm:text-sm ${
              activeTab === 'hacks'
                ? 'bg-slate-900 text-white'
                : 'text-slate-800 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.tabHacks}</span>
          </button>
        </div>
      </div>

      {activeTab === 'sizer' && (
        <div
          id="indoor-panel-sizer"
          role="tabpanel"
          aria-labelledby="indoor-tab-sizer"
          className="mt-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-slate-700 uppercase">
              {t.unitLabel}
            </span>
            <div className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5">
              {(['ft', 'm'] as DimensionUnit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  aria-pressed={unit === u}
                  onClick={() => handleUnitSwitch(u)}
                  className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 ${
                    unit === u
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  {u === 'ft' ? t.unitFt : t.unitM}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label
                htmlFor="room-length"
                className="block text-xs font-bold text-slate-800"
              >
                {t.lengthLabel} ({unit})
              </label>
              <input
                id="room-length"
                type="number"
                min="1"
                step="0.5"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 focus:bg-white focus:outline-2 focus:outline-slate-950"
              />
            </div>
            <div>
              <label
                htmlFor="room-width"
                className="block text-xs font-bold text-slate-800"
              >
                {t.widthLabel} ({unit})
              </label>
              <input
                id="room-width"
                type="number"
                min="1"
                step="0.5"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 focus:bg-white focus:outline-2 focus:outline-slate-950"
              />
            </div>
            <div>
              <label
                htmlFor="room-height"
                className="block text-xs font-bold text-slate-800"
              >
                {t.heightLabel} ({unit})
              </label>
              <input
                id="room-height"
                type="number"
                min="1"
                step="0.5"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 focus:bg-white focus:outline-2 focus:outline-slate-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="purifier-preset"
                className="block text-xs font-bold text-slate-800"
              >
                {t.deviceLabel}
              </label>
              <select
                id="purifier-preset"
                value={presetId}
                onChange={(e) =>
                  setPresetId(e.target.value as PurifierPresetId)
                }
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 focus:bg-white focus:outline-2 focus:outline-slate-950"
              >
                {PURIFIER_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {language === 'hi' ? preset.labelHi : preset.labelEn}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs font-medium text-slate-600">
                {language === 'hi' ? activePreset.noteHi : activePreset.noteEn}
              </p>
            </div>

            {presetId === 'custom' && (
              <div>
                <label
                  htmlFor="custom-cfm"
                  className="block text-xs font-bold text-slate-800"
                >
                  {t.customCfmLabel}
                </label>
                <input
                  id="custom-cfm"
                  type="number"
                  min="10"
                  step="10"
                  value={customCfm}
                  onChange={(e) => setCustomCfm(e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 focus:bg-white focus:outline-2 focus:outline-slate-950"
                />
              </div>
            )}
          </div>

          {achResult ? (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold text-emerald-900">
                    {t.achResultLabel}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tabular-nums">
                    {achResult.ach} ACH
                  </p>
                  <span className="mt-1 inline-block rounded-full border border-emerald-400 bg-white px-2.5 py-0.5 text-xs font-bold text-emerald-950">
                    {t.ratings[achResult.rating]}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-900">
                    {t.timeTo80Label}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tabular-nums">
                    ~{achResult.minutesTo80PercentReduction} {t.minutesUnit}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-900">
                    {t.roomVolumeLabel}
                  </p>
                  <p className="mt-1 text-lg font-bold tabular-nums">
                    {achResult.volumeFt3} ft³ ({achResult.volumeM3} m³)
                  </p>
                  <p className="text-xs font-medium text-emerald-900 tabular-nums">
                    CADR: {achResult.cadrCfm} CFM ({achResult.cadrM3h} m³/h)
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-emerald-900">
                {t.targetAchHint}
              </p>
            </div>
          ) : (
            <p role="alert" className="text-sm font-semibold text-red-800">
              {t.invalidDimensions}
            </p>
          )}
        </div>
      )}

      {activeTab === 'hacks' && (
        <div
          id="indoor-panel-hacks"
          role="tabpanel"
          aria-labelledby="indoor-tab-hacks"
          className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2"
        >
          {ZERO_COST_INDOOR_HACKS.map((hack) => (
            <article
              key={hack.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <span className="inline-block rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-900">
                {language === 'hi' ? hack.tagHi : hack.tagEn}
              </span>
              <h4 className="mt-2 text-sm font-bold text-slate-950">
                {language === 'hi' ? hack.titleHi : hack.titleEn}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
                {language === 'hi' ? hack.detailHi : hack.detailEn}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
