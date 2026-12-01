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
  title: 'Baby Formula Feeding Chart by Age & Weight (0–12 Months) | AAP Guide',
  description:
    'Complete baby formula feeding chart from newborn to 12 months. Exact bottle volumes, feeding frequency, CDC 2-1-24 formula safety rules, and daily max guidelines.',
  keywords: [
    'formula feeding chart',
    'baby formula feeding chart',
    'formula feeding guidelines',
    'formula feeding chart by age',
    'formula feeding chart by weight',
    'how much formula should a baby drink',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/formula-feeding-chart` },
  openGraph: {
    title: 'Baby Formula Feeding Chart by Age & Weight (0–12 Months)',
    description: 'AAP-aligned infant formula chart showing exact per-bottle amounts, feeds per day, and safe preparation rules.',
    url: `${siteConfig.url}/guides/formula-feeding-chart`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: 'Formula Feeding Chart',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: 'AAP & CDC Formula Guidelines',
  h1: 'Baby Formula Feeding Chart & Guidelines (0–12 Months)',
  directAnswer: {
    oz: 'Up to 6 months, formula-fed babies need about 2.5 oz of formula per pound of body weight per day (usually capped near 32 oz/day). Bottle sizes grow from 1–2 oz in Week 1 to 6–8 oz by 6–12 months as solid foods are introduced.',
    ml: 'Up to 6 months, formula-fed babies need about 150 ml of formula per kilogram of body weight per day (usually capped near 950 ml/day). Bottle sizes grow from 30–60 ml in Week 1 to 180–240 ml by 6–12 months as solid foods are introduced.',
  },
  quickStats: [
    { label: 'AAP Weight Rule', value: { oz: '2.5 oz / lb', ml: '150 ml / kg' }, sublabel: 'Per 24 hours (under 6 mo)', highlight: true },
    { label: 'Typical Daily Cap', value: { oz: '~32 oz / day', ml: '~950 ml / day' }, sublabel: 'Consult pediatrician if above' },
    { label: 'CDC Safety Rule', value: '2-1-24 Hours', sublabel: 'Room / Started / Fridge' },
  ],
  table: {
    title: 'Formula Feeding Chart by Age',
    columns: ['Baby Age', 'Per Bottle', 'Bottles / Day', 'Daily Total'],
    rows: [
      ['Newborn (Week 1)', { oz: '1–2 oz', ml: '30–60 ml' }, '8–10 bottles', { oz: '10–20 oz', ml: '300–590 ml' }],
      ['2–4 Weeks', { oz: '2–3.5 oz', ml: '60–105 ml' }, '7–9 bottles', { oz: '18–26 oz', ml: '530–770 ml' }],
      ['1 Month', { oz: '3–4 oz', ml: '90–120 ml' }, '6–8 bottles', { oz: '24–28 oz', ml: '710–830 ml' }],
      ['2 Months', { oz: '4–5 oz', ml: '120–150 ml' }, '6–7 bottles', { oz: '24–32 oz', ml: '710–950 ml' }],
      ['3–4 Months', { oz: '4–6 oz', ml: '120–180 ml' }, '5–6 bottles', { oz: '26–32 oz', ml: '770–950 ml' }],
      ['5–6 Months', { oz: '6–7 oz', ml: '180–210 ml' }, '4–5 bottles', { oz: '28–32 oz', ml: '830–950 ml' }],
      ['7–9 Months (+ Solids)', { oz: '6–8 oz', ml: '180–240 ml' }, '4 bottles', { oz: '24–28 oz', ml: '710–830 ml' }],
      ['10–12 Months (+ Solids)', { oz: '6–8 oz', ml: '180–240 ml' }, '3–4 bottles', { oz: '20–24 oz', ml: '590–710 ml' }],
    ],
  },
  toolCallout: {
    badge: 'Interactive Formula Calculator',
    title: 'Calculate exact formula intake by your baby’s weight',
    desc: 'Uses the AAP weight rule with automatic daily cap check.',
    href: '/tools/formula-feeding-calculator',
    buttonLabel: 'Open Formula Calculator',
  },
  checklistTitle: 'CDC Formula Safety & Storage Rules (2-1-24 Rule)',
  checklistItems: [
    { title: '2 Hours at Room Temp (Untouched)', desc: 'Use freshly prepared formula within 2 hours if kept at room temperature.' },
    { title: '1 Hour After Feed Starts', desc: 'Discard any leftover formula 1 hour after your baby starts drinking from the bottle.' },
    { title: '24 Hours Refrigerated', desc: 'Prepared formula placed immediately in the refrigerator (40°F / 4°C) stays safe for up to 24 hours.' },
    { title: 'Water First, Then Powder', desc: 'Always measure water into the bottle before adding formula scoops to keep nutrition ratios accurate.' },
  ],
  relatedLinks: [
    { href: '/guides/newborn-feeding-schedule', tag: 'Weeks 1–4', title: 'Newborn Feeding Schedule →' },
    { href: '/guides/3-month-old-feeding-schedule', tag: '3 Months', title: '3-Month-Old Feeding Schedule →' },
    { href: '/guides/6-month-old-feeding-schedule', tag: '6 Months + Solids', title: '6-Month-Old Feeding Schedule →' },
  ],
  faqTitle: 'Formula Feeding FAQs',
  faqs: [
    {
      question: 'How long is prepared baby formula safe to use?',
      answer: 'Up to 2 hours untouched at room temperature, up to 1 hour once a feeding starts, or up to 24 hours stored in the refrigerator at 40°F (4°C) or colder.',
    },
    {
      question: 'Can I overfeed a formula-fed baby?',
      answer: 'Use paced bottle feeding (holding the bottle nearly horizontal and pausing for burps) and stop when baby turns away or relaxes their hands rather than forcing the bottle empty.',
    },
    {
      question: 'When does formula intake start decreasing?',
      answer: 'Around 6–8 months as solids become established, formula gradually decreases from 24–32 oz/day to 20–24 oz/day by 9–12 months while remaining the main nutrition source until age 1.',
    },
  ],
  ctaBadge: 'Log Formula Bottles in 2 Seconds',
  ctaTitle: 'Track daily formula totals with your partner — for free',
  ctaDesc: 'Tummy tracks formula, combo feeding, daily intake targets, and diapers in one clean iPhone app with private iCloud & local Wi-Fi sync.',
};

export default function FormulaFeedingChartPage() {
  const url = '/guides/formula-feeding-chart';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: 'Formula Feeding Chart', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Baby Formula Feeding Chart by Age & Weight (0–12 Months)',
    description: 'Comprehensive AAP baby formula feeding chart with exact bottle volumes, feeding frequency, and CDC formula storage rules.',
    url,
    datePublished: '2026-11-30T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Infant Formula Feeding Chart & Safety Guidelines (0–12 Months)',
    description: 'AAP and CDC standards for infant formula bottle volume, daily caps, and safe formula storage.',
    url,
    aspects: ['Infant formula volume by age', 'Formula feeding by weight', 'Safe formula storage'],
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
