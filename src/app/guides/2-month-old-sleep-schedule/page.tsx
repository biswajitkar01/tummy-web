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
  title: '2-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime (AAP)',
  description:
    'Complete 2-month-old sleep schedule with exact wake windows (60–90 mins), 4–5 nap daily routine, nighttime sleep expectations, and AAP safe sleep rules.',
  keywords: [
    '2 month old sleep schedule',
    '2 month old wake windows',
    '2 month old nap schedule',
    'how much should a 2 month old sleep',
    '2 month old bedtime routine',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/2-month-old-sleep-schedule` },
  openGraph: {
    title: '2-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
    description: 'Realistic 2-month-old nap schedule, 60–90 min wake windows, and gentle circadian rhythm tips.',
    url: `${siteConfig.url}/guides/2-month-old-sleep-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '2-Month-Old Sleep Schedule',
  parentBreadcrumb: { name: 'Wake Windows & Sleep', href: '/guides/newborn-wake-windows-sleep' },
  badge: '2 Months Old • Sleep Science',
  h1: '2-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
  hasUnitToggle: false,
  directAnswer:
    'A 2-month-old baby needs 14 to 17 hours of total sleep per 24 hours: roughly 4.5 to 6 hours across 4 to 5 daytime naps and 9 to 11 hours of overnight sleep (usually broken by 1–3 night feeds). Ideal wake windows at 2 months are 60 to 90 minutes.',
  quickStats: [
    { label: 'Total Sleep / 24h', value: '14–17 hrs', sublabel: '9–11h night + 4.5–6h naps', highlight: true },
    { label: 'Wake Windows', value: '60–90 mins', sublabel: 'Prevents overtired crying' },
    { label: 'Daytime Naps', value: '4–5 naps', sublabel: '30 mins to 2 hours each' },
  ],
  table: {
    title: '2-Month-Old Sleep Benchmarks',
    columns: ['Sleep Metric', 'Typical Range', 'Parent Tip'],
    rows: [
      ['Total 24-Hour Sleep', '14–17 hours', 'Includes naps and nighttime sleep'],
      ['Wake Windows', '60–90 minutes', 'Start wind-down around minute 60–75'],
      ['Longest Night Stretch', '4–6 hours', 'Circadian melatonin begins maturing around 8–10 weeks'],
      ['Bedtime Window', '8:00 PM – 9:30 PM', 'Gradually shifts earlier between 8 and 12 weeks'],
    ],
  },
  scheduleTitle: 'Sample 2-Month-Old Sleep & Nap Routine',
  scheduleIntro: 'At 2 months, naps are still variable in length. Focus on watching wake windows and capping any single daytime nap at 2 hours to protect nighttime sleep:',
  scheduleSlots: [
    { time: '7:00 AM', detail: 'Morning wake + full feed + bright morning light' },
    { time: '8:00 AM – 9:30 AM', detail: 'Nap #1 (60 min wake window)' },
    { time: '10:45 AM – 12:15 PM', detail: 'Nap #2 (75 min wake window)' },
    { time: '1:30 PM – 3:00 PM', detail: 'Nap #3 (75 min wake window)' },
    { time: '4:15 PM – 5:15 PM', detail: 'Nap #4 (75 min wake window)' },
    { time: '6:30 PM – 7:00 PM', detail: 'Optional short catnap #5 if bedtime is ~8:30 PM' },
    { time: '8:30 PM', detail: 'Bedtime routine (bath, feed, swaddle, dim room) + night sleep' },
  ],
  relatedLinks: [
    { href: '/guides/newborn-sleep-schedule', tag: 'Earlier Stage', title: '← Newborn Sleep Schedule' },
    { href: '/guides/3-month-old-sleep-schedule', tag: 'Next Milestone', title: '3-Month-Old Sleep Schedule →' },
    { href: '/guides/2-month-old-feeding-schedule', tag: 'Feeding Guide', title: '2-Month-Old Feeding Schedule →' },
  ],
  faqTitle: '2-Month-Old Sleep FAQs',
  faqs: [
    {
      question: 'When does a 2-month-old’s bedtime move earlier?',
      answer: 'Around 8 to 12 weeks, melatonin production starts maturing and bedtime naturally shifts earlier from 9–10 PM toward 7:30–8:30 PM.',
    },
    {
      question: 'Should I wake a 2-month-old from a long daytime nap?',
      answer: 'Capping individual daytime naps at 2 hours helps ensure your baby gets enough daytime calories and builds sleep pressure for longer overnight stretches.',
    },
  ],
  ctaBadge: 'Simple iPhone Sleep & Feed Log',
  ctaTitle: 'Log naps & wake windows with one tap',
  ctaDesc: 'Tummy shows how long your baby has been awake right on your timeline — zero ads, private iCloud & local Wi-Fi partner sync.',
};

export default function TwoMonthOldSleepSchedulePage() {
  const url = '/guides/2-month-old-sleep-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
    { name: '2-Month-Old Sleep Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: '2-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
    description: 'AAP-aligned 2-month-old sleep schedule with 60–90 minute wake windows and 4–5 nap routine.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '2-Month-Old Sleep Schedule & Wake Windows',
    description: 'Evidence-based sleep expectations for 2-month-old infants.',
    url,
    aspects: ['2 month old sleep schedule', '2 month old wake windows'],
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
