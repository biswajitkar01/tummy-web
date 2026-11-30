import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import { siteConfig } from '@/lib/config';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateMedicalWebPageSchema,
} from '@/lib/schema';
import {
  Apple,
  ArrowRight,
  Baby,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  ShieldCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How Much Should a 1-Month-Old Eat? Feeding Schedule (oz & ml)',
  description:
    'Exact 1-month-old feeding schedule and milk amounts. Learn how many ounces (oz & ml) of breast milk or formula a 1-month-old should eat per feed and per day, plus sample schedule.',
  keywords: [
    'how much should a 1 month old eat',
    '1 month old feeding schedule',
    '1 month old baby formula feeding schedule',
    '1 month baby feeding amount',
    'how many ounces should a 1 month old drink',
    '1 month old breastfeeding schedule',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/1-month-old-feeding-schedule`,
  },
  openGraph: {
    title: 'How Much Should a 1-Month-Old Eat? (oz, ml & Sample Schedule)',
    description:
      'AAP-aligned 1-month-old breast milk and formula feeding amounts, daily totals, and 24-hour feeding routine.',
    url: `${siteConfig.url}/guides/1-month-old-feeding-schedule`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How many ounces should a 1-month-old eat per feeding?',
    answer:
      'Most 1-month-old babies drink 3 to 4 ounces (90 to 120 ml) of breast milk or formula per feeding, every 3 to 4 hours, totaling roughly 24 to 28 ounces (710 to 830 ml) in 24 hours.',
  },
  {
    question: 'How often should a 1-month-old eat at night?',
    answer:
      'At 1 month old, most babies still wake every 3 to 4 hours overnight to eat (usually 2–3 night feeds). Once your pediatrician confirms steady weight gain above birth weight, you typically do not need to wake them overnight unless advised.',
  },
  {
    question: 'Is 4 oz too much for a 1-month-old?',
    answer:
      '4 oz (120 ml) is completely normal for a larger 1-month-old (for example, a 10–11 lb baby) or a baby taking slightly fewer feeds per day. Watch fullness cues — turning away, relaxing hands, or slowing sucks — rather than forcing the bottle empty.',
  },
  {
    question: 'Why is my 1-month-old suddenly eating more every hour?',
    answer:
      'Many babies hit a major growth spurt between 4 and 6 weeks, triggering temporary cluster feeding for 2–4 days. This is normal and helps boost breast milk supply or fuel rapid weight gain.',
  },
];

const comparisonRows = [
  { metric: 'Amount per Feed', breastmilk: '2.5–4 oz (75–120 ml)', formula: '3–4 oz (90–120 ml)' },
  { metric: 'Feeding Interval', breastmilk: 'Every 2–3.5 hours', formula: 'Every 3–4 hours' },
  { metric: 'Feeds per 24 Hours', breastmilk: '8–10 feeds', formula: '6–8 bottles' },
  { metric: 'Total Daily Intake', breastmilk: '24–28 oz (710–830 ml)', formula: '24–30 oz (710–890 ml)' },
  { metric: 'Wet Diapers / Day', breastmilk: '6–8+ wet diapers', formula: '6–8+ wet diapers' },
];

const sampleDay = [
  { time: '7:00 AM', detail: 'Feed #1 (3–4 oz or nursing) + diaper change + 45–60 min wake window' },
  { time: '10:00 AM', detail: 'Feed #2 + morning nap' },
  { time: '1:00 PM', detail: 'Feed #3 + tummy time + afternoon nap' },
  { time: '4:00 PM', detail: 'Feed #4 + short catnap' },
  { time: '7:00 PM', detail: 'Feed #5 (bedtime routine: bath, swaddle, dim room)' },
  { time: '10:30 PM', detail: 'Feed #6 (dream feed or first night wake)' },
  { time: '2:00 AM & 5:00 AM', detail: 'Overnight feeds #7–#8 (quick diaper change if needed)' },
];

export default function OneMonthOldFeedingSchedulePage() {
  const url = '/guides/1-month-old-feeding-schedule';
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: '1-Month-Old Feeding Schedule', url },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'How Much Should a 1-Month-Old Eat? Feeding Schedule (oz & ml)',
    description:
      'Pediatric feeding guide for 1-month-old babies: exact breast milk and formula ounces, daily totals, and sample 24-hour schedule.',
    url,
    datePublished: '2026-11-30T08:00:00+00:00',
    dateModified: '2026-11-30T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: '1-Month-Old Baby Feeding Amounts and Schedule',
    description: 'AAP-aligned 1-month-old feeding volume and frequency standards for breastfed and formula-fed infants.',
    url,
    aspects: ['1 month old milk intake', '1 month old formula schedule', 'Infant feeding frequency'],
  });

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />

      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-4xl mx-auto w-full">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8 flex-wrap">
          <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <Link href="/guides/baby-feeding-chart" className="hover:text-tummy-purple transition-colors">Feeding Chart</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">1-Month-Old Feeding</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Baby className="w-4 h-4" />
            1 Month Old (4–8 Weeks) • AAP Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            How Much Should a 1-Month-Old Eat? (Ounces, mL &amp; Schedule)
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            A 1-month-old baby typically eats <strong>3 to 4 ounces (90–120 ml) per feeding</strong> every 3 to 4 hours, averaging <strong>24 to 28 ounces (710–830 ml)</strong> over 24 hours. Below is the full breast milk vs. formula breakdown and sample daily schedule.
          </p>
        </header>

        {/* Quick Answer Box */}
        <section className="mb-12 rounded-3xl bg-tummy-purple-subtle border border-tummy-purple/20 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-tummy-dark mb-4">1-Month-Old Feeding Quick Summary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">Per Feed</div>
              <div className="text-xl font-extrabold text-tummy-purple mt-1">3–4 oz (90–120 ml)</div>
              <div className="text-xs text-tummy-muted mt-0.5">Breast milk or formula</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">Daily Total</div>
              <div className="text-xl font-extrabold text-tummy-dark mt-1">24–28 oz</div>
              <div className="text-xs text-tummy-muted mt-0.5">710–830 ml per 24h</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">How Often</div>
              <div className="text-xl font-extrabold text-tummy-dark mt-1">Every 3–4 hrs</div>
              <div className="text-xs text-tummy-muted mt-0.5">7–9 feeds per day</div>
            </div>
          </div>
        </section>

        {/* Breast Milk vs Formula Table */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            1-Month-Old Breast Milk vs. Formula Chart
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
                  <th className="py-4 px-5 font-bold">Guideline</th>
                  <th className="py-4 px-5 font-bold">Breastfed / Expressed</th>
                  <th className="py-4 px-5 font-bold">Formula-Fed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border bg-white">
                {comparisonRows.map((row) => (
                  <tr key={row.metric} className="hover:bg-tummy-purple-subtle/30 transition-colors">
                    <td className="py-4 px-5 font-bold text-tummy-dark">{row.metric}</td>
                    <td className="py-4 px-5 text-tummy-purple font-semibold">{row.breastmilk}</td>
                    <td className="py-4 px-5 text-tummy-dark font-semibold">{row.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-tummy-muted">
            <strong>AAP Weight Rule:</strong> Multiply your 1-month-old&apos;s weight in pounds by <strong>2.5 oz</strong> (or kg × 150 ml) to estimate their personalized 24-hour target.
          </p>
        </section>

        {/* Sample 1-Month-Old Schedule */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Sample 1-Month-Old Baby Feeding Schedule
          </h2>
          <p className="text-tummy-muted text-sm sm:text-base">
            At 1 month old, wake windows are about <strong>45 to 75 minutes</strong>. Following an <em>Eat → Play → Sleep</em> rhythm helps separate feeding from sleep associations while staying flexible to hunger cues:
          </p>
          <div className="space-y-2.5">
            {sampleDay.map((slot) => (
              <div key={slot.time} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 p-4 rounded-2xl bg-tummy-surface border border-tummy-card-border">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-tummy-purple bg-white px-3 py-1.5 rounded-full border border-tummy-purple/20 w-fit shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  {slot.time}
                </span>
                <span className="text-sm text-tummy-dark">{slot.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Calculator CTA */}
        <section className="mb-14 rounded-3xl bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-pink-light/30 border border-tummy-card-border p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-tummy-purple">
              <Calculator className="w-4 h-4" />
              Personalized by Weight
            </div>
            <h3 className="text-xl font-bold text-tummy-dark">
              Calculate your 1-month-old&apos;s exact daily oz &amp; ml
            </h3>
            <p className="text-sm text-tummy-muted">
              Every 1-month-old weighs differently (8–12 lbs). Get an exact per-bottle target in seconds.
            </p>
          </div>
          <Link
            href="/tools/baby-milk-calculator"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-bold shadow-tummy-button hover:bg-tummy-purple-hover transition-all shrink-0"
          >
            Open Milk Calculator
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Related Stage Links */}
        <section className="mb-14 space-y-4">
          <h2 className="text-xl font-bold text-tummy-dark">Compare Neighboring Ages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/guides/newborn-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Earlier Stage</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">← Newborn Feeding Schedule</div>
            </Link>
            <Link href="/guides/2-month-old-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Next Milestone</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">2-Month-Old Feeding Schedule →</div>
            </Link>
            <Link href="/guides/formula-feeding-chart" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Formula Chart</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Formula Feeding Chart →</div>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">
            1-Month-Old Feeding FAQs
          </h2>
          <FAQAccordion items={faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-tummy-purple-light" />
            Private iCloud &amp; Partner Wi-Fi Sync
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Track your 1-month-old&apos;s daily oz target automatically
          </h2>
          <p className="text-white/75 max-w-xl mx-auto text-sm sm:text-base">
            Tummy totals every breastfeed, pumped bottle, and formula feed in real time — synced with your partner with zero ads or accounts.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-tummy-purple text-white font-bold text-base shadow-tummy-button hover:bg-tummy-purple-hover transition-all"
          >
            <Apple className="w-5 h-5 fill-current" />
            Download Tummy Free on iOS
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
