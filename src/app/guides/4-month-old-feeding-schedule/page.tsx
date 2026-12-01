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
  title: 'How Much Should a 4-Month-Old Eat? Feeding Schedule & Chart (AAP)',
  description:
    'Exact 4-month-old feeding schedule and milk amounts. Learn how much breast milk or formula a 4-month-old should eat per feed and daily, plus signs of solids readiness.',
  keywords: [
    'how much should a 4 month old eat',
    '4 month old feeding schedule',
    '4 month old baby feeding chart',
    'how much formula for a 4 month old',
    '4 month old breastfeeding schedule',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/4-month-old-feeding-schedule` },
  openGraph: {
    title: 'How Much Should a 4-Month-Old Eat? (Schedule & Chart)',
    description: 'AAP-aligned 4-month-old feeding amounts, breast milk vs formula breakdown, and sample 24-hour schedule.',
    url: `${siteConfig.url}/guides/4-month-old-feeding-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '4-Month-Old Feeding',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: '4 Months Old (16–20 Weeks) • AAP Guide',
  h1: 'How Much Should a 4-Month-Old Eat? Feeding Schedule & Chart',
  directAnswer: {
    oz: 'A 4-month-old baby typically eats 4 to 6 oz per feeding every 3 to 4 hours, totaling 24 to 32 oz of breast milk or formula in 24 hours across 5 to 6 feeds. Milk remains 100% of their nutrition unless your pediatrician advises starting early purees.',
    ml: 'A 4-month-old baby typically eats 120 to 180 ml per feeding every 3 to 4 hours, totaling 710 to 950 ml of breast milk or formula in 24 hours across 5 to 6 feeds. Milk remains 100% of their nutrition unless your pediatrician advises starting early purees.',
  },
  quickStats: [
    { label: 'Per Feed', value: { oz: '4–6 oz', ml: '120–180 ml' }, sublabel: 'Up to 7 oz for larger babies', highlight: true },
    { label: 'Daily Total', value: { oz: '24–32 oz', ml: '710–950 ml' }, sublabel: 'Cap formula near daily max' },
    { label: 'Feeds / Day', value: '5–6 feeds', sublabel: 'Every 3.5–4 hours' },
  ],
  table: {
    title: '4-Month-Old Breast Milk vs. Formula Chart',
    columns: ['Guideline', 'Breastfed / Expressed', 'Formula-Fed'],
    rows: [
      ['Amount per Feed', { oz: '4–5.5 oz', ml: '120–165 ml' }, { oz: '5–7 oz', ml: '150–210 ml' }],
      ['Feeding Interval', 'Every 3–4 hours', 'Every 3.5–4.5 hours'],
      ['Feeds per 24 Hours', '6–7 feeds', '5–6 bottles'],
      ['Total Daily Intake', { oz: '25–30 oz', ml: '740–890 ml' }, { oz: '26–32 oz', ml: '770–950 ml' }],
      ['Night Feeds', '0–2 feeds', '0–1 feed'],
    ],
  },
  scheduleTitle: 'Sample 4-Month-Old Feeding Schedule',
  scheduleIntro: 'At 4 months, babies transition to 3–4 naps with 90–120 minute wake windows and fuller daytime meals:',
  scheduleSlots: [
    { time: '7:00 AM', detail: { oz: 'Wake + Feed #1 (5–6 oz or nursing)', ml: 'Wake + Feed #1 (150–180 ml or nursing)' } },
    { time: '10:30 AM', detail: 'Feed #2 after Nap #1' },
    { time: '2:00 PM', detail: 'Feed #3 after Nap #2' },
    { time: '5:00 PM', detail: 'Feed #4 after Nap #3' },
    { time: '7:00 PM', detail: 'Feed #5 (bedtime feed + sleep sack)' },
    { time: '2:00 AM', detail: 'Optional overnight feed if baby wakes hungry during the 4-month sleep regression' },
  ],
  toolCallout: {
    badge: 'Weight-Based Calculator',
    title: 'Check your 4-month-old’s exact daily intake',
    desc: 'Compare your baby’s logged bottles against AAP daily guidelines.',
    href: '/tools/baby-milk-calculator',
    buttonLabel: 'Open Milk Calculator',
  },
  relatedLinks: [
    { href: '/guides/3-month-old-feeding-schedule', tag: 'Earlier Stage', title: '← 3-Month-Old Feeding Schedule' },
    { href: '/guides/6-month-old-feeding-schedule', tag: 'Solids Milestone', title: '6-Month-Old Feeding Schedule →' },
    { href: '/guides/formula-feeding-chart', tag: 'Formula Guide', title: 'Formula Feeding Chart →' },
  ],
  faqTitle: '4-Month-Old Feeding FAQs',
  faqs: [
    {
      question: 'Should a 4-month-old start solid foods?',
      answer: 'The AAP recommends waiting until around 6 months, though some pediatricians approve single-ingredient tastes between 4 and 6 months if your baby holds their head steady, sits with support, and shows strong interest in food.',
    },
    {
      question: 'Why is my 4-month-old waking more at night to eat?',
      answer: 'The 4-month sleep regression shifts baby sleep into adult-like cycles, causing more frequent night wakings. Ensure full, distraction-free feeds during the day so hunger is not driving every wake.',
    },
  ],
  ctaBadge: 'Private iPhone Baby Tracker',
  ctaTitle: 'Navigate the 4-month feeding & sleep shift calmly',
  ctaDesc: 'Log daytime feeds, night wakings, and growth curves in Tummy — zero ads, private iCloud & local Wi-Fi sync.',
};

export default function FourMonthOldFeedingSchedulePage() {
  const url = '/guides/4-month-old-feeding-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: '4-Month-Old Feeding Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'How Much Should a 4-Month-Old Eat? Feeding Schedule & Chart',
    description: 'AAP-aligned 4-month-old feeding amounts, breast milk vs formula breakdown, and sample 24-hour routine.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '4-Month-Old Baby Feeding Amounts & Daily Schedule',
    description: 'AAP pediatric nutrition guidelines for 4-month-old infants.',
    url,
    aspects: ['4 month old feeding volume', '4 month old feeding schedule'],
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
