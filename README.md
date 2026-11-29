# VayuPath — Urban Air Quality Assistant

**PromptWars: Virtual Challenge 6**

- **Live Demo:** `https://vayupath.vercel.app/`

- **Demo Video:** `https://github.com/user-attachments/assets/46d9e83d-3bcb-4191-bda6-ccdde14cf93f`

> **Disclaimer:** *For awareness and daily planning only — not medical advice.* Always consult a qualified healthcare professional for medical symptoms or treatment decisions.

---

## 1. Chosen Vertical

**Urban Air Quality Assistant (Indian Cities & Family/RWA Action)**

Every winter, families across smog-hit Indian cities face a confusing gap between raw air-quality dashboards and practical everyday decisions:

- **Conflicting AQI scales:** Domestic India CPCB NAQI numbers and international US EPA AQI numbers diverge sharply for the exact same `µg/m³` of PM2.5 (for example, `60 µg/m³` PM2.5 is **100 — Satisfactory** under CPCB vs. **154 — Unhealthy** under the 2024 US EPA standard).
- **Generic numbers without timing:** Daily averages do not tell families *which 2 hours* are safest for cross-ventilation or essential errands vs. when to keep doors sealed.
- **Language, cost & action barriers:** Air-quality tools rarely work seamlessly in both **English** and **हिंदी (Hindi)**, rarely account for household cooking fuel/commute/vulnerable members, and rarely offer zero-cost indoor air hacks or community emission simulations.

---

## 2. Approach and Logic

VayuPath pairs deterministic atmospheric & indoor-air math in pure TypeScript modules (`src/lib/`, `src/constants/`, `src/types/`) with grounded generative AI:

- **Dual-Standard AQI Engine (`src/lib/aqi.ts`, `src/constants/aqi.ts`):**
  - **India CPCB NAQI (0–500):** Piecewise linear interpolation across `PM2.5`, `PM10`, `NO₂`, `SO₂`, `CO` (converting Open-Meteo `µg/m³` to `mg/m³`), and `O₃`, reporting the highest sub-index and dominant pollutant.
  - **US EPA AQI (0–500):** 2024 revised `PM2.5` & `PM10` truncation and breakpoint interpolation, paired with a collapsible *"Why do CPCB and US EPA numbers differ?"* explainer.
- **24-Hour Air Rhythm & Safest Ventilation Window (`src/lib/aqi.ts`):**
  - Scans consecutive 2-hour pairs across the next 24 local hours of `PM2.5` to identify the single cleanest 2-hour window (lowest 2-hour mean `PM2.5`) and the worst peak-smog 2-hour window.
- **Household Risk Profiler & Routines (`src/lib/household.ts`, `src/lib/routines.ts`):**
  - Estimates indicative 24-hour weighted `PM2.5` exposure using indoor infiltration (`0.38` with purifier vs. `0.72` without), cooking fuel contribution (`LPG/Induction` vs. `Biomass`), commute exposure factors, WHO 24h (`15 µg/m³`) ratio, and Berkeley Earth cigarette-equivalence (`~22 µg/m³ ≈ 1/day`).
  - Generates personalized 1-day or 7-day routines plus RFC 5545 `.ics` calendar downloads (`Export to Google Calendar (.ics)`) with zero OAuth required.
- **Indoor Air Hub (`src/lib/indoor.ts`):**
  - Computes room volume, Air Changes per Hour (`ACH = CADR (m³/h) / Volume (m³)`), and time to reduce indoor `PM2.5` by 80% ($t_{80\%} = \ln(5)/\text{ACH} \times 60\text{ min}$) for commercial purifiers or a DIY 20" box fan + 4× MERV-13 Corsi-Rosenthal Box, alongside zero-cost indoor air hacks.
- **Community & RWA Impact Simulator (`src/lib/community.ts`):**
  - Models monthly `CO₂` saved (`kg`) and tailpipe `PM2.5` avoided (`g`) across `10–200` participating families and `1–10` weekly trips replaced, plus a WhatsApp-ready English + Hindi Smog Alert Card.
