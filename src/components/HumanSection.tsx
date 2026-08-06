'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function HumanSection() {
  return (
    <section className="py-32 md:py-44 relative bg-white overflow-hidden text-center">
      {/* Decorative Background Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-r from-tummy-pink-light/40 via-tummy-purple-light/50 to-tummy-orange-light/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-6 space-y-8">
        {/* Subtle Line Artwork Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-tummy-purple-light text-tummy-purple mb-2 shadow-sm"
        >
          <svg
            className="w-7 h-7 stroke-current fill-none"
            viewBox="0 0 24 24"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>

        {/* Emotional Quote Typography */}
        <motion.blockquote
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-tummy-dark tracking-tight leading-[1.25] font-sans"
        >
          Made for 3 AM feeds,<br />
          half-open eyes,<br />
          <span className="text-tummy-purple">and very full hearts.</span>
        </motion.blockquote>

        {/* Minimal Subtle Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-tummy-muted text-sm sm:text-base max-w-md mx-auto pt-2"
        >
          Built by parents who know that simplicity is the greatest gift in early parenthood.
        </motion.p>
      </div>
    </section>
  );
}
