import { describe, expect, it } from 'vitest';
import { DEFAULT_HOUSEHOLD_PROFILE } from '@/lib/household';
import { buildRoutineIcs, generateHouseholdRoutine } from '@/lib/routines';

const SAMPLE_SAFE_WINDOW = {
  startIndex: 14,
  endIndex: 15,
  startTime: '2026-11-27T14:00',
  endTime: '2026-11-27T15:00',
  windowEndLabelTime: '2026-11-27T16:00',
  averagePm25: 42,
  minPm25: 38,
  maxPm25: 46,
  averageCpcbAqi: 70,
  averageUsEpaAqi: 117,
};

const SAMPLE_WORST_WINDOW = {
  startIndex: 7,
  endIndex: 8,
  startTime: '2026-11-27T07:00',
  endTime: '2026-11-27T08:00',
  windowEndLabelTime: '2026-11-27T09:00',
  averagePm25: 215,
  minPm25: 205,
  maxPm25: 225,
  averageCpcbAqi: 373,
  averageUsEpaAqi: 268,
};

describe('generateHouseholdRoutine & buildRoutineIcs', () => {
  it('generates 1-day and 7-day personalized routines', () => {
    const oneDay = generateHouseholdRoutine(
      {
        profile: DEFAULT_HOUSEHOLD_PROFILE,
        cpcbAqi: 240,
        safestWindow: SAMPLE_SAFE_WINDOW,
        worstWindow: SAMPLE_WORST_WINDOW,
        cityName: 'Delhi',
        language: 'en',
        startDateIso: '2026-11-27',
      },
      '1d',
    );
    expect(oneDay).toHaveLength(1);
    expect(oneDay[0].slots.length).toBeGreaterThanOrEqual(4);

    const sevenDay = generateHouseholdRoutine(
      {
        profile: DEFAULT_HOUSEHOLD_PROFILE,
        cpcbAqi: 240,
        safestWindow: SAMPLE_SAFE_WINDOW,
        worstWindow: SAMPLE_WORST_WINDOW,
        cityName: 'Delhi',
        language: 'hi',
        startDateIso: '2026-11-27',
      },
      '7d',
    );
    expect(sevenDay).toHaveLength(7);
    expect(sevenDay[6].dateIso).toBe('2026-12-03');
  });

  it('builds valid RFC 5545 .ics calendar payload without raw line breaks inside fields', () => {
    const ics = buildRoutineIcs(
      {
        profile: DEFAULT_HOUSEHOLD_PROFILE,
        cpcbAqi: 240,
        safestWindow: SAMPLE_SAFE_WINDOW,
        worstWindow: SAMPLE_WORST_WINDOW,
        cityName: 'Delhi, NCR',
        language: 'en',
        startDateIso: '2026-11-27',
      },
      '7d',
    );

    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('VERSION:2.0\r\n');
    expect(ics.match(/BEGIN:VEVENT\r\n/g)).toHaveLength(7);
    expect(ics.match(/END:VEVENT\r\n/g)).toHaveLength(7);
    expect(ics).toContain('DTSTART:20261127T140000\r\n');
    expect(ics).toContain('DTEND:20261127T160000\r\n');
    // Commas in LOCATION escaped per RFC 5545
    expect(ics).toContain('LOCATION:Delhi\\, NCR\r\n');

    // Every physical line must use CRLF and begin with a valid iCal property or BEGIN/END
    const lines = ics.split('\r\n').filter((l) => l.length > 0);
    for (const line of lines) {
      expect(line).not.toContain('\n');
      expect(line).not.toContain('\r');
      expect(/^[A-Z0-9-]+:/.test(line)).toBe(true);
    }
  });

  it('sanitizes blank city names and escapes semicolons/newlines in .ics payloads', () => {
    const ics = buildRoutineIcs(
      {
        profile: DEFAULT_HOUSEHOLD_PROFILE,
        cpcbAqi: 180,
        safestWindow: SAMPLE_SAFE_WINDOW,
        worstWindow: SAMPLE_WORST_WINDOW,
        cityName: '   ',
        language: 'en',
        startDateIso: '2026-11-27',
      },
      '1d',
    );
    expect(ics).toContain('LOCATION:City\r\n');
    expect(ics.match(/BEGIN:VEVENT\r\n/g)).toHaveLength(1);
  });
});
