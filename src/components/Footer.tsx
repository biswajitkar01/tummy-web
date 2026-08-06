'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="border-t border-tummy-card-border bg-white py-10 px-6 text-sm text-tummy-muted">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg overflow-hidden">
            <Image
              src="/app-icon.png"
              alt="Tummy Logo"
              width={24}
              height={24}
              className="object-cover"
            />
          </div>
          <span className="font-semibold text-tummy-dark font-sans text-base">Tummy</span>
          <span className="text-tummy-muted-light">•</span>
          <span className="text-xs text-tummy-muted-light">
            © {siteConfig.copyrightYear} Tummy. All rights reserved.
          </span>
        </div>

        {/* Legal & Support Links */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <Link
            href="/privacy"
            className="hover:text-tummy-dark transition-colors focus:outline-none focus:underline"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-tummy-dark transition-colors focus:outline-none focus:underline"
          >
            Terms
          </Link>
          <Link
            href="/support"
            className="hover:text-tummy-dark transition-colors focus:outline-none focus:underline"
          >
            Support
          </Link>
          <Link
            href="/delete-account"
            className="hover:text-tummy-dark transition-colors focus:outline-none focus:underline"
          >
            Delete Account
          </Link>
        </div>
      </div>
    </footer>
  );
}
