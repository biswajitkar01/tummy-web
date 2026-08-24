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
  AlertTriangle,
  Apple,
  CheckCircle2,
  ChevronRight,
  Droplet,
  Heart,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Baby Diaper Tracker Guide: Wet & Dirty Diaper Counts & Stool Color Chart',
  description:
    'Pediatric guide to newborn diaper tracking. How many wet and dirty diapers per day, normal stool color transitions (meconium to yellow seedy), and dehydration warning signs.',
  keywords: [
    'baby diaper tracker',
    'how many wet diapers newborn',
    'newborn dirty diaper count by day',
    'baby stool color chart',
    'newborn meconium diaper',
    'signs of dehydration in baby',
    'breastfed baby poop frequency',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/baby-diaper-tracker`,
  },
  openGraph: {
    title: 'Baby Diaper Tracker Guide: Wet & Dirty Diaper Counts',
    description: 'Evidence-based guide to infant diaper output, stool colors, and hydration indicators.',
    url: `${siteConfig.url}/guides/baby-diaper-tracker`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How many wet diapers should a newborn have each day?',
    answer:
      'A simple newborn rule of thumb for the first week is 1 wet diaper on day 1, 2 on day 2, 3 on day 3, 4 on day 4, and 5 on day 5. By day 6 and beyond, baby should produce at least 6 or more heavy, wet diapers every 24 hours.',
  },
  {
    question: 'What is meconium and when does baby stool change color?',
    answer:
      'Meconium is the newborn’s first stool—tarry, sticky, and dark greenish-black. As breast milk or formula is consumed, stools transition to greenish-brown by day 2–3, and to loose, mustard-yellow with seedy curds by day 4–5 (for breastfed infants).',
  },
  {
    question: 'How often do breastfed vs formula-fed babies poop?',
    answer:
      'In the first month, breastfed babies typically poop 3 to 4+ times a day. After 6 weeks, breastfed babies may poop only once every few days because breast milk is absorbed so efficiently. Formula-fed babies typically have 1 to 2 formed, pasty stools daily.',
  },
  {
    question: 'What are the red flag diaper signs requiring immediate pediatrician review?',
    answer:
      'Contact your pediatrician immediately if you observe: pale white/clay-colored stools, pure red/bloody stools, black stools after day 5, brick-dust urate crystals after day 4, or fewer than 4 wet diapers in 24 hours.',
  },
];

export default function BabyDiaperTrackerPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/guides/baby-diaper-tracker' },
    { name: 'Baby Diaper Tracker', url: '/guides/baby-diaper-tracker' },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Baby Diaper Tracker Guide: Wet & Dirty Diaper Counts & Stool Color Chart',
    description:
      'Clinical guide to infant diaper output, daily benchmarks, and stool color health spectrum.',
    url: '/guides/baby-diaper-tracker',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Consult pediatric guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Infant Diaper Output and Hydration Clinical Assessment',
    description: 'Evidence-based pediatric benchmarks for newborn urinary and bowel elimination.',
    url: '/guides/baby-diaper-tracker',
    aspects: ['Infant hydration markers', 'Neonatal stool progression', 'Dehydration signs'],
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
          <span className="text-tummy-purple font-semibold">Diaper Tracker</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200 text-xs font-bold uppercase tracking-wider">
            <Droplet className="w-4 h-4" />
            Infant Hydration &amp; Output Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Baby Diaper Tracker Guide: Wet &amp; Dirty Diaper Counts
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            Diaper counts are the single most direct and objective biomarker of whether your newborn is consuming adequate breastmilk or formula in the first weeks of life.
          </p>
        </header>

        {/* First Week Diaper Progression Table */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            First Week Newborn Diaper Count by Day
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
                <tr>
                  <th className="p-4 sm:p-5">Baby Age</th>
                  <th className="p-4 sm:p-5">Minimum Wet Diapers</th>
                  <th className="p-4 sm:p-5">Dirty (Stool) Diapers</th>
                  <th className="p-4 sm:p-5">Expected Stool Appearance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Day 1 (First 24h)</td>
                  <td className="p-4 sm:p-5">At least 1 wet</td>
                  <td className="p-4 sm:p-5">1 or more</td>
                  <td className="p-4 sm:p-5">Thick, sticky, black/dark green meconium</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Day 2</td>
                  <td className="p-4 sm:p-5">At least 2 wet</td>
                  <td className="p-4 sm:p-5">1–2 stools</td>
                  <td className="p-4 sm:p-5">Dark greenish-brown transitional stool</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Day 3</td>
                  <td className="p-4 sm:p-5">At least 3 wet</td>
                  <td className="p-4 sm:p-5">2–3 stools</td>
                  <td className="p-4 sm:p-5">Greenish-yellow looser stool</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Day 4</td>
                  <td className="p-4 sm:p-5">At least 4 wet</td>
                  <td className="p-4 sm:p-5">3 or more</td>
                  <td className="p-4 sm:p-5">Yellow, seedy, loose (mustard yellow)</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Day 5 &amp; Beyond</td>
                  <td className="p-4 sm:p-5">6+ heavy wet diapers</td>
                  <td className="p-4 sm:p-5">3–4+ (breast) / 1–2 (formula)</td>
                  <td className="p-4 sm:p-5">Golden yellow seedy or tan pasty</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: Stool Color Guide */}
        <article className="space-y-12 mb-16 text-tummy-muted leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-tummy-dark">
              Infant Stool Color Spectrum: Normal vs. Warning Signs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Healthy Normal Colors
                </div>
                <ul className="text-xs text-emerald-900 space-y-1.5 list-disc list-inside">
                  <li><strong>Mustard Yellow:</strong> Classic healthy breastfed stool.</li>
                  <li><strong>Tan / Light Brown:</strong> Typical healthy formula-fed stool.</li>
                  <li><strong>Green / Dark Green:</strong> Normal with iron-fortified formula or rapid transit.</li>
                </ul>
              </div>

              <div className="bg-rose-50 border border-rose-200 p-6 rounded-3xl space-y-2">
                <div className="flex items-center gap-2 text-rose-800 font-bold text-base">
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                  Call Pediatrician Immediately
                </div>
                <ul className="text-xs text-rose-900 space-y-1.5 list-disc list-inside">
                  <li><strong>Pale White / Chalky Gray:</strong> Possible liver or biliary issue.</li>
                  <li><strong>Bright Red / Bloody:</strong> Milk allergy or intestinal irritation.</li>
                  <li><strong>Black Tarry (after Day 5):</strong> Possible upper GI bleeding.</li>
                </ul>
              </div>
            </div>
          </section>
        </article>

        {/* FAQs */}
        <section className="mb-20">
          <div className="space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              Frequently Asked Questions About Diaper Tracking
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">
            Log wet and dirty diapers with a single tap
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">
            Keep your pediatrician checkups effortless by tracking feeding and diaper patterns with Tummy.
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
