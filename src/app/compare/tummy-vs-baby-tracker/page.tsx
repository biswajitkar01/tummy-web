import React from 'react';
import type { Metadata } from 'next';
import CompetitorComparisonPage, { CompetitorPageData } from '@/components/compare/CompetitorComparisonPage';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Tummy vs Baby Tracker (2026): Modern, Ad-Free Alternative for iPhone',
  description:
    'Compare Tummy vs Baby Tracker (Nighp / Amila). See why parents switch to Tummy for a modern iOS design, zero banner ads, instant local Wi-Fi sync, and clean daily timelines.',
  keywords: [
    'tummy vs baby tracker',
    'baby tracker app alternative',
    'ad free baby tracker iphone',
    'modern baby tracker app ios',
    'baby feeding tracker no ads',
  ],
  alternates: {
    canonical: `${siteConfig.url}/compare/tummy-vs-baby-tracker`,
  },
  openGraph: {
    title: 'Tummy vs Baby Tracker (2026 Comparison)',
    description: 'Modern, ad-free iOS baby tracking compared against legacy Baby Tracker apps.',
    url: `${siteConfig.url}/compare/tummy-vs-baby-tracker`,
    type: 'article',
  },
};

const data: CompetitorPageData = {
  slug: 'tummy-vs-baby-tracker',
  competitorName: 'Baby Tracker',
  badge: '2026 Comparison • Modern vs. Legacy UI',
  h1: 'Tummy vs Baby Tracker: Modern Ad-Free Simplicity vs. Legacy Trackers',
  subtitle:
    'Classic Baby Tracker apps have been around for over a decade, often showing banner ads and dated multi-screen menus. Here is how Tummy compares for modern iPhone parents.',
  verdictTitle: 'Calm, Ad-Free iOS Craft vs. Dense Legacy Menus',
  verdictSummary:
    'Legacy Baby Tracker apps pack dozens of buttons onto dense screens and show banner ads on the free tier. Tummy focuses on the 95% of logs parents actually record every day — feeds, pumping, sleep, diapers, and growth — with a modern, calm iOS design and zero ads.',
  rows: [
    { feature: 'Banner Ads', tummy: 'Zero ads (100% clean)', competitor: 'Banner ads on free version', tummyHighlight: true },
    { feature: 'UI & 3 AM Readability', tummy: 'Modern, calm, one-handed iOS UI', competitor: 'Dated, dense button grids', tummyHighlight: true },
    { feature: 'Partner Sync', tummy: 'Instant Apple iCloud + Local Wi-Fi WebRTC', competitor: 'Manual sync group setup / paid sync', tummyHighlight: true },
    { feature: 'Daily Milk Goal Progress', tummy: 'Visual daily target vs. logged feeds', competitor: 'Basic totals only', tummyHighlight: true },
    { feature: 'Breastfeeding Timers', tummy: 'One-tap left/right timers', competitor: 'Supported' },
    { feature: 'Privacy', tummy: 'On-device & Apple iCloud only', competitor: 'Varies / ad SDKs on free tier', tummyHighlight: true },
  ],
  chooseTummyReasons: [
    'You want zero banner ads while logging feeds at 3 AM.',
    'You prefer a clean, modern iPhone design instead of cluttered legacy screens.',
    'You want effortless real-time partner sync over iCloud and local Wi-Fi.',
  ],
  chooseCompetitorReasons: [
    'You already have years of historical CSV logs stored in a legacy Baby Tracker app.',
    'You want niche logging categories like detailed medication dosage spreadsheets.',
  ],
  faqs: [
    {
      question: 'Does Tummy show banner ads like free Baby Tracker apps?',
      answer:
        'Never. Tummy is 100% free of third-party banner ads and ad-tracking SDKs.',
    },
    {
      question: 'Can Tummy track breastfeeding, formula, sleep, diapers, and growth?',
      answer:
        'Yes — Tummy brings left/right nursing timers, expressed milk, formula, sleep, diapers, and weight growth charts together in one chronological timeline.',
    },
  ],
  articleTitle: 'Tummy vs Baby Tracker (2026): Modern, Ad-Free Alternative for iPhone',
  articleDescription: 'Compare Tummy and legacy Baby Tracker apps on ads, UI simplicity, partner sync, and privacy.',
};

export default function TummyVsBabyTrackerPage() {
  return <CompetitorComparisonPage data={data} />;
}
