import React from 'react';
import type { Metadata } from 'next';
import CompetitorComparisonPage, { CompetitorPageData } from '@/components/compare/CompetitorComparisonPage';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Tummy vs Huckleberry (2026): Best Free, Private Huckleberry Alternative',
  description:
    'Looking for a Huckleberry alternative without subscriptions or cloud accounts? Compare Tummy vs Huckleberry on privacy, iCloud sync, ads, feeding timers, and pricing.',
  keywords: [
    'huckleberry alternative',
    'huckleberry app alternative free',
    'tummy vs huckleberry',
    'baby tracker like huckleberry without subscription',
    'private huckleberry alternative ios',
  ],
  alternates: {
    canonical: `${siteConfig.url}/compare/tummy-vs-huckleberry`,
  },
  openGraph: {
    title: 'Tummy vs Huckleberry (2026) — Free, Private iOS Alternative',
    description: 'Honest side-by-side comparison of Tummy and Huckleberry for feeding, sleep, growth charts, and privacy.',
    url: `${siteConfig.url}/compare/tummy-vs-huckleberry`,
    type: 'article',
  },
};

const data: CompetitorPageData = {
  slug: 'tummy-vs-huckleberry',
  competitorName: 'Huckleberry',
  badge: '2026 Comparison • Huckleberry Alternative',
  h1: 'Tummy vs Huckleberry: Which iOS Baby Tracker Is Better in 2026?',
  subtitle:
    'Huckleberry is famous for paid sleep coaching (SweetSpot), while Tummy is built for parents who want fast, 1-tap feeding, diaper, and growth tracking with private Apple iCloud sync and zero subscription upsells.',
  verdictTitle: 'Simple & Private Daily Tracking vs. Paid Sleep Coaching',
  verdictSummary:
    'If you specifically want Huckleberry’s paid SweetSpot nap predictor subscription, Huckleberry is built around that. If you want a calmer, faster, zero-ad baby tracker that keeps your baby’s data privately in Apple iCloud (with instant local Wi-Fi partner sync and no account login), Tummy is the cleaner daily driver.',
  rows: [
    { feature: 'Privacy & Data Storage', tummy: 'Private Apple iCloud + On-Device', competitor: 'Third-party cloud account required', tummyHighlight: true },
    { feature: 'Ads & Subscription Upsells', tummy: 'Zero ads, calm interface', competitor: 'Frequent Plus / Premium upsell prompts', tummyHighlight: true },
    { feature: 'Partner / Caregiver Sync', tummy: 'Instant iCloud + Local Wi-Fi WebRTC P2P', competitor: 'Cloud login required', tummyHighlight: true },
    { feature: 'Breastfeeding & Bottle Logging', tummy: '1-tap left/right timers + formula & expressed ml/oz', competitor: 'Supported (more taps/menus)' },
    { feature: 'Expressed Milk Bank & Spill Log', tummy: 'Built-in milk bank & waste tracker', competitor: 'Basic pumping log only', tummyHighlight: true },
    { feature: 'WHO Growth Charts', tummy: 'Included & clean', competitor: 'Basic / limited on free tier' },
    { feature: 'Paid Sleep Coaching (SweetSpot)', tummy: 'Simple sleep & wake window logging', competitor: 'Available via paid subscription' },
  ],
  chooseTummyReasons: [
    'You want a free Huckleberry alternative without aggressive paywall popups at 3 AM.',
    'You care about privacy and want your baby’s health logs stored in your own Apple iCloud — not a third-party server.',
    'You want instant local Wi-Fi partner sync without sharing account passwords.',
    'You pump or combo-feed and want a dedicated expressed milk bank and daily intake target.',
  ],
  chooseCompetitorReasons: [
    'You specifically want to pay monthly for automated SweetSpot nap prediction algorithms.',
    'You need cross-platform Android + iOS support on the same account.',
  ],
  faqs: [
    {
      question: 'Is Tummy a good free alternative to Huckleberry?',
      answer:
        'Yes. Tummy covers everyday breastfeeding timers, expressed milk, formula, sleep, diapers, and growth charts on iPhone without locking core tracking behind recurring subscription prompts or ads.',
    },
    {
      question: 'Does Tummy require creating an account like Huckleberry?',
      answer:
        'No. Tummy uses on-device storage, Apple iCloud sync, and local Wi-Fi WebRTC peer-to-peer sync so you never have to create a third-party account or hand over your email.',
    },
    {
      question: 'Can my partner sync with Tummy if we switch from Huckleberry?',
      answer:
        'Yes — share your baby’s timeline with your partner or caregiver in seconds via Apple iCloud or instant local Wi-Fi sync.',
    },
  ],
  articleTitle: 'Tummy vs Huckleberry (2026): Best Free, Private Huckleberry Alternative',
  articleDescription: 'Side-by-side comparison of Tummy and Huckleberry on privacy, iCloud sync, pricing, and daily baby tracking.',
};

export default function TummyVsHuckleberryPage() {
  return <CompetitorComparisonPage data={data} />;
}
