import { describe, expect, it } from 'vitest';
import { generateFallbackAssistantResponse } from '@/lib/fallbackAssistant';
import { DEFAULT_HOUSEHOLD_PROFILE } from '@/lib/household';

describe('generateFallbackAssistantResponse', () => {
  it('returns grounded English response with action items and citations', () => {
    const res = generateFallbackAssistantResponse({
      question: 'When is it safest to open windows today?',
      language: 'en',
      cityName: 'Delhi',
      cpcbAqi: 265,
      usEpaAqi: 215,
      pm25: 109.5,
      safestWindowRange: '2 PM – 4 PM',
      worstWindowRange: '7 AM – 9 AM',
      profile: DEFAULT_HOUSEHOLD_PROFILE,
    });

    expect(res.mode).toBe('fallback');
    expect(res.answer).toContain('Delhi');
    expect(res.answer).toContain('265');
    expect(res.answer).toContain('2 PM – 4 PM');
    expect(res.actionItems.length).toBeGreaterThanOrEqual(2);
    expect(res.citations.length).toBeGreaterThanOrEqual(1);
    expect(res.disclaimer.toLowerCase()).toContain('not medical advice');
  });

  it('returns grounded Hindi response for mask and kids/seniors queries', () => {
    const maskReply = generateFallbackAssistantResponse({
      question: 'N95 मास्क पहनते समय सही सील कैसे जांचें?',
      language: 'hi',
      cityName: 'दिल्ली',
      cpcbAqi: 320,
      usEpaAqi: 245,
      pm25: 146,
      safestWindowRange: '2 PM – 4 PM',
      worstWindowRange: '7 AM – 9 AM',
      profile: {
        ...DEFAULT_HOUSEHOLD_PROFILE,
        asthmaOrRespiratorySensitivity: true,
      },
    });

    expect(maskReply.mode).toBe('fallback');
    expect(maskReply.answer).toContain('N95');
    expect(maskReply.answer).toContain('दिल्ली');
    expect(maskReply.actionItems.length).toBeGreaterThanOrEqual(2);
    expect(maskReply.disclaimer).toContain('चिकित्सीय सलाह नहीं');

    const generalReply = generateFallbackAssistantResponse({
      question: 'आज का सारांश बताएं',
      language: 'hi',
      cityName: 'लखनऊ',
      cpcbAqi: 210,
      usEpaAqi: 180,
      pm25: 93,
      safestWindowRange: '1 PM – 3 PM',
      worstWindowRange: '6 AM – 8 AM',
      profile: DEFAULT_HOUSEHOLD_PROFILE,
    });

    expect(generalReply.mode).toBe('fallback');
    expect(generalReply.answer).toContain('लखनऊ');
    expect(generalReply.suggestedQuestions.length).toBeGreaterThanOrEqual(2);
  });
});
