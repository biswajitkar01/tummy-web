'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/config';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-tummy-card-border py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-tummy-purple/40 rounded-xl p-1">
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

        {/* Desktop Download CTA */}
        <div className="hidden md:flex items-center gap-4">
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

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full hover:bg-tummy-purple-light text-tummy-dark transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-tummy-card-border px-6 pt-4 pb-6 mt-2 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3 font-medium text-tummy-dark text-base">
            <Link
              href="/#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-tummy-purple transition-colors"
            >
              Features
            </Link>
            <Link
              href="/privacy"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-tummy-purple transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/support"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-tummy-purple transition-colors"
            >
              Support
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
