# VayuPath — Urban Air Quality Assistant

**PromptWars: Virtual Challenge 6**

- **Live Demo:** `https://vayupath.vercel.app/`
- **Demo Video:** `https://github.com/user-attachments/assets/1ce27186-d6f3-40a4-b43f-291a28bc28f1`

> **Disclaimer:** *For awareness and daily planning only — not medical advice.* Always consult a qualified healthcare professional for medical symptoms or treatment decisions.

---

## 1. Overview & Problem Statement

Every winter, families across smog-hit Indian cities face a confusing information gap:

- **Conflicting AQI scales:** Domestic India CPCB NAQI numbers and international US EPA AQI numbers often disagree sharply for the exact same `µg/m³` of PM2.5 (for example, `60 µg/m³` PM2.5 is **100 — Satisfactory** under CPCB vs. **154 — Unhealthy** under the 2024 US EPA standard).
- **Generic advice without timing:** Knowing an average daily AQI does not tell a parent or senior citizen *which 2 hours* are safest to open windows for cross-ventilation or step out for groceries.
- **Cost & language barriers:** Guidance is rarely bilingual (`English` / `हिंदी`), rarely tailored to household setup (cooking fuel, commute mode, children/seniors, purifier access), and rarely includes zero-cost indoor air practices or DIY filtration sizing.

**VayuPath** turns live hourly atmospheric data into an actionable, bilingual, low-emission daily planner for families and Resident Welfare Associations (RWAs).

---

## 2. Key Features

### Live Dual-Standard AQI Engine (`src/lib/aqi.ts`)
- Fetches live hourly forecast data from the **Open-Meteo Air Quality API** and city search via the **Open-Meteo Geocoding API** (no API key required), plus quick-select presets for **Delhi, Mumbai, Bengaluru, Kolkata, Lucknow, and Patna**.
- Computes both standards side by side from pure, unit-tested interpolation functions:
  - **India CPCB NAQI (0–500):** 6-pollutant sub-index engine (`PM2.5`, `PM10`, `NO₂`, `SO₂`, `CO` converted from `µg/m³` to `mg/m³`, and `O₃`).
  - **US EPA AQI (0–500):** 2024 revised `PM2.5` & `PM10` truncation and breakpoint model.
- Includes a collapsible **"Why do CPCB and US EPA numbers differ?"** explainer distinguishing modeled outdoor atmospheric data from personal health claims.

### 24-Hour Air Rhythm & Safest Ventilation Window (`src/components/AirRhythmChart.tsx`)
- Analyzes the next 24 local hours of `PM2.5` to automatically highlight:
  - The **single safest 2-hour window** for cross-ventilation and essential errands.
  - The **worst 2-hour peak-smog window** to seal doors and windows.
- Accessible bar chart built with pure CSS flex/percentage heights, hover/focus/keyboard tooltips, and a bilingual text summary.

### Household Risk Profiler (`src/components/HouseholdProfiler.tsx`, `src/lib/household.ts`)
- Compact interactive profile persisted in `localStorage`:
  - Household composition: Adults, Children (`<12`), Seniors (`60+`), and Asthma/Respiratory sensitivity toggle.
  - Home setup: Air purifier availability (`Yes` / `No`) and cooking fuel (`LPG / Induction` vs. `Biomass / Solid fuel`).
  - Daily commute: `Car`, `Two-wheeler`, `Public Transit`, `Walk / Cycle`, or `Work from Home`.
- Calculates an indicative 24-hour weighted `PM2.5` inhalation estimate (`µg/day`), WHO 24h (`15 µg/m³`) ratio, and Berkeley Earth cigarette-equivalence educational model (`~22 µg/m³ ≈ 1 cigarette/day`).

### 1-Day & 7-Day Low-Emission Routine + `.ics` Export (`src/lib/routines.ts`, `src/components/RoutinePlanner.tsx`)
- Generates tailored 1-day or 7-day schedules combining the live safest 2-hour window with commute swaps and indoor play/exercise alternatives.
- **1-Click Calendar Export:** Generates and downloads a valid RFC 5545 `.ics` file (`Export to Google Calendar (.ics)`)—no OAuth or login required.

