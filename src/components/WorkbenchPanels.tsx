'use client';

import dynamic from 'next/dynamic';

function PanelSkeleton({ heightClass }: { heightClass: string }) {
  return (
    <div
      className={`${heightClass} animate-pulse rounded-2xl border border-slate-200 bg-white`}
      aria-hidden="true"
    />
  );
}

export const DynamicHouseholdProfiler = dynamic(
  () => import('./HouseholdProfiler').then((m) => m.HouseholdProfiler),
  { loading: () => <PanelSkeleton heightClass="h-72" /> },
);

export const DynamicRoutinePlanner = dynamic(
  () => import('./RoutinePlanner').then((m) => m.RoutinePlanner),
  { loading: () => <PanelSkeleton heightClass="h-80" /> },
);

export const DynamicIndoorAirHub = dynamic(
  () => import('./IndoorAirHub').then((m) => m.IndoorAirHub),
  { loading: () => <PanelSkeleton heightClass="h-72" /> },
);

export const DynamicCommunitySimulator = dynamic(
  () => import('./CommunitySimulator').then((m) => m.CommunitySimulator),
  { loading: () => <PanelSkeleton heightClass="h-80" /> },
);

export const DynamicAssistantPanel = dynamic(
  () => import('./AssistantPanel').then((m) => m.AssistantPanel),
  { loading: () => <PanelSkeleton heightClass="h-64" /> },
);
