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
  title: '3-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime (AAP)',
  description:
    'Realistic 3-month-old sleep schedule with exact wake windows (75–110 mins), 4-nap daily routine, total daytime & nighttime sleep hours, and AAP safe sleep tips.',
  keywords: [
    '3 month old sleep schedule',
    '3 month old wake windows',
    '3 month old nap schedule',
    'how much should a 3 month old sleep',
    '3 month old bedtime',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/3-month-old-sleep-schedule` },
  openGraph: {
    title: '3-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
    description: 'Evidence-based 3-month-old sleep totals, 4-nap sample schedule, and gentle bedtime routine.',
    url: `${siteConfig.url}/guides/3-month-old-sleep-schedule`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '3-Month-Old Sleep Schedule',
  parentBreadcrumb: { name: 'Wake Windows & Sleep', href: '/guides/newborn-wake-windows-sleep' },
  badge: '3 Months Old • Sleep Science',
  h1: '3-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
  hasUnitToggle: false,
  directAnswer:
    'A 3-month-old needs about 14 to 16 hours of total sleep in 24 hours: roughly 4 to 5 hours spread across 4 daytime naps and 10 to 11 hours of overnight sleep (usually with 1–2 night feeds). Ideal wake windows at 3 months are 75 to 110 minutes.',
  quickStats: [
    { label: 'Total Sleep / 24h', value: '14–16 hrs', sublabel: '10–11h night + 4–5h naps', highlight: true },
    { label: 'Wake Windows', value: '75–110 mins', sublabel: 'Shortest in AM, longest before bed' },
    { label: 'Daytime Naps', value: '4 naps', sublabel: '30–120 mins each' },
  ],
  table: {
    title: '3-Month-Old Sleep Targets at a Glance',
    columns: ['Sleep Metric', 'Recommended Target', 'Helpful Tip'],
    rows: [
      ['Morning Wake Time', '6:30 AM – 7:30 AM', 'Consistent wake time anchors circadian rhythm'],
      ['Wake Window #1', '75–85 minutes', 'First wake window of the day is always shortest'],
      ['Midday Wake Windows', '90–100 minutes', 'Watch early sleepy cues (red brows, zoning out)'],
      ['Pre-Bedtime Window', '100–115 minutes', 'Builds sleep pressure for a longer first night stretch'],
      ['Bedtime Window', '7:00 PM – 8:00 PM', 'Shifts earlier than newborn late bedtimes'],
    ],
  },
  scheduleTitle: 'Sample 3-Month-Old Sleep & Nap Schedule',
  scheduleIntro: 'Follow wake windows flexibly rather than a rigid clock. Short 30–45 minute naps are developmentally normal at 3 months:',
  scheduleSlots: [
    { time: '7:00 AM', detail: 'Wake up + full morning feed + bright daylight exposure' },
    { time: '8:15 AM – 9:30 AM', detail: 'Nap #1 (75 min wake window)' },
    { time: '11:00 AM – 12:30 PM', detail: 'Nap #2 (90 min wake window)' },
    { time: '2:00 PM – 3:15 PM', detail: 'Nap #3 (90 min wake window)' },
    { time: '5:00 PM – 5:40 PM', detail: 'Nap #4 (short catnap to bridge to bedtime)' },
    { time: '7:30 PM', detail: 'Bedtime routine (bath, feed, sleep sack, white noise) + sleep' },
    { time: '10:30 PM / 3:00 AM', detail: '1–2 calm night feeds (dim lights, minimal stimulation)' },
  ],
  checklistTitle: 'AAP Safe Sleep Reminders at 3 Months',
  checklistItems: [
    { title: 'Stop Swaddling at First Sign of Rolling', desc: 'Transition to an arms-free sleep sack as soon as your baby starts attempting to roll.' },
    { title: 'Back to Sleep on a Firm, Flat Surface', desc: 'Keep the crib clear of loose blankets, pillows, stuffed animals, and bumpers.' },
    { title: 'Dark Room & White Noise for Naps', desc: 'At 3 months babies become alert to their surroundings; blackout curtains help extend short naps.' },
    { title: 'Track Naps to Spot Overtiredness', desc: 'Logging nap start/end times reveals your baby’s exact sweet-spot wake window within 3 days.' },
  ],
  relatedLinks: [
    { href: '/guides/2-month-old-sleep-schedule', tag: 'Earlier Stage', title: '← 2-Month-Old Sleep Schedule' },
    { href: '/guides/3-month-old-feeding-schedule', tag: 'Feeding Guide', title: '3-Month-Old Feeding Schedule →' },
    { href: '/guides/newborn-wake-windows-sleep', tag: 'Full Chart', title: 'Wake Windows by Age (0–12m) →' },
  ],
  faqTitle: '3-Month-Old Sleep FAQs',
  faqs: [
    {
      question: 'Why are my 3-month-old’s naps only 30 minutes long?',
      answer: 'At 3 months, a single infant sleep cycle lasts 30–45 minutes and most babies have not yet mastered connecting daytime cycles independently. Short naps are completely normal as long as total 24-hour sleep stays near 14–16 hours.',
    },
    {
      question: 'Should a 3-month-old sleep through the night?',
      answer: 'Some 3-month-olds sleep a 6–8 hour stretch, while many still genuinely need 1 to 2 overnight feeds. Both are completely normal.',
    },
  ],
  ctaBadge: 'Spot Your Baby’s Sweet Spot',
  ctaTitle: 'Track 3-month naps, wake windows & feeds in one tap',
  ctaDesc: 'Tummy keeps your baby’s sleep, feeds, and diapers in one calm chronological timeline — synced privately with your partner.',
};

export default function ThreeMonthOldSleepSchedulePage() {
  const url = '/guides/3-month-old-sleep-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
    { name: '3-Month-Old Sleep Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: '3-Month-Old Sleep Schedule: Wake Windows, Naps & Bedtime',
    description: 'Evidence-based 3-month-old sleep schedule with wake windows, 4-nap routine, and AAP safe sleep guidance.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '3-Month-Old Sleep Schedule & Wake Window Guidelines',
    description: 'AAP-aligned sleep duration and safe sleep recommendations for 3-month-old babies.',
    url,
    aspects: ['3 month old sleep schedule', '3 month old wake windows', 'Infant safe sleep'],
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
