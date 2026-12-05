import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AeoGuideBody, { AeoGuideData } from '@/components/guides/AeoGuideBody';
import { siteConfig } from '@/lib/config';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateMedicalWebPageSchema,
} from '@/lib/schema';

export const metadata: Metadata = {
  title: '4-Month-Old Sleep Schedule: Wake Windows, 3–4 Naps & Bedtime (AAP)',
  description:
    'Realistic 4-month-old sleep schedule with exact wake windows (90–120 mins), 3-to-4 nap daily routine, total sleep hours (14–16h), and tips for the 4-month sleep regression.',
  keywords: [
    '4 month old sleep schedule',
    '4 month old wake windows',
    '4 month old nap schedule',
    'how much should a 4 month old sleep',
    '4 month old bedtime',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/4-month-old-sleep-schedule` },
  openGraph: {
    title: '4-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
    description: 'AAP-aligned 4-month-old sleep hours, 90–120 min wake windows, and sample 3–4 nap daily routine.',
    url: `${siteConfig.url}/guides/4-month-old-sleep-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '4-Month-Old Sleep Schedule',
  parentBreadcrumb: { name: 'Wake Windows & Sleep', href: '/guides/newborn-wake-windows-sleep' },
  badge: '4 Months Old • Sleep Science',
  h1: '4-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
  hasUnitToggle: false,
  directAnswer:
    'A 4-month-old baby needs 14 to 16 hours of total sleep in 24 hours: about 3.5 to 4.5 hours across 3 to 4 daytime naps and 10 to 12 hours overnight (typically with 1–2 night feeds). Ideal 4-month wake windows are 90 to 120 minutes (1.5 to 2 hours).',
  quickStats: [
    { label: 'Total Sleep / 24h', value: '14–16 hrs', sublabel: '10–12h night + 3.5–4.5h naps', highlight: true },
    { label: 'Wake Windows', value: '90–120 mins', sublabel: 'Shortest in AM, longest pre-bed' },
    { label: 'Daytime Naps', value: '3–4 naps', sublabel: 'Transitioning from 4 to 3 naps' },
  ],
  table: {
    title: '4-Month-Old Wake Window & Nap Benchmarks',
    columns: ['Sleep Metric', 'Recommended Target', 'Helpful Tip'],
    rows: [
      ['Morning Wake Time', '6:30 AM – 7:30 AM', 'Consistent wake time stabilizes daytime naps'],
      ['Wake Window #1', '90 minutes', 'Keep first wake window gentle'],
      ['Midday Wake Windows', '105–120 minutes', 'Watch early sleepy cues before fussiness'],
      ['Pre-Bedtime Window', '120 minutes (2 hrs)', 'Builds sleep pressure for deeper first stretch'],
      ['Bedtime', '7:00 PM – 8:00 PM', 'Consistent 20-minute wind-down routine'],
    ],
  },
  scheduleTitle: 'Sample 4-Month-Old Sleep Schedule (4-Nap Day)',
  scheduleIntro: 'If your 4-month-old takes longer 1.5-hour naps, they may naturally take 3 naps; with shorter 35–45 minute naps, a 4-nap rhythm prevents overtiredness:',
  scheduleSlots: [
    { time: '7:00 AM', detail: 'Wake up + full feed + bright daylight' },
    { time: '8:30 AM – 9:45 AM', detail: 'Nap #1 (90 min wake window)' },
    { time: '11:30 AM – 12:45 PM', detail: 'Nap #2 (105 min wake window)' },
    { time: '2:30 PM – 3:30 PM', detail: 'Nap #3 (105 min wake window)' },
    { time: '5:15 PM – 5:45 PM', detail: 'Nap #4 (short 30-min catnap to bridge to bedtime)' },
    { time: '7:45 PM', detail: 'Bedtime routine (bath, feed, sleep sack, white noise) + night sleep' },
  ],
  relatedLinks: [
    { href: '/guides/4-month-sleep-regression', tag: 'Common Hurdle', title: '4-Month Sleep Regression Guide →' },
    { href: '/guides/5-month-old-sleep-schedule', tag: 'Next Month', title: '5-Month-Old Sleep Schedule →' },
    { href: '/guides/4-month-old-feeding-schedule', tag: 'Feeding Guide', title: '4-Month-Old Feeding Schedule →' },
  ],
  faqTitle: '4-Month-Old Sleep FAQs',
  faqs: [
    {
      question: 'When should a 4-month-old drop from 4 naps to 3 naps?',
      answer: 'Most babies drop the 4th nap between 4 and 5 months once they can comfortably stay awake for 2 full hours and take at least two naps lasting 60+ minutes.',
    },
    {
      question: 'Is it safe to swaddle a 4-month-old?',
      answer: 'No — the AAP recommends stopping swaddling as soon as a baby shows any sign of rolling (often around 3–4 months). Switch to an arms-free sleep sack.',
    },
  ],
  ctaBadge: 'Dial In 4-Month Wake Windows',
  ctaTitle: 'Log naps, wake windows & feeds in one tap',
  ctaDesc: 'Tummy tracks sleep stretches, daytime feeds, and night wakings on iPhone — private iCloud sync, zero ads.',
};

export default function FourMonthOldSleepSchedulePage() {
  const url = '/guides/4-month-old-sleep-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
    { name: '4-Month-Old Sleep Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: '4-Month-Old Sleep Schedule: Wake Windows, 3–4 Naps & Bedtime',
    description: 'Evidence-based 4-month-old sleep schedule with 90–120 minute wake windows and daily nap routine.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '4-Month-Old Sleep Schedule & Wake Windows',
    description: 'AAP-aligned sleep expectations and safe sleep guidelines for 4-month-old infants.',
    url,
    aspects: ['4 month old sleep schedule', '4 month old wake windows'],
  });

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />
      <Navbar />
      <AeoGuideBody data={data} />
      <Footer />
    </div>
  );
}
