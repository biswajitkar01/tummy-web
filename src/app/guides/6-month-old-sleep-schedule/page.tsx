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
  title: '6-Month-Old Sleep Schedule: Wake Windows, 2–3 Naps & Bedtime (AAP)',
  description:
    'Complete 6-month-old sleep schedule with exact wake windows (2–3 hrs), 3-nap and 2-nap sample schedules, total sleep hours (13–15h), and sleep + solids timing.',
  keywords: [
    '6 month old sleep schedule',
    '6 month old wake windows',
    '6 month old nap schedule',
    'when to drop to 2 naps 6 months',
    'how much should a 6 month old sleep',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/6-month-old-sleep-schedule` },
  openGraph: {
    title: '6-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
    description: 'AAP-aligned 6-month-old sleep hours, 2–3 hour wake windows, and sample daily timetable.',
    url: `${siteConfig.url}/guides/6-month-old-sleep-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '6-Month-Old Sleep Schedule',
  parentBreadcrumb: { name: 'Wake Windows & Sleep', href: '/guides/newborn-wake-windows-sleep' },
  badge: '6 Months Old • Sleep Science',
  h1: '6-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
  hasUnitToggle: false,
  directAnswer:
    'A 6-month-old baby needs 13 to 15 hours of total sleep per 24 hours: 2.5 to 3.5 hours across 2 to 3 daytime naps and 10 to 12 hours of overnight sleep. Ideal 6-month wake windows range from 2 hours in the morning up to 2.75–3 hours before bedtime.',
  quickStats: [
    { label: 'Total Sleep / 24h', value: '13–15 hrs', sublabel: '10–12h night + 2.5–3.5h naps', highlight: true },
    { label: 'Wake Windows', value: '2–3 hrs', sublabel: '120–180 minutes' },
    { label: 'Daytime Naps', value: '2–3 naps', sublabel: '3 naps common; 2 naps near 7m' },
  ],
  table: {
    title: '6-Month-Old Sleep Targets (3-Nap vs. Early 2-Nap)',
    columns: ['Schedule Type', 'Wake Windows', 'Total Day Sleep', 'Bedtime'],
    rows: [
      ['3-Nap Schedule (Most 6-Month-Olds)', '2 / 2.25 / 2.5 / 2.5–2.75 hrs', '3–3.5 hours', '7:00 PM – 7:45 PM'],
      ['Early 2-Nap Transition (6.5–7 Mo)', '2.5 / 3 / 3.25 hrs', '2.5–3 hours', '6:45 PM – 7:30 PM'],
    ],
  },
  scheduleTitle: 'Sample 6-Month-Old Sleep & Feeding Routine',
  scheduleIntro: 'Pairing milk feeds, first solid meals, and predictable naps keeps daytime calories high and nights restful:',
  scheduleSlots: [
    { time: '7:00 AM', detail: 'Wake up + Milk Feed #1 + Solid Breakfast (~8:00 AM)' },
    { time: '9:15 AM – 10:30 AM', detail: 'Nap #1 (2.25 hr wake window)' },
    { time: '12:45 PM – 2:00 PM', detail: 'Nap #2 (2.25 hr wake window)' },
    { time: '4:30 PM – 5:00 PM', detail: 'Nap #3 (30 min catnap — drop once baby resists it or bedtime gets too late)' },
    { time: '7:30 PM', detail: 'Bedtime routine (bath, milk feed, book, sleep sack) + night sleep' },
  ],
  relatedLinks: [
    { href: '/guides/5-month-old-sleep-schedule', tag: 'Earlier Stage', title: '← 5-Month-Old Sleep Schedule' },
    { href: '/guides/6-month-old-feeding-schedule', tag: 'Milk + Solids', title: '6-Month-Old Feeding Schedule →' },
    { href: '/guides/newborn-wake-windows-sleep', tag: '0–12m Chart', title: 'All Wake Windows by Age →' },
  ],
  faqTitle: '6-Month-Old Sleep FAQs',
  faqs: [
    {
      question: 'Should a 6-month-old be on 2 naps or 3 naps?',
      answer: 'Most 6-month-olds still need 3 naps (with the 3rd nap as a short 30-minute catnap), transitioning smoothly to 2 longer naps between 6.5 and 8 months.',
    },
    {
      question: 'Does starting solid foods at 6 months help babies sleep longer?',
      answer: 'Solids alone rarely cure night wakings overnight, because first meals are small (1–2 tablespoons). Full daytime milk intake + age-appropriate wake windows remain the biggest drivers of longer night stretches.',
    },
  ],
  ctaBadge: 'All-in-One Baby Timeline',
  ctaTitle: 'Track 6-month naps, feeds & growth in one calm app',
  ctaDesc: 'Tummy keeps sleep, feeds, diapers, and WHO growth percentiles together on iPhone — zero ads, private Apple iCloud sync.',
};

export default function SixMonthOldSleepSchedulePage() {
  const url = '/guides/6-month-old-sleep-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
    { name: '6-Month-Old Sleep Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: '6-Month-Old Sleep Schedule: Wake Windows, 2–3 Naps & Bedtime',
    description: 'AAP-aligned 6-month-old sleep schedule with 2–3 hour wake windows and daily routine.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '6-Month-Old Sleep Schedule & Nap Transition Guide',
    description: 'Evidence-based sleep expectations for 6-month-old babies.',
    url,
    aspects: ['6 month old sleep schedule', '6 month old wake windows'],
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
