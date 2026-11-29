'use client';

import { useState } from 'react';
import {
  DEFAULT_ROOM_DIMENSIONS,
  FT_TO_M,
  PURIFIER_PRESETS,
} from '@/constants/indoor';
import { pickLocalized, TRANSLATIONS } from '@/lib/i18n';
import { calculateRoomAch } from '@/lib/indoor';
import type { Language } from '@/types/i18n';
import type { DimensionUnit, PurifierPresetId } from '@/types/indoor';
import { AchResultCard } from './AchResultCard';

interface RoomAchSizerProps {
  language: Language;
}

export function RoomAchSizer({ language }: RoomAchSizerProps) {
  const [unit, setUnit] = useState<DimensionUnit>('ft');
  const [length, setLength] = useState<string>(DEFAULT_ROOM_DIMENSIONS.length);
  const [width, setWidth] = useState<string>(DEFAULT_ROOM_DIMENSIONS.width);
  const [height, setHeight] = useState<string>(DEFAULT_ROOM_DIMENSIONS.height);
  const [presetId, setPresetId] = useState<PurifierPresetId>('diy_cr_box');
  const [customCfm, setCustomCfm] = useState<string>(
    DEFAULT_ROOM_DIMENSIONS.customCfm,
  );

  const t = TRANSLATIONS[language].indoor;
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

  function handleUnitSwitch(nextUnit: DimensionUnit): void {
    if (nextUnit === unit) return;
    const factor = nextUnit === 'm' ? FT_TO_M : 1 / FT_TO_M;
    const convert = (val: string): string => {
      const n = Number(val);
      return Number.isFinite(n) && n > 0 ? (n * factor).toFixed(1) : val;
    };
    setLength(convert(length));
    setWidth(convert(width));
    setHeight(convert(height));
    setUnit(nextUnit);
  }

  return (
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
        {(
          [
            { id: 'room-length', label: t.lengthLabel, value: length, set: setLength },
            { id: 'room-width', label: t.widthLabel, value: width, set: setWidth },
            { id: 'room-height', label: t.heightLabel, value: height, set: setHeight },
          ] as const
        ).map((field) => (
          <div key={field.id}>
            <label
              htmlFor={field.id}
              className="block text-xs font-bold text-slate-800"
            >
              {field.label} ({unit})
            </label>
            <input
              id={field.id}
              type="number"
              min="1"
              step="0.5"
              value={field.value}
              onChange={(e) => field.set(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 focus:bg-white focus:outline-2 focus:outline-slate-950"
            />
          </div>
        ))}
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
            onChange={(e) => setPresetId(e.target.value as PurifierPresetId)}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 focus:bg-white focus:outline-2 focus:outline-slate-950"
          >
            {PURIFIER_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {pickLocalized(preset.labelEn, preset.labelHi, language)}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs font-medium text-slate-600">
            {pickLocalized(activePreset.noteEn, activePreset.noteHi, language)}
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

      <AchResultCard achResult={achResult} t={t} />
    </div>
  );
}
