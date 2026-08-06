'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/config';
import { Apple, ArrowUpRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="download" className="py-20 md:py-28 px-6 relative">
      <div className="max-w-5xl mx-auto rounded-4xl bg-gradient-to-br from-tummy-purple-light via-[#EDE8FF] to-tummy-purple-light/80 p-10 sm:p-16 text-center relative overflow-hidden shadow-tummy-card border border-tummy-purple/15">
        {/* Subtle Decorative Blobs */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/40 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-tummy-purple/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
          {/* App Icon */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 rounded-2xl overflow-hidden shadow-md mx-auto"
          >
            <Image
              src="/app-icon.png"
              alt="Tummy App Icon"
              width={64}
              height={64}
              className="object-cover"
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-tummy-dark tracking-tight leading-tight"
          >
            Less remembering.<br />
            <span className="text-tummy-purple">More parenting.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-tummy-muted text-base sm:text-lg"
          >
            Available for iPhone. Private, ad-free, and designed for peace of mind.
          </motion.p>

          {/* Download Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-tummy-purple text-white text-base font-bold shadow-tummy-button hover:bg-tummy-purple-hover hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Apple className="w-5 h-5 fill-current" />
              Download Tummy
              <ArrowUpRight className="w-4 h-4 opacity-80" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