- **Grounded Gemini + Deterministic Fallback Architecture (`src/app/api/assistant/route.ts`, `src/lib/fallbackAssistant.ts`, `src/lib/assistantValidation.ts`):**
  - Validates every incoming JSON payload at runtime (returning structured `400` errors on malformed requests).
  - Queries `@google/genai` (`gemini-3.5-flash-lite`) with `responseMimeType: 'application/json'`, strict `responseSchema`, and system instructions grounded in `src/constants/knowledgeBase.ts`.
  - Automatically falls back to the deterministic rule-based engine (`fallbackAssistant.ts`) if `GEMINI_API_KEY` is missing, invalid, timed out, or rate-limited—guaranteeing zero crashes.

---

## 3. How the Solution Works

### Data Flow & Architecture
1. **Server-Cached Initial Render (`src/app/page.tsx`):** Fetches Delhi's initial hourly Open-Meteo data on the server (`'use cache'`, `revalidate: 900`) so the hero Dual-AQI cards and 24-hour bar chart render immediately in HTML with zero client fetch waterfall.
2. **Client Reactivity & Persistence (`src/hooks/useAirQuality.ts`, `src/hooks/useHouseholdProfile.ts`):** City search (`Open-Meteo Geocoding API`), quick-select city pills (`Delhi`, `Mumbai`, `Bengaluru`, `Kolkata`, `Lucknow`, `Patna`), offline/online recovery, and `localStorage` household profile persistence (`useSyncExternalStore`).
3. **Code-Split Interactive Workbench (`src/components/WorkbenchSection.tsx`):** Dynamically loads `HouseholdProfiler`, `RoutinePlanner`, `IndoorAirHub`, `CommunitySimulator`, `AssistantPanel`, and `MethodologyDrawer` via `next/dynamic` with skeleton placeholders to keep initial JavaScript minimal.
4. **Security, PWA & Accessibility (`next.config.ts`, `src/app/manifest.ts`, `src/app/layout.tsx`):** Enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`; provides standalone PWA manifest/icons; uses `next/font/google` (`display: 'swap'`, `preload: true`) and `<link rel="preconnect">`; and maintains WCAG 2.2 AA contrast, skip links, and keyboard navigation in `English` and `हिंदी`.

### Local Setup & Verification

```bash
# 1. Install dependencies (Node.js 22+)
npm install

# 2. Optional: configure Gemini API key in .env.local
# (If omitted, VayuPath seamlessly uses the deterministic grounded fallback)
echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env.local

# 3. Start local dev server
npm run dev

# 4. Run unit tests, typecheck, lint & production build
npm test
npx tsc --noEmit
npm run lint
npm run build
```

---

## 4. Assumptions Made

- **Modeled Grid Data vs. Ground Sensors:** Live hourly pollutant concentrations are sourced from Open-Meteo's CAMS atmospheric model (`air-quality-api.open-meteo.com`). Hourly readings are treated as operational proxies for day-to-day ventilation timing rather than regulatory 24-hour rolling station averages or hyper-local indoor sensor measurements.
- **Educational Exposure & Indoor Models:** Household `PM2.5` inhalation estimates (`0.38`/`0.72` infiltration factors, cooking increments, commute factors, and Berkeley Earth `~22 µg/m³ ≈ 1 cigarette/day` ratio) and Room ACH (`ln(5)/ACH` well-mixed decay) are educational heuristics, **not medical advice** or clinical diagnostics.
- **Community / RWA Emission Factors:** Monthly `CO₂` (`0.145 kg/km`) and primary tailpipe `PM2.5` (`0.045 g/km`) avoided assume an average `12 km` urban Indian mixed petrol car/two-wheeler round trip and `4.33 weeks/month`.

---

## Authoritative References

- **Central Pollution Control Board (CPCB India):** [National Air Quality Index (NAQI)](https://cpcb.nic.in/National-Air-Quality-Index/)
- **US Environmental Protection Agency (US EPA):** [AQI Basics & 2024 Revised PM2.5 Standards](https://www.airnow.gov/aqi/aqi-basics/)
- **World Health Organization (WHO):** [WHO Global Air Quality Guidelines (2021)](https://www.who.int/publications/i/item/9789240034228)
- **Berkeley Earth:** [Air Pollution and Cigarette Equivalence](https://berkeleyearth.org/air-pollution-and-cigarette-equivalence/)
