'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/config';
import { Apple, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-tummy-card-border bg-tummy-surface py-16 px-6 text-sm text-tummy-muted">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Top 4-Column Internal Linking Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Indie Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl overflow-hidden shadow-sm">
                <Image
                  src="/app-icon.png"
                  alt="Tummy Logo"
                  width={32}
                  height={32}
                  className="object-cover"
                />
              </div>
              <span className="font-bold text-tummy-dark font-sans text-xl">Tummy</span>
            </div>
            <p className="text-xs text-tummy-muted leading-relaxed max-w-sm">
              The beautifully simple baby tracking app for iPhone. Built by parents for parents with zero ads, single-tap timers, and private Apple iCloud family sync.
            </p>
            <div className="pt-2">
              <a
                href={siteConfig.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tummy-dark text-white text-xs font-semibold hover:bg-tummy-purple transition-colors"
              >
                <Apple className="w-4 h-4 fill-current" />
                Get Tummy on App Store
              </a>
            </div>
          </div>

          {/* Column 2: Free Baby Tools */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-tummy-dark block">
              Free Baby Tools
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/tools/baby-milk-calculator"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Milk Intake Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/breastfeeding-pumping-guide"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Milk Storage Safety Checker
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/newborn-wake-windows-sleep"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Wake Window Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/baby-growth-percentiles"
                  className="hover:text-tummy-purple transition-colors"
                >
                  WHO Percentile Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Baby Care Guides */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-tummy-dark block">
              Baby Care Guides
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/guides/baby-feeding-chart"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Feeding Chart (0–12 Mo)
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/breastfeeding-pumping-guide"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Breastfeeding &amp; Pumping
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/newborn-wake-windows-sleep"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Wake Windows &amp; Sleep
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/baby-growth-percentiles"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Growth Curves &amp; Percentiles
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/baby-diaper-tracker"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Diaper &amp; Hydration Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/compare/best-baby-tracker-apps"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Best Baby Apps (2026)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Support */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-tummy-dark block">
              Support &amp; Legal
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/support"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Support &amp; FAQ Center
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/delete-account"
                  className="hover:text-tummy-purple transition-colors"
                >
                  Delete Account &amp; Data
                </Link>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  className="text-tummy-muted hover:text-tummy-purple transition-colors font-mono text-[11px]"
                >
                  LLMs.txt (AI Ingestion)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-tummy-card-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-tummy-muted-light">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-tummy-purple" />
            <span>Encrypted with Apple iCloud • Zero Third-Party Analytics Trackers</span>
          </div>
          <div>
            © {siteConfig.copyrightYear} Tummy Health. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
