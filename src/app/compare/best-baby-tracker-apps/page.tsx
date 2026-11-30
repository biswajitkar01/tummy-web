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
  generateSoftwareAppSchema,
} from '@/lib/schema';
import {
  Apple,
  Check,
  CheckCircle2,
  ChevronRight,
  Heart,
  Lock,
  Minus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Best Baby Tracker Apps (2026 Comparison): Tummy vs Huckleberry vs Nara Baby vs Sprout',
  description:
    'Comprehensive comparison of the best iOS baby tracking apps in 2026. Compare Tummy, Huckleberry, Baby Tracker, Sprout, and Nara Baby on privacy, iCloud sync, ads, features, and ease of use.',
  keywords: [
    'best baby tracker app 2026',
    'huckleberry app alternative',
    'best baby tracking app iphone',
    'nara baby app vs huckleberry',
    'private baby tracker no ads',
    'baby tracker app with icloud sync',
    'baby feeding and sleep tracker comparison',
  ],
  alternates: {
    canonical: `${siteConfig.url}/compare/best-baby-tracker-apps`,
  },
  openGraph: {
    title: 'Best Baby Tracker Apps (2026 Comparison) — Tummy',
    description: 'In-depth comparison matrix of top baby tracking apps for iPhone.',
    url: `${siteConfig.url}/compare/best-baby-tracker-apps`,
    type: 'article',
  },
};

const faqs: FAQItem[] = [
  {
    question: 'Why should I choose a baby tracker with native iCloud Sync?',
    answer:
      'Native Apple iCloud (CloudKit) sync means your baby’s private health logs, photos, and routines stay encrypted within your personal Apple account. Unlike apps that store data on custom third-party servers or sell analytics to data brokers, iCloud sync provides complete end-to-end privacy with zero account passwords to create.',
  },
  {
    question: 'How is Tummy different from Huckleberry or Sprout Baby?',
    answer:
      'Huckleberry and Sprout are complex, feature-heavy apps often bogged down by aggressive subscription paywalls, third-party trackers, and complicated multi-layered menus. Tummy is designed with an indie, minimalist approach: clean single-tap logging for feeds (left/right nursing, milk bank, formula), sleep wake windows, growth curves, and seamless caregiver sharing with zero advertising.',
  },
  {
    question: 'Can my partner and babysitter log feeds simultaneously?',
    answer:
      'Yes. Tummy includes native caregiver sharing. You can invite your partner, nanny, or grandparents with a simple link via iMessage or WhatsApp, and all logged feeds, diapers, and sleeps update across all devices in real-time.',
  },
  {
    question: 'Is Tummy free to use on iPhone?',
    answer:
      'Yes, Tummy is free to download on the iOS App Store with full core feeding, growth, and caregiver sharing features available without intrusive ads.',
  },
];

export default function BestBabyTrackerAppsPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Compare', url: '/compare/best-baby-tracker-apps' },
    { name: 'Best Baby Tracker Apps 2026', url: '/compare/best-baby-tracker-apps' },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const articleSchema = generateArticleSchema({
    title: 'Best Baby Tracker Apps (2026 Comparison): Tummy vs Huckleberry vs Nara vs Sprout',
    description:
      'In-depth review and comparison matrix of the best iOS baby tracking applications.',
    url: '/compare/best-baby-tracker-apps',
  });
  const faqSchema = generateFAQSchema(
    faqs.map((f) => ({
      question: f.question,
      answer: typeof f.answer === 'string' ? f.answer : 'Read full app breakdown.',
    }))
  );
  const appSchema = generateSoftwareAppSchema();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-5xl mx-auto w-full">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8">
          <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-muted-light">Compare</span>
          <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
          <span className="text-tummy-purple font-semibold">Best Apps 2026</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            2026 App Comparison
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            Best Baby Tracker Apps for iPhone (2026 Comparison)
          </h1>
          <p className="text-tummy-muted text-base sm:text-lg leading-relaxed">
            We evaluated the leading iOS baby tracking apps on privacy, multi-caregiver sync, ad invasiveness, breastfeeding mechanics, and sleep-deprived usability.
          </p>
        </header>

        {/* Comparison Matrix Table */}
        <section className="mb-16 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Feature &amp; Privacy Comparison Matrix
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
                <tr>
                  <th className="p-4 sm:p-5">Feature</th>
                  <th className="p-4 sm:p-5 bg-tummy-purple-light/70 text-tummy-purple font-extrabold">Tummy</th>
                  <th className="p-4 sm:p-5">Huckleberry</th>
                  <th className="p-4 sm:p-5">Baby Tracker</th>
                  <th className="p-4 sm:p-5">Nara Baby</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Privacy &amp; Data Security</td>
                  <td className="p-4 sm:p-5 bg-tummy-purple-light/40 font-bold text-tummy-purple">
                    Private Apple iCloud (Zero 3rd party brokers)
                  </td>
                  <td className="p-4 sm:p-5">Custom Cloud / Analytics Trackers</td>
                  <td className="p-4 sm:p-5">iCloud / Local</td>
                  <td className="p-4 sm:p-5">Custom Cloud Servers</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Third-Party Ads</td>
                  <td className="p-4 sm:p-5 bg-tummy-purple-light/40 font-bold text-emerald-600">Zero Ads (100% Clean)</td>
                  <td className="p-4 sm:p-5 text-amber-600">Aggressive Upsells</td>
                  <td className="p-4 sm:p-5 text-rose-600">Banner Ads (Free tier)</td>
                  <td className="p-4 sm:p-5 text-emerald-600">No Ads</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Breastfeeding Left/Right Timers</td>
                  <td className="p-4 sm:p-5 bg-tummy-purple-light/40 font-bold text-emerald-600">One-Tap Single Screen</td>
                  <td className="p-4 sm:p-5">Supported</td>
                  <td className="p-4 sm:p-5">Supported</td>
                  <td className="p-4 sm:p-5">Supported</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Expressed Milk Bank Inventory</td>
                  <td className="p-4 sm:p-5 bg-tummy-purple-light/40 font-bold text-emerald-600">Built-in with Spill Waste Log</td>
                  <td className="p-4 sm:p-5 text-tummy-muted">Basic Bottle Only</td>
                  <td className="p-4 sm:p-5 text-tummy-muted">Manual Note</td>
                  <td className="p-4 sm:p-5 text-tummy-muted">Basic Bottle Only</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">WHO Growth Percentiles</td>
                  <td className="p-4 sm:p-5 bg-tummy-purple-light/40 font-bold text-emerald-600">Included &amp; Visual</td>
                  <td className="p-4 sm:p-5">Behind Paywall</td>
                  <td className="p-4 sm:p-5">Basic Chart</td>
                  <td className="p-4 sm:p-5">Included</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Real-Time Caregiver Sync</td>
                  <td className="p-4 sm:p-5 bg-tummy-purple-light/40 font-bold text-emerald-600">Instant iCloud Share Link</td>
                  <td className="p-4 sm:p-5">Account Login Required</td>
                  <td className="p-4 sm:p-5">Manual Sync Setup</td>
                  <td className="p-4 sm:p-5">Account Login Required</td>
                </tr>
                <tr className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">Instant Local Wi-Fi Sync (WebRTC)</td>
                  <td className="p-4 sm:p-5 bg-tummy-purple-light/40 font-bold text-emerald-600">
                    Built-in WebRTC P2P (Zero Latency offline sync)
                  </td>
                  <td className="p-4 sm:p-5 text-rose-600">No (Cloud only)</td>
                  <td className="p-4 sm:p-5 text-rose-600">No (Cloud only)</td>
                  <td className="p-4 sm:p-5 text-rose-600">No (Cloud only)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: Why Tummy Wins for Real Parents */}
        <article className="space-y-12 mb-16 text-tummy-muted leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-tummy-dark">
              Why Indie Simplicity Wins at 3:00 AM
            </h2>
            <p>
              When waking up for a middle-of-the-night feeding, the last thing parents need is navigating nested menus, watching interstitial upgrade prompts, or remembering complex passwords.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="p-6 rounded-3xl bg-tummy-surface border border-tummy-card-border space-y-2">
                <Lock className="w-6 h-6 text-tummy-purple" />
                <h3 className="font-bold text-tummy-dark text-base">Uncompromised Privacy</h3>
                <p className="text-xs text-tummy-muted">
                  Your baby&apos;s data never leaves Apple&apos;s encrypted CloudKit ecosystem. No data harvesting, ever.
                </p>
              </div>
              <div className="p-6 rounded-3xl bg-tummy-surface border border-tummy-card-border space-y-2">
                <Users className="w-6 h-6 text-tummy-purple" />
                <h3 className="font-bold text-tummy-dark text-base">Frictionless Sharing</h3>
                <p className="text-xs text-tummy-muted">
                  Send a one-click invite to your partner or babysitter via iMessage. No accounts or logins required.
                </p>
              </div>
              <div className="p-6 rounded-3xl bg-tummy-surface border border-tummy-card-border space-y-2">
                <Smartphone className="w-6 h-6 text-tummy-purple" />
                <h3 className="font-bold text-tummy-dark text-base">Sleep-Deprived UI</h3>
                <p className="text-xs text-tummy-muted">
                  Oversized tap targets, automatic quiet hours, and high-contrast timers designed for one-handed operation.
                </p>
              </div>
            </div>
          </section>
        </article>

        {/* 1-on-1 Deep-Dive Comparisons */}
        <section className="mb-16 space-y-4">
          <h2 className="text-2xl font-bold text-tummy-dark">
            1-on-1 Baby Tracker Comparisons
          </h2>
          <p className="text-sm text-tummy-muted">
            Deciding between Tummy and a specific app? Read our dedicated side-by-side breakdowns:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/compare/tummy-vs-huckleberry', title: 'Tummy vs Huckleberry', desc: 'Free, private alternative without subscription upsells' },
              { href: '/compare/tummy-vs-nara-baby', title: 'Tummy vs Nara Baby', desc: 'Zero-account iCloud privacy & offline local Wi-Fi sync' },
              { href: '/compare/tummy-vs-baby-tracker', title: 'Tummy vs Baby Tracker', desc: 'Modern, ad-free iOS design vs. legacy banner ads' },
              { href: '/compare/tummy-vs-sprout-baby', title: 'Tummy vs Sprout Baby', desc: 'Calm everyday tracking without subscription bloat' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-bold text-tummy-dark group-hover:text-tummy-purple transition-colors">{item.title}</div>
                  <div className="text-xs text-tummy-muted mt-0.5">{item.desc}</div>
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
              Frequently Asked Questions About Baby App Comparison
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-tummy-purple to-tummy-purple-hover text-white p-8 sm:p-12 text-center space-y-6 shadow-tummy-button">
          <h2 className="text-3xl font-extrabold text-white">
            Experience the simplest baby tracker on iOS
          </h2>
          <p className="text-white/80 max-w-xl mx-auto text-sm sm:text-base">
            Download Tummy free today and start tracking feeds, sleep, and milestones with peace of mind.
          </p>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-tummy-purple font-bold text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Apple className="w-5 h-5 fill-current" />
            Download Tummy on the App Store
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
