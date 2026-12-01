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
  title: 'How Much Should a 2-Month-Old Eat? Feeding Schedule (AAP Guide)',
  description:
    'Find out exactly how much a 2-month-old should eat per feed and per day. Breast milk & formula chart, sample 24-hour feeding schedule, and sleep tips.',
  keywords: [
    'how much should a 2 month old eat',
    '2 month old feeding schedule',
    '2 month old baby feeding amount',
    '2 month old feeding schedule formula',
    'how many ounces should a 2 month old eat',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/2-month-old-feeding-schedule` },
  openGraph: {
    title: 'How Much Should a 2-Month-Old Eat? (Sample Schedule & Chart)',
    description: 'AAP-guided 2-month-old feeding volumes, breast milk vs. formula chart, and realistic 24-hour routine.',
    url: `${siteConfig.url}/guides/2-month-old-feeding-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '2-Month-Old Feeding',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: '2 Months Old (8–12 Weeks) • AAP Guide',
  h1: 'How Much Should a 2-Month-Old Eat? Feeding Chart & Schedule',
  directAnswer: {
    oz: 'A 2-month-old baby typically eats 4 to 5 oz per feeding every 3 to 4 hours, totaling 24 to 32 oz per 24 hours across 6 to 8 feeds. Many 2-month-olds also begin stretching their first overnight sleep block to 5–6 hours.',
    ml: 'A 2-month-old baby typically eats 120 to 150 ml per feeding every 3 to 4 hours, totaling 710 to 950 ml per 24 hours across 6 to 8 feeds. Many 2-month-olds also begin stretching their first overnight sleep block to 5–6 hours.',
  },
  quickStats: [
    { label: 'Per Feed', value: { oz: '4–5 oz', ml: '120–150 ml' }, sublabel: 'Breast milk or formula', highlight: true },
    { label: 'Daily Total', value: { oz: '24–32 oz', ml: '710–950 ml' }, sublabel: 'Per 24-hour period' },
    { label: 'How Often', value: 'Every 3–4 hrs', sublabel: '6–8 feeds per day' },
  ],
  table: {
    title: '2-Month-Old Breast Milk vs. Formula Chart',
    columns: ['Guideline', 'Breastfed / Expressed', 'Formula-Fed'],
    rows: [
      ['Amount per Feed', { oz: '3.5–4.5 oz', ml: '105–135 ml' }, { oz: '4–5 oz', ml: '120–150 ml' }],
      ['Feeding Interval', 'Every 2.5–3.5 hours', 'Every 3–4 hours'],
      ['Feeds per 24 Hours', '7–9 feeds', '6–7 bottles'],
      ['Total Daily Intake', { oz: '25–30 oz', ml: '740–890 ml' }, { oz: '24–32 oz', ml: '710–950 ml' }],
      ['Wake Windows', '60–90 minutes', '60–90 minutes'],
    ],
    footnote: {
      oz: 'Breast milk calorie density adapts as your baby grows, so daily breast milk totals often plateau near 25–30 oz/day, while formula scales with weight up to ~32 oz/day.',
      ml: 'Breast milk calorie density adapts as your baby grows, so daily breast milk totals often plateau near 740–890 ml/day, while formula scales with weight up to ~950 ml/day.',
    },
  },
  scheduleTitle: 'Sample 2-Month-Old Feeding & Sleep Schedule',
  scheduleIntro: 'Offering full feeds every 3 hours during the day helps load daytime calories so your 2-month-old can sleep longer stretches overnight:',
  scheduleSlots: [
    { time: '7:00 AM', detail: { oz: 'Feed #1 (4–5 oz or full nursing) + morning play & tummy time', ml: 'Feed #1 (120–150 ml or full nursing) + morning play & tummy time' } },
    { time: '10:00 AM', detail: 'Feed #2 + Nap #1 (45–90 min)' },
    { time: '1:00 PM', detail: 'Feed #3 + Nap #2' },
    { time: '4:00 PM', detail: 'Feed #4 + short late-afternoon catnap' },
    { time: '7:00 PM', detail: 'Feed #5 + bedtime routine (bath, book, swaddle)' },
    { time: '10:30 PM', detail: 'Feed #6 (dream feed to help extend overnight sleep)' },
    { time: '3:00 AM', detail: 'Feed #7 (1 overnight feed; some babies still need 2)' },
  ],
  toolCallout: {
    badge: 'Exact Weight-Based Calculator',
    title: 'Check your 2-month-old’s exact target by weight',
    desc: 'Different weights mean different bottle sizes — get a tailored daily and per-bottle recommendation.',
    href: '/tools/baby-milk-calculator',
    buttonLabel: 'Launch Milk Calculator',
  },
  relatedLinks: [
    { href: '/guides/1-month-old-feeding-schedule', tag: 'Earlier Stage', title: '← 1-Month-Old Feeding Schedule' },
    { href: '/guides/3-month-old-feeding-schedule', tag: 'Next Milestone', title: '3-Month-Old Feeding Schedule →' },
    { href: '/guides/2-month-old-sleep-schedule', tag: 'Sleep Guide', title: '2-Month-Old Sleep Schedule →' },
  ],
  faqTitle: '2-Month-Old Feeding FAQs',
  faqs: [
    {
      question: 'How many times a day should a 2-month-old eat?',
      answer: 'Formula-fed 2-month-olds usually take 6 to 7 bottles per 24 hours, while breastfed 2-month-olds typically nurse 7 to 9 times per 24 hours.',
    },
    {
      question: 'Can a 2-month-old sleep 6 hours without eating?',
      answer: 'Yes. Many healthy 2-month-olds gaining weight well begin sleeping a 5–6 hour first stretch at night. Confirm with your pediatrician if your baby was premature or has weight-gain concerns.',
    },
    {
      question: 'What if my 2-month-old wants 5 oz at once?',
      answer: 'A 5 oz (150 ml) bottle is normal for larger 2-month-olds, especially first thing in the morning or before bed. Use paced bottle feeding and watch fullness cues.',
    },
  ],
  ctaBadge: 'Simple, Private iPhone Baby Tracker',
  ctaTitle: 'Spot your 2-month-old’s feeding & sleep patterns effortlessly',
  ctaDesc: 'Log feeds, naps, diapers, and growth percentiles in one calm timeline — synced privately with your partner via iCloud & local Wi-Fi.',
};

export default function TwoMonthOldFeedingSchedulePage() {
  const url = '/guides/2-month-old-feeding-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: '2-Month-Old Feeding Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'How Much Should a 2-Month-Old Eat? Feeding Schedule',
    description: 'Complete 2-month-old baby feeding chart: breast milk & formula volumes, daily totals, wake windows, and sample 24-hour schedule.',
    url,
    datePublished: '2026-11-30T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '2-Month-Old Baby Feeding Amounts & Daily Schedule',
    description: 'AAP pediatric standards for 2-month-old breast milk and formula intake.',
    url,
    aspects: ['2 month old milk volume', '2 month old formula feeding schedule', '2 month old sleep and feeding'],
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
