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
  ArrowRight,
  Baby,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplet,
  ShieldCheck,
  Utensils,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Newborn Feeding Schedule: How Much & How Often (Week 1–4) | AAP Guide',
  description:
    'Complete newborn feeding schedule for weeks 1 to 4. Exact breast milk and formula ounces (oz & ml), day-by-day stomach size, feeding intervals, and wet diaper benchmarks.',
  keywords: [
    'newborn feeding schedule',
    'how many ounces should a newborn drink',
    'newborn feeding chart',
    'newborn breastfeeding schedule',
    'newborn formula feeding schedule',
    'how often should a newborn eat',
    'newborn feeding amounts by day',
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/newborn-feeding-schedule`,
  },
  openGraph: {
    title: 'Newborn Feeding Schedule: How Much & How Often (Week 1–4)',
    description:
      'Day-by-day and week-by-week newborn feeding amounts (oz & ml), sample 24-hour schedule, and AAP wet diaper checkpoints.',
    url: `${siteConfig.url}/guides/newborn-feeding-schedule`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'How often should a newborn eat?',
    answer:
      'Most newborns feed 8 to 12 times in 24 hours — roughly every 2 to 3 hours from the start of one feed to the start of the next. Breastfed newborns often nurse closer to every 2 hours because breast milk digests quickly.',
  },
  {
    question: 'How many ounces should a newborn drink per feed?',
    answer:
      'On Day 1, a newborn stomach holds only about 5–7 ml (1–1.5 teaspoons) per feed. By Days 3–5, intake rises to 1–1.5 oz (30–45 ml) per feed, reaching 2–3 oz (60–90 ml) per feed by Weeks 2–4.',
  },
  {
    question: 'Should I wake a sleeping newborn to feed?',
    answer:
      'Yes, until your pediatrician confirms your newborn has regained their birth weight (usually by 10–14 days), wake your baby every 2–3 hours during the day and at least every 3–4 hours at night to feed.',
  },
  {
    question: 'How many wet diapers mean my newborn is eating enough?',
    answer:
      'A simple pediatric rule: expect at least 1 wet diaper on Day 1, 2 on Day 2, 3 on Day 3, 4 on Day 4, and 6 or more heavy wet diapers every 24 hours from Day 5 onward.',
  },
];

const newbornByDay = [
  { stage: 'Day 1', stomach: 'Cherry (5–7 ml)', perFeed: '0.2–0.5 oz (5–15 ml)', feedsPerDay: '8–12 feeds', wetDiapers: '1+ wet' },
  { stage: 'Days 2–3', stomach: 'Walnut (22–27 ml)', perFeed: '0.5–1 oz (15–30 ml)', feedsPerDay: '8–12 feeds', wetDiapers: '2–3+ wet' },
  { stage: 'Days 4–7', stomach: 'Apricot (45–60 ml)', perFeed: '1–2 oz (30–60 ml)', feedsPerDay: '8–12 feeds', wetDiapers: '4–6+ wet' },
  { stage: 'Weeks 2–4', stomach: 'Large Egg (80–150 ml)', perFeed: '2–3.5 oz (60–105 ml)', feedsPerDay: '8–10 feeds', wetDiapers: '6–8+ wet' },
];

const sampleSchedule = [
  { time: '6:00 AM', activity: 'Morning feed (2–3 oz or 15–25 min nursing) + diaper change' },
  { time: '8:30 AM', activity: 'Feed + brief awake time (tummy time on chest) + nap' },
  { time: '11:00 AM', activity: 'Feed + diaper change + nap' },
  { time: '1:30 PM', activity: 'Feed + gentle interaction + nap' },
  { time: '4:00 PM', activity: 'Feed (watch for late-afternoon cluster feeding cues)' },
  { time: '6:30 PM', activity: 'Evening feed + calm dim-light wind-down' },
  { time: '9:00 PM', activity: 'Bedtime feed + swaddle + diaper change' },
  { time: '12:00 AM & 3:00 AM', activity: 'Overnight feeds (keep lights dim & log one-handed)' },
];

export default function NewbornFeedingSchedulePage() {
  const url = '/guides/newborn-feeding-schedule';
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: 'Newborn Feeding Schedule', url },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Newborn Feeding Schedule: How Much & How Often (Week 1–4)',
    description:
      'Evidence-based newborn feeding schedule with day-by-day bottle volumes, breastfeeding intervals, and wet diaper targets.',
    url,
    datePublished: '2026-11-30T08:00:00+00:00',
    dateModified: '2026-11-30T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.',
    }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Newborn Feeding Schedule & Volume Standards (Weeks 1–4)',
    description: 'AAP-aligned newborn feeding schedule, stomach capacity, and hydration checkpoints.',
    url,
    aspects: ['Newborn feeding frequency', 'Newborn milk volume by day', 'Newborn wet diaper count'],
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
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8 flex-wrap">
          <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <Link href="/guides/baby-feeding-chart" className="hover:text-tummy-purple transition-colors">Feeding Chart</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">Newborn Feeding Schedule</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Baby className="w-4 h-4" />
            Weeks 1–4 • AAP Guidelines
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Newborn Feeding Schedule: How Much &amp; How Often Should a Newborn Eat?
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            In the first month, newborns eat on demand every <strong>2 to 3 hours</strong> (8–12 times per 24 hours). Use this day-by-day chart to see exact breast milk and formula amounts in ounces and milliliters, sample 24-hour timing, and diaper checkpoints.
          </p>
          <div className="flex items-center gap-4 text-xs text-tummy-muted-light pt-1">
            <span>AAP &amp; WHO Standards</span>
            <span>•</span>
            <span>Updated November 2026</span>
            <span>•</span>
            <span>5 min read</span>
          </div>
        </header>

        {/* Quick Answer Summary Box */}
        <section className="mb-12 rounded-3xl bg-tummy-purple-subtle border border-tummy-purple/20 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-tummy-dark mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-tummy-purple" />
            Newborn Feeding at a Glance (Weeks 1–4)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">Frequency</div>
              <div className="text-xl font-extrabold text-tummy-purple mt-1">Every 2–3 hrs</div>
              <div className="text-xs text-tummy-muted mt-0.5">8–12 feeds per 24 hours</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">Per-Feed Volume</div>
              <div className="text-xl font-extrabold text-tummy-dark mt-1">1–3 oz (30–90 ml)</div>
              <div className="text-xs text-tummy-muted mt-0.5">Starts at 5–15 ml on Day 1</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-tummy-card-border">
              <div className="text-xs font-semibold text-tummy-muted uppercase">Daily Total (Wk 2–4)</div>
              <div className="text-xl font-extrabold text-tummy-dark mt-1">16–24 oz</div>
              <div className="text-xs text-tummy-muted mt-0.5">470–710 ml per day</div>
            </div>
          </div>
        </section>

        {/* Day-by-Day Table */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Newborn Feeding Chart by Day &amp; Week (oz &amp; ml)
          </h2>
          <p className="text-tummy-muted text-sm sm:text-base leading-relaxed">
            A newborn&apos;s stomach grows rapidly during the first two weeks. Knowing their stomach size prevents overfeeding and reassures breastfeeding parents during early colostrum days.
          </p>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
                  <th className="py-4 px-5 font-bold">Age</th>
                  <th className="py-4 px-5 font-bold">Stomach Size</th>
                  <th className="py-4 px-5 font-bold">Amount per Feed</th>
                  <th className="py-4 px-5 font-bold">Feeds / 24h</th>
                  <th className="py-4 px-5 font-bold">Wet Diapers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border bg-white">
                {newbornByDay.map((row) => (
                  <tr key={row.stage} className="hover:bg-tummy-purple-subtle/30 transition-colors">
                    <td className="py-4 px-5 font-bold text-tummy-dark">{row.stage}</td>
                    <td className="py-4 px-5 text-tummy-muted">{row.stomach}</td>
                    <td className="py-4 px-5 font-semibold text-tummy-purple">{row.perFeed}</td>
                    <td className="py-4 px-5 text-tummy-dark">{row.feedsPerDay}</td>
                    <td className="py-4 px-5 text-emerald-700 font-semibold">{row.wetDiapers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Sample 24-Hour Schedule */}
        <section className="mb-14 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Sample 24-Hour Newborn Feeding Schedule
          </h2>
          <p className="text-tummy-muted text-sm sm:text-base leading-relaxed">
            Newborns do not follow a strict clock — always respond to early hunger cues (rooting, lip smacking, hands to mouth). This realistic 24-hour rhythm shows what a typical 8–9 feed day looks like around Weeks 2–4:
          </p>
          <div className="space-y-2.5">
            {sampleSchedule.map((slot) => (
              <div
                key={slot.time}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 p-4 rounded-2xl bg-tummy-surface border border-tummy-card-border"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-tummy-purple bg-white px-3 py-1.5 rounded-full border border-tummy-purple/20 w-fit shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  {slot.time}
                </span>
                <span className="text-sm text-tummy-dark">{slot.activity}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Calculator Callout */}
        <section className="mb-14 rounded-3xl bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-pink-light/30 border border-tummy-card-border p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-tummy-purple">
              <Calculator className="w-4 h-4" />
              Exact Weight-Based Estimate
            </div>
            <h3 className="text-xl font-bold text-tummy-dark">
              Want an exact oz/ml target for your newborn&apos;s weight?
            </h3>
            <p className="text-sm text-tummy-muted">
              Enter your baby&apos;s weight in lbs or kg in our AAP Baby Milk Intake Calculator.
            </p>
          </div>
          <Link
            href="/tools/baby-milk-calculator"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-bold shadow-tummy-button hover:bg-tummy-purple-hover transition-all shrink-0"
          >
            Calculate Exact Intake
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Signs Newborn Is Getting Enough */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            4 Signs Your Newborn Is Getting Enough Milk
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: '6+ Wet Diapers Daily (After Day 5)', desc: 'Pale yellow or clear urine confirms healthy hydration.' },
              { title: 'Back to Birth Weight by Day 14', desc: 'Newborns lose 5–7% initially and gain ~5–7 oz (140–200 g) per week afterward.' },
              { title: 'Relaxed Hands & Satisfied After Feeds', desc: 'Babies uncurl tight fists and appear drowsy or calm after eating.' },
              { title: 'Audible Swallowing', desc: 'Soft rhythmic swallows during nursing or paced bottle feeding.' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-tummy-dark">{item.title}</h3>
                  <p className="text-xs text-tummy-muted mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Guides */}
        <section className="mb-14 space-y-4">
          <h2 className="text-xl font-bold text-tummy-dark">Next Stage &amp; Related Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/guides/1-month-old-feeding-schedule" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Next Milestone</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">1-Month-Old Feeding Schedule →</div>
            </Link>
            <Link href="/guides/formula-feeding-chart" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Formula Guide</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Formula Feeding Chart (0–12m) →</div>
            </Link>
            <Link href="/tools/breast-milk-storage-checker" className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group">
              <div className="text-xs font-bold text-tummy-purple uppercase">Free Tool</div>
              <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">Breast Milk Storage Checker →</div>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">
            Newborn Feeding FAQs
          </h2>
          <FAQAccordion items={faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-tummy-purple-light" />
            Built for 3 AM Newborn Feeds
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Never guess &ldquo;which side was last?&rdquo; at 3 AM
          </h2>
          <p className="text-white/75 max-w-xl mx-auto text-sm sm:text-base">
            Log newborn feeds, wet diapers, and sleep in one tap with Tummy — 100% private iCloud &amp; instant partner Wi-Fi sync, zero ads.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-tummy-purple text-white font-bold text-base shadow-tummy-button hover:bg-tummy-purple-hover transition-all"
          >
            <Apple className="w-5 h-5 fill-current" />
            Download Tummy Free on iOS
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
