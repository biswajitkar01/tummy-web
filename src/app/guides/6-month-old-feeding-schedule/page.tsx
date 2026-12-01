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
  title: '6-Month-Old Feeding Schedule: Milk + Starting Solids Chart (AAP)',
  description:
    'Complete 6-month-old feeding schedule combining breast milk or formula with first solid foods. Exact daily milk volumes, meal timing, and AAP readiness signs.',
  keywords: [
    '6 month old feeding schedule',
    'how much should a 6 month old eat',
    '6 month old baby feeding chart with solids',
    'starting solids 6 month schedule',
    '6 month old formula and solids schedule',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/6-month-old-feeding-schedule` },
  openGraph: {
    title: '6-Month-Old Feeding Schedule: Milk + Starting Solids (AAP Guide)',
    description: 'How much milk and solid food a 6-month-old needs daily, plus a realistic sample 24-hour schedule.',
    url: `${siteConfig.url}/guides/6-month-old-feeding-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '6-Month-Old Feeding',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: '6 Months Old • Milk + Starting Solids',
  h1: '6-Month-Old Feeding Schedule: How Much Milk & Solid Food?',
  directAnswer: {
    oz: 'A 6-month-old still gets most of their nutrition from 24 to 32 oz of breast milk or formula per day (4 to 5 feeds of 6–8 oz), plus 1 to 2 small solid meals (1–2 tablespoons of iron-rich purees or soft finger foods) offered 30–60 minutes after a milk feed.',
    ml: 'A 6-month-old still gets most of their nutrition from 710 to 950 ml of breast milk or formula per day (4 to 5 feeds of 180–240 ml), plus 1 to 2 small solid meals (1–2 tablespoons of iron-rich purees or soft finger foods) offered 30–60 minutes after a milk feed.',
  },
  quickStats: [
    { label: 'Daily Milk Total', value: { oz: '24–32 oz', ml: '710–950 ml' }, sublabel: 'Primary nutrition source', highlight: true },
    { label: 'Milk per Feed', value: { oz: '6–8 oz', ml: '180–240 ml' }, sublabel: '4–5 feeds per day' },
    { label: 'Solid Meals', value: '1–2 meals/day', sublabel: '1–2 tbsp iron-rich foods' },
  ],
  table: {
    title: '6-Month-Old Daily Nutrition Breakdown',
    columns: ['Category', 'Recommended Amount', 'Key AAP Guidance'],
    rows: [
      ['Breast Milk / Formula', { oz: '24–32 oz / day', ml: '710–950 ml / day' }, 'Always offer milk before solids until 8–9 months'],
      ['Solid Foods', '1–2 meals (1–2 tbsp each)', 'Prioritize iron-rich foods (oat cereal, lentils, avocado, pureed meat)'],
      ['Plain Water', { oz: '2–4 oz / day max', ml: '60–120 ml / day max' }, 'Serve in an open cup or straw cup with solid meals'],
      ['Avoid Under Age 1', 'No honey or cow’s milk', 'Avoid added salt, sugar, and choking hazards'],
    ],
  },
  scheduleTitle: 'Sample 6-Month-Old Feeding Schedule (Milk + Solids)',
  scheduleIntro: 'Offer solid foods 30 to 60 minutes after a morning or midday milk feed when your baby is alert and happy (not overtired):',
  scheduleSlots: [
    { time: '7:00 AM', detail: { oz: 'Wake + Milk Feed #1 (6–7 oz or nursing)', ml: 'Wake + Milk Feed #1 (180–210 ml or nursing)' } },
    { time: '8:00 AM', detail: 'Solid Meal #1 (1–2 tbsp iron-fortified oatmeal, mashed banana, or avocado + sips of water)' },
    { time: '11:00 AM', detail: 'Milk Feed #2 after Nap #1' },
    { time: '2:30 PM', detail: 'Milk Feed #3 after Nap #2' },
    { time: '5:00 PM', detail: 'Optional Solid Meal #2 (pureed sweet potato, lentils, or soft steamed veggie)' },
    { time: '6:30 PM', detail: 'Milk Feed #4 (bedtime feed) + bedtime routine' },
  ],
  checklistTitle: '4 AAP Signs Your 6-Month-Old Is Ready for Solids',
  checklistItems: [
    { title: 'Sits Upright With Minimal Support', desc: 'Good core stability in a high chair protects the airway during swallowing.' },
    { title: 'Steady Head & Neck Control', desc: 'Can hold head upright steadily and turn away when full.' },
    { title: 'Loss of Tongue-Thrust Reflex', desc: 'No longer automatically pushes a spoon straight back out of the mouth.' },
    { title: 'Reaches for Food & Opens Mouth', desc: 'Shows curiosity watching family meals and brings objects to mouth.' },
  ],
  relatedLinks: [
    { href: '/guides/4-month-old-feeding-schedule', tag: 'Earlier Stage', title: '← 4-Month-Old Feeding Schedule' },
    { href: '/guides/baby-feeding-chart', tag: '0–12 Months', title: 'Full Baby Feeding Chart →' },
    { href: '/guides/baby-growth-percentiles', tag: 'Growth Charts', title: 'WHO Growth Percentiles Guide →' },
  ],
  faqTitle: '6-Month-Old Feeding FAQs',
  faqs: [
    {
      question: 'Should I give milk or solids first at 6 months?',
      answer: 'Always offer breast milk or formula first at 6 months, then offer solids 30–60 minutes later so solids complement — rather than replace — essential milk calories.',
    },
    {
      question: 'How much water can a 6-month-old drink?',
      answer: 'Once solids start at 6 months, the AAP recommends offering 2 to 4 oz (60–120 ml) of plain water per day in an open or straw cup during meals.',
    },
  ],
  ctaBadge: 'Track Milk + Growth Together',
  ctaTitle: 'Keep feeds, sleep & growth charts in one simple app',
  ctaDesc: 'Tummy makes logging 6-month feeds, naps, diapers, and WHO weight percentiles effortless for both parents.',
};

export default function SixMonthOldFeedingSchedulePage() {
  const url = '/guides/6-month-old-feeding-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: '6-Month-Old Feeding Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: '6-Month-Old Feeding Schedule: Milk + Starting Solids Chart',
    description: 'AAP-aligned 6-month-old feeding schedule combining milk volumes with first solid meals.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '6-Month-Old Feeding Schedule & Complementary Solids Introduction',
    description: 'AAP standards for 6-month-old milk intake and starting solid foods.',
    url,
    aspects: ['6 month old feeding schedule', 'Starting solid foods at 6 months'],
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
