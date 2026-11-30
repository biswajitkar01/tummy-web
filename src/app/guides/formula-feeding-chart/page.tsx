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
  Droplet,
  ShieldCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Baby Formula Feeding Chart by Age & Weight (0–12 Months) | AAP Guide',
  description:
    'Complete baby formula feeding chart from newborn to 12 months. Exact ounces and ml per bottle, feeding frequency, formula safety rules, and daily max guidelines.',
  keywords: [
    'formula feeding chart',
    'baby formula feeding chart',
    'formula feeding guidelines',
    'formula feeding chart by age',
    'formula feeding chart by weight',
    'how much formula should a baby drink',
    'infant formula feeding schedule',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/formula-feeding-chart`,
  },
  openGraph: {
    title: 'Baby Formula Feeding Chart by Age & Weight (0–12 Months)',
    description:
      'AAP-aligned infant formula chart showing exact ounces & ml per bottle, feeds per day, and safe preparation rules.',
    url: `${siteConfig.url}/guides/formula-feeding-chart`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How do I calculate how much formula my baby needs by weight?',
    answer:
      'According to the American Academy of Pediatrics (AAP), multiply your baby’s weight in pounds by 2.5 ounces (or kilograms × 150 ml) to estimate their 24-hour formula intake up to 6 months, typically capped around 32 ounces (960 ml) per day.',
  },
  {
    question: 'How long is prepared baby formula safe to use?',
    answer:
      'Prepared infant formula is safe for up to 2 hours at room temperature (if untouched), up to 1 hour once a feeding has started, or up to 24 hours stored in the refrigerator at 40°F (4°C) or colder.',
  },
  {
    question: 'Can I overfeed a formula-fed baby?',
    answer:
      'Using paced bottle feeding (holding the bottle horizontally and pausing for burps) helps prevent overfeeding. Never force a baby to finish a bottle once they turn away, relax their hands, or stop sucking.',
  },
  {
    question: 'When does formula intake start decreasing?',
    answer:
      'Around 6 to 8 months, as solid foods become a regular part of meals, formula intake gradually shifts from 24–32 oz/day down to 20–24 oz/day by 9–12 months. Formula remains the primary nutrition source until 12 months.',
  },
];

const formulaByAge = [
  { age: 'Newborn (Week 1)', perBottle: '1–2 oz (30–60 ml)', feedsDay: '8–10 bottles', dailyTotal: '10–20 oz (300–590 ml)' },
  { age: '2–4 Weeks', perBottle: '2–3.5 oz (60–105 ml)', feedsDay: '7–9 bottles', dailyTotal: '18–26 oz (530–770 ml)' },
  { age: '1 Month', perBottle: '3–4 oz (90–120 ml)', feedsDay: '6–8 bottles', dailyTotal: '24–28 oz (710–830 ml)' },
  { age: '2 Months', perBottle: '4–5 oz (120–150 ml)', feedsDay: '6–7 bottles', dailyTotal: '24–32 oz (710–950 ml)' },
  { age: '3–4 Months', perBottle: '4–6 oz (120–180 ml)', feedsDay: '5–6 bottles', dailyTotal: '26–32 oz (770–950 ml)' },
  { age: '5–6 Months', perBottle: '6–7 oz (180–210 ml)', feedsDay: '4–5 bottles', dailyTotal: '28–32 oz (830–950 ml)' },
  { age: '7–9 Months (+ Solids)', perBottle: '6–8 oz (180–240 ml)', feedsDay: '4 bottles', dailyTotal: '24–28 oz (710–830 ml)' },
  { age: '10–12 Months (+ Solids)', perBottle: '6–8 oz (180–240 ml)', feedsDay: '3–4 bottles', dailyTotal: '20–24 oz (590–710 ml)' },
];

export default function FormulaFeedingChartPage() {
  const url = '/guides/formula-feeding-chart';
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: 'Formula Feeding Chart', url },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Baby Formula Feeding Chart by Age & Weight (0–12 Months)',
    description:
      'Comprehensive AAP baby formula feeding chart with exact bottle volumes in oz and ml, feeding frequency, and CDC formula storage rules.',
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

      <main className="pt-28 pb-20 px-6 max-w-4xl mx-auto w-full">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8 flex-wrap">
          <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <Link href="/guides/baby-feeding-chart" className="hover:text-tummy-purple transition-colors">Feeding Chart</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">Formula Feeding Chart</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Droplet className="w-4 h-4" />
            AAP &amp; CDC Formula Guidelines
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Baby Formula Feeding Chart &amp; Guidelines (0–12 Months)
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            Use this AAP-based infant formula chart to see recommended ounces and milliliters per bottle, daily totals, and safe formula preparation rules from newborn through 12 months.
          </p>
        </header>

        {/* Formula Chart Table */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Formula Feeding Chart by Age (oz &amp; ml)
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
                  <th className="py-4 px-5 font-bold">Baby Age</th>
                  <th className="py-4 px-5 font-bold">Per Bottle</th>
                  <th className="py-4 px-5 font-bold">Bottles / Day</th>
                  <th className="py-4 px-5 font-bold">Daily Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border bg-white">
                {formulaByAge.map((row) => (
                  <tr key={row.age} className="hover:bg-tummy-purple-subtle/30 transition-colors">
                    <td className="py-4 px-5 font-bold text-tummy-dark">{row.age}</td>
                    <td className="py-4 px-5 font-semibold text-tummy-purple">{row.perBottle}</td>
                    <td className="py-4 px-5 text-tummy-dark">{row.feedsDay}</td>
                    <td className="py-4 px-5 font-semibold text-tummy-dark">{row.dailyTotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Formula Calculator Banner */}
        <section className="mb-14 rounded-3xl bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-pink-light/30 border border-tummy-card-border p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-tummy-purple">
              <Calculator className="w-4 h-4" />
              Interactive Formula Calculator
            </div>
            <h3 className="text-xl font-bold text-tummy-dark">
              Calculate exact formula ounces by your baby&apos;s weight
            </h3>
            <p className="text-sm text-tummy-muted">
              Uses the AAP 2.5 oz/lb formula rule with automatic 32 oz daily cap check.
            </p>
          </div>
          <Link
            href="/tools/formula-feeding-calculator"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-bold shadow-tummy-button hover:bg-tummy-purple-hover transition-all shrink-0"
          >
            Open Formula Calculator
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* CDC Formula Safety Rules */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            CDC Formula Safety &amp; Storage Rules (2-1-24 Rule)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
              <div className="text-2xl font-extrabold text-amber-800">2 Hours</div>
              <div className="font-bold text-sm text-tummy-dark">Room Temp (Untouched)</div>
              <p className="text-xs text-tummy-muted">Use prepared formula within 2 hours of mixing if left at room temperature.</p>
            </div>
            <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
              <div className="text-2xl font-extrabold text-rose-800">1 Hour</div>
              <div className="font-bold text-sm text-tummy-dark">After Feed Starts</div>
              <p className="text-xs text-tummy-muted">Discard any leftover formula 1 hour after your baby starts drinking from the bottle.</p>
            </div>
            <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
              <div className="text-2xl font-extrabold text-blue-800">24 Hours</div>
              <div className="font-bold text-sm text-tummy-dark">Refrigerated (40°F / 4°C)</div>
              <p className="text-xs text-tummy-muted">Freshly mixed formula stored immediately in the fridge stays safe for up to 24 hours.</p>
            </div>
          </div>
        </section>

        {/* Related Guides */}
        <section className="mb-14 space-y-4">
          <h2 className="text-xl font-bold text-tummy-dark">Age-Specific Feeding Schedules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/guides/newborn-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Weeks 1–4</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Newborn Feeding Schedule →</div>
            </Link>
            <Link href="/guides/1-month-old-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">1 Month</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">1-Month-Old Feeding Guide →</div>
            </Link>
            <Link href="/guides/2-month-old-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">2 Months</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">2-Month-Old Feeding Guide →</div>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">
            Formula Feeding FAQs
          </h2>
          <FAQAccordion items={faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-tummy-purple-light" />
            Log Formula Bottles in 2 Seconds
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Track daily formula totals with your partner — for free
          </h2>
          <p className="text-white/75 max-w-xl mx-auto text-sm sm:text-base">
            Tummy tracks formula, combo feeding, daily intake targets, and diapers in one clean iPhone app with private iCloud &amp; local Wi-Fi sync.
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
