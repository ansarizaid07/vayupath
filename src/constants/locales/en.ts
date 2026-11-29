import type { AppTranslations } from '@/types/i18n';

export const EN_TRANSLATIONS: AppTranslations = {
  appTitle: 'VayuPath',
  appSubtitle: 'Urban Air Quality Planner',
  skipToMain: 'Skip to main content',
  languageLabel: 'Select language',
  disclaimerBanner:
    'For awareness and daily planning only — not medical advice.',
  citySelectorHeading: 'Choose or search an Indian city',
  searchPlaceholder: 'Search city (e.g., Jaipur, Gurugram, Noida)...',
  searchButton: 'Search',
  searching: 'Searching...',
  noCitiesFound: 'No matching cities found. Try another spelling.',
  searchError: 'Could not search cities right now.',
  quickCitiesLabel: 'Quick-select cities',
  refreshButton: 'Refresh data',
  loadingAirQuality: 'Loading live hourly air quality...',
  offlineTitle: 'You appear to be offline',
  offlineDescription:
    'Reconnect to the internet to fetch live hourly Open-Meteo air quality data.',
  errorTitle: 'Unable to load air quality data',
  errorDescription:
    'The Open-Meteo service could not be reached right now. Please try again.',
  retryButton: 'Try again',
  boundaryErrorTitle: 'Something went wrong displaying VayuPath',
  boundaryErrorDescription:
    'A temporary rendering issue occurred. Your saved household profile remains safe on this device.',
  modeledDataNote: 'Modeled outdoor hourly data (Open-Meteo CAMS)',
  localTimeLabel: 'Current local hour',
  cpcbCardTitle: 'India CPCB AQI',
  cpcbCardSubtitle: '6-pollutant NAQI scale (0–500)',
  usEpaCardTitle: 'US EPA AQI',
  usEpaCardSubtitle: '2024 PM2.5 & PM10 scale (0–500)',
  dominantPollutantLabel: 'Dominant pollutant',
  pollutantBreakdownHeading: 'Hourly pollutant levels & CPCB sub-indices',
  subIndexLabel: 'Sub-index',
  unavailable: 'N/A',
  explainerToggleTitle: 'Why do CPCB and US EPA numbers differ?',
  explainerIntro:
    'Both cards measure the exact same outdoor air concentrations, but apply different national breakpoint scales and pollutant sets.',
  explainerPoints: [
    {
      title: 'Stricter US EPA PM2.5 thresholds (2024)',
      body: 'At 60 µg/m³ PM2.5, India CPCB rates air as 100 (Satisfactory), whereas the 2024 US EPA scale rates the same 60 µg/m³ as ~154 (Unhealthy).',
    },
    {
      title: 'Pollutant coverage',
      body: 'India CPCB checks 6 pollutants (PM2.5, PM10, NO₂, SO₂, CO, O₃) and reports the highest sub-index; this US EPA card tracks PM2.5 and PM10.',
    },
    {
      title: 'Modeled outdoor data vs. health advice',
      body: 'Hourly values come from Open-Meteo atmospheric modeling, not a personal sensor or clinical diagnosis. Always consult a doctor for medical symptoms.',
    },
  ],
  explainerDisclaimer:
    'Note: Official 24-hour regulatory AQI uses 24-hour rolling averages; hourly values here support day-to-day ventilation planning.',
  rhythmHeading: '24-Hour Air Rhythm & Ventilation Window',
  rhythmSubheading:
    'Hourly PM2.5 forecast for the next 24 hours showing when outdoor air is cleanest or heaviest.',
  safestWindowTitle: 'Safest 2-Hour Window',
  safestWindowHint:
    'Best slot to open windows for cross-ventilation or step out.',
  worstWindowTitle: 'Peak-Smog 2-Hour Window',
  worstWindowHint:
    'Keep windows closed and avoid strenuous outdoor activity.',
  avgPm25Label: 'Avg PM2.5',
  cpcbLabel: 'CPCB',
  usEpaLabel: 'US EPA',
  chartInstruction:
    'Hover, tap, or tab across any hour bar to inspect exact PM2.5, CPCB, and US EPA values.',
  chartSummaryTitle: '24-hour accessible summary',
  chartBarAriaPrefix: 'Hour',
  selectedHourLabel: 'Selected hour details',
  dataSourceFooter:
    'Live hourly atmospheric data via Open-Meteo Air Quality & Geocoding APIs. CPCB NAQI (2014) and US EPA (2024) formulas.',
  cpcbCategories: {
    good: {
      label: 'Good',
      guidance: 'Minimal impact — suitable for normal outdoor activities.',
    },
    satisfactory: {
      label: 'Satisfactory',
      guidance: 'Acceptable outdoor air for most families.',
    },
    moderate: {
      label: 'Moderate',
      guidance:
        'Prefer shorter outdoor exertion; ventilate during cleanest window.',
    },
    poor: {
      label: 'Poor',
      guidance:
        'Limit prolonged outdoor exertion; keep doors shut during peak smog.',
    },
    very_poor: {
      label: 'Very Poor',
      guidance:
        'Stay indoors during peak hours; use well-fitted N95/N99 outdoors.',
    },
    severe: {
      label: 'Severe',
      guidance:
        'Avoid outdoor exertion; keep indoor spaces sealed until cleaner hours.',
    },
  },
  usEpaCategories: {
    good: {
      label: 'Good',
      guidance: 'Air quality poses little or no risk.',
    },
    moderate: {
      label: 'Moderate',
      guidance: 'Acceptable; unusually sensitive people should pace exertion.',
    },
    usg: {
      label: 'Sensitive Groups',
      guidance:
        'Children, seniors, and sensitive adults should reduce outdoor time.',
    },
    unhealthy: {
      label: 'Unhealthy',
      guidance: 'Everyone should shorten vigorous outdoor activity.',
    },
    very_unhealthy: {
      label: 'Very Unhealthy',
      guidance:
        'Move exercise indoors and ventilate only in the cleanest window.',
    },
    hazardous: {
      label: 'Hazardous',
      guidance: 'Stay indoors with filtered air and keep outdoor exposure minimal.',
    },
  },
  pollutants: {
    pm2_5: { short: 'PM2.5', name: 'Fine Particulate Matter' },
    pm10: { short: 'PM10', name: 'Coarse Particulate Matter' },
    no2: { short: 'NO₂', name: 'Nitrogen Dioxide' },
    so2: { short: 'SO₂', name: 'Sulphur Dioxide' },
    co: { short: 'CO', name: 'Carbon Monoxide' },
    o3: { short: 'O₃', name: 'Ozone' },
  },
  workbenchHeading: 'Family Action, Indoor Air & Community Hub',
  workbenchSubheading:
    'Personalize daily low-emission routines, size indoor filtration, simulate colony impact, and ask the grounded assistant.',
  methodologyButton: 'Methodology & Sources',
  tabs: {
    profileRoutine: 'Profile & Routine',
    indoorHub: 'Indoor Air Hub',
    community: 'Community & RWA',
    assistant: 'Ask VayuPath AI',
  },
  profiler: {
    heading: 'Household Risk Profiler',
    savedNote: 'Saved automatically on this device',
    resetButton: 'Reset defaults',
    adultsLabel: 'Adults',
    childrenLabel: 'Children (<12)',
    seniorsLabel: 'Seniors (60+)',
    sensitivityLabel: 'Asthma / Respiratory sensitivity in household',
    sensitivityHint: 'Adjusts exposure tier and indoor-first guidance',
    purifierLabel: 'Air purifier at home',
    yesLabel: 'Yes',
    noLabel: 'No',
    cookingLabel: 'Cooking fuel',
    cookingOptions: {
      lpg_induction: 'LPG / Induction',
      biomass: 'Biomass / Solid fuel',
    },
    commuteLabel: 'Primary daily commute',
    commuteOptions: {
      car: 'Car',
      two_wheeler: 'Two-wheeler',
      public_transit: 'Public Transit (Metro/Bus)',
      walk_cycle: 'Walk / Cycle',
      wfh: 'Work from Home',
    },
    estimateHeading: 'Indicative Daily PM2.5 Inhalation Estimate',
    effective24hLabel: '24h Weighted PM2.5',
    indoorPmLabel: 'Est. Indoor PM2.5',
    dailyMassLabel: 'Indicative Daily Dose',
    cigaretteEqLabel: 'Berkeley Earth Eq.',
    whoRatioLabel: 'vs. WHO 24h (15 µg/m³)',
    riskTierLabel: 'Profile Exposure Tier',
    riskTiers: {
      low: 'Low',
      moderate: 'Moderate',
      elevated: 'Elevated',
      high: 'High',
    },
    educationalDisclaimer:
      'Educational exposure model based on Berkeley Earth (~22 µg/m³ ≈ 1 cigarette/day) and WHO 2021 reference curves — NOT medical advice or a clinical measurement.',
  },
  routine: {
    heading: '1-Day & 7-Day Low-Emission Routine',
    subheading:
      'Anchored to your city’s live safest 2-hour ventilation window and household setup.',
    oneDayTab: '1-Day Plan',
    sevenDayTab: '7-Day Plan',
    exportIcsButton: 'Export to Google Calendar (.ics)',
    exportedNotice:
      'Calendar (.ics) downloaded — open to import into Google Calendar.',
  },
  indoor: {
    heading: 'Indoor Air Hub',
    tabSizer: 'Room ACH & DIY CR Box Sizer',
    tabHacks: 'Zero-Cost Indoor Air Hacks',
    unitLabel: 'Room unit',
    unitFt: 'Feet (ft)',
    unitM: 'Meters (m)',
    lengthLabel: 'Length',
    widthLabel: 'Width',
    heightLabel: 'Ceiling Height',
    deviceLabel: 'Purifier or DIY Setup',
    customCfmLabel: 'Custom CADR (CFM)',
    achResultLabel: 'Estimated Air Changes / Hour',
    timeTo80Label: 'Time to Reduce Indoor PM2.5 by 80%',
    minutesUnit: 'mins',
    roomVolumeLabel: 'Room Volume',
    targetAchHint: 'Aim for 4–6 ACH in bedrooms during Poor/Severe smog.',
    invalidDimensions:
      'Enter positive room dimensions and CADR to calculate ACH.',
    ratings: {
      low: 'Low (<2 ACH)',
      fair: 'Fair (2–4 ACH)',
      good: 'Good (4–6 ACH)',
      excellent: 'Strong (6+ ACH)',
    },
  },
  community: {
    heading: 'Community & RWA Impact Simulator',
    subheading:
      'Estimate monthly emissions avoided when colony households shift short private vehicle trips.',
    familiesLabel: 'Families in your colony / RWA participating',
    familiesUnit: 'families',
    tripsLabel:
      'Weekly car/scooter trips replaced with Metro, carpool, or WFH',
    tripsUnit: 'trips / week / family',
    co2SavedLabel: 'Monthly CO₂ Saved',
    pm25AvoidedLabel: 'Local Tailpipe PM2.5 Avoided',
    tripsAvoidedLabel: 'Monthly Trips Replaced',
    formulaTitle: 'Transparent Formula Breakdown',
    alertCardTitle: 'Bilingual Smog Alert Card (WhatsApp-Ready)',
    copyAlertButton: 'Copy / Share Bilingual Smog Alert Card',
    copiedAlertButton: 'Copied Bilingual Alert!',
    shareAlertButton: 'Share via Device',
  },
  assistant: {
    heading: 'Grounded VayuPath Assistant',
    subheading:
      'Ask about today’s AQI bands, N95 mask seal, ventilation windows, kids/seniors care, or low-emission swaps.',
    inputLabel: 'Ask a planning question',
    inputPlaceholder:
      'e.g., How do I check N95 mask fit, or when should kids go out today?',
    sendButton: 'Ask Assistant',
    sending: 'Thinking...',
    quickPromptsLabel: 'Suggested questions',
    quickPrompts: [
      'When is it safest to ventilate our home today?',
      'How should kids and seniors handle today’s AQI?',
      'How do we check N95/N99 mask fit properly?',
      'What low-emission swaps help most this week?',
    ],
    actionItemsTitle: 'Recommended Daily Actions',
    citationsTitle: 'Grounded Knowledge Sources',
    followUpsTitle: 'Follow-up questions',
    modeGeminiLabel: 'Gemini 3.5 Flash-Lite (Grounded)',
    modeFallbackLabel: 'Deterministic Grounded Engine (Offline-Safe)',
  },
  methodology: {
    title: 'Methodology & Authoritative Sources',
    subtitle:
      'Exact mathematical models and public references powering VayuPath — transparent and educational.',
    closeButton: 'Close',
    formulasHeading: 'Formulas Used in VayuPath',
    sourcesHeading: 'Reference Institutions & Guidelines',
    formulas: [
      {
        name: 'CPCB & US EPA AQI Sub-Index',
        equation:
          'I = ((I_Hi − I_Lo) / (BP_Hi − BP_Lo)) × (C − BP_Lo) + I_Lo',
        note: 'Overall AQI is the maximum pollutant sub-index. Open-Meteo CO (µg/m³) is divided by 1,000 to mg/m³ for CPCB.',
      },
      {
        name: 'Room ACH & 80% PM2.5 Decay',
        equation:
          'ACH = CADR (m³/h) / Volume (m³);  t_80% = ln(5) / ACH × 60 mins',
        note: 'Assumes well-mixed indoor air under first-order exponential decay.',
      },
      {
        name: 'Indicative Exposure & Berkeley Earth Eq.',
        equation: 'Cigarette Eq. = Effective 24h PM2.5 (µg/m³) / 22',
        note: 'Educational heuristic combining indoor infiltration, cooking fuel, and commute duration.',
      },
      {
        name: 'Community & RWA Emissions Avoided',
        equation:
          'CO₂ (kg) = Families × Weekly Trips × 4.33 × 12 km × 0.145 kg/km',
        note: 'Local tailpipe PM2.5 avoided uses 0.045 g/km across the same replaced trip distance.',
      },
    ],
  },
};
