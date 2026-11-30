import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import { siteConfig } from '@/lib/config';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateSoftwareAppSchema,
} from '@/lib/schema';
import {
  Apple,
  CheckCircle2,
  ChevronRight,
  Lock,
  ShieldCheck,
  Sparkles,
  Wifi,
} from 'lucide-react';

export interface ComparisonRow {
  feature: string;
  tummy: string;
  competitor: string;
  tummyHighlight?: boolean;
}

export interface CompetitorPageData {
  slug: string;
  competitorName: string;
  badge: string;
  h1: string;
  subtitle: string;
  verdictTitle: string;
  verdictSummary: string;
  rows: ComparisonRow[];
  chooseTummyReasons: string[];
  chooseCompetitorReasons: string[];
  faqs: FAQItem[];
  articleTitle: string;
  articleDescription: string;
}

const allComparisons = [
  { slug: 'tummy-vs-huckleberry', name: 'Tummy vs Huckleberry' },
  { slug: 'tummy-vs-nara-baby', name: 'Tummy vs Nara Baby' },
  { slug: 'tummy-vs-baby-tracker', name: 'Tummy vs Baby Tracker' },
  { slug: 'tummy-vs-sprout-baby', name: 'Tummy vs Sprout Baby' },
];

export default function CompetitorComparisonPage({ data }: { data: CompetitorPageData }) {
  const url = `/compare/${data.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Best Baby Tracker Apps', url: '/compare/best-baby-tracker-apps' },
    { name: `Tummy vs ${data.competitorName}`, url },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: data.articleTitle,
    description: data.articleDescription,
    url,
    datePublished: '2026-11-30T08:00:00+00:00',
    dateModified: '2026-11-30T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'See full comparison.',
    }))
  );
  const appSchema = generateSoftwareAppSchema();

  const siblingComparisons = allComparisons.filter((c) => c.slug !== data.slug);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-4xl mx-auto w-full">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8 flex-wrap">
          <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <Link href="/compare/best-baby-tracker-apps" className="hover:text-tummy-purple transition-colors">Compare Apps</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">Tummy vs {data.competitorName}</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            {data.badge}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            {data.h1}
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            {data.subtitle}
          </p>
        </header>

        {/* Quick Verdict Card */}
        <section className="mb-12 rounded-3xl bg-tummy-purple-subtle border border-tummy-purple/20 p-6 sm:p-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-tummy-purple">
            <ShieldCheck className="w-4 h-4" />
            Quick Verdict
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-tummy-dark">{data.verdictTitle}</h2>
          <p className="text-sm sm:text-base text-tummy-muted leading-relaxed">{data.verdictSummary}</p>
        </section>

        {/* Side-by-Side Comparison Matrix */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Tummy vs {data.competitorName}: Side-by-Side Comparison
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
                  <th className="py-4 px-5 font-bold">Feature</th>
                  <th className="py-4 px-5 font-extrabold bg-tummy-purple-light/70 text-tummy-purple">Tummy (iOS)</th>
                  <th className="py-4 px-5 font-bold text-tummy-dark">{data.competitorName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border bg-white">
                {data.rows.map((row) => (
                  <tr key={row.feature} className="hover:bg-tummy-surface/60 transition-colors">
                    <td className="py-4 px-5 font-bold text-tummy-dark">{row.feature}</td>
                    <td className={`py-4 px-5 bg-tummy-purple-light/25 font-semibold ${row.tummyHighlight ? 'text-emerald-700' : 'text-tummy-purple'}`}>
                      {row.tummy}
                    </td>
                    <td className="py-4 px-5 text-tummy-muted">{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Fair "Who Should Choose Which" Grid */}
        <section className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-tummy-purple-subtle/60 border border-tummy-purple/25 space-y-4">
            <h2 className="text-xl font-bold text-tummy-dark">Choose Tummy if you want…</h2>
            <ul className="space-y-3">
              {data.chooseTummyReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-sm text-tummy-dark">
                  <CheckCircle2 className="w-4 h-4 text-tummy-purple shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 sm:p-8 rounded-3xl bg-tummy-surface border border-tummy-card-border space-y-4">
            <h2 className="text-xl font-bold text-tummy-dark">Choose {data.competitorName} if you want…</h2>
            <ul className="space-y-3">
              {data.chooseCompetitorReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-sm text-tummy-muted">
                  <CheckCircle2 className="w-4 h-4 text-tummy-muted-light shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tummy Core Differentiators */}
        <section className="mb-14 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-tummy-surface border border-tummy-card-border space-y-2">
            <Lock className="w-5 h-5 text-tummy-purple" />
            <h3 className="font-bold text-tummy-dark">100% Private Apple iCloud Storage</h3>
            <p className="text-xs text-tummy-muted leading-relaxed">
              No account creation, no third-party ad SDKs, and no selling your baby&apos;s health timeline to data brokers.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-tummy-surface border border-tummy-card-border space-y-2">
            <Wifi className="w-5 h-5 text-tummy-purple" />
            <h3 className="font-bold text-tummy-dark">Instant Local Wi-Fi WebRTC Sync</h3>
            <p className="text-xs text-tummy-muted leading-relaxed">
              Sync feeds, diapers, and sleep with your partner in real time over local Wi-Fi — even with spotty internet.
            </p>
          </div>
        </section>

        {/* Other Comparisons */}
        <section className="mb-14 space-y-4">
          <h2 className="text-xl font-bold text-tummy-dark">More Baby Tracker Comparisons</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {siblingComparisons.map((item) => (
              <Link
                key={item.slug}
                href={`/compare/${item.slug}`}
                className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group"
              >
                <div className="text-xs font-bold text-tummy-purple uppercase">1-on-1 Review</div>
                <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">{item.name} →</div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">
            Tummy vs {data.competitorName} FAQs
          </h2>
          <FAQAccordion items={data.faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-tummy-purple to-tummy-purple-hover text-white p-8 sm:p-12 text-center space-y-6 shadow-tummy-button">
          <h2 className="text-3xl font-extrabold text-white">
            Try the calmer, private {data.competitorName} alternative
          </h2>
          <p className="text-white/85 max-w-xl mx-auto text-sm sm:text-base">
            Download Tummy free on iPhone — log feeds, nursing timers, formula, sleep, diapers, and growth with zero ads.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-tummy-purple font-bold text-base shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all"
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
