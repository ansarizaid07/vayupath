import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: 'VayuPath — Urban Air Quality Assistant',
    template: '%s | VayuPath',
  },
  description:
    'Bilingual live Dual-AQI (India CPCB & US EPA) dashboard, 24-hour ventilation window planner, indoor ACH & Corsi-Rosenthal sizer, and grounded smog assistant for Indian families.',
  applicationName: 'VayuPath',
  keywords: [
    'VayuPath',
    'India AQI',
    'CPCB AQI',
    'US EPA AQI',
    'PM2.5',
    'ventilation window',
    'Corsi-Rosenthal',
    'Delhi air quality',
  ],
  authors: [{ name: 'VayuPath' }],
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    apple: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['hi_IN'],
    title: 'VayuPath — Urban Air Quality Assistant',
    description:
      'Live India CPCB & US EPA Dual-AQI, safest 2-hour ventilation window, household exposure planner, indoor ACH sizer, and bilingual grounded AI assistant.',
    siteName: 'VayuPath',
  },
  twitter: {
    card: 'summary',
    title: 'VayuPath — Urban Air Quality Assistant',
    description:
      'Live Dual-AQI (CPCB & US EPA), safest 2-hour ventilation window, and bilingual low-emission daily planner.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f172a',
  colorScheme: 'light',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://air-quality-api.open-meteo.com"
        />
      </head>
      <body className="min-h-full bg-slate-50 font-sans text-slate-950">
        {children}
      </body>
    </html>
  );
}
