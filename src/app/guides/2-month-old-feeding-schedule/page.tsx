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
  ChevronRight,
  Clock,
  ShieldCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How Much Should a 2-Month-Old Eat? Feeding Schedule (oz & ml)',
  description:
    'Find out exactly how much a 2-month-old should eat per feed and per day. Breast milk & formula chart (4–5 oz / 120–150 ml), sample 24-hour feeding schedule, and sleep tips.',
  keywords: [
    'how much should a 2 month old eat',
    '2 month old feeding schedule',
    '2 month old baby feeding amount',
    '2 month old feeding schedule formula',
    'how many ounces should a 2 month old eat',
    '2 month old breastfeeding schedule',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/2-month-old-feeding-schedule`,
  },
  openGraph: {
    title: 'How Much Should a 2-Month-Old Eat? (oz, ml & Sample Schedule)',
    description:
      'AAP-guided 2-month-old feeding volumes (4–5 oz per bottle), breast milk vs. formula chart, and realistic 24-hour routine.',
    url: `${siteConfig.url}/guides/2-month-old-feeding-schedule`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How many ounces should a 2-month-old eat per feeding?',
    answer:
      'Most 2-month-old babies drink 4 to 5 ounces (120 to 150 ml) per feeding every 3 to 4 hours, totaling about 24 to 32 ounces (710 to 950 ml) over 24 hours.',
  },
  {
    question: 'How many times a day should a 2-month-old eat?',
    answer:
      'Formula-fed 2-month-olds usually take 6 to 7 bottles per 24 hours, while breastfed 2-month-olds typically nurse 7 to 9 times per 24 hours.',
  },
  {
    question: 'Can a 2-month-old sleep 6 hours without eating?',
    answer:
      'Yes! Many healthy 2-month-olds who are gaining weight well begin stretching their first overnight sleep block to 5–6 hours. Always confirm with your pediatrician if your baby was premature or has weight-gain concerns.',
  },
  {
    question: 'What if my 2-month-old drinks 5 or 6 oz at once?',
    answer:
      'A 5 oz bottle is common for larger 2-month-olds, especially right before a longer overnight stretch or after waking in the morning. Try paced bottle feeding and keep total 24-hour formula intake near or under 32 oz unless your pediatrician recommends more.',
  },
];

const comparisonRows = [
  { metric: 'Amount per Feed', breastmilk: '3.5–4.5 oz (105–135 ml)', formula: '4–5 oz (120–150 ml)' },
  { metric: 'Feeding Interval', breastmilk: 'Every 2.5–3.5 hours', formula: 'Every 3–4 hours' },
  { metric: 'Feeds per 24 Hours', breastmilk: '7–9 feeds', formula: '6–7 bottles' },
  { metric: 'Total Daily Intake', breastmilk: '25–30 oz (740–890 ml)', formula: '24–32 oz (710–950 ml)' },
  { metric: 'Wake Windows', breastmilk: '60–90 minutes', formula: '60–90 minutes' },
];

const sampleDay = [
  { time: '7:00 AM', detail: 'Feed #1 (4–5 oz or full nursing) + morning play & tummy time' },
  { time: '10:00 AM', detail: 'Feed #2 + Nap #1 (45–90 min)' },
  { time: '1:00 PM', detail: 'Feed #3 + Nap #2' },
  { time: '4:00 PM', detail: 'Feed #4 + short late-afternoon catnap' },
  { time: '7:00 PM', detail: 'Feed #5 + bedtime routine (bath, book, swaddle)' },
  { time: '10:30 PM', detail: 'Feed #6 (dream feed to help extend overnight sleep)' },
  { time: '3:00 AM', detail: 'Feed #7 (1 overnight feed; some babies still need 2)' },
];

export default function TwoMonthOldFeedingSchedulePage() {
  const url = '/guides/2-month-old-feeding-schedule';
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: '2-Month-Old Feeding Schedule', url },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'How Much Should a 2-Month-Old Eat? Feeding Schedule (oz & ml)',
    description:
      'Complete 2-month-old baby feeding chart: breast milk & formula ounces, daily totals, wake windows, and sample 24-hour schedule.',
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
    name: '2-Month-Old Baby Feeding Amounts & Daily Schedule',
    description: 'AAP pediatric standards for 2-month-old breast milk and formula intake.',
    url,
    aspects: ['2 month old milk volume', '2 month old formula feeding schedule', '2 month old sleep and feeding'],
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
          <span className="text-tummy-purple font-semibold">2-Month-Old Feeding</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Baby className="w-4 h-4" />
            2 Months Old (8–12 Weeks) • AAP Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            How Much Should a 2-Month-Old Eat? (Ounces, mL &amp; Schedule)
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            Most 2-month-olds drink <strong>4 to 5 ounces (120–150 ml) per feeding</strong> every 3 to 4 hours, reaching <strong>24 to 32 ounces (710–950 ml)</strong> daily. At 8–12 weeks, feeds become more efficient and nighttime stretches often lengthen.
          </p>
        </header>

        {/* Quick Answer Box */}
        <section className="mb-12 rounded-3xl bg-tummy-purple-subtle border border-tummy-purple/20 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-tummy-dark mb-4">2-Month-Old Feeding Quick Summary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">Per Feed</div>
              <div className="text-xl font-extrabold text-tummy-purple mt-1">4–5 oz (120–150 ml)</div>
              <div className="text-xs text-tummy-muted mt-0.5">Breast milk or formula</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">Daily Total</div>
              <div className="text-xl font-extrabold text-tummy-dark mt-1">24–32 oz</div>
              <div className="text-xs text-tummy-muted mt-0.5">710–950 ml per 24h</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">How Often</div>
              <div className="text-xl font-extrabold text-tummy-dark mt-1">Every 3–4 hrs</div>
              <div className="text-xs text-tummy-muted mt-0.5">6–8 feeds per day</div>
            </div>
          </div>
        </section>

        {/* Breast Milk vs Formula Table */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            2-Month-Old Breast Milk vs. Formula Chart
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
            Note: Breast milk calorie density naturally adapts to your baby, so expressed breast milk daily totals often plateau near <strong>25–30 oz/day</strong> from months 1 to 6, while formula intake scales with body weight up to ~32 oz/day.
          </p>
        </section>

        {/* Sample 2-Month-Old Schedule */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Sample 2-Month-Old Feeding &amp; Sleep Schedule
          </h2>
          <p className="text-tummy-muted text-sm sm:text-base">
            Around 2 months, daytime feeds every 3 hours help load calories during daylight so your baby can begin sleeping a longer 5–6 hour stretch overnight:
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
              Exact Weight-Based Calculator
            </div>
            <h3 className="text-xl font-bold text-tummy-dark">
              Check your 2-month-old&apos;s exact oz/ml by weight
            </h3>
            <p className="text-sm text-tummy-muted">
              A 10 lb 2-month-old and a 14 lb 2-month-old have different bottle targets — calculate yours instantly.
            </p>
          </div>
          <Link
            href="/tools/baby-milk-calculator"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-bold shadow-tummy-button hover:bg-tummy-purple-hover transition-all shrink-0"
          >
            Launch Milk Calculator
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Related Stage Links */}
        <section className="mb-14 space-y-4">
          <h2 className="text-xl font-bold text-tummy-dark">Related Baby Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/guides/1-month-old-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Earlier Stage</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">← 1-Month-Old Feeding Schedule</div>
            </Link>
            <Link href="/guides/baby-feeding-chart" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Full Timeline</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">0–12 Month Feeding Chart →</div>
            </Link>
            <Link href="/guides/newborn-wake-windows-sleep" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Sleep Guide</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Wake Windows by Age →</div>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">
            2-Month-Old Feeding FAQs
          </h2>
          <FAQAccordion items={faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-tummy-purple-light" />
            Simple, Private iPhone Baby Tracker
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Spot your 2-month-old&apos;s feeding &amp; sleep patterns effortlessly
          </h2>
          <p className="text-white/75 max-w-xl mx-auto text-sm sm:text-base">
            Log feeds, naps, diapers, and growth percentiles in one calm timeline — synced privately with your partner via iCloud &amp; local Wi-Fi.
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
