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
  title: 'How Much Should a 3-Month-Old Eat? Feeding Schedule & Chart (AAP)',
  description:
    'Exact 3-month-old feeding schedule and milk amounts. Learn how much breast milk or formula a 3-month-old should eat per feed and per day, plus a sample 24-hour routine.',
  keywords: [
    'how much should a 3 month old eat',
    '3 month old feeding schedule',
    '3 month old baby feeding amount',
    '3 month old feeding chart',
    '3 month old breastfeeding schedule',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/3-month-old-feeding-schedule` },
  openGraph: {
    title: 'How Much Should a 3-Month-Old Eat? (Schedule & Chart)',
    description: 'AAP-aligned 3-month-old breast milk and formula amounts, daily totals, and sample 24-hour schedule.',
    url: `${siteConfig.url}/guides/3-month-old-feeding-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '3-Month-Old Feeding',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: '3 Months Old (12–16 Weeks) • AAP Guide',
  h1: 'How Much Should a 3-Month-Old Eat? Feeding Schedule & Chart',
  directAnswer: {
    oz: 'A 3-month-old baby typically eats 4 to 6 oz per feeding every 3 to 4 hours, totaling 25 to 32 oz per 24 hours across 5 to 7 feeds. Nursing sessions also become noticeably faster (often 10–15 minutes) as babies get stronger at feeding.',
    ml: 'A 3-month-old baby typically eats 120 to 180 ml per feeding every 3 to 4 hours, totaling 740 to 950 ml per 24 hours across 5 to 7 feeds. Nursing sessions also become noticeably faster (often 10–15 minutes) as babies get stronger at feeding.',
  },
  quickStats: [
    { label: 'Per Feed', value: { oz: '4–6 oz', ml: '120–180 ml' }, sublabel: 'Breast milk or formula', highlight: true },
    { label: 'Daily Total', value: { oz: '25–32 oz', ml: '740–950 ml' }, sublabel: 'Per 24-hour period' },
    { label: 'Feeds / Day', value: '5–7 feeds', sublabel: 'Every 3–4 hours' },
  ],
  table: {
    title: '3-Month-Old Breast Milk vs. Formula Chart',
    columns: ['Guideline', 'Breastfed / Expressed', 'Formula-Fed'],
    rows: [
      ['Amount per Feed', { oz: '4–5 oz', ml: '120–150 ml' }, { oz: '5–6 oz', ml: '150–180 ml' }],
      ['Feeding Interval', 'Every 2.5–4 hours', 'Every 3–4 hours'],
      ['Feeds per 24 Hours', '6–8 feeds', '5–6 bottles'],
      ['Total Daily Intake', { oz: '25–30 oz', ml: '740–890 ml' }, { oz: '26–32 oz', ml: '770–950 ml' }],
      ['Solid Foods', 'Not yet (wait until ~6 mo)', 'Not yet (wait until ~6 mo)'],
    ],
  },
  scheduleTitle: 'Sample 3-Month-Old Feeding Schedule',
  scheduleIntro: 'At 3 months, wake windows stretch to 75–110 minutes and most babies take 4 naps per day with predictable daytime feeds:',
  scheduleSlots: [
    { time: '7:00 AM', detail: { oz: 'Wake + Feed #1 (5 oz or full nurse)', ml: 'Wake + Feed #1 (150 ml or full nurse)' } },
    { time: '10:00 AM', detail: 'Feed #2 after Nap #1' },
    { time: '1:00 PM', detail: 'Feed #3 after Nap #2' },
    { time: '4:00 PM', detail: 'Feed #4 after Nap #3' },
    { time: '6:45 PM', detail: 'Feed #5 + bedtime routine (bath, book, swaddle/sleep sack)' },
    { time: '10:30 PM', detail: 'Optional dream feed (Feed #6) to support a long overnight stretch' },
    { time: '3:00 AM', detail: '1 overnight feed (some 3-month-olds sleep 6–8 hours straight)' },
  ],
  toolCallout: {
    badge: 'Weight-Based Calculator',
    title: 'Calculate your 3-month-old’s exact daily intake',
    desc: 'Check exact daily and per-bottle targets based on your baby’s current weight.',
    href: '/tools/baby-milk-calculator',
    buttonLabel: 'Open Milk Calculator',
  },
  relatedLinks: [
    { href: '/guides/2-month-old-feeding-schedule', tag: 'Earlier Stage', title: '← 2-Month-Old Feeding Schedule' },
    { href: '/guides/4-month-old-feeding-schedule', tag: 'Next Milestone', title: '4-Month-Old Feeding Schedule →' },
    { href: '/guides/3-month-old-sleep-schedule', tag: 'Sleep Guide', title: '3-Month-Old Sleep Schedule →' },
  ],
  faqTitle: '3-Month-Old Feeding FAQs',
  faqs: [
    {
      question: 'Why is my 3-month-old suddenly distracted while eating?',
      answer: 'At 3 months, babies’ vision and awareness of the room jump dramatically. Try feeding in a dimly lit, quiet room right after naps when they are hungriest.',
    },
    {
      question: 'Can a 3-month-old start rice cereal or purees?',
      answer: 'The AAP and WHO recommend waiting until around 6 months (and never before 4 months) when baby can sit with minimal support and has lost the tongue-thrust reflex.',
    },
    {
      question: 'Is there a 3-month growth spurt?',
      answer: 'Yes — many babies experience a 3-month growth spurt lasting 2–4 days where they demand extra feeds and seem fussier in the evening.',
    },
  ],
  ctaBadge: 'Track 3-Month Growth & Feeds',
  ctaTitle: 'Log every feed & nap in one calm iPhone timeline',
  ctaDesc: 'Tummy tracks nursing timers, expressed milk, formula, naps, and growth percentiles with private iCloud & local Wi-Fi sync.',
};

export default function ThreeMonthOldFeedingSchedulePage() {
  const url = '/guides/3-month-old-feeding-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: '3-Month-Old Feeding Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'How Much Should a 3-Month-Old Eat? Feeding Schedule & Chart',
    description: 'AAP-aligned 3-month-old feeding schedule, breast milk vs formula volumes, and 24-hour routine.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '3-Month-Old Baby Feeding Amounts & Daily Schedule',
    description: 'AAP pediatric nutrition guidelines for 3-month-old infants.',
    url,
    aspects: ['3 month old feeding volume', '3 month old feeding frequency'],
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
