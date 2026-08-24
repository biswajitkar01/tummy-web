'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/config';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Calculator,
  BookOpen,
  Scale,
  Sparkles,
} from 'lucide-react';

import { useUnit } from '@/lib/UnitContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { unit, setUnit } = useUnit();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-tummy-card-border py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-tummy-purple/40 rounded-xl p-1"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/app-icon.png"
              alt="Tummy Logo"
              width={36}
              height={36}
              className="object-cover"
              priority
            />
          </div>
          <span className="font-semibold text-xl tracking-tight text-tummy-dark font-sans">
            Tummy
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-tummy-muted">
          <Link
            href="/#features"
            className="hover:text-tummy-dark transition-colors focus:outline-none focus:text-tummy-dark"
          >
            Features
          </Link>

          {/* Tools & Guides Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              className="flex items-center gap-1.5 hover:text-tummy-dark transition-colors focus:outline-none"
              aria-expanded={dropdownOpen}
            >
              <span>Guides &amp; Tools</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-tummy-purple' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                onMouseLeave={() => setDropdownOpen(false)}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 bg-white rounded-3xl shadow-xl border border-tummy-card-border p-3 space-y-1 animate-in fade-in zoom-in-95 duration-150 z-50"
              >
                <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-tummy-muted">
                  Interactive Tools
                </div>
                <Link
                  href="/tools/baby-milk-calculator"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-tummy-purple-light/50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-xl bg-tummy-purple-light text-tummy-purple flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-tummy-dark group-hover:text-tummy-purple">
                      Milk Intake Calculator
                    </span>
                    <span className="text-[11px] text-tummy-muted">
                      Calculate daily volumes by weight
                    </span>
                  </div>
                </Link>

                <div className="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-tummy-muted border-t border-tummy-card-border">
                  Baby Care Guides
                </div>
                <Link
                  href="/guides/baby-feeding-chart"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-tummy-purple-light/50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-xl bg-tummy-pink-light text-tummy-pink flex items-center justify-center group-hover:scale-105 transition-transform">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-tummy-dark group-hover:text-tummy-purple">
                      Baby Feeding Chart (0–12 Mo)
                    </span>
                    <span className="text-[11px] text-tummy-muted">
                      AAP schedules &amp; volumes
                    </span>
                  </div>
                </Link>
                <Link
                  href="/guides/breastfeeding-pumping-guide"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-tummy-purple-light/50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-tummy-dark group-hover:text-tummy-purple">
                      Breastfeeding &amp; Pumping
                    </span>
                    <span className="text-[11px] text-tummy-muted">
                      CDC milk storage &amp; supply guide
                    </span>
                  </div>
                </Link>
                <Link
                  href="/guides/newborn-wake-windows-sleep"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-tummy-purple-light/50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-tummy-dark group-hover:text-tummy-purple">
                      Wake Windows &amp; Sleep
                    </span>
                    <span className="text-[11px] text-tummy-muted">
                      Age-by-age awake schedules
                    </span>
                  </div>
                </Link>
                <Link
                  href="/compare/best-baby-tracker-apps"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-tummy-purple-light/50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Scale className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-tummy-dark group-hover:text-tummy-purple">
                      Best Baby Tracker Apps 2026
                    </span>
                    <span className="text-[11px] text-tummy-muted">
                      App comparison &amp; reviews
                    </span>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/privacy"
            className="hover:text-tummy-dark transition-colors focus:outline-none focus:text-tummy-dark"
          >
            Privacy
          </Link>
          <Link
            href="/support"
            className="hover:text-tummy-dark transition-colors focus:outline-none focus:text-tummy-dark"
          >
            Support
          </Link>
        </nav>

        {/* Right Section: Unit Toggle + Download CTA */}
        <div className="hidden md:flex items-center gap-3.5">
          {/* Global oz / ml Unit Toggle */}
          <div className="inline-flex items-center p-1 bg-tummy-purple-light/80 rounded-full border border-tummy-purple/20 text-xs font-bold">
            <button
              onClick={() => setUnit('oz')}
              className={`px-3 py-1 rounded-full transition-all ${
                unit === 'oz'
                  ? 'bg-tummy-purple text-white shadow-sm'
                  : 'text-tummy-muted hover:text-tummy-dark'
              }`}
              title="Display volumes in Ounces (oz)"
            >
              oz
            </button>
            <button
              onClick={() => setUnit('ml')}
              className={`px-3 py-1 rounded-full transition-all ${
                unit === 'ml'
                  ? 'bg-tummy-purple text-white shadow-sm'
                  : 'text-tummy-muted hover:text-tummy-dark'
              }`}
              title="Display volumes in Milliliters (ml)"
            >
              ml
            </button>
          </div>

          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-tummy-purple text-white text-sm font-medium shadow-tummy-button hover:bg-tummy-purple-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-tummy-purple/50 focus:ring-offset-2"
          >
            Download
            <ArrowUpRight className="w-4 h-4 opacity-80" />
          </a>
        </div>

        {/* Mobile Header Actions */}
        <div className="md:hidden flex items-center gap-2">
          {/* Mobile Unit Toggle */}
          <div className="inline-flex items-center p-0.5 bg-tummy-purple-light/80 rounded-full border border-tummy-purple/20 text-[11px] font-bold">
            <button
              onClick={() => setUnit('oz')}
              className={`px-2.5 py-0.5 rounded-full transition-all ${
                unit === 'oz'
                  ? 'bg-tummy-purple text-white shadow-sm'
                  : 'text-tummy-muted'
              }`}
            >
              oz
            </button>
            <button
              onClick={() => setUnit('ml')}
              className={`px-2.5 py-0.5 rounded-full transition-all ${
                unit === 'ml'
                  ? 'bg-tummy-purple text-white shadow-sm'
                  : 'text-tummy-muted'
              }`}
            >
              ml
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full hover:bg-tummy-purple-light text-tummy-dark transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-tummy-card-border px-6 pt-4 pb-6 mt-2 space-y-4 shadow-lg animate-in slide-in-from-top duration-200 max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col space-y-2.5 font-medium text-tummy-dark text-sm">
            <Link
              href="/#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-tummy-purple transition-colors"
            >
              Features
            </Link>
            <div className="py-2 border-y border-tummy-card-border my-2 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-tummy-muted block">
                Guides &amp; Free Tools
              </span>
              <Link
                href="/tools/baby-milk-calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1 text-tummy-dark hover:text-tummy-purple"
              >
                <Calculator className="w-4 h-4 text-tummy-purple" />
                Milk Intake Calculator
              </Link>
              <Link
                href="/guides/baby-feeding-chart"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1 text-tummy-dark hover:text-tummy-purple"
              >
                <BookOpen className="w-4 h-4 text-tummy-pink" />
                Baby Feeding Chart (0–12 Mo)
              </Link>
              <Link
                href="/guides/breastfeeding-pumping-guide"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1 text-tummy-dark hover:text-tummy-purple"
              >
                <Sparkles className="w-4 h-4 text-purple-600" />
                Breastfeeding &amp; Pumping Guide
              </Link>
              <Link
                href="/guides/newborn-wake-windows-sleep"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1 text-tummy-dark hover:text-tummy-purple"
              >
                <BookOpen className="w-4 h-4 text-indigo-600" />
                Wake Windows &amp; Sleep Guide
              </Link>
              <Link
                href="/guides/baby-growth-percentiles"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1 text-tummy-dark hover:text-tummy-purple"
              >
                <BookOpen className="w-4 h-4 text-emerald-600" />
                Growth Percentiles &amp; WHO Charts
              </Link>
              <Link
                href="/guides/baby-diaper-tracker"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1 text-tummy-dark hover:text-tummy-purple"
              >
                <BookOpen className="w-4 h-4 text-cyan-600" />
                Diaper &amp; Hydration Guide
              </Link>
              <Link
                href="/compare/best-baby-tracker-apps"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1 text-tummy-dark hover:text-tummy-purple"
              >
                <Scale className="w-4 h-4 text-amber-600" />
                Best Baby Tracker Apps (2026)
              </Link>
            </div>
            <Link
              href="/privacy"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-tummy-purple transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/support"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-tummy-purple transition-colors"
            >
              Support Center
            </Link>
          </nav>
          <div className="pt-2">
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-tummy-purple text-white text-sm font-medium shadow-tummy-button active:scale-[0.98] transition-all"
            >
              Download for iPhone
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