### Indoor Air Hub (`src/components/IndoorAirHub.tsx`, `src/lib/indoor.ts`)
- **Room ACH & DIY Corsi-Rosenthal Box Sizer:** Enter room length, width, and height in `ft` or `m`, pick a purifier preset (including a 400 CFM DIY 20" box fan + 4× MERV-13 filter setup) or custom CFM, and view estimated Air Changes per Hour (`ACH`) plus time to reduce indoor `PM2.5` by 80% ($t_{80\%} = \ln(5)/\text{ACH} \times 60\text{ min}$).
- **Zero-Cost Indoor Air Hacks:** Wet-mopping vs. dry-sweeping, sealing door drafts with damp rolled towels, kitchen exhaust fan timing, and pausing incense/dhoop/coils on high-AQI days.

### Community & RWA Impact Simulator (`src/components/CommunitySimulator.tsx`, `src/lib/community.ts`)
- Interactive sliders for participating colony/RWA families (`10–200`) and weekly car/scooter trips replaced with Metro, carpool, or WFH (`1–10` trips/week).
- Displays monthly `CO₂` saved (`kg`) and local tailpipe `PM2.5` avoided (`g`) with a transparent formula breakdown.
- **Copy / Share Bilingual Smog Alert Card:** Formats live CPCB AQI, safest 2-hour ventilation window, and top 3 actions into a clean English + Hindi message ready for WhatsApp groups.

### Grounded GenAI Assistant + Deterministic Fallback (`src/app/api/assistant/route.ts`)
- Next.js App Router `POST` endpoint using `@google/genai` (`gemini-3.5-flash-lite`) with `responseMimeType: 'application/json'` and strict `responseSchema`.
- Grounded in a curated local knowledge base (`src/lib/knowledgeBase.ts`) covering CPCB bands, N95/N99 mask fit, ventilation timing, kids/seniors precautions, and low-emission swaps.
- **Zero-error deterministic fallback (`src/lib/fallbackAssistant.ts`):** If `GEMINI_API_KEY` is missing, invalid, timed out, or rate-limited, automatically returns rich localized structured JSON guidance (`English` & `हिंदी`).
- Includes a **Methodology & Sources** drawer (`src/components/MethodologyDrawer.tsx`) with exact formulas and reference links.

---

## 3. Quality, Performance & Accessibility Highlights

- **Lighthouse Target:** **94 Performance / 97 Accessibility / 100 Best Practices / 100 SEO** — powered by server-side initial Delhi AQI rendering (`use cache` / 15-minute revalidation), `preconnect` to Open-Meteo, `next/font/google` (`display: 'swap'`, `preload: true`), `next/dynamic` code-splitting for below-the-fold modules, and zero forced layout reflows.
- **WCAG 2.2 AA Accessibility:** Visually hidden *Skip to main content* link, strict `h1 → h2 → h3 → h4` heading hierarchy, >= 4.5:1 text contrast semantic badges, full keyboard navigation, `aria-live` status updates, and accessible labels across all controls.
- **Bilingual UI:** Persistent `English` / `हिंदी` toggle across all Phase A and Phase B views (`src/lib/i18n.ts`, `src/lib/i18nPhaseB.ts`).
- **Automated Testing (`npm test`):** Vitest unit test suite (`vitest.config.ts`) covering CPCB & US EPA AQI math, 24h ventilation window selection, Room ACH & 80% decay time, RFC 5545 `.ics` export, and bilingual deterministic fallback responses (`4` test files, `21` passing tests).
- **Security Headers & PWA:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Content-Security-Policy` in `next.config.ts`; standalone PWA `src/app/manifest.ts`, `public/icon.svg`, and `public/robots.txt`.

---

## 4. Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Cache Components), React `19.3`, TypeScript `5`
- **Styling & Icons:** Tailwind CSS `v4` (`@tailwindcss/turbopack`), `lucide-react`
- **AI SDK:** `@google/genai` (`gemini-3.5-flash-lite` with structured JSON output + deterministic fallback)
- **Live Data:** Open-Meteo Air Quality API & Open-Meteo Geocoding API (no API key required)
- **Testing & Linting:** Vitest `5`, ESLint `9` (`eslint-config-next`)

---

## 5. Local Setup

### Prerequisites
- Node.js `22+` and `npm`

### Installation & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure optional Gemini API key in .env.local
# (If omitted, VayuPath automatically uses the grounded deterministic fallback engine)
echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

```bash
# Run Vitest unit tests
npm test

# Run ESLint & TypeScript checks
npm run lint
npx tsc --noEmit

# Production build
npm run build
```

---

## 6. Project Structure

```text
src/
├── app/
│   ├── api/assistant/route.ts   # Gemini 3.5 Flash-Lite POST endpoint + deterministic fallback
│   ├── globals.css              # Tailwind v4 theme tokens
│   ├── layout.tsx               # Fonts, preconnect, SEO & OpenGraph metadata
│   ├── manifest.ts              # PWA web manifest
│   └── page.tsx                 # Server-cached initial Delhi AQI shell
├── components/
│   ├── AirRhythmChart.tsx       # 24-hour PM2.5 chart & safest/worst 2h windows
│   ├── AssistantPanel.tsx       # Grounded bilingual Q&A UI
│   ├── CitySelector.tsx         # Geocoding search & 6 Indian city presets
│   ├── CommunitySimulator.tsx   # RWA impact sliders & WhatsApp alert generator
│   ├── DualAqiDashboard.tsx     # Side-by-side India CPCB & US EPA cards + explainer
│   ├── HouseholdProfiler.tsx    # localStorage profile & indicative exposure model
│   ├── IndoorAirHub.tsx         # Room ACH / DIY CR Box sizer & zero-cost hacks
│   ├── MethodologyDrawer.tsx    # Accessible dialog with formulas & citations
│   ├── RoutinePlanner.tsx       # 1-day / 7-day planner & .ics calendar download
│   ├── TopBar.tsx               # Sticky header, EN/HI toggle & disclaimer banner
│   └── VayuPathApp.tsx          # Main client orchestrator with dynamic code-splitting
└── lib/
    ├── __tests__/               # Vitest unit tests (aqi, indoor, routines, fallbackAssistant)
    ├── aqi.ts                   # Pure CPCB & US EPA formulas + 24h rhythm analyzer
    ├── cities.ts                # Preset Indian cities
    ├── community.ts             # Pure RWA emission calculations & alert formatter
    ├── fallbackAssistant.ts     # Deterministic rule-based grounded engine
    ├── household.ts             # Pure exposure model & profile sanitization
    ├── i18n.ts                  # Phase A English & Hindi dictionary + AA palettes
    ├── i18nPhaseB.ts            # Phase B English & Hindi dictionary
    ├── indoor.ts                # Pure Room ACH & 80% decay math + zero-cost hacks
    ├── knowledgeBase.ts         # Curated KB & authoritative methodology citations
    └── routines.ts              # Pure 1d/7d routine builder & RFC 5545 .ics exporter
```

---

## 7. Authoritative References & Non-Medical Disclaimer

VayuPath is built strictly **for awareness and daily planning only — not medical advice**. Atmospheric figures come from modeled hourly data (Open-Meteo CAMS), and exposure estimates are educational models.

- **Central Pollution Control Board (CPCB India):** [National Air Quality Index (NAQI)](https://cpcb.nic.in/National-Air-Quality-Index/)
- **US Environmental Protection Agency (US EPA):** [AQI Basics & 2024 Revised PM2.5 Standards](https://www.airnow.gov/aqi/aqi-basics/)
- **World Health Organization (WHO):** [WHO Global Air Quality Guidelines (2021)](https://www.who.int/publications/i/item/9789240034228)
- **Berkeley Earth:** [Air Pollution and Cigarette Equivalence](https://berkeleyearth.org/air-pollution-and-cigarette-equivalence/)
