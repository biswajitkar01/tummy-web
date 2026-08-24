'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Calculator,
  BookOpen,
  ArrowRight,
  Sparkles,
  Heart,
  Droplet,
  Moon,
  LineChart,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '@/lib/config';

export default function GuidesAndToolsSection() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-tummy-purple-light/40 via-tummy-pink-light/20 to-tummy-orange-light/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 space-y-16">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Evidence-Based Parenting Resources
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-tummy-dark leading-tight">
            Free baby tools &amp; <br />
            <span className="text-tummy-purple">pediatric guides.</span>
          </h2>
          <p className="text-tummy-muted text-base sm:text-lg">
            Built according to American Academy of Pediatrics (AAP) and World Health Organization (WHO) clinical standards.
          </p>
        </div>

        {/* Featured Interactive Tool Banner */}
        <div className="bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-pink-light/30 rounded-3xl p-8 sm:p-12 border border-tummy-card-border shadow-tummy-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tummy-purple text-white text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              Interactive Tool
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-tummy-dark">
              Baby Milk Intake Calculator (oz &amp; ml)
            </h3>
            <p className="text-tummy-muted text-sm sm:text-base leading-relaxed">
              Calculate exact 24-hour total volumes and single bottle amounts based on your baby&apos;s current weight, age, and feed method (breastmilk or formula).
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <Link
              href="/tools/baby-milk-calculator"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-bold shadow-tummy-button hover:bg-tummy-purple-hover hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Launch Calculator
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 6 Essential Baby Care Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.guides.map((guide, idx) => (
            <motion.div
              key={guide.href}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Link
                href={guide.href}
                className="h-full flex flex-col justify-between p-7 rounded-3xl bg-tummy-surface border border-tummy-card-border hover:border-tummy-purple/40 hover:shadow-tummy-card hover:-translate-y-1 transition-all group"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-tummy-purple border border-tummy-purple/20">
                    {guide.badge}
                  </span>
                  <h4 className="text-lg font-bold text-tummy-dark group-hover:text-tummy-purple transition-colors leading-snug">
                    {guide.title}
                  </h4>
                  <p className="text-xs text-tummy-muted leading-relaxed">
                    {guide.description}
                  </p>
                </div>
                <div className="pt-6 flex items-center gap-1.5 text-xs font-bold text-tummy-purple group-hover:translate-x-1 transition-transform">
                  Read Full Guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
