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
  Baby,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplet,
  Heart,
  Info,
  Sparkles,
  Utensils,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Baby Feeding Chart & Schedule by Age (0–12 Months) | AAP Standards',
  description:
    'Comprehensive baby feeding chart by age. Recommended ounces, nursing frequency, formula schedules, and solid food milestones from newborn to 12 months based on pediatric guidelines.',
  keywords: [
    'baby feeding chart by age',
    'newborn feeding schedule',
    'how many ounces should a baby eat',
    'breastfeeding schedule by month',
    'formula feeding chart 0-12 months',
    'when to start baby solids',
    'aap infant feeding guidelines',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/baby-feeding-chart`,
  },
  openGraph: {
    title: 'Baby Feeding Chart & Schedule by Age (0–12 Months)',
    description:
      'Pediatric-approved guide to baby feeding frequencies, bottle volumes, and solids milestones.',
    url: `${siteConfig.url}/guides/baby-feeding-chart`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How often should a newborn feed?',
    answer:
      'Newborns should feed on demand whenever showing hunger cues, typically 8 to 12 times per 24 hours (every 2 to 3 hours). Breastfed newborns often nurse more frequently than formula-fed babies due to rapid digestion.',
  },
  {
    question: 'How do I know my baby is hungry before they start crying?',
    answer:
      'Crying is a late hunger cue. Early cues include: stirring, turning head side-to-side (rooting), opening mouth, sticking tongue out, and bringing hands or fists to the mouth.',
  },
  {
    question: 'When should I start introducing solid foods?',
    answer:
      'The American Academy of Pediatrics and WHO recommend introducing complimentary solid foods around 6 months of age, when the baby can sit upright with support, demonstrates good head control, and shows interest in food.',
  },
  {
    question: 'What is cluster feeding and is it normal?',
    answer:
      'Cluster feeding is when a baby feeds very frequently (sometimes every 30 to 60 minutes) over a span of several hours, commonly during late afternoons or evenings. It is completely normal, especially during growth spurts at 3 weeks, 6 weeks, and 3 months.',
  },
];

export default function BabyFeedingChartPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/guides/baby-feeding-chart' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Baby Feeding Chart & Schedule by Age (0–12 Months)',
    description:
      'Complete pediatric feeding chart outlining daily bottle volumes, nursing frequency, and solid food transitions from newborn to 12 months.',
    url: '/guides/baby-feeding-chart',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Infant Feeding Schedule and Nutritional Milestones (0–12 Months)',
    description: 'Evidence-based pediatric feeding recommendations according to AAP and WHO standards.',
    url: '/guides/baby-feeding-chart',
    aspects: ['Infant feeding frequency', 'Bottle volume by month', 'Weaning and solid food introduction'],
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
          <span className="text-tummy-purple font-semibold">Feeding Chart</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Utensils className="w-4 h-4" />
            Pediatric Nutrition Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Baby Feeding Chart &amp; Schedule by Age (0–12 Months)
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            A comprehensive, evidence-based guide to newborn and infant feeding volumes, daily routines, breastfeeding intervals, formula amounts, and solid food transitions based on American Academy of Pediatrics (AAP) standards.
          </p>
          <div className="flex items-center gap-4 text-xs text-tummy-muted-light pt-2">
            <span>Reviewed by Pediatric Guidelines</span>
            <span>•</span>
            <span>Updated August 2026</span>
            <span>•</span>
            <span>6 min read</span>
          </div>
        </header>

        {/* Feeding Table Master Chart */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Complete Month-by-Month Baby Feeding Chart
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
                <tr>
                  <th className="p-4 sm:p-5">Age</th>
                  <th className="p-4 sm:p-5">Frequency (24h)</th>
                  <th className="p-4 sm:p-5">Volume per Bottle</th>
                  <th className="p-4 sm:p-5">Total 24h Intake</th>
                  <th className="p-4 sm:p-5">Solid Foods</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Newborn (0–2 Wks)</td>
                  <td className="p-4 sm:p-5">Every 2–3 hours (8–12×)</td>
                  <td className="p-4 sm:p-5">1.5–3.0 oz (45–90 ml)</td>
                  <td className="p-4 sm:p-5">16–24 oz</td>
                  <td className="p-4 sm:p-5">None</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">1 Month</td>
                  <td className="p-4 sm:p-5">Every 3–4 hours (7–8×)</td>
                  <td className="p-4 sm:p-5">3.0–4.0 oz (90–120 ml)</td>
                  <td className="p-4 sm:p-5">24–28 oz</td>
                  <td className="p-4 sm:p-5">None</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">2–3 Months</td>
                  <td className="p-4 sm:p-5">Every 3–4 hours (6–7×)</td>
                  <td className="p-4 sm:p-5">4.0–6.0 oz (120–180 ml)</td>
                  <td className="p-4 sm:p-5">26–32 oz</td>
                  <td className="p-4 sm:p-5">None</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">4–5 Months</td>
                  <td className="p-4 sm:p-5">Every 4 hours (5–6×)</td>
                  <td className="p-4 sm:p-5">6.0–7.0 oz (180–210 ml)</td>
                  <td className="p-4 sm:p-5">28–32 oz</td>
                  <td className="p-4 sm:p-5">Optional single purees (if approved)</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">6–8 Months</td>
                  <td className="p-4 sm:p-5">4–5 bottles / feeds</td>
                  <td className="p-4 sm:p-5">6.0–8.0 oz (180–240 ml)</td>
                  <td className="p-4 sm:p-5">24–32 oz</td>
                  <td className="p-4 sm:p-5">2–3 solid meals daily (purees / BLW)</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">9–12 Months</td>
                  <td className="p-4 sm:p-5">3–4 bottles / feeds</td>
                  <td className="p-4 sm:p-5">7.0–8.0 oz (210–240 ml)</td>
                  <td className="p-4 sm:p-5">20–28 oz</td>
                  <td className="p-4 sm:p-5">3 solid meals + 1–2 healthy snacks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: Breastfeeding vs Formula */}
        <article className="space-y-12 mb-16 text-tummy-muted leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-tummy-dark">
              Breastfeeding vs. Formula Feeding: Understanding Volume Differences
            </h2>
            <p>
              One of the most common surprises for new parents is that <strong>breastfed babies and formula-fed babies do not follow the exact same volume trajectory</strong> after the first month:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-6 rounded-3xl bg-tummy-pink-light/40 border border-tummy-pink/20 space-y-3">
                <div className="flex items-center gap-2 text-tummy-pink font-bold text-base">
                  <Heart className="w-5 h-5 fill-tummy-pink" />
                  Breastfed Babies
                </div>
                <p className="text-xs text-tummy-dark leading-relaxed">
                  Breast milk changes dynamically in caloric density and immunological composition over time. Because of this, breastfed infants generally plateau at <strong>25 to 30 oz (750–900 ml) daily</strong> between months 1 and 6 without needing larger bottle volumes.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-tummy-purple-light/50 border border-tummy-purple/20 space-y-3">
                <div className="flex items-center gap-2 text-tummy-purple font-bold text-base">
                  <Droplet className="w-5 h-5 fill-tummy-purple" />
                  Formula-Fed Babies
                </div>
                <p className="text-xs text-tummy-dark leading-relaxed">
                  Formula has a consistent 20 calories per fluid ounce. As formula-fed infants gain weight, their intake increases steadily, usually peaking around <strong>30 to 32 oz (900–960 ml) daily</strong> before tapering slightly as solid foods are established.
                </p>
              </div>
            </div>
          </section>

          {/* Interactive Calculator Callout */}
          <div className="bg-tummy-surface p-8 rounded-3xl border border-tummy-card-border flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-xs font-bold text-tummy-purple uppercase tracking-wider">Free Tool</span>
              <h3 className="text-xl font-bold text-tummy-dark">Want custom numbers for your baby’s exact weight?</h3>
              <p className="text-sm text-tummy-muted">Use our interactive milk calculator to compute daily and per-feed targets.</p>
            </div>
            <Link
              href="/tools/baby-milk-calculator"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-semibold shadow-tummy-button hover:bg-tummy-purple-hover transition-all whitespace-nowrap"
            >
              Open Milk Calculator
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </article>

        {/* FAQs */}
        <section className="mb-20">
          <div className="space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              Frequently Asked Questions About Baby Feeding
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">
            Track baby feeds without 3 AM mental math
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">
            Tummy is designed for sleep-deprived thumbs: left/right nursing timers, formula logs, and milk bank tracking.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-tummy-purple text-white font-bold text-base shadow-tummy-button hover:bg-tummy-purple-hover transition-all"
          >
            <Apple className="w-5 h-5 fill-current" />
            Download Tummy for iOS
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
