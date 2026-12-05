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
  title: '5-Month-Old Sleep Schedule: Wake Windows, 3-Nap Routine & Bedtime',
  description:
    'Complete 5-month-old sleep schedule with 2–2.5 hour wake windows, 3-nap daily timetable, total sleep hours (14–15h), and bedtime tips.',
  keywords: [
    '5 month old sleep schedule',
    '5 month old wake windows',
    '5 month old 3 nap schedule',
    'how much should a 5 month old sleep',
    '5 month old bedtime',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/5-month-old-sleep-schedule` },
  openGraph: {
    title: '5-Month-Old Sleep Schedule: Wake Windows & 3-Nap Routine',
    description: 'Realistic 5-month-old 3-nap schedule with 2 to 2.5 hour wake windows and 10–12h overnight sleep.',
    url: `${siteConfig.url}/guides/5-month-old-sleep-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '5-Month-Old Sleep Schedule',
  parentBreadcrumb: { name: 'Wake Windows & Sleep', href: '/guides/newborn-wake-windows-sleep' },
  badge: '5 Months Old • 3-Nap Rhythm',
  h1: '5-Month-Old Sleep Schedule: Wake Windows, 3 Naps & Bedtime',
  hasUnitToggle: false,
  directAnswer:
    'A 5-month-old baby needs 14 to 15 hours of total sleep per 24 hours: roughly 3 to 4 hours across 3 daytime naps and 10 to 12 hours overnight (with 0–2 night feeds). Ideal wake windows at 5 months are 2 to 2.5 hours, with a bedtime around 7:00 to 7:30 PM.',
  quickStats: [
    { label: 'Total Sleep / 24h', value: '14–15 hrs', sublabel: '10–12h night + 3–4h naps', highlight: true },
    { label: 'Wake Windows', value: '2–2.5 hrs', sublabel: '120–150 minutes' },
    { label: 'Daytime Naps', value: '3 naps', sublabel: '2 longer naps + 1 catnap' },
  ],
  scheduleTitle: 'Sample 5-Month-Old 3-Nap Sleep Schedule',
  scheduleIntro: 'At 5 months, naps begin lengthening as babies connect daytime sleep cycles. Aim for a 2 / 2.25 / 2.25 / 2.5 hour wake window progression:',
  scheduleSlots: [
    { time: '7:00 AM', detail: 'Wake up + morning feed + active floor play' },
    { time: '9:00 AM – 10:15 AM', detail: 'Nap #1 (2 hr wake window)' },
    { time: '12:30 PM – 2:00 PM', detail: 'Nap #2 (2.25 hr wake window)' },
    { time: '4:15 PM – 4:50 PM', detail: 'Nap #3 (30–40 min catnap to reach bedtime smoothly)' },
    { time: '7:15 PM', detail: 'Bedtime routine (bath, feed, sleep sack, white noise) + night sleep' },
  ],
  relatedLinks: [
    { href: '/guides/4-month-old-sleep-schedule', tag: 'Earlier Stage', title: '← 4-Month-Old Sleep Schedule' },
    { href: '/guides/6-month-old-sleep-schedule', tag: 'Next Month', title: '6-Month-Old Sleep Schedule →' },
    { href: '/guides/4-month-sleep-regression', tag: 'Sleep Shift', title: '4-Month Sleep Regression Guide →' },
  ],
  faqTitle: '5-Month-Old Sleep FAQs',
  faqs: [
    {
      question: 'How long should a 5-month-old’s naps be?',
      answer: 'Ideally Naps #1 and #2 run 60 to 90 minutes each, while Nap #3 is a shorter 30 to 45 minute catnap that ends by 5:00 PM to protect a 7:00–7:30 PM bedtime.',
    },
    {
      question: 'Is it normal for a 5-month-old to still wake once at night to eat?',
      answer: 'Yes — many 5-month-olds still need 1 overnight feed (especially breastfed babies) while sleeping 10–12 hours total overnight.',
    },
  ],
  ctaBadge: 'Private iPhone Sleep Tracker',
  ctaTitle: 'Master the 3-nap rhythm without mental math',
  ctaDesc: 'Log naps, feeds, and overnight stretches in Tummy — synced privately across both parents via iCloud & local Wi-Fi.',
};

export default function FiveMonthOldSleepSchedulePage() {
  const url = '/guides/5-month-old-sleep-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
    { name: '5-Month-Old Sleep Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: '5-Month-Old Sleep Schedule: Wake Windows, 3-Nap Routine & Bedtime',
    description: 'AAP-aligned 5-month-old 3-nap schedule with 2–2.5 hour wake windows.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '5-Month-Old Sleep Schedule & 3-Nap Routine',
    description: 'Evidence-based sleep duration and wake windows for 5-month-old babies.',
    url,
    aspects: ['5 month old sleep schedule', '5 month old wake windows'],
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
