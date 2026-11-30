import React from 'react';
import type { Metadata } from 'next';
import CompetitorComparisonPage, { CompetitorPageData } from '@/components/compare/CompetitorComparisonPage';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Tummy vs Sprout Baby (2026): Best Free, Private Sprout Baby Alternative',
  description:
    'Compare Tummy vs Sprout Baby on pricing, privacy, Apple iCloud sync, local Wi-Fi partner sharing, and everyday baby feeding & growth tracking.',
  keywords: [
    'tummy vs sprout baby',
    'sprout baby alternative',
    'sprout baby free alternative',
    'private baby tracker ios',
    'best baby feeding tracker iphone',
  ],
  alternates: {
    canonical: `${siteConfig.url}/compare/tummy-vs-sprout-baby`,
  },
  openGraph: {
    title: 'Tummy vs Sprout Baby (2026 Comparison)',
    description: 'Compare Tummy and Sprout Baby on simplicity, privacy, partner sync, and subscription costs.',
    url: `${siteConfig.url}/compare/tummy-vs-sprout-baby`,
    type: 'article',
  },
};

const data: CompetitorPageData = {
  slug: 'tummy-vs-sprout-baby',
  competitorName: 'Sprout Baby',
  badge: '2026 Comparison • Sprout Baby Alternative',
  h1: 'Tummy vs Sprout Baby: Calm Everyday Tracking vs. Subscription Bundles',
  subtitle:
    'Sprout Baby offers a large suite of developmental checklists behind a paid subscription, while Tummy focuses on ultra-fast, private, ad-free feeding, sleep, diaper, and growth tracking.',
  verdictTitle: 'Fast, Private Core Tracking Without Subscription Bloat',
  verdictSummary:
    'If you feel overwhelmed by Sprout Baby’s heavy menus or don’t want to pay recurring fees just to sync feeds and diapers with your partner, Tummy gives you fast 1-tap logging, private Apple iCloud backup, and instant local Wi-Fi partner sync.',
  rows: [
    { feature: 'Core Tracking & Sync Cost', tummy: 'Free core tracking & partner sync', competitor: 'Paid subscription required after trial', tummyHighlight: true },
    { feature: 'Privacy & Storage', tummy: 'On-device + Private Apple iCloud', competitor: 'Sprout cloud account', tummyHighlight: true },
    { feature: 'Offline Local Wi-Fi Sync', tummy: 'Built-in WebRTC P2P sync', competitor: 'No (cloud sync only)', tummyHighlight: true },
    { feature: 'Speed of Logging a Feed', tummy: '1-tap timer or volume entry', competitor: 'Multi-step menus', tummyHighlight: true },
    { feature: 'Growth & Feeding Charts', tummy: 'Clean daily timeline & growth curves', competitor: 'Detailed charts + doctor PDF exports' },
    { feature: 'Ads & Upsells', tummy: 'Zero ads', competitor: 'Subscription upgrade prompts', tummyHighlight: true },
  ],
  chooseTummyReasons: [
    'You want a fast, calm iPhone tracker without paying a monthly subscription for basic partner sync.',
    'You prefer private Apple iCloud storage and instant local Wi-Fi sharing with zero account setup.',
    'You want daily milk intake goals, breastfeeding timers, and growth tracking in one uncluttered view.',
  ],
  chooseCompetitorReasons: [
    'You specifically want Sprout’s built-in doctor visit question checklists and developmental milestone journals.',
  ],
  faqs: [
    {
      question: 'Why do parents look for a Sprout Baby alternative?',
      answer:
        'Many parents love clean feeding and diaper tracking but prefer not to pay ongoing subscription fees or navigate complex menus when sleep-deprived with a newborn.',
    },
    {
      question: 'Does Tummy sync across two iPhones for free?',
      answer:
        'Yes. Tummy supports private Apple iCloud sync and instant local Wi-Fi WebRTC peer-to-peer sync between partners and caregivers.',
    },
  ],
  articleTitle: 'Tummy vs Sprout Baby (2026): Best Free, Private Sprout Baby Alternative',
  articleDescription: 'Compare Tummy and Sprout Baby on subscription costs, privacy, iCloud sync, and daily newborn tracking.',
};

export default function TummyVsSproutBabyPage() {
  return <CompetitorComparisonPage data={data} />;
}
