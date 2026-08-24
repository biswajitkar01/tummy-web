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
  CheckCircle2,
  ChevronRight,
  Clock,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Newborn Wake Windows & Sleep Schedules by Month (0–12 Mo) | AAP Guidelines',
  description:
    'Complete baby wake windows chart and age-by-age sleep schedules. Discover optimal awake times, nap transitions, overtired signals, and AAP safe sleep guidelines from newborn to 12 months.',
  keywords: [
    'newborn wake windows',
    'baby sleep schedule by month',
    'wake windows 3 month old',
    'wake windows 4 month old',
    'wake windows 6 month old',
    'baby nap transition schedule',
    'how long should newborn stay awake',
    'overtired baby signs',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/newborn-wake-windows-sleep`,
  },
  openGraph: {
    title: 'Newborn Wake Windows & Sleep Schedules (0–12 Months)',
    description: 'Evidence-based age-by-age wake window chart and infant sleep schedules.',
    url: `${siteConfig.url}/guides/newborn-wake-windows-sleep`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'What is a baby wake window?',
    answer:
      'A wake window is the period of time a baby can comfortably stay awake between the end of one sleep session and the start of the next, including feeding, diaper changes, and play. Exceeding this window leads to overtiredness and cortisol spikes.',
  },
  {
    question: 'How long can a newborn stay awake?',
    answer:
      'Newborns (0 to 4 weeks) can typically only handle 30 to 60 minutes of awake time before becoming overtired. By 2 to 3 months, this expands to 60 to 90 minutes.',
  },
  {
    question: 'What are the classic signs that a baby is overtired?',
    answer:
      'Signs of an overtired baby include: arching back, clenched fists, frantic crying, eye rubbing, yawning, turning away from eye contact, and extreme difficulty settling to sleep.',
  },
  {
    question: 'What are the AAP Safe Sleep guidelines (The ABCs of Sleep)?',
    answer:
      'The American Academy of Pediatrics recommends: A (Alone - no loose blankets, pillows, or toys in crib), B (on their Back for every sleep), and C (in a safety-approved Crib or bassinet on a firm, flat surface).',
  },
];

export default function NewbornWakeWindowsPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/guides/newborn-wake-windows-sleep' },
    { name: 'Newborn Wake Windows & Sleep', url: '/guides/newborn-wake-windows-sleep' },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Newborn Wake Windows & Sleep Schedules by Month (0–12 Months)',
    description:
      'Age-by-age baby wake window chart, nap transition milestones, and AAP safe sleep guidelines.',
    url: '/guides/newborn-wake-windows-sleep',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP safe sleep guidance.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Infant Wake Windows & Developmental Sleep Architecture',
    description: 'Pediatric sleep guidelines and developmental wake windows for 0 to 12-month-old infants.',
    url: '/guides/newborn-wake-windows-sleep',
    aspects: ['Infant sleep architecture', 'Wake windows by age', 'AAP safe sleep rules'],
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
          <span className="text-tummy-purple font-semibold">Wake Windows &amp; Sleep</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold uppercase tracking-wider">
            <Moon className="w-4 h-4" />
            Infant Sleep Architecture
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Newborn Wake Windows &amp; Sleep Schedules by Month
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            Understanding your baby&apos;s wake windows is the single most effective way to prevent overtired meltdowns, lengthen naps, and establish predictable nighttime sleep routines.
          </p>
        </header>

        {/* Wake Windows Master Table */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Master Wake Window Chart by Age (0–12 Months)
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
                <tr>
                  <th className="p-4 sm:p-5">Age</th>
                  <th className="p-4 sm:p-5">Wake Window Duration</th>
                  <th className="p-4 sm:p-5">Naps per Day</th>
                  <th className="p-4 sm:p-5">Total 24h Sleep</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">0–4 Weeks</td>
                  <td className="p-4 sm:p-5">30–60 minutes</td>
                  <td className="p-4 sm:p-5">4–6 naps</td>
                  <td className="p-4 sm:p-5">14–17 hours</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">1–2 Months</td>
                  <td className="p-4 sm:p-5">60–90 minutes</td>
                  <td className="p-4 sm:p-5">4–5 naps</td>
                  <td className="p-4 sm:p-5">14–16 hours</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">3–4 Months</td>
                  <td className="p-4 sm:p-5">75–120 minutes</td>
                  <td className="p-4 sm:p-5">3–4 naps</td>
                  <td className="p-4 sm:p-5">14–15 hours</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">5–7 Months</td>
                  <td className="p-4 sm:p-5">2.0–3.0 hours</td>
                  <td className="p-4 sm:p-5">2–3 naps</td>
                  <td className="p-4 sm:p-5">13–15 hours</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">8–10 Months</td>
                  <td className="p-4 sm:p-5">2.5–3.5 hours</td>
                  <td className="p-4 sm:p-5">2 naps</td>
                  <td className="p-4 sm:p-5">12–14 hours</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">11–12 Months</td>
                  <td className="p-4 sm:p-5">3.0–4.0 hours</td>
                  <td className="p-4 sm:p-5">1–2 naps</td>
                  <td className="p-4 sm:p-5">12–14 hours</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: Safe Sleep AAP ABCs */}
        <article className="space-y-12 mb-16 text-tummy-muted leading-relaxed">
          <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-8 sm:p-10 rounded-3xl border border-indigo-200 space-y-6">
            <div className="flex items-center gap-2 text-indigo-900 font-bold text-xl">
              <ShieldCheck className="w-6 h-6 text-indigo-600" />
              The AAP ABCs of Safe Infant Sleep
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-indigo-100 space-y-2">
                <span className="text-2xl font-black text-indigo-600 block">A</span>
                <strong className="text-tummy-dark block text-sm">Alone</strong>
                <p className="text-xs text-tummy-muted">
                  Baby should sleep in their own crib or bassinet with no loose blankets, pillows, bumpers, or stuffed toys.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-indigo-100 space-y-2">
                <span className="text-2xl font-black text-indigo-600 block">B</span>
                <strong className="text-tummy-dark block text-sm">on their Back</strong>
                <p className="text-xs text-tummy-muted">
                  Always place infants on their back for every sleep session until 1 year of age to reduce SIDS risk.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-indigo-100 space-y-2">
                <span className="text-2xl font-black text-indigo-600 block">C</span>
                <strong className="text-tummy-dark block text-sm">in a Crib</strong>
                <p className="text-xs text-tummy-muted">
                  Use a safety-approved crib, bassinet, or play yard with a firm, flat mattress and fitted sheet.
                </p>
              </div>
            </div>
          </section>
        </article>

        {/* FAQs */}
        <section className="mb-20">
          <div className="space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              Frequently Asked Questions About Baby Sleep
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">
            Never lose track of your baby&apos;s awake time
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">
            Tummy helps you track feeds, nap wake windows, and quiet hours with private iCloud sync.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-tummy-purple text-white font-bold text-base shadow-tummy-button hover:bg-tummy-purple-hover transition-all"
          >
            <Apple className="w-5 h-5 fill-current" />
            Download Tummy for iPhone
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
