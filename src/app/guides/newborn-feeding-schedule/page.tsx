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
  title: 'Newborn Feeding Schedule: How Much & How Often (Weeks 1–4) | AAP Guide',
  description:
    'Complete newborn feeding schedule for weeks 1 to 4. Exact breast milk and formula amounts, day-by-day stomach size, feeding intervals, and wet diaper benchmarks.',
  keywords: [
    'newborn feeding schedule',
    'how many ounces should a newborn drink',
    'newborn feeding chart',
    'newborn breastfeeding schedule',
    'newborn formula feeding schedule',
    'how often should a newborn eat',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/newborn-feeding-schedule` },
  openGraph: {
    title: 'Newborn Feeding Schedule: How Much & How Often (Weeks 1–4)',
    description: 'Day-by-day newborn feeding amounts, sample 24-hour schedule, and AAP wet diaper checkpoints.',
    url: `${siteConfig.url}/guides/newborn-feeding-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: 'Newborn Feeding Schedule',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: 'Weeks 1–4 • AAP Guidelines',
  h1: 'Newborn Feeding Schedule: How Much & How Often Should a Newborn Eat?',
  directAnswer: {
    oz: 'Newborns should feed on demand every 2 to 3 hours (8–12 times per 24 hours). Intake starts at 0.2–0.5 oz per feed on Day 1, rises to 1–2 oz by Days 4–7, and reaches 2–3.5 oz per feed (16–24 oz/day) by Weeks 2–4.',
    ml: 'Newborns should feed on demand every 2 to 3 hours (8–12 times per 24 hours). Intake starts at 5–15 ml per feed on Day 1, rises to 30–60 ml by Days 4–7, and reaches 60–105 ml per feed (470–710 ml/day) by Weeks 2–4.',
  },
  quickStats: [
    { label: 'Frequency', value: 'Every 2–3 hrs', sublabel: '8–12 feeds per 24 hours', highlight: true },
    { label: 'Per-Feed Volume', value: { oz: '1–3 oz', ml: '30–90 ml' }, sublabel: { oz: 'Starts at 0.2–0.5 oz on Day 1', ml: 'Starts at 5–15 ml on Day 1' } },
    { label: 'Daily Total (Wk 2–4)', value: { oz: '16–24 oz', ml: '470–710 ml' }, sublabel: 'Per 24-hour period' },
  ],
  table: {
    title: 'Newborn Feeding Chart by Day & Week',
    intro: 'A newborn stomach expands quickly over the first two weeks. Knowing expected volumes prevents overfeeding and reassures breastfeeding parents during colostrum days.',
    columns: ['Age', 'Stomach Size', 'Amount per Feed', 'Feeds / 24h', 'Wet Diapers'],
    rows: [
      ['Day 1', { oz: 'Cherry (0.2 oz)', ml: 'Cherry (5–7 ml)' }, { oz: '0.2–0.5 oz', ml: '5–15 ml' }, '8–12 feeds', '1+ wet'],
      ['Days 2–3', { oz: 'Walnut (0.8 oz)', ml: 'Walnut (22–27 ml)' }, { oz: '0.5–1 oz', ml: '15–30 ml' }, '8–12 feeds', '2–3+ wet'],
      ['Days 4–7', { oz: 'Apricot (1.5–2 oz)', ml: 'Apricot (45–60 ml)' }, { oz: '1–2 oz', ml: '30–60 ml' }, '8–12 feeds', '4–6+ wet'],
      ['Weeks 2–4', { oz: 'Large Egg (3–5 oz)', ml: 'Large Egg (80–150 ml)' }, { oz: '2–3.5 oz', ml: '60–105 ml' }, '8–10 feeds', '6–8+ wet'],
    ],
  },
  scheduleTitle: 'Sample 24-Hour Newborn Feeding Schedule',
  scheduleIntro: 'Always feed on early hunger cues (rooting, lip smacking, hands to mouth). Here is a realistic 8–9 feed rhythm around Weeks 2–4:',
  scheduleSlots: [
    { time: '6:00 AM', detail: { oz: 'Morning feed (2–3 oz or 15–25 min nursing) + diaper change', ml: 'Morning feed (60–90 ml or 15–25 min nursing) + diaper change' } },
    { time: '8:30 AM', detail: 'Feed + brief awake time (tummy time on chest) + nap' },
    { time: '11:00 AM', detail: 'Feed + diaper change + nap' },
    { time: '1:30 PM', detail: 'Feed + gentle interaction + nap' },
    { time: '4:00 PM', detail: 'Feed (watch for late-afternoon cluster feeding cues)' },
    { time: '6:30 PM', detail: 'Evening feed + calm dim-light wind-down' },
    { time: '9:00 PM', detail: 'Bedtime feed + swaddle + diaper change' },
    { time: '12:00 AM & 3:00 AM', detail: 'Overnight feeds (keep lights dim & log one-handed)' },
  ],
  toolCallout: {
    badge: 'Exact Weight-Based Estimate',
    title: 'Want an exact target for your newborn’s weight?',
    desc: 'Enter your baby’s weight in our AAP Baby Milk Intake Calculator for a personalized daily and per-bottle target.',
    href: '/tools/baby-milk-calculator',
    buttonLabel: 'Calculate Exact Intake',
  },
  checklistTitle: '4 Signs Your Newborn Is Getting Enough Milk',
  checklistItems: [
    { title: '6+ Wet Diapers Daily (After Day 5)', desc: 'Pale yellow or clear urine confirms healthy hydration.' },
    { title: 'Back to Birth Weight by Day 14', desc: { oz: 'After initial 5–7% loss, newborns gain ~5–7 oz per week.', ml: 'After initial 5–7% loss, newborns gain ~140–200 g per week.' } },
    { title: 'Relaxed Hands & Calm After Feeds', desc: 'Babies uncurl tight fists and appear drowsy or satisfied after eating.' },
    { title: 'Audible Swallowing', desc: 'Soft rhythmic swallows during nursing or paced bottle feeding.' },
  ],
  relatedLinks: [
    { href: '/guides/1-month-old-feeding-schedule', tag: 'Next Milestone', title: '1-Month-Old Feeding Schedule →' },
    { href: '/guides/cluster-feeding-newborn', tag: 'Common Phase', title: 'Cluster Feeding Newborn Guide →' },
    { href: '/guides/newborn-sleep-schedule', tag: 'Sleep Guide', title: 'Newborn Sleep Schedule →' },
  ],
  faqTitle: 'Newborn Feeding FAQs',
  faqs: [
    {
      question: 'How often should a newborn eat?',
      answer: 'Most newborns feed 8 to 12 times in 24 hours — roughly every 2 to 3 hours from the start of one feed to the start of the next.',
    },
    {
      question: 'Should I wake a sleeping newborn to feed?',
      answer: 'Yes, until your pediatrician confirms your newborn has regained their birth weight (typically by 10–14 days), wake your baby every 2–3 hours during the day and every 3–4 hours at night.',
    },
    {
      question: 'How many wet diapers mean my newborn is eating enough?',
      answer: 'Expect at least 1 wet diaper on Day 1, 2 on Day 2, 3 on Day 3, 4 on Day 4, and 6+ heavy wet diapers daily from Day 5 onward.',
    },
  ],
  ctaBadge: 'Built for 3 AM Newborn Feeds',
  ctaTitle: 'Never guess “which side was last?” at 3 AM',
  ctaDesc: 'Log newborn feeds, wet diapers, and sleep in one tap with Tummy — 100% private iCloud & instant partner Wi-Fi sync, zero ads.',
};

export default function NewbornFeedingSchedulePage() {
  const url = '/guides/newborn-feeding-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: 'Newborn Feeding Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Newborn Feeding Schedule: How Much & How Often (Weeks 1–4)',
    description: 'Evidence-based newborn feeding schedule with day-by-day volumes, breastfeeding intervals, and wet diaper targets.',
    url,
    datePublished: '2026-11-30T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Newborn Feeding Schedule & Volume Standards (Weeks 1–4)',
    description: 'AAP-aligned newborn feeding schedule, stomach capacity, and hydration checkpoints.',
    url,
    aspects: ['Newborn feeding frequency', 'Newborn milk volume by day', 'Newborn wet diaper count'],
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
