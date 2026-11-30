import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MilkCalculator from '@/components/tools/MilkCalculator';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import { siteConfig } from '@/lib/config';
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateMedicalWebPageSchema,
} from '@/lib/schema';
import {
  Apple,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Baby Formula Feeding Calculator by Weight & Age (oz & ml) | AAP Tool',
  description:
    'Free baby formula feeding calculator. Calculate exact daily and per-bottle infant formula ounces and ml by your baby’s weight (2.5 oz/lb AAP rule) and age.',
  keywords: [
    'formula feeding calculator',
    'formula milk calculator',
    'baby formula calculator by weight',
    'how much formula does my baby need calculator',
    'infant formula intake calculator oz ml',
    'formula bottle size calculator',
  ],
  alternates: {
    canonical: `${siteConfig.url}/tools/formula-feeding-calculator`,
  },
  openGraph: {
    title: 'Baby Formula Feeding Calculator by Weight & Age (oz & ml)',
    description:
      'Instantly calculate how many ounces or milliliters of formula your baby needs per day and per bottle based on AAP weight standards.',
    url: `${siteConfig.url}/tools/formula-feeding-calculator`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'What formula is used to calculate baby formula intake by weight?',
    answer:
      'Pediatricians use the AAP guideline of 2.5 ounces (75 ml) of infant formula per pound of body weight per 24 hours (or 150 ml per kilogram) for healthy babies under 6 months, usually capped at around 32 ounces (960 ml) per day.',
  },
  {
    question: 'How many scoops of formula do I add per ounce of water?',
    answer:
      'Most standard US powdered infant formulas use 1 unpacked, level scoop per 2 fl oz (60 ml) of water — always pour water into the bottle first, then add powder, and verify the exact ratio printed on your specific formula tin.',
  },
  {
    question: 'How do I split daily formula total into individual bottles?',
    answer:
      'Divide your baby’s 24-hour total by the number of feeds per day. For example, a 12 lb baby needing ~30 oz/day taking 6 bottles will average about 5 oz (150 ml) per bottle.',
  },
  {
    question: 'Can I use this calculator for combo feeding (breast milk + formula)?',
    answer:
      'Yes! Your baby’s 24-hour total liquid milk target combines both expressed breast milk and formula. Subtract your estimated nursing or expressed milk volume from the daily total to estimate supplemental formula needs.',
  },
];

const weightQuickTable = [
  { weight: '8 lbs (3.6 kg)', daily: '20 oz (590 ml)', bottles: '8 bottles', perBottle: '2.5 oz (75 ml)' },
  { weight: '10 lbs (4.5 kg)', daily: '25 oz (740 ml)', bottles: '7 bottles', perBottle: '3.5 oz (105 ml)' },
  { weight: '12 lbs (5.4 kg)', daily: '30 oz (890 ml)', bottles: '6 bottles', perBottle: '5 oz (150 ml)' },
  { weight: '14 lbs (6.4 kg)', daily: '32 oz max (950 ml)', bottles: '5–6 bottles', perBottle: '5.5–6.5 oz (160–190 ml)' },
  { weight: '16+ lbs (7.3+ kg)', daily: '28–32 oz (830–950 ml)', bottles: '4–5 bottles', perBottle: '6–7.5 oz (180–220 ml)' },
];

export default function FormulaFeedingCalculatorPage() {
  const url = '/tools/formula-feeding-calculator';
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools/baby-milk-calculator' },
    { name: 'Formula Feeding Calculator', url },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Follow AAP guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Baby Formula Feeding Calculator by Weight & Age',
    description: 'AAP-aligned infant formula intake calculator providing daily and per-bottle volumes in oz and ml.',
    url,
    aspects: ['Infant formula intake by weight', 'Formula bottle volume', 'Daily formula maximum'],
  });

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />

      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-5xl mx-auto w-full">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8 flex-wrap">
          <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <Link href="/tools/baby-milk-calculator" className="hover:text-tummy-purple transition-colors">Tools</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">Formula Calculator</span>
        </nav>

        {/* Hero Title */}
        <header className="text-center space-y-4 mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            AAP 2.5 oz/lb Formula Engine
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-tight">
            Baby Formula Feeding Calculator (by Weight &amp; Age)
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg">
            Calculate your baby&apos;s recommended 24-hour formula volume and exact per-bottle amount in ounces or milliliters, automatically checking the AAP 32 oz daily guideline.
          </p>
        </header>

        {/* Interactive Calculator */}
        <section className="mb-16">
          <MilkCalculator />
        </section>

        {/* Weight Quick Reference Table */}
        <section className="mb-16 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Formula Intake by Baby Weight (Quick Reference)
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
                  <th className="py-4 px-5 font-bold">Baby Weight</th>
                  <th className="py-4 px-5 font-bold">Daily Formula Total</th>
                  <th className="py-4 px-5 font-bold">Typical Bottles / Day</th>
                  <th className="py-4 px-5 font-bold">Amount per Bottle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border bg-white">
                {weightQuickTable.map((row) => (
                  <tr key={row.weight} className="hover:bg-tummy-purple-subtle/30 transition-colors">
                    <td className="py-4 px-5 font-bold text-tummy-dark">{row.weight}</td>
                    <td className="py-4 px-5 font-semibold text-tummy-purple">{row.daily}</td>
                    <td className="py-4 px-5 text-tummy-dark">{row.bottles}</td>
                    <td className="py-4 px-5 font-semibold text-tummy-dark">{row.perBottle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Related Links */}
        <section className="mb-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/guides/formula-feeding-chart" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
            <div className="text-xs font-bold text-tummy-purple uppercase">Full Chart</div>
            <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Formula Feeding Chart (0–12m) →</div>
          </Link>
          <Link href="/guides/1-month-old-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
            <div className="text-xs font-bold text-tummy-purple uppercase">Age Guide</div>
            <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">1-Month-Old Feeding Schedule →</div>
          </Link>
          <Link href="/guides/2-month-old-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
            <div className="text-xs font-bold text-tummy-purple uppercase">Age Guide</div>
            <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">2-Month-Old Feeding Schedule →</div>
          </Link>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">
            Formula Calculator FAQs
          </h2>
          <FAQAccordion items={faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-tummy-purple to-tummy-purple-hover text-white p-8 sm:p-12 text-center shadow-tummy-button space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Save Your Daily Formula Target
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Track every formula bottle &amp; daily goal in Tummy
          </h2>
          <p className="text-white/85 max-w-2xl mx-auto text-sm sm:text-base">
            Set your baby&apos;s daily milk target once and log bottles in one tap — synced privately with your partner and caregivers via iCloud &amp; local Wi-Fi.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-tummy-purple font-bold text-base shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all"
          >
            <Apple className="w-5 h-5 fill-current" />
            Download Tummy Free on the App Store
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
