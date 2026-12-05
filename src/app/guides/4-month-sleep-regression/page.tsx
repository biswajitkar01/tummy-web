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
  title: '4-Month Sleep Regression: Signs, How Long It Lasts & How to Survive',
  description:
    'Everything about the 4-month sleep regression: why babies suddenly wake every 1–2 hours, how long it lasts (2–6 weeks), ideal wake windows, and gentle survival tips.',
  keywords: [
    '4 month sleep regression',
    'how long does 4 month sleep regression last',
    '4 month sleep regression signs',
    'surviving 4 month sleep regression',
    'baby waking every hour at 4 months',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/4-month-sleep-regression` },
  openGraph: {
    title: '4-Month Sleep Regression: Signs, Timeline & Survival Guide',
    description: 'Why the 4-month sleep shift happens, how long it lasts, and practical steps to get sleep back on track.',
    url: `${siteConfig.url}/guides/4-month-sleep-regression`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: '4-Month Sleep Regression',
  parentBreadcrumb: { name: 'Wake Windows & Sleep', href: '/guides/newborn-wake-windows-sleep' },
  badge: 'Sleep Science • 3.5–5 Months',
  h1: '4-Month Sleep Regression: Signs, Timeline & How to Get Through It',
  hasUnitToggle: false,
  directAnswer:
    'The 4-month sleep regression is a permanent biological maturation of your baby’s sleep cycles (shifting from 2 newborn stages into 4 adult-like sleep stages every 45–60 minutes). It typically starts between 3.5 and 4.5 months, lasts 2 to 6 weeks, and improves as babies adjust to 90–120 minute wake windows and consistent bedtime routines.',
  quickStats: [
    { label: 'Typical Start', value: '3.5–4.5 Months', sublabel: 'Sleep cycle maturation', highlight: true },
    { label: 'Duration', value: '2–6 Weeks', sublabel: 'Gradually stabilizes' },
    { label: 'Target Wake Window', value: '90–120 mins', sublabel: 'Prevents overtired wakes' },
  ],
  table: {
    title: 'Signs of the 4-Month Sleep Regression & What Helps',
    columns: ['Common Sign', 'What Is Happening', 'Practical Fix'],
    rows: [
      ['Waking Every 45–90 Mins at Night', 'Brief partial arousal between light/deep sleep cycles', 'Pause 30–60 seconds before rushing in; soothe calmly in crib first'],
      ['Sudden 30-Min Short Naps', 'Unable to link daytime sleep cycles yet', 'Use blackout curtains, white noise, and age-appropriate 90–120 min wake windows'],
      ['Fussiness & Distracted Feeds', 'Brain leap + increased awareness of the room', 'Offer full, calm feeds in a dim room so daytime calories stay high'],
      ['Rolling Onto Tummy', 'Major motor milestone often hits at 4 months', 'Transition out of swaddle into an arms-free sleep sack immediately'],
    ],
  },
  checklistTitle: '5 Gentle Ways to Survive the 4-Month Sleep Regression',
  checklistItems: [
    { title: 'Anchor a 20-Minute Bedtime Routine', desc: 'Consistent cues (bath, pajamas, feed, book, white noise) signal melatonin release.' },
    { title: 'Load Full Daytime Calories', desc: 'Prevent reverse cycling by offering calm, full feeds every 3–4 hours during daylight.' },
    { title: 'Dial In 4-Month Wake Windows', desc: 'Aim for 1.5–2 hours awake between naps so your baby is tired enough without becoming overtired.' },
    { title: 'Practice “Drowsy or Calm” Put-Downs', desc: 'Start with bedtime (highest sleep pressure) to let your baby practice falling asleep in their crib.' },
  ],
  relatedLinks: [
    { href: '/guides/4-month-old-sleep-schedule', tag: 'Daily Routine', title: '4-Month-Old Sleep Schedule →' },
    { href: '/guides/4-month-old-feeding-schedule', tag: 'Feeding Guide', title: '4-Month-Old Feeding Schedule →' },
    { href: '/guides/5-month-old-sleep-schedule', tag: 'Next Month', title: '5-Month-Old Sleep Schedule →' },
  ],
  faqTitle: '4-Month Sleep Regression FAQs',
  faqs: [
    {
      question: 'Does the 4-month sleep regression go away on its own?',
      answer: 'The intense disruption usually eases within 2 to 6 weeks as your baby adapts to their new 4-stage sleep architecture, especially when wake windows and bedtime routines stay consistent.',
    },
    {
      question: 'Should I feed my baby every time they wake during the 4-month regression?',
      answer: 'If your baby ate less than 2–3 hours ago and is gaining weight well, try gentle soothing (patting, shushing, pacifier) first before offering a feed so you do not accidentally build a habit of snacking every hour overnight.',
    },
  ],
  ctaBadge: 'See Exact Night Waking Patterns',
  ctaTitle: 'Track night wakes, wake windows & daytime feeds',
  ctaDesc: 'Log naps, night stretches, and daytime feeds in Tummy so you can spot overtiredness and track progress week by week.',
};

export default function FourMonthSleepRegressionPage() {
  const url = '/guides/4-month-sleep-regression';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
    { name: '4-Month Sleep Regression', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: '4-Month Sleep Regression: Signs, How Long It Lasts & How to Survive',
    description: 'Science-backed guide to the 4-month sleep regression, duration, and gentle survival strategies.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '4-Month Infant Sleep Regression & Sleep Cycle Maturation',
    description: 'Evidence-based parent guide to the 4-month sleep architecture shift.',
    url,
    aspects: ['4 month sleep regression', 'Infant sleep cycles', 'Baby wake windows'],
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
