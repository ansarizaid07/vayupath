'use client';

import { useState } from 'react';
import { Bot, Send } from 'lucide-react';
import { formatHourLabel } from '@/lib/aqi';
import { TRANSLATIONS } from '@/lib/i18n';
import type { VentilationWindow } from '@/types/aqi';
import type { AssistantStructuredResponse } from '@/types/assistant';
import type { HouseholdProfile } from '@/types/household';
import type { Language } from '@/types/i18n';
import { AssistantReplyCard } from './AssistantReplyCard';

interface AssistantPanelProps {
  cityName: string;
  cpcbAqi: number;
  usEpaAqi: number;
  pm25: number;
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  profile: HouseholdProfile;
  language: Language;
}

export function AssistantPanel({
  cityName,
  cpcbAqi,
  usEpaAqi,
  pm25,
  safestWindow,
  worstWindow,
  profile,
  language,
}: AssistantPanelProps) {
  const [question, setQuestion] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [reply, setReply] = useState<AssistantStructuredResponse | null>(null);

  const t = TRANSLATIONS[language].assistant;
  const safestRange = `${formatHourLabel(safestWindow.startTime)} – ${formatHourLabel(safestWindow.windowEndLabelTime)}`;
  const worstRange = `${formatHourLabel(worstWindow.startTime)} – ${formatHourLabel(worstWindow.windowEndLabelTime)}`;

  async function askAssistant(promptText: string): Promise<void> {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    setIsSending(true);
    setQuestion(trimmed);

    const payload = {
      question: trimmed,
      language,
      cityName,
      cpcbAqi,
      usEpaAqi,
      pm25,
      safestWindowRange: safestRange,
      worstWindowRange: worstRange,
      profile,
    };

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Assistant HTTP ${response.status}`);
      }
      const data = (await response.json()) as AssistantStructuredResponse;
      setReply(data);
    } catch {
      const { generateFallbackAssistantResponse } = await import(
        '@/lib/fallbackAssistant'
      );
      setReply(generateFallbackAssistantResponse(payload));
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      aria-labelledby="assistant-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex items-start gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
          <Bot className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3
            id="assistant-heading"
            className="text-lg font-bold text-slate-950"
          >
            {t.heading}
          </h3>
          <p className="text-xs text-slate-700 sm:text-sm">{t.subheading}</p>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-2 text-xs font-bold text-slate-700 uppercase">
          {t.quickPromptsLabel}
        </p>
        <div className="flex flex-wrap gap-2">
          {t.quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isSending}
              onClick={() => void askAssistant(prompt)}
              className="min-h-[36px] rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-left text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-200 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-slate-950"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void askAssistant(question);
        }}
        className="mt-4 flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="assistant-question-input" className="sr-only">
          {t.inputLabel}
        </label>
        <input
          id="assistant-question-input"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.inputPlaceholder}
          className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-950 placeholder:text-slate-600 focus:bg-white focus:outline-2 focus:outline-slate-950"
        />
        <button
          type="submit"
          disabled={isSending || question.trim().length === 0}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSending ? t.sending : t.sendButton}</span>
        </button>
      </form>

      {reply && (
        <AssistantReplyCard
          reply={reply}
          isSending={isSending}
          onSelectFollowUp={(q) => void askAssistant(q)}
          t={t}
        />
      )}
    </section>
  );
}
