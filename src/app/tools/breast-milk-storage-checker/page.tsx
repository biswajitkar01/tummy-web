import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MilkStorageChecker from '@/components/tools/MilkStorageChecker';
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
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Thermometer,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Breast Milk Storage Guidelines & Expiration Checker (CDC 4-4-6 Rule)',
  description:
    'Interactive CDC & AAP breast milk storage guidelines checker. Check exact safe durations for room temperature (4 hrs), fridge (4 days), freezer (6–12 mos), thawed, and leftover bottles.',
  keywords: [
    'breast milk storage guidelines',
    'breast milk storage guidelines cdc',
    'how long is breast milk good for',
    'breast milk storage chart',
    'how long can breast milk sit out',
    'thawed breast milk storage',
    'expressed milk expiration checker',
  ],
  alternates: {
    canonical: `${siteConfig.url}/tools/breast-milk-storage-checker`,
  },
  openGraph: {
    title: 'Breast Milk Storage Guidelines & Expiration Checker (CDC Standards)',
    description:
      'Instantly check how long expressed breast milk stays safe at room temp, in a cooler, fridge, freezer, or after thawing.',
    url: `${siteConfig.url}/tools/breast-milk-storage-checker`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'What is the CDC 4-4-6 breast milk storage rule?',
    answer:
      'For freshly pumped breast milk: up to 4 hours at room temperature (77°F / 25°C or cooler), up to 4 days in the refrigerator (40°F / 4°C), and best within 6 months (acceptable up to 12 months) in a standard freezer (0°F / -18°C).',
  },
  {
    question: 'How long is breast milk good after baby drinks from the bottle?',
    answer:
      'Once your baby begins drinking from a bottle of breast milk, bacteria from their mouth enter the milk. Per CDC guidelines, any leftover milk must be used within 2 hours after the baby finishes feeding and discarded afterward.',
  },
  {
    question: 'Can I refreeze thawed breast milk?',
    answer:
      'No — never refreeze breast milk once it has completely thawed. Thawed milk should be used within 24 hours if kept in the refrigerator (counted from the moment it finishes thawing, not when you removed it from the freezer) or within 1–2 hours at room temperature.',
  },
  {
    question: 'Can I mix freshly pumped warm milk with cold refrigerated milk?',
    answer:
      'The CDC recommends chilling freshly expressed breast milk in the refrigerator or cooler first before combining it with previously chilled or frozen milk from the same day, so you do not rewarm already-chilled milk.',
  },
];

const cdcQuickTable = [
  { type: 'Freshly Expressed / Pumped', room: 'Up to 4 hours', fridge: 'Up to 4 days', freezer: '6 mo best (12 mo max)' },
  { type: 'Thawed (Previously Frozen)', room: '1–2 hours', fridge: 'Up to 24 hours', freezer: 'NEVER refreeze' },
  { type: 'Leftover from a Feeding', room: 'Use within 2 hours', fridge: 'Discard after 2 hours', freezer: 'Do not freeze' },
];

export default function BreastMilkStorageCheckerPage() {
  const url = '/tools/breast-milk-storage-checker';
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools/baby-milk-calculator' },
    { name: 'Breast Milk Storage Guidelines Checker', url },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Follow CDC guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'CDC Breast Milk Storage Guidelines & Safe Handling Checker',
    description: 'Interactive tool and reference chart for safe expressed breast milk storage temperatures and durations.',
    url,
    aspects: ['Breast milk storage duration', 'Safe milk thawing', 'CDC infant feeding safety'],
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
          <span className="text-tummy-purple font-semibold">Breast Milk Storage Checker</span>
        </nav>

        {/* Hero Title */}
        <header className="text-center space-y-4 mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Thermometer className="w-4 h-4" />
            CDC &amp; AAP Safe Storage Standards
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-tight">
            Breast Milk Storage Guidelines &amp; Expiration Checker
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg">
            Instantly check how long freshly pumped, refrigerated, frozen, thawed, or leftover breast milk stays safe for your baby based on official CDC guidelines.
          </p>
        </header>

        {/* Interactive Storage Checker */}
        <section className="mb-16">
          <MilkStorageChecker />
        </section>

        {/* CDC Master Comparison Table */}
        <section className="mb-16 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            CDC Breast Milk Storage Chart at a Glance
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
                  <th className="py-4 px-5 font-bold">Breast Milk Type</th>
                  <th className="py-4 px-5 font-bold">Countertop (≤77°F / 25°C)</th>
                  <th className="py-4 px-5 font-bold">Refrigerator (≤40°F / 4°C)</th>
                  <th className="py-4 px-5 font-bold">Freezer (≤0°F / -18°C)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border bg-white">
                {cdcQuickTable.map((row) => (
                  <tr key={row.type} className="hover:bg-tummy-purple-subtle/30 transition-colors">
                    <td className="py-4 px-5 font-bold text-tummy-dark">{row.type}</td>
                    <td className="py-4 px-5 text-tummy-dark">{row.room}</td>
                    <td className="py-4 px-5 font-semibold text-tummy-purple">{row.fridge}</td>
                    <td className="py-4 px-5 font-semibold text-tummy-dark">{row.freezer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Safe Thawing & Warming Tips */}
        <section className="mb-16 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Safe Thawing &amp; Warming Best Practices
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Always Thaw Oldest Milk First (FIFO)', desc: 'Label bags with date and oz/ml so you rotate your freezer stash efficiently.' },
              { title: 'Never Microwave Breast Milk', desc: 'Microwaving destroys immune-protective antibodies and creates dangerous hot spots.' },
              { title: 'Warm Gently in Warm Water', desc: 'Place the sealed bottle or bag in a bowl of warm water or under lukewarm running water.' },
              { title: 'Swirl — Do Not Shake', desc: 'Fat naturally separates when chilled. Gently swirl the bottle to re-blend without breaking down milk proteins.' },
            ].map((tip) => (
              <div key={tip.title} className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-tummy-dark">{tip.title}</h3>
                  <p className="text-xs text-tummy-muted mt-1 leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Links */}
        <section className="mb-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/tools/baby-milk-calculator" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
            <div className="text-xs font-bold text-tummy-purple uppercase">Interactive Tool</div>
            <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Baby Milk Intake Calculator →</div>
          </Link>
          <Link href="/guides/breastfeeding-pumping-guide" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
            <div className="text-xs font-bold text-tummy-purple uppercase">Lactation Guide</div>
            <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Breastfeeding &amp; Pumping Master Guide →</div>
          </Link>
          <Link href="/guides/newborn-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
            <div className="text-xs font-bold text-tummy-purple uppercase">Feeding Schedule</div>
            <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Newborn Feeding Schedule →</div>
          </Link>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">
            Breast Milk Storage FAQs
          </h2>
          <FAQAccordion items={faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-tummy-purple to-tummy-purple-hover text-white p-8 sm:p-12 text-center shadow-tummy-button space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Built-In Expressed Milk Bank
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Track your fridge &amp; freezer stash on iPhone
          </h2>
          <p className="text-white/85 max-w-2xl mx-auto text-sm sm:text-base">
            Log pumped sessions, expressed milk volumes, bottle feeds, and spilled milk in Tummy — synced privately with your partner via iCloud &amp; local Wi-Fi.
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
