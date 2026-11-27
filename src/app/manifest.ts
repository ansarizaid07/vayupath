import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VayuPath — Urban Air Quality Assistant',
    short_name: 'VayuPath',
    description:
      'Bilingual live Dual-AQI (India CPCB & US EPA) dashboard, 24-hour ventilation window planner, indoor ACH sizer, and grounded smog assistant.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#0f172a',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
    ],
  };
}
