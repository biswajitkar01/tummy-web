import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import BabyFeedingChartContent from '@/components/guides/BabyFeedingChartContent';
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

        {/* Feeding Table Master Chart & Dynamic Guide Content */}
        <BabyFeedingChartContent />

        {/* Dedicated Age & Formula Deep-Dive Links */}
        <section className="mb-16 space-y-4">
          <h2 className="text-2xl font-bold text-tummy-dark">
            Age-Specific &amp; Formula Feeding Guides
          </h2>
          <p className="text-sm text-tummy-muted">
            Looking for exact oz/ml amounts and a sample 24-hour routine for your baby&apos;s exact stage?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/guides/newborn-feeding-schedule', label: 'Weeks 1–4', title: 'Newborn Feeding Schedule (Day-by-Day)' },
              { href: '/guides/1-month-old-feeding-schedule', label: '1 Month Old', title: 'How Much Should a 1-Month-Old Eat?' },
              { href: '/guides/2-month-old-feeding-schedule', label: '2 Months Old', title: 'How Much Should a 2-Month-Old Eat?' },
              { href: '/guides/formula-feeding-chart', label: 'Formula Guide', title: 'Baby Formula Feeding Chart (0–12m)' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-tummy-purple">{item.label}</span>
                  <div className="font-bold text-tummy-dark group-hover:text-tummy-purple transition-colors mt-0.5">{item.title}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-tummy-purple shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </section>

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
