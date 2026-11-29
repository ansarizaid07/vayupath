import { GoogleGenAI, Type, type Schema } from '@google/genai';
import { NextResponse } from 'next/server';
import {
  GEMINI_MODEL_ID,
  GEMINI_TEMPERATURE,
  GEMINI_TIMEOUT_MS,
  KNOWLEDGE_BASE_ENTRIES,
} from '@/constants/knowledgeBase';
import { validateAssistantRequest } from '@/lib/assistantValidation';
import { generateFallbackAssistantResponse } from '@/lib/fallbackAssistant';
import type { AssistantStructuredResponse } from '@/types/assistant';

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    answer: {
      type: Type.STRING,
      description:
        'Concise, practical, grounded answer tailored to the user city, live AQI, safest window, and household profile.',
    },
    actionItems: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2 to 4 concrete, actionable steps.',
    },
    citations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'Authoritative source names referenced from the local knowledge base (e.g., CPCB India, US EPA, WHO, Berkeley Earth).',
    },
    disclaimer: {
      type: Type.STRING,
      description:
        'Non-medical awareness-only disclaimer in the requested language.',
    },
    suggestedQuestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2 to 3 short follow-up questions in the requested language.',
    },
  },
  required: [
    'answer',
    'actionItems',
    'citations',
    'disclaimer',
    'suggestedQuestions',
  ],
};

export async function POST(request: Request): Promise<NextResponse> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Malformed JSON body.' },
      { status: 400 },
    );
  }

  const validation = validateAssistantRequest(rawBody);
  if (!validation.ok) {
    return NextResponse.json(
      { error: validation.error, details: validation.details },
      { status: 400 },
    );
  }

  const ctx = validation.data;
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json(generateFallbackAssistantResponse(ctx));
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const kbDigest = KNOWLEDGE_BASE_ENTRIES.map(
      (e) =>
        `- [${e.sourceLabel}] ${e.titleEn}: ${e.summaryEn} Key facts: ${e.factsEn.join(' ')}`,
    ).join('\n');

    const systemInstruction = [
      'You are VayuPath, an urban air quality awareness and daily planning assistant for families in Indian cities.',
      'STRICT RULES:',
      '1. Ground every recommendation ONLY in the provided Knowledge Base and live context below.',
      '2. NEVER give medical diagnoses, prescriptions, or clinical advice. Always frame guidance as awareness & daily planning only.',
      `3. Respond completely in ${ctx.language === 'hi' ? 'Hindi (Devanagari script)' : 'English'}.`,
      '4. Reference exact live numbers (CPCB AQI, US EPA AQI, safest 2h window, worst 2h window) when relevant.',
      '',
      'KNOWLEDGE BASE:',
      kbDigest,
    ].join('\n');

    const userPrompt = JSON.stringify({
      city: ctx.cityName,
      liveCpcbAqi: ctx.cpcbAqi,
      liveUsEpaAqi: ctx.usEpaAqi,
      livePm25UgM3: ctx.pm25,
      safest2HourVentilationWindow: ctx.safestWindowRange,
      peakSmog2HourWindow: ctx.worstWindowRange,
      householdProfile: ctx.profile,
      language: ctx.language,
      userQuestion: ctx.question,
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(
        () => reject(new Error('Gemini request timeout')),
        GEMINI_TIMEOUT_MS,
      ),
    );

    const response = await Promise.race([
      ai.models.generateContent({
        model: GEMINI_MODEL_ID,
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          temperature: GEMINI_TEMPERATURE,
        },
      }),
      timeoutPromise,
    ]);

    const text = response.text;
    if (!text) {
      return NextResponse.json(generateFallbackAssistantResponse(ctx));
    }

    const parsed = JSON.parse(text) as Omit<
      AssistantStructuredResponse,
      'mode'
    >;
    if (
      typeof parsed.answer !== 'string' ||
      !Array.isArray(parsed.actionItems)
    ) {
      return NextResponse.json(generateFallbackAssistantResponse(ctx));
    }

    const fallback = generateFallbackAssistantResponse(ctx);
    const structured: AssistantStructuredResponse = {
      answer: parsed.answer,
      actionItems: parsed.actionItems.slice(0, 5),
      citations:
        Array.isArray(parsed.citations) && parsed.citations.length > 0
          ? parsed.citations
          : ['CPCB India', 'WHO Air Quality Guidelines (2021)'],
      disclaimer:
        typeof parsed.disclaimer === 'string' && parsed.disclaimer.trim()
          ? parsed.disclaimer
          : fallback.disclaimer,
      suggestedQuestions:
        Array.isArray(parsed.suggestedQuestions) &&
        parsed.suggestedQuestions.length > 0
          ? parsed.suggestedQuestions.slice(0, 3)
          : fallback.suggestedQuestions,
      mode: 'gemini',
    };

    return NextResponse.json(structured);
  } catch {
    return NextResponse.json(generateFallbackAssistantResponse(ctx));
  }
}
