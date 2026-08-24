import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import MilkStorageChecker from '@/components/tools/MilkStorageChecker';
import { siteConfig } from '@/lib/config';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateMedicalWebPageSchema,
} from '@/lib/schema';
import {
  Apple,
  CheckCircle2,
  ChevronRight,
  Droplet,
  Heart,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Breastfeeding & Pumping Master Guide: Latch, Output & CDC Storage Guidelines',
  description:
    'Complete guide to breastfeeding and pumping. Learn latch techniques, power pumping schedules, milk bank inventory management, and CDC breast milk storage temperatures.',
  keywords: [
    'breastfeeding guide',
    'pumping schedule newborn',
    'breast milk storage guidelines cdc',
    'power pumping schedule',
    'how to increase breast milk supply',
    'expressed milk bank storage duration',
    'breastfeeding left right timer',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/breastfeeding-pumping-guide`,
  },
  openGraph: {
    title: 'Breastfeeding & Pumping Master Guide — Tummy',
    description: 'Master latch timing, milk bank inventory, power pumping, and CDC storage rules.',
    url: `${siteConfig.url}/guides/breastfeeding-pumping-guide`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How long can breast milk stay at room temperature?',
    answer:
      'According to the CDC, freshly expressed breast milk can stay safely at room temperature (up to 77°F or 25°C) for up to 4 hours. For newborns or premature infants, aim to use or refrigerate it within 2 hours.',
  },
  {
    question: 'How does power pumping work to increase milk supply?',
    answer:
      'Power pumping mimics infant cluster feeding. A standard 60-minute power pumping protocol is: Pump 20 minutes → Rest 10 minutes → Pump 10 minutes → Rest 10 minutes → Pump 10 minutes. Doing this once daily for 3–5 consecutive days signals the brain to release prolactin and increase milk production.',
  },
  {
    question: 'Can I combine warm freshly pumped milk with cold refrigerated milk?',
    answer:
      'It is recommended to chill freshly expressed milk in the refrigerator before pooling it with already-cold milk from earlier sessions, to prevent warming the chilled batch.',
  },
  {
    question: 'Why does breast milk separate in the fridge?',
    answer:
      'Separation into a fatty cream layer on top and a thinner watery milk on the bottom is completely natural. Simply swirl gently before feeding—do not vigorously shake.',
  },
];

export default function BreastfeedingPumpingGuidePage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/guides/breastfeeding-pumping-guide' },
    { name: 'Breastfeeding & Pumping Guide', url: '/guides/breastfeeding-pumping-guide' },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Breastfeeding & Pumping Master Guide: Latch, Output & Storage',
    description:
      'Master breastfeeding latch, pumping schedules, milk bank inventory, and CDC storage safety.',
    url: '/guides/breastfeeding-pumping-guide',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Refer to CDC guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Clinical Lactation & Human Milk Storage Standards',
    description: 'Evidence-based clinical guidelines on breastfeeding mechanics and breast milk preservation.',
    url: '/guides/breastfeeding-pumping-guide',
    aspects: ['Lactation support', 'Human milk storage', 'Power pumping'],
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
          <span className="text-tummy-purple font-semibold">Breastfeeding &amp; Pumping</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-pink-light text-tummy-pink text-xs font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4 fill-tummy-pink" />
            Lactation &amp; Milk Storage
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Breastfeeding &amp; Pumping Master Guide: Latch, Supply &amp; Storage
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            Everything you need to know about left/right nursing balance, building an expressed milk freezer bank, power pumping routines, and CDC safety guidelines.
          </p>
        </header>

        {/* Interactive Milk Storage Tool */}
        <div className="mb-16">
          <MilkStorageChecker />
        </div>

        {/* Core Content */}
        <article className="space-y-12 mb-16 text-tummy-muted leading-relaxed">
          {/* Section: Left/Right Balance */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-tummy-dark">
              1. The Importance of Left &amp; Right Side Tracking
            </h2>
            <p>
              When nursing, tracking which breast was used last is crucial to maintain even stimulation, prevent engorgement, and avoid blocked milk ducts or mastitis.
            </p>
            <div className="bg-tummy-surface p-6 rounded-3xl border border-tummy-card-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-tummy-dark">
              <div className="p-4 rounded-2xl bg-white border border-tummy-card-border space-y-1">
                <strong className="text-tummy-purple block text-sm">Start on the Alternate Side:</strong>
                Always start the next nursing session on the side your baby finished on last or the side that was nursed least.
              </div>
              <div className="p-4 rounded-2xl bg-white border border-tummy-card-border space-y-1">
                <strong className="text-tummy-pink block text-sm">Foremilk vs Hindmilk:</strong>
                Emptying one breast fully ensures baby receives the calorie-dense, creamy hindmilk essential for healthy weight gain.
              </div>
            </div>
          </section>

          {/* Section: Power Pumping */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-tummy-dark flex items-center gap-2">
              <Zap className="w-6 h-6 text-amber-500" />
              2. Power Pumping Protocol to Boost Milk Supply
            </h2>
            <p>
              Power pumping is an evidence-based method designed to stimulate milk glands by simulating the rapid suckling intervals of an infant growth spurt.
            </p>
            <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-950 space-y-4">
              <h3 className="font-bold text-base">The 60-Minute Daily Protocol:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center text-xs font-bold">
                <div className="bg-white p-3 rounded-xl border border-amber-200">
                  <span className="block text-amber-600">20 Min</span>
                  <span>Pump Both</span>
                </div>
                <div className="bg-amber-100/70 p-3 rounded-xl border border-amber-200">
                  <span className="block text-amber-700">10 Min</span>
                  <span>Rest</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-amber-200">
                  <span className="block text-amber-600">10 Min</span>
                  <span>Pump Both</span>
                </div>
                <div className="bg-amber-100/70 p-3 rounded-xl border border-amber-200">
                  <span className="block text-amber-700">10 Min</span>
                  <span>Rest</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-amber-200">
                  <span className="block text-amber-600">10 Min</span>
                  <span>Final Pump</span>
                </div>
              </div>
              <p className="text-xs text-amber-800">
                Perform this once per day (preferably in the morning when prolactin is highest) for 3 to 5 days.
              </p>
            </div>
          </section>
        </article>

        {/* FAQs */}
        <section className="mb-20">
          <div className="space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">
            Log nursing timers and milk bank inventory seamlessly
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">
            Tummy tracks left &amp; right sessions, available milk volumes, and caregiver sync privately on iOS.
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
