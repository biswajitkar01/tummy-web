import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MilkCalculator from '@/components/tools/MilkCalculator';
import MilkCalculatorEditorial from '@/components/tools/MilkCalculatorEditorial';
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
  title: 'Baby Milk Intake Calculator by Weight (oz & ml) | AAP Guidelines',
  description:
    'Free interactive baby milk intake calculator by weight and age. Calculate exact daily and per-bottle breast milk or formula volume in oz and ml using AAP 2.5 oz/lb standards.',
  keywords: [
    'baby milk intake calculator by weight',
    'baby milk intake calculator',
    'how much milk does baby need by weight',
    'breast milk calculator by weight',
    'formula calculator by weight and age',
    'baby feeding amount ounces per feed',
    'newborn feeding volume ml',
    'aap baby feeding guidelines',
  ],
  alternates: {
    canonical: `${siteConfig.url}/tools/baby-milk-calculator`,
  },
  openGraph: {
    title: 'Baby Milk Intake Calculator by Weight (oz & ml) — Tummy',
    description:
      'Calculate exactly how many ounces or ml of breastmilk or formula your baby needs per day and per feed by weight.',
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
            Baby Milk Intake Calculator by Weight
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg">
            Instantly calculate how much breast milk or formula your baby needs per day and per bottle, based on American Academy of Pediatrics (AAP) body-weight standards.
          </p>
        </div>

        {/* Interactive Calculator Component */}
        <div className="mb-16">
          <MilkCalculator />
        </div>

        {/* Dynamic Editorial & Reference Table */}
        <MilkCalculatorEditorial />

        {/* Related Calculators & Guides */}
        <section className="mb-16 space-y-4">
          <h2 className="text-2xl font-bold text-tummy-dark">
            More Free Baby Feeding Tools &amp; Schedules
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/tools/breast-milk-storage-checker" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">CDC 4-4-6 Tool</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Breast Milk Storage Guidelines Checker →</div>
            </Link>
            <Link href="/tools/formula-feeding-calculator" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Formula Tool</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Baby Formula Feeding Calculator →</div>
            </Link>
            <Link href="/guides/newborn-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Weeks 1–4</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Newborn Feeding Schedule →</div>
            </Link>
          </div>
        </section>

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
