/**
 * Strict runtime payload validator and sanitizer for POST /api/assistant.
 */

import { DEFAULT_HOUSEHOLD_PROFILE } from '@/constants/household';
import {
  MAX_CITY_NAME_LENGTH,
  MAX_QUESTION_LENGTH,
  MAX_WINDOW_LABEL_LENGTH,
} from '@/constants/knowledgeBase';
import { sanitizeHouseholdProfile } from '@/lib/household';
import type { AssistantRequestContext, ValidationResult } from '@/types/assistant';
import type { HouseholdProfile } from '@/types/household';
import type { Language } from '@/types/i18n';

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
}

/**
 * Validates and sanitizes an incoming JSON body for `/api/assistant`.
 * Rejects malformed payloads, invalid primitive types, out-of-range numbers,
 * and oversized strings with structured 400 error messages.
 *
 * @param payload - Untrusted parsed JSON body from the HTTP request.
 * @returns Discriminated `ValidationResult<AssistantRequestContext>`.
 */
export function validateAssistantRequest(
  payload: unknown,
): ValidationResult<AssistantRequestContext> {
  if (!isPlainRecord(payload)) {
    return {
      ok: false,
      error: 'Request body must be a JSON object.',
    };
  }

  const errors: string[] = [];

  if (typeof payload.question !== 'string') {
    errors.push('Field "question" must be a non-empty string.');
  } else {
    const cleanQ = stripControlChars(payload.question);
    if (cleanQ.length === 0) {
      errors.push('Field "question" cannot be empty.');
    } else if (cleanQ.length > MAX_QUESTION_LENGTH) {
      errors.push(
        `Field "question" exceeds maximum length of ${MAX_QUESTION_LENGTH} characters.`,
      );
    }
  }

  let language: Language = 'en';
  if (payload.language !== undefined) {
    if (payload.language !== 'en' && payload.language !== 'hi') {
      errors.push('Field "language" must be either "en" or "hi".');
    } else {
      language = payload.language;
    }
  }

  let cityName = 'Delhi';
  if (payload.cityName !== undefined) {
    if (typeof payload.cityName !== 'string') {
      errors.push('Field "cityName" must be a string.');
    } else {
      const cleaned = stripControlChars(payload.cityName);
      if (cleaned.length === 0 || cleaned.length > MAX_CITY_NAME_LENGTH) {
        errors.push(
          `Field "cityName" must be 1 to ${MAX_CITY_NAME_LENGTH} characters.`,
        );
      } else {
        cityName = cleaned;
      }
    }
  }

  const parseNonNegativeMetric = (
    raw: unknown,
    fieldName: string,
    fallback: number,
    maxLimit: number,
  ): number => {
    if (raw === undefined) return fallback;
    if (
      typeof raw !== 'number' ||
      !Number.isFinite(raw) ||
      raw < 0 ||
      raw > maxLimit
    ) {
      errors.push(
        `Field "${fieldName}" must be a finite number between 0 and ${maxLimit}.`,
      );
      return fallback;
    }
    return raw;
  };

  const cpcbAqi = Math.round(
    parseNonNegativeMetric(payload.cpcbAqi, 'cpcbAqi', 180, 1000),
  );
  const usEpaAqi = Math.round(
    parseNonNegativeMetric(payload.usEpaAqi, 'usEpaAqi', 205, 1000),
  );
  const pm25 = Number(
    parseNonNegativeMetric(payload.pm25, 'pm25', 84, 2000).toFixed(1),
  );

  const parseWindowRange = (
    raw: unknown,
    fieldName: string,
    fallback: string,
  ): string => {
    if (raw === undefined) return fallback;
    if (typeof raw !== 'string') {
      errors.push(`Field "${fieldName}" must be a string.`);
      return fallback;
    }
    const cleaned = stripControlChars(raw);
    if (cleaned.length === 0 || cleaned.length > MAX_WINDOW_LABEL_LENGTH) {
      errors.push(
        `Field "${fieldName}" must be 1 to ${MAX_WINDOW_LABEL_LENGTH} characters.`,
      );
      return fallback;
    }
    return cleaned;
  };

  const safestWindowRange = parseWindowRange(
    payload.safestWindowRange,
    'safestWindowRange',
    '2 PM – 4 PM',
  );
  const worstWindowRange = parseWindowRange(
    payload.worstWindowRange,
    'worstWindowRange',
    '7 AM – 9 AM',
  );

  let profile: HouseholdProfile = { ...DEFAULT_HOUSEHOLD_PROFILE };
  if (payload.profile !== undefined) {
    if (!isPlainRecord(payload.profile)) {
      errors.push('Field "profile" must be an object.');
    } else {
      profile = sanitizeHouseholdProfile(
        payload.profile as Partial<HouseholdProfile>,
      );
    }
  }

  if (errors.length > 0) {
    return {
      ok: false,
      error: 'Invalid assistant request payload.',
      details: errors,
    };
  }

  return {
    ok: true,
    data: {
      question: stripControlChars(payload.question as string),
      language,
      cityName,
      cpcbAqi,
      usEpaAqi,
      pm25,
      safestWindowRange,
      worstWindowRange,
      profile,
    },
  };
}
