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
  ArrowRight,
  Baby,
  CheckCircle2,
  ChevronRight,
  Droplet,
  Heart,
  HelpCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Baby Milk Intake Calculator (oz & ml) | AAP Pediatric Guidelines',
  description:
    'Free interactive baby milk intake calculator. Calculate daily and per-bottle formula or breast milk volume in ounces and milliliters based on your baby’s age and weight (AAP standards).',
  keywords: [
    'baby milk intake calculator',
    'how much milk does baby need',
    'breast milk calculator by weight',
    'formula calculator by age',
    'baby feeding amount ounces per feed',
    'newborn feeding volume ml',
    'aap baby feeding guidelines',
  ],
  alternates: {
    canonical: `${siteConfig.url}/tools/baby-milk-calculator`,
  },
  openGraph: {
    title: 'Baby Milk Intake Calculator (oz & ml) — Tummy',
    description:
      'Calculate exactly how many ounces or ml of breastmilk or formula your baby needs per day and per feed with our interactive calculator.',
    url: `${siteConfig.url}/tools/baby-milk-calculator`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How do I calculate how much milk my baby needs per day?',
    answer:
      'According to the American Academy of Pediatrics (AAP), a general rule of thumb for babies up to 6 months is 2.5 ounces (75 ml) of breast milk or formula per pound of body weight in a 24-hour period. For example, an 11-pound baby typically needs about 27.5 ounces (810 ml) per day, distributed evenly across their feeds.',
  },
  {
    question: 'What is the maximum amount of formula or milk a baby should have daily?',
    answer:
      'Most pediatricians recommend capping daily formula intake at approximately 32 ounces (960 ml) per 24-hour period once baby reaches 4 to 6 months. Exceeding 32 oz regularly may indicate comfort sucking or readiness for solid foods—always consult your pediatrician.',
  },
  {
    question: 'How do I know if my baby is drinking enough milk?',
    answer:
      'Reliable signs of adequate hydration and milk intake include: 6 or more wet diapers every 24 hours (after day 5), consistent steady weight gain along their pediatric growth curve, alertness during wake windows, and visible satisfaction after feeds.',
  },
  {
    question: 'Do breastfed babies take the same volume as formula-fed babies?',
    answer:
      'Expressed breastmilk volume often plateaus around 25–30 ounces per day between 1 and 6 months because breast milk composition dynamically increases in calories and nutrients as baby grows. Formula-fed babies typically increase in volume ounces as their weight increases.',
  },
  {
    question: 'How does Tummy help with milk and feed tracking?',
    answer:
      'Tummy allows parents to log nursing timers (left & right side), bottle volumes (expressed milk or formula), milk bank inventory, and wasted/spilled amounts with a single tap. All data syncs privately across family members via Apple iCloud.',
  },
];

