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
  title: 'Newborn Sleep Schedule (Weeks 1–8): Hours, Wake Windows & Safe Sleep',
  description:
    'Realistic newborn sleep schedule for weeks 1 to 8. Learn how many hours newborns sleep (14–17 hrs), exact 45–60 min wake windows, fixing day/night confusion, and AAP safe sleep rules.',
  keywords: [
    'newborn sleep schedule',
    'how much should a newborn sleep',
    'newborn wake windows',
    'newborn day night confusion',
    'aap safe sleep guidelines newborn',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/newborn-sleep-schedule` },
  openGraph: {
    title: 'Newborn Sleep Schedule (Weeks 1–8): Hours, Wake Windows & Safe Sleep',
    description: 'AAP-aligned newborn sleep totals, 45–60 min wake windows, and practical tips for day/night confusion.',
    url: `${siteConfig.url}/guides/newborn-sleep-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: 'Newborn Sleep Schedule',
  parentBreadcrumb: { name: 'Wake Windows & Sleep', href: '/guides/newborn-wake-windows-sleep' },
  badge: 'Weeks 1–8 • AAP Safe Sleep',
  h1: 'Newborn Sleep Schedule: Hours, Wake Windows & Day-Night Tips',
  hasUnitToggle: false,
  directAnswer:
    'Newborns (0–8 weeks) sleep 14 to 17 hours across 24 hours in short 1- to 3-hour stretches around the clock, waking every 2 to 3 hours to eat. Newborn wake windows are very short — only 35 to 60 minutes (including feeding and diaper change time).',
  quickStats: [
    { label: 'Total Sleep / 24h', value: '14–17 hrs', sublabel: 'Split across day & night', highlight: true },
    { label: 'Wake Windows', value: '35–60 mins', sublabel: 'Includes feeding time' },
    { label: 'Night Stretches', value: '2–4 hrs', sublabel: 'Wakes frequently to feed' },
  ],
  table: {
    title: 'Newborn Sleep by Week (Weeks 1–8)',
    columns: ['Age', 'Total Sleep', 'Wake Window', 'Typical Pattern'],
    rows: [
      ['Weeks 1–2', '16–18 hours', '30–45 minutes', 'Very sleepy; wake every 2–3h to feed until birth weight regained'],
      ['Weeks 3–4', '15–17 hours', '45–60 minutes', 'Alertness increases; late-afternoon fussiness begins'],
      ['Weeks 5–6', '14–17 hours', '45–75 minutes', '6-week growth spurt; bedtime often still late (9–10 PM)'],
      ['Weeks 7–8', '14–16 hours', '60–75 minutes', 'Day/night rhythm clarifies; first 4–5h night stretch may appear'],
    ],
  },
  checklistTitle: 'Fixing Day/Night Confusion & AAP Safe Sleep Rules',
  checklistItems: [
    { title: 'Bright Daylight & Normal Noise by Day', desc: 'Open curtains and keep daytime feeds lively so your newborn’s body clock learns daytime.' },
    { title: 'Dim Lights & Quiet Feeds at Night', desc: 'Use a warm red/amber nightlight and skip playtime during overnight diaper changes.' },
    { title: 'Back to Sleep, Alone, Clear Crib (ABC)', desc: 'Always place baby on their back on a firm, flat mattress in a bassinet or crib with no loose items.' },
    { title: 'Never Stress Over a Clock Schedule Yet', desc: 'True clock schedules emerge around 4 months — in the newborn phase, simply follow hunger cues and 45–60 min wake windows.' },
  ],
  relatedLinks: [
    { href: '/guides/newborn-feeding-schedule', tag: 'Feeding Guide', title: 'Newborn Feeding Schedule →' },
    { href: '/guides/2-month-old-sleep-schedule', tag: 'Next Milestone', title: '2-Month-Old Sleep Schedule →' },
    { href: '/guides/cluster-feeding-newborn', tag: 'Evening Fussiness', title: 'Cluster Feeding Newborn Guide →' },
  ],
  faqTitle: 'Newborn Sleep FAQs',
  faqs: [
    {
      question: 'Why does my newborn sleep all day and stay awake all night?',
      answer: 'Newborns are born without a mature circadian rhythm and do not produce their own melatonin yet. Morning sunlight exposure, active daytime feeds, and dark, quiet nights usually resolve day/night confusion within 2–4 weeks.',
    },
    {
      question: 'Is it normal for a newborn to only sleep when held?',
      answer: 'Yes — newborns spent 9 months in a warm, rhythmic womb. Practicing one swaddled bassinet nap per day (usually the first morning nap) helps build comfort gradually while always keeping sleep safe.',
    },
  ],
  ctaBadge: 'Built for Exhausted Newborn Parents',
  ctaTitle: 'Log newborn sleep & feeds without losing track',
  ctaDesc: 'Tummy tracks naps, overnight stretches, feeds, and wet diapers in one clean iPhone timeline synced with your partner.',
};

export default function NewbornSleepSchedulePage() {
  const url = '/guides/newborn-sleep-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
    { name: 'Newborn Sleep Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Newborn Sleep Schedule (Weeks 1–8): Hours, Wake Windows & Safe Sleep',
    description: 'AAP-aligned newborn sleep schedule covering total hours, 45–60 min wake windows, and safe sleep.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Newborn Sleep Schedule & AAP Safe Sleep Standards',
    description: 'Evidence-based newborn sleep duration and safe sleep practices.',
    url,
    aspects: ['Newborn sleep schedule', 'Newborn wake windows', 'AAP safe sleep'],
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
