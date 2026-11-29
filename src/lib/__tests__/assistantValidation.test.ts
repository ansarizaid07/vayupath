import { describe, expect, it } from 'vitest';
import { validateAssistantRequest } from '@/lib/assistantValidation';

describe('validateAssistantRequest', () => {
  it('accepts a valid request payload and sanitizes control characters', () => {
    const result = validateAssistantRequest({
      question: 'When should we open\t windows?',
      language: 'en',
      cityName: 'Delhi',
      cpcbAqi: 240,
      usEpaAqi: 205,
      pm25: 99.44,
      safestWindowRange: '2 PM – 4 PM',
      worstWindowRange: '7 AM – 9 AM',
      profile: { adults: 2, childrenUnder12: 1, hasAirPurifier: true },
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.question).toBe('When should we open  windows?');
      expect(result.data.pm25).toBe(99.4);
      expect(result.data.profile.hasAirPurifier).toBe(true);
      expect(result.data.profile.cookingFuel).toBe('lpg_induction');
    }
  });

  it('rejects non-object, empty question, invalid language, and out-of-range metrics', () => {
    expect(validateAssistantRequest(null).ok).toBe(false);
    expect(validateAssistantRequest(['bad']).ok).toBe(false);

    const emptyQ = validateAssistantRequest({ question: '   ' });
    expect(emptyQ.ok).toBe(false);

    const longQ = validateAssistantRequest({ question: 'a'.repeat(501) });
    expect(longQ.ok).toBe(false);

    const invalidFields = validateAssistantRequest({
      question: 'Valid question',
      language: 'fr',
      cpcbAqi: -10,
      pm25: 9999,
      profile: 'not-an-object',
    });
    expect(invalidFields.ok).toBe(false);
    if (!invalidFields.ok) {
      expect(invalidFields.details?.length).toBeGreaterThanOrEqual(4);
    }
  });
});