export default function MilkCalculatorPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools/baby-milk-calculator' },
    { name: 'Baby Milk Intake Calculator', url: '/tools/baby-milk-calculator' },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Refer to AAP guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Baby Milk Intake Calculation & Pediatric Benchmark Standards',
    description:
      'Clinical calculations and guidelines for infant milk intake based on weight and age using American Academy of Pediatrics guidelines.',
    url: '/tools/baby-milk-calculator',
    aspects: [
      'Infant nutrition calculation',
      'Daily milk volume per pound',
      'Breastfeeding vs formula volume',
    ],
  });

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }}
      />

      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-5xl mx-auto w-full">
        {/* Breadcrumb Bar */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8">
          <Link href="/" className="hover:text-tummy-purple transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-muted-light">Tools</span>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">Milk Calculator</span>
        </nav>

        {/* Hero Title Section */}
        <div className="text-center space-y-4 mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Baby className="w-4 h-4" />
            Pediatric Intake Engine
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-tight">
            Baby Milk Intake Calculator
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg">
            Instantly calculate how much breast milk or formula your baby needs per day and per bottle, based on American Academy of Pediatrics (AAP) body-weight standards.
          </p>
        </div>

        {/* Interactive Calculator Component */}
        <div className="mb-16">
          <MilkCalculator />
        </div>

        {/* Editorial Clinical Guide Content */}
        <article className="prose prose-slate max-w-none space-y-12 mb-20">
          <section className="bg-tummy-surface p-8 sm:p-10 rounded-3xl border border-tummy-card-border space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              How the AAP Milk Intake Calculation Works
            </h2>
            <p className="text-tummy-muted leading-relaxed">
              For healthy, full-term infants who have not yet started solid foods, the American Academy of Pediatrics recommends calculating total 24-hour intake using the formula:
            </p>
            <div className="bg-white p-5 rounded-2xl border border-tummy-purple-light/80 text-center font-mono text-sm sm:text-base text-tummy-purple font-bold">
              Total Daily Intake (oz) = Baby Weight in Pounds × 2.5
            </div>
            <p className="text-tummy-muted text-sm leading-relaxed">
              To determine bottle size per feed, divide this total by the number of feeds your baby drinks throughout the 24-hour cycle. For example, if a 12-pound baby feeds 6 times a day: <strong>30 oz ÷ 6 = 5.0 oz (150 ml) per bottle</strong>.
            </p>
          </section>

          {/* Reference Table */}
          <section className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              General Feeding Guidelines by Baby Age
            </h2>
            <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
                  <tr>
                    <th className="p-4 sm:p-5">Baby Age</th>
                    <th className="p-4 sm:p-5">Feeding Frequency</th>
                    <th className="p-4 sm:p-5">Volume per Feed</th>
                    <th className="p-4 sm:p-5">Daily 24h Average</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
                  <tr className="hover:bg-tummy-surface transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-tummy-dark">0–2 Weeks</td>
                    <td className="p-4 sm:p-5">Every 2–3 hours (8–12×)</td>
                    <td className="p-4 sm:p-5">1.5–3.0 oz (45–90 ml)</td>
                    <td className="p-4 sm:p-5">16–24 oz (480–720 ml)</td>
                  </tr>
                  <tr className="hover:bg-tummy-surface transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-tummy-dark">1–2 Months</td>
                    <td className="p-4 sm:p-5">Every 3–4 hours (6–8×)</td>
                    <td className="p-4 sm:p-5">3.0–4.5 oz (90–135 ml)</td>
                    <td className="p-4 sm:p-5">24–28 oz (720–840 ml)</td>
                  </tr>
                  <tr className="hover:bg-tummy-surface transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-tummy-dark">2–4 Months</td>
                    <td className="p-4 sm:p-5">Every 3–4 hours (5–7×)</td>
                    <td className="p-4 sm:p-5">4.0–6.0 oz (120–180 ml)</td>
                    <td className="p-4 sm:p-5">26–32 oz (780–960 ml)</td>
                  </tr>
                  <tr className="hover:bg-tummy-surface transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-tummy-dark">4–6 Months</td>
                    <td className="p-4 sm:p-5">Every 4–5 hours (4–6×)</td>
                    <td className="p-4 sm:p-5">6.0–8.0 oz (180–240 ml)</td>
                    <td className="p-4 sm:p-5">28–32 oz (840–960 ml)</td>
                  </tr>
                  <tr className="hover:bg-tummy-surface transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-tummy-dark">6–12 Months</td>
                    <td className="p-4 sm:p-5">4–5 feeds + solids</td>
                    <td className="p-4 sm:p-5">6.0–8.0 oz (180–240 ml)</td>
                    <td className="p-4 sm:p-5">24–30 oz + solid foods</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </article>

        {/* FAQ Accordions */}
        <section className="mb-20">
          <div className="text-center space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              Frequently Asked Questions
            </h2>
            <p className="text-tummy-muted text-sm">
              Common questions answered by pediatric nutrition standards.
            </p>
          </div>
          <FAQAccordion items={faqs} />
        </section>

        {/* Bottom CTA Card */}
        <section className="rounded-3xl bg-gradient-to-r from-tummy-purple to-tummy-purple-hover text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-tummy-button">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              Effortless Baby Tracking
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Log every feed with zero cognitive fatigue
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Join thousands of parents using Tummy for one-tap nursing timers, expressed milk tracking, and private iCloud family sync.
            </p>
            <div className="pt-2">
              <a
                href={siteConfig.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-tummy-purple font-bold text-base shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                <Apple className="w-5 h-5 fill-current" />
                Download Tummy on the App Store
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
