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
  title: 'Exclusive Pumping Schedule by Month (0–12m): Sessions, Timing & Output',
  description:
    'Complete exclusive pumping schedule from newborn (8–10 pumps/day) to weaning. Learn when milk supply regulates, how to drop a pump safely, and sample 24-hour pumping timetables.',
  keywords: [
    'exclusive pumping schedule',
    'pumping schedule for newborn',
    'exclusive pumping schedule by month',
    'how often to pump breast milk',
    'dropping a pump schedule',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/exclusive-pumping-schedule` },
  openGraph: {
    title: 'Exclusive Pumping Schedule by Month (0–12m) — Lactation Guide',
    description: 'Session counts, duration, milk supply regulation timeline, and sample 8-pump and 6-pump schedules.',
    url: `${siteConfig.url}/guides/exclusive-pumping-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: 'Exclusive Pumping Schedule',
  parentBreadcrumb: { name: 'Breastfeeding & Pumping Guide', href: '/guides/breastfeeding-pumping-guide' },
  badge: 'Lactation & Pumping • 0–12 Months',
  h1: 'Exclusive Pumping Schedule by Month: Sessions, Timing & Daily Output',
  directAnswer: {
    oz: 'In the first 12 weeks (before milk supply regulates), exclusively pumping parents should pump 8 to 10 times per 24 hours (every 2–3 hours, including 1 overnight pump) for 15–20 minutes per session to build a full 25–32 oz daily supply. After 12 weeks, most parents can gradually drop to 5–6 pumps per day.',
    ml: 'In the first 12 weeks (before milk supply regulates), exclusively pumping parents should pump 8 to 10 times per 24 hours (every 2–3 hours, including 1 overnight pump) for 15–20 minutes per session to build a full 740–950 ml daily supply. After 12 weeks, most parents can gradually drop to 5–6 pumps per day.',
  },
  quickStats: [
    { label: 'Weeks 1–12', value: '8–10 pumps/day', sublabel: 'Every 2–3 hours (15–20 min)', highlight: true },
    { label: 'Supply Regulates', value: '~12 Weeks', sublabel: 'Safe window to drop pumps' },
    { label: 'Full Daily Output', value: { oz: '25–32 oz', ml: '740–950 ml' }, sublabel: 'Matches baby’s 24h need' },
  ],
  table: {
    title: 'Exclusive Pumping Schedule by Baby’s Age',
    columns: ['Stage', 'Pumps / 24h', 'Session Length', 'Middle-of-Night Pump?'],
    rows: [
      ['Weeks 1–6 (Establishing)', '8–10 pumps', '15–20 mins', 'Yes (1–2 overnight; prolactin peaks 1–5 AM)'],
      ['Weeks 7–12 (Building)', '7–8 pumps', '15–20 mins', 'Yes (1 overnight pump recommended)'],
      ['3–6 Months (Regulated)', '5–6 pumps', '20–25 mins', 'Optional if daily output stays steady'],
      ['6–9 Months (+ Solids)', '4–5 pumps', '20–30 mins', 'Usually dropped'],
      ['9–12 Months (Weaning)', '2–4 pumps', '15–25 mins', 'No'],
    ],
  },
  scheduleTitle: 'Sample 8-Pump Newborn Schedule (Weeks 1–12)',
  scheduleIntro: 'Spacing pumps roughly every 3 hours — with one slightly longer 4-hour stretch for sleep — protects both milk supply and parental rest:',
  scheduleSlots: [
    { time: '6:00 AM', detail: 'Pump #1 (often your highest-volume morning session)' },
    { time: '9:00 AM', detail: 'Pump #2 (15–20 min double electric pump)' },
    { time: '12:00 PM', detail: 'Pump #3' },
    { time: '3:00 PM', detail: 'Pump #4' },
    { time: '6:00 PM', detail: 'Pump #5' },
    { time: '9:00 PM', detail: 'Pump #6 (before going to bed)' },
    { time: '1:00 AM & 4:00 AM', detail: 'Pumps #7–#8 (or one 2:00 AM pump once supply is steady)' },
  ],
  toolCallout: {
    badge: 'CDC Storage Safety Tool',
    title: 'Check how long your pumped milk stays safe',
    desc: 'Verify exact CDC room-temp, fridge, cooler, freezer, and thawed breast milk durations.',
    href: '/tools/breast-milk-storage-checker',
    buttonLabel: 'Open Storage Checker',
  },
  relatedLinks: [
    { href: '/tools/breast-milk-storage-checker', tag: 'CDC 4-4-6 Tool', title: 'Breast Milk Storage Checker →' },
    { href: '/guides/how-to-warm-breast-milk', tag: 'Safe Handling', title: 'How to Warm Breast Milk →' },
    { href: '/guides/breastfeeding-pumping-guide', tag: 'Master Guide', title: 'Breastfeeding & Pumping Guide →' },
  ],
  faqTitle: 'Exclusive Pumping FAQs',
  faqs: [
    {
      question: 'How do I safely drop a pumping session without getting mastitis?',
      answer: 'Drop one pump at a time by either shortening that session by 3–5 minutes every few days or pushing it 30 minutes closer to the next pump until they merge. Wait 5–7 days to monitor daily output before dropping another.',
    },
    {
      question: 'What is power pumping and when should I use it?',
      answer: 'Power pumping mimics cluster feeding to boost supply: pump 20 minutes, rest 10, pump 10, rest 10, pump 10 (1 hour total) once per day for 3–5 days.',
    },
  ],
  ctaBadge: 'Built-In Expressed Milk Bank',
  ctaTitle: 'Log every pump session, daily total & freezer stash',
  ctaDesc: 'Tummy tracks left/right pumping volumes, expressed milk bank inventory, and bottle feeds in one private iPhone app.',
};

export default function ExclusivePumpingSchedulePage() {
  const url = '/guides/exclusive-pumping-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Breastfeeding & Pumping Guide', url: '/guides/breastfeeding-pumping-guide' },
    { name: 'Exclusive Pumping Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Exclusive Pumping Schedule by Month (0–12m): Sessions, Timing & Output',
    description: 'Evidence-based exclusive pumping schedules from newborn to 12 months with supply regulation guidance.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult a lactation specialist.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Exclusive Pumping Schedule & Lactation Maintenance Guidelines',
    description: 'Evidence-based pumping frequency and milk supply regulation guidance.',
    url,
    aspects: ['Exclusive pumping schedule', 'Milk supply regulation', 'Pumping duration'],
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
