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
  Activity,
  Apple,
  Baby,
  CheckCircle2,
  ChevronRight,
  LineChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Baby Growth Percentiles & WHO Growth Charts Explained (0–24 Months)',
  description:
    'Understand WHO baby growth percentiles for weight, length, and head circumference. Learn how pediatricians evaluate growth curves, growth spurts, and healthy development.',
  keywords: [
    'baby growth percentiles',
    'who infant growth charts',
    'baby weight percentile chart',
    'head circumference percentile baby',
    'what does 50th percentile mean baby',
    'infant growth velocity chart',
    'baby weight gain by week',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/baby-growth-percentiles`,
  },
  openGraph: {
    title: 'Baby Growth Percentiles & WHO Growth Charts Explained',
    description: 'Pediatric guide to understanding infant weight, length, and head circumference growth curves.',
    url: `${siteConfig.url}/guides/baby-growth-percentiles`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'What does a baby growth percentile mean?',
    answer:
      'A percentile indicates where your baby ranks compared to a standard population of healthy babies of the same age and sex. For example, if your baby is in the 60th percentile for weight, it means they weigh more than 60% of babies and less than 40%. A higher percentile is not "better"—consistency along their own individual curve is what matters.',
  },
  {
    question: 'Why does the CDC recommend WHO growth standards for children under 2?',
    answer:
      'The World Health Organization (WHO) growth charts are based on healthy infants raised in optimal conditions (primarily breastfed). They reflect how infants grow under ideal conditions, making them the gold standard worldwide.',
  },
  {
    question: 'How much weight should a newborn gain per week?',
    answer:
      'After regaining birth weight by 10 to 14 days, a healthy infant typically gains 5 to 7 ounces (140 to 200 grams) per week during the first 3 months, and about 3 to 5 ounces per week from 3 to 6 months.',
  },
  {
    question: 'When should I be concerned about my baby’s growth curve?',
    answer:
      'Pediatricians monitor for sudden crossing of two or more major percentile lines (e.g., dropping from the 75th to the 25th percentile) or a flattening curve over consecutive checkups.',
  },
];

export default function BabyGrowthPercentilesPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/guides/baby-growth-percentiles' },
    { name: 'Baby Growth Percentiles', url: '/guides/baby-growth-percentiles' },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Baby Growth Percentiles & WHO Growth Charts Explained (0–24 Months)',
    description:
      'Clinical guide to interpreting WHO pediatric growth charts, percentile curves, and infant weight gain velocity.',
    url: '/guides/baby-growth-percentiles',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Refer to WHO growth standards.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'WHO Infant Growth Standards & Pediatric Percentile Interpretation',
    description: 'Evidence-based guide to World Health Organization infant anthropometric percentiles.',
    url: '/guides/baby-growth-percentiles',
    aspects: ['Infant anthropometrics', 'WHO growth standards', 'Pediatric weight gain curves'],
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
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8">
          <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-muted-light">Guides</span>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">Growth Percentiles</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
            <LineChart className="w-4 h-4" />
            WHO Pediatric Standards
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Baby Growth Percentiles &amp; WHO Growth Charts Explained
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            Learn how pediatricians use World Health Organization (WHO) growth charts to track weight, length, and head circumference curves from 0 to 24 months.
          </p>
        </header>

        {/* Weight Gain Velocity Benchmarks Table */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Typical Infant Weight Gain Velocity
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
                <tr>
                  <th className="p-4 sm:p-5">Age Stage</th>
                  <th className="p-4 sm:p-5">Weekly Weight Gain</th>
                  <th className="p-4 sm:p-5">Monthly Weight Gain</th>
                  <th className="p-4 sm:p-5">Milestone Benchmark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">0–2 Weeks</td>
                  <td className="p-4 sm:p-5">Weight loss initially (up to 7–10%)</td>
                  <td className="p-4 sm:p-5">Regain birth weight by day 10–14</td>
                  <td className="p-4 sm:p-5">Return to birth weight</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">2 Weeks – 3 Months</td>
                  <td className="p-4 sm:p-5">5–7 oz (140–200 g)</td>
                  <td className="p-4 sm:p-5">1.5–2.0 lbs (680–900 g)</td>
                  <td className="p-4 sm:p-5">Rapid growth spurt phase</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">4–6 Months</td>
                  <td className="p-4 sm:p-5">3–5 oz (85–140 g)</td>
                  <td className="p-4 sm:p-5">1.0–1.25 lbs (450–560 g)</td>
                  <td className="p-4 sm:p-5">Double birth weight by 5–6 mo</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">6–12 Months</td>
                  <td className="p-4 sm:p-5">2–3 oz (55–85 g)</td>
                  <td className="p-4 sm:p-5">0.5–1.0 lb (225–450 g)</td>
                  <td className="p-4 sm:p-5">Triple birth weight by 1 year</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: How to Interpret Percentiles */}
        <article className="space-y-12 mb-16 text-tummy-muted leading-relaxed">
          <section className="bg-tummy-surface p-8 sm:p-10 rounded-3xl border border-tummy-card-border space-y-6">
            <h2 className="text-2xl font-bold text-tummy-dark">
              What Does &quot;Staying on the Curve&quot; Mean?
            </h2>
            <p>
              A baby born in the 15th percentile who consistently gains weight along the 15th percentile curve is just as healthy as a baby in the 85th percentile. 
              <strong> The percentile is a marker of size, not a grade of health.</strong>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border">
                <span className="text-xs font-bold text-tummy-purple uppercase block mb-1">Consistency</span>
                <p className="text-xs text-tummy-dark">
                  Tracking regular pediatric checkups creates a continuous trendline that proves steady nourishment.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border">
                <span className="text-xs font-bold text-tummy-purple uppercase block mb-1">Head Circumference</span>
                <p className="text-xs text-tummy-dark">
                  Measures brain and cranial growth—equally as critical as length and weight during the first 2 years.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border">
                <span className="text-xs font-bold text-tummy-purple uppercase block mb-1">Growth Spurts</span>
                <p className="text-xs text-tummy-dark">
                  Temporary surges occur at 3 weeks, 6 weeks, 3 months, and 6 months with increased feeding demand.
                </p>
              </div>
            </div>
          </section>
        </article>

        {/* FAQs */}
        <section className="mb-20">
          <div className="space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              Frequently Asked Questions About Baby Growth
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">
            Plot your baby&apos;s WHO growth curves in Tummy
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">
            Keep weight, length, and head circumference history together with clean visual charts.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-tummy-purple text-white font-bold text-base shadow-tummy-button hover:bg-tummy-purple-hover transition-all"
          >
            <Apple className="w-5 h-5 fill-current" />
            Download Tummy Free
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
