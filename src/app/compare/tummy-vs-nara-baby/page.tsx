import React from 'react';
import type { Metadata } from 'next';
import CompetitorComparisonPage, { CompetitorPageData } from '@/components/compare/CompetitorComparisonPage';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Tummy vs Nara Baby (2026): Privacy, Local Wi-Fi Sync & Feeding Compared',
  description:
    'Comparing Tummy vs Nara Baby for iPhone parents. See how they stack up on Apple iCloud privacy, offline local Wi-Fi partner sync, milk bank tracking, and daily intake targets.',
  keywords: [
    'tummy vs nara baby',
    'nara baby alternative',
    'nara baby privacy icloud',
    'baby tracker without account login',
    'best minimalist baby tracker ios',
  ],
  alternates: {
    canonical: `${siteConfig.url}/compare/tummy-vs-nara-baby`,
  },
  openGraph: {
    title: 'Tummy vs Nara Baby (2026 Comparison)',
    description: 'Two minimalist, ad-free baby trackers compared on privacy, iCloud sync, milk bank inventory, and speed.',
    url: `${siteConfig.url}/compare/tummy-vs-nara-baby`,
    type: 'article',
  },
};

const data: CompetitorPageData = {
  slug: 'tummy-vs-nara-baby',
  competitorName: 'Nara Baby',
  badge: '2026 Comparison • Minimalist Baby Trackers',
  h1: 'Tummy vs Nara Baby: Which Clean, Ad-Free Baby Tracker Wins on iOS?',
  subtitle:
    'Both Tummy and Nara Baby skip banner ads and clutter — but they differ sharply under the hood on privacy architecture, account requirements, offline local Wi-Fi sync, and daily milk intake targets.',
  verdictTitle: 'Zero-Account Apple iCloud Privacy vs. Brand-Backed Cloud Account',
  verdictSummary:
    'Nara Baby is a popular ad-free tracker backed by the Nara Organics formula brand and requires a cloud account on their servers. Tummy is an independent, local-first iOS app that keeps your baby’s data strictly in your private Apple iCloud with instant local Wi-Fi WebRTC sync and zero accounts.',
  rows: [
    { feature: 'Account Required?', tummy: 'No account or email required', competitor: 'Account login required', tummyHighlight: true },
    { feature: 'Where Data Lives', tummy: 'On-device + Private Apple iCloud', competitor: 'Nara third-party cloud servers', tummyHighlight: true },
    { feature: 'Offline Local Wi-Fi Sync', tummy: 'Built-in WebRTC P2P sync', competitor: 'Requires internet / cloud', tummyHighlight: true },
    { feature: 'Ads', tummy: 'Zero ads', competitor: 'Zero ads' },
    { feature: 'Daily Milk Target Progress', tummy: 'Built-in daily ml/oz target vs. logged intake', competitor: 'Basic daily totals', tummyHighlight: true },
    { feature: 'Expressed Milk Bank & Spill Log', tummy: 'Dedicated milk bank + waste tracking', competitor: 'Basic bottle/pumping log', tummyHighlight: true },
    { feature: 'Android Support', tummy: 'Native iOS (iPhone & iPad)', competitor: 'iOS & Android' },
  ],
  chooseTummyReasons: [
    'You want a truly local-first iPhone app with zero account registration or third-party cloud servers.',
    'You want instant local Wi-Fi WebRTC partner sync that works even without internet.',
    'You want to track daily milk consumption against a pediatrician-recommended daily target.',
    'You want dedicated expressed milk bank and spill/waste logging.',
  ],
  chooseCompetitorReasons: [
    'One parent uses an Android phone and the other uses an iPhone.',
    'You already have a Nara Baby account and want routines/medical note fields on Android.',
  ],
  faqs: [
    {
      question: 'Why is Nara Baby free, and how is Tummy different?',
      answer:
        'Nara Baby is operated by Nara Organics (an infant formula company) and stores data on their cloud servers. Tummy is an independent, privacy-first iOS app that stores your baby’s records on your device and in your personal Apple iCloud.',
    },
    {
      question: 'Does Tummy have ads like other free baby trackers?',
      answer:
        'No — Tummy has zero third-party ads or ad trackers.',
    },
    {
      question: 'Which is faster for 3 AM breastfeeding logging?',
      answer:
        'Both have clean interfaces, and Tummy is specifically tuned for one-handed 3 AM logging with instant left/right nursing timers and zero account re-authentication.',
    },
  ],
  articleTitle: 'Tummy vs Nara Baby (2026): Privacy, Local Wi-Fi Sync & Feeding Compared',
  articleDescription: 'Compare Tummy and Nara Baby on privacy, iCloud vs third-party cloud storage, offline partner sync, and milk intake tracking.',
};

export default function TummyVsNaraBabyPage() {
  return <CompetitorComparisonPage data={data} />;
}
