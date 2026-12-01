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
  title: 'How Much Should a 1-Month-Old Eat? Feeding Schedule (AAP Guide)',
  description:
    'Exact 1-month-old feeding schedule and milk amounts. Learn how much breast milk or formula a 1-month-old should eat per feed and per day, plus sample 24-hour routine.',
  keywords: [
    'how much should a 1 month old eat',
    '1 month old feeding schedule',
    '1 month old baby formula feeding schedule',
    '1 month baby feeding amount',
    'how many ounces should a 1 month old drink',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/1-month-old-feeding-schedule` },
  openGraph: {
    title: 'How Much Should a 1-Month-Old Eat? (Sample Schedule & Chart)',
    description: 'AAP-aligned 1-month-old breast milk and formula feeding amounts, daily totals, and 24-hour routine.',
    url: `${siteConfig.url}/guides/1-month-old-feeding-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '1-Month-Old Feeding',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: '1 Month Old (4–8 Weeks) • AAP Guide',
  h1: 'How Much Should a 1-Month-Old Eat? Feeding Chart & Schedule',
  directAnswer: {
    oz: 'A 1-month-old baby typically eats 3 to 4 oz of breast milk or formula per feeding every 3 to 4 hours, totaling 24 to 28 oz per 24 hours across 7 to 9 feeds.',
    ml: 'A 1-month-old baby typically eats 90 to 120 ml of breast milk or formula per feeding every 3 to 4 hours, totaling 710 to 830 ml per 24 hours across 7 to 9 feeds.',
  },
  quickStats: [
    { label: 'Per Feed', value: { oz: '3–4 oz', ml: '90–120 ml' }, sublabel: 'Breast milk or formula', highlight: true },
    { label: 'Daily Total', value: { oz: '24–28 oz', ml: '710–830 ml' }, sublabel: 'Per 24-hour period' },
    { label: 'How Often', value: 'Every 3–4 hrs', sublabel: '7–9 feeds per day' },
  ],
  table: {
    title: '1-Month-Old Breast Milk vs. Formula Chart',
    columns: ['Guideline', 'Breastfed / Expressed', 'Formula-Fed'],
    rows: [
      ['Amount per Feed', { oz: '2.5–4 oz', ml: '75–120 ml' }, { oz: '3–4 oz', ml: '90–120 ml' }],
      ['Feeding Interval', 'Every 2–3.5 hours', 'Every 3–4 hours'],
      ['Feeds per 24 Hours', '8–10 feeds', '6–8 bottles'],
      ['Total Daily Intake', { oz: '24–28 oz', ml: '710–830 ml' }, { oz: '24–30 oz', ml: '710–890 ml' }],
      ['Wet Diapers / Day', '6–8+ wet diapers', '6–8+ wet diapers'],
    ],
    footnote: {
      oz: 'AAP Weight Rule: Multiply your 1-month-old’s weight in lbs by 2.5 oz to estimate their personalized 24-hour target.',
      ml: 'AAP Weight Rule: Multiply your 1-month-old’s weight in kg by 150 ml to estimate their personalized 24-hour target.',
    },
  },
  scheduleTitle: 'Sample 1-Month-Old Baby Feeding Schedule',
  scheduleIntro: 'At 1 month old, wake windows are roughly 45 to 75 minutes. An Eat → Play → Sleep rhythm works well while staying responsive to hunger cues:',
  scheduleSlots: [
    { time: '7:00 AM', detail: { oz: 'Feed #1 (3–4 oz or nursing) + diaper change + 45–60 min wake window', ml: 'Feed #1 (90–120 ml or nursing) + diaper change + 45–60 min wake window' } },
    { time: '10:00 AM', detail: 'Feed #2 + morning nap' },
    { time: '1:00 PM', detail: 'Feed #3 + tummy time + afternoon nap' },
    { time: '4:00 PM', detail: 'Feed #4 + short catnap' },
    { time: '7:00 PM', detail: 'Feed #5 (bedtime routine: bath, swaddle, dim room)' },
    { time: '10:30 PM', detail: 'Feed #6 (dream feed or first night wake)' },
    { time: '2:00 AM & 5:00 AM', detail: 'Overnight feeds #7–#8 (quick diaper change if needed)' },
  ],
  toolCallout: {
    badge: 'Personalized by Weight',
    title: 'Calculate your 1-month-old’s exact daily intake',
    desc: 'Every 1-month-old weighs differently. Get an exact per-bottle target in seconds.',
    href: '/tools/baby-milk-calculator',
    buttonLabel: 'Open Milk Calculator',
  },
  relatedLinks: [
    { href: '/guides/newborn-feeding-schedule', tag: 'Earlier Stage', title: '← Newborn Feeding Schedule' },
    { href: '/guides/2-month-old-feeding-schedule', tag: 'Next Milestone', title: '2-Month-Old Feeding Schedule →' },
    { href: '/guides/formula-feeding-chart', tag: 'Formula Chart', title: 'Formula Feeding Chart →' },
  ],
  faqTitle: '1-Month-Old Feeding FAQs',
  faqs: [
    {
      question: 'How much should a 1-month-old eat per feeding?',
      answer: 'Most 1-month-olds drink 3 to 4 oz (90 to 120 ml) per feeding every 3 to 4 hours, totaling 24 to 28 oz (710 to 830 ml) per 24 hours.',
    },
    {
      question: 'How often should a 1-month-old eat at night?',
      answer: 'Most 1-month-olds wake every 3 to 4 hours overnight (2–3 night feeds). Once steady weight gain above birth weight is confirmed, you generally do not need to wake them overnight unless advised by your pediatrician.',
    },
    {
      question: 'Why is my 1-month-old suddenly eating every hour?',
      answer: 'A major growth spurt around 4–6 weeks often triggers 2–4 days of cluster feeding. This is normal and helps boost milk supply or support rapid growth.',
    },
  ],
  ctaBadge: 'Private iCloud & Partner Wi-Fi Sync',
  ctaTitle: 'Track your 1-month-old’s daily milk target automatically',
  ctaDesc: 'Tummy totals every breastfeed, pumped bottle, and formula feed in real time — synced with your partner with zero ads or accounts.',
};

export default function OneMonthOldFeedingSchedulePage() {
  const url = '/guides/1-month-old-feeding-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: '1-Month-Old Feeding Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'How Much Should a 1-Month-Old Eat? Feeding Schedule',
    description: 'Pediatric feeding guide for 1-month-old babies: exact breast milk and formula amounts, daily totals, and sample 24-hour schedule.',
    url,
    datePublished: '2026-11-30T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '1-Month-Old Baby Feeding Amounts and Schedule',
    description: 'AAP-aligned 1-month-old feeding volume and frequency standards.',
    url,
    aspects: ['1 month old milk intake', '1 month old formula schedule', 'Infant feeding frequency'],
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
