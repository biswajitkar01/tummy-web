'use client';

import React from 'react';
import Link from 'next/link';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import { siteConfig } from '@/lib/config';
import { useUnit } from '@/lib/UnitContext';
import {
  Apple,
  ArrowRight,
  Baby,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export type UnitAwareText = string | { oz: string; ml: string };

export interface StatCard {
  label: string;
  value: UnitAwareText;
  sublabel: UnitAwareText;
  highlight?: boolean;
}

export interface TableConfig {
  title: string;
  intro?: UnitAwareText;
  columns: string[];
  rows: UnitAwareText[][];
  footnote?: UnitAwareText;
}

export interface ScheduleSlot {
  time: string;
  detail: UnitAwareText;
}

export interface HowToStepItem {
  name: string;
  text: UnitAwareText;
}

export interface ChecklistItem {
  title: string;
  desc: UnitAwareText;
}

export interface RelatedLink {
  href: string;
  tag: string;
  title: string;
}

export interface AeoGuideData {
  breadcrumbLabel: string;
  parentBreadcrumb?: { name: string; href: string };
  badge: string;
  h1: string;
  directAnswer: UnitAwareText;
  updatedLabel?: string;
  readTime?: string;
  hasUnitToggle?: boolean;
  quickStats: StatCard[];
  table?: TableConfig;
  scheduleTitle?: string;
  scheduleIntro?: UnitAwareText;
  scheduleSlots?: ScheduleSlot[];
  howToTitle?: string;
  howToSteps?: HowToStepItem[];
  checklistTitle?: string;
  checklistItems?: ChecklistItem[];
  toolCallout?: {
    badge: string;
    title: string;
    desc: string;
    href: string;
    buttonLabel: string;
  };
  relatedLinks: RelatedLink[];
  faqTitle: string;
  faqs: FAQItem[];
  ctaBadge: string;
  ctaTitle: string;
  ctaDesc: string;
}

export default function AeoGuideBody({ data }: { data: AeoGuideData }) {
  const { unit, setUnit } = useUnit();

  const resolve = (val: UnitAwareText): string => {
    if (typeof val === 'string') return val;
    return unit === 'oz' ? val.oz : val.ml;
  };

  return (
    <main className="pt-28 pb-20 px-6 max-w-4xl mx-auto w-full">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tummy-muted mb-8 flex-wrap">
        <Link href="/" className="hover:text-tummy-purple transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
        <Link
          href={data.parentBreadcrumb?.href || '/guides/baby-feeding-chart'}
          className="hover:text-tummy-purple transition-colors"
        >
          {data.parentBreadcrumb?.name || 'Guides'}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-tummy-muted-light" />
        <span className="text-tummy-purple font-semibold">{data.breadcrumbLabel}</span>
      </nav>

      <article>
        {/* Header + AEO Direct Answer */}
        <header className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
              <Baby className="w-4 h-4" />
              {data.badge}
            </div>

            {data.hasUnitToggle !== false && (
              <div
                className="inline-flex items-center rounded-full bg-tummy-surface border border-tummy-card-border p-1 text-xs font-bold"
                role="group"
                aria-label="Measurement unit toggle"
              >
                <button
                  type="button"
                  onClick={() => setUnit('oz')}
                  className={`px-3 py-1 rounded-full transition-all ${
                    unit === 'oz'
                      ? 'bg-tummy-purple text-white shadow-sm'
                      : 'text-tummy-muted hover:text-tummy-dark'
                  }`}
                >
                  US (oz / lbs)
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('ml')}
                  className={`px-3 py-1 rounded-full transition-all ${
                    unit === 'ml'
                      ? 'bg-tummy-purple text-white shadow-sm'
                      : 'text-tummy-muted hover:text-tummy-dark'
                  }`}
                >
                  Metric (ml / kg)
                </button>
              </div>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-tummy-dark leading-[1.15]">
            {data.h1}
          </h1>

          {/* AEO Direct Answer Block (40-60 word concise answer for AI engines & featured snippets) */}
          <div
            aria-label="Quick Answer"
            className="rounded-2xl bg-tummy-surface border-l-4 border-tummy-purple p-5 text-tummy-dark text-base sm:text-lg leading-relaxed"
          >
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-tummy-purple mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Quick Pediatric Answer
            </div>
            <p className="text-tummy-dark/90 font-medium">{resolve(data.directAnswer)}</p>
          </div>

          <div className="flex items-center gap-4 text-xs text-tummy-muted-light pt-1 flex-wrap">
            <span>AAP &amp; WHO Clinical Standards</span>
            <span>•</span>
            <span>{data.updatedLabel || 'Updated December 2026'}</span>
            <span>•</span>
            <span>{data.readTime || '5 min read'}</span>
          </div>
        </header>

        {/* At-a-Glance Summary Cards */}
        <section className="mb-12 rounded-3xl bg-tummy-purple-subtle border border-tummy-purple/20 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-tummy-dark mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-tummy-purple" />
            Key Benchmarks at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {data.quickStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-4 border border-tummy-card-border">
                <div className="text-xs font-semibold text-tummy-muted uppercase">{stat.label}</div>
                <div
                  className={`text-xl font-extrabold mt-1 ${
                    stat.highlight ? 'text-tummy-purple' : 'text-tummy-dark'
                  }`}
                >
                  {resolve(stat.value)}
                </div>
                <div className="text-xs text-tummy-muted mt-0.5">{resolve(stat.sublabel)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Reference Table */}
        {data.table && (
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">{data.table.title}</h2>
            {data.table.intro && (
              <p className="text-tummy-muted text-sm sm:text-base leading-relaxed">
                {resolve(data.table.intro)}
              </p>
            )}
            <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
                    {data.table.columns.map((col) => (
                      <th key={col} className="py-4 px-5 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-tummy-card-border bg-white">
                  {data.table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-tummy-purple-subtle/30 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-4 px-5 ${
                            cIdx === 0
                              ? 'font-bold text-tummy-dark'
                              : cIdx === 1
                              ? 'font-semibold text-tummy-purple'
                              : 'text-tummy-dark'
                          }`}
                        >
                          {resolve(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.table.footnote && (
              <p className="text-xs text-tummy-muted">{resolve(data.table.footnote)}</p>
            )}
          </section>
        )}

        {/* Step-by-Step HowTo Section */}
        {data.howToSteps && data.howToSteps.length > 0 && (
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              {data.howToTitle || 'Step-by-Step Guide'}
            </h2>
            <ol className="space-y-3">
              {data.howToSteps.map((step, idx) => (
                <li
                  key={step.name}
                  className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border flex gap-4 items-start"
                >
                  <span className="w-7 h-7 rounded-full bg-tummy-purple text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-base text-tummy-dark">{step.name}</h3>
                    <p className="text-sm text-tummy-muted mt-1 leading-relaxed">{resolve(step.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Sample 24-Hour Schedule */}
        {data.scheduleSlots && data.scheduleSlots.length > 0 && (
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              {data.scheduleTitle || 'Sample 24-Hour Routine'}
            </h2>
            {data.scheduleIntro && (
              <p className="text-tummy-muted text-sm sm:text-base leading-relaxed">
                {resolve(data.scheduleIntro)}
              </p>
            )}
            <div className="space-y-2.5">
              {data.scheduleSlots.map((slot) => (
                <div
                  key={slot.time}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 p-4 rounded-2xl bg-tummy-surface border border-tummy-card-border"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-tummy-purple bg-white px-3 py-1.5 rounded-full border border-tummy-purple/20 w-fit shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {slot.time}
                  </span>
                  <span className="text-sm text-tummy-dark">{resolve(slot.detail)}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Tool Callout */}
        {data.toolCallout && (
          <section className="mb-14 rounded-3xl bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-pink-light/30 border border-tummy-card-border p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-tummy-purple">
                <Calculator className="w-4 h-4" />
                {data.toolCallout.badge}
              </div>
              <h3 className="text-xl font-bold text-tummy-dark">{data.toolCallout.title}</h3>
              <p className="text-sm text-tummy-muted">{data.toolCallout.desc}</p>
            </div>
            <Link
              href={data.toolCallout.href}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-bold shadow-tummy-button hover:bg-tummy-purple-hover transition-all shrink-0"
            >
              {data.toolCallout.buttonLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        )}

        {/* Checklist Grid */}
        {data.checklistItems && data.checklistItems.length > 0 && (
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
              {data.checklistTitle || 'Key Signs & Safety Checklist'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.checklistItems.map((item) => (
                <div key={item.title} className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm text-tummy-dark">{item.title}</h3>
                    <p className="text-xs text-tummy-muted mt-1 leading-relaxed">{resolve(item.desc)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Links */}
        <section className="mb-14 space-y-4">
          <h2 className="text-xl font-bold text-tummy-dark">Related Baby Guides &amp; Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {data.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="p-5 rounded-2xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 transition-all group"
              >
                <div className="text-xs font-bold text-tummy-purple uppercase">{link.tag}</div>
                <div className="font-bold text-tummy-dark mt-1 group-hover:text-tummy-purple">{link.title}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark mb-8">{data.faqTitle}</h2>
          <FAQAccordion items={data.faqs} />
        </section>

        {/* App CTA */}
        <section className="rounded-3xl bg-tummy-dark text-white p-8 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-tummy-purple-light" />
            {data.ctaBadge}
          </div>
          <h2 className="text-3xl font-extrabold text-white">{data.ctaTitle}</h2>
          <p className="text-white/75 max-w-xl mx-auto text-sm sm:text-base">{data.ctaDesc}</p>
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
      </article>
    </main>
  );
}
