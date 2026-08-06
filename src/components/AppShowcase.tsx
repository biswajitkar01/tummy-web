'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const screenshots = [
  {
    id: 'home',
    title: 'Home Summary',
    subtitle: 'Daily intake ring & quick feed logs',
    src: '/screenshots/home.png',
    offset: 'lg:translate-y-0',
  },
  {
    id: 'sessions',
    title: 'Feeding Sessions',
    subtitle: 'Clear chronological history & filters',
    src: '/screenshots/sessions.png',
    offset: 'lg:-translate-y-6',
  },
  {
    id: 'logging',
    title: 'Smart Feed Logging',
    subtitle: 'Milk bank, bottle volume & spill tracking',
    src: '/screenshots/logging.png',
    offset: 'lg:translate-y-4',
  },
  {
    id: 'more',
    title: 'Reminders & Settings',
    subtitle: 'Custom check-ins, quiet hours & alerts',
    src: '/screenshots/more.png',
    offset: 'lg:-translate-y-2',
  },
];

export default function AppShowcase() {
  return (
    <section className="py-24 md:py-36 bg-gradient-to-b from-white via-tummy-purple-subtle/50 to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-16 text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-tummy-purple px-3.5 py-1.5 rounded-full bg-tummy-purple-light">
          Editorial Showcase
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-tummy-dark">
          Crafted for clarity.
        </h2>
        <p className="text-tummy-muted text-base sm:text-lg max-w-xl mx-auto">
          Every screen in Tummy is tuned to reduce cognitive load when you need it most.
        </p>
      </div>

      {/* Horizontal Scroll on Mobile / Staggered Overlapping Grid on Desktop */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex lg:grid lg:grid-cols-4 gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-12 pt-8 px-2">
          {screenshots.map((screen, idx) => (
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`flex-none w-[260px] sm:w-[280px] lg:w-auto snap-center ${screen.offset} group`}
            >
              <div className="relative rounded-[32px] p-2 bg-gradient-to-b from-white via-tummy-purple-light/30 to-tummy-purple-light/70 shadow-tummy-card border border-tummy-card-border group-hover:shadow-tummy-hover group-hover:-translate-y-2 transition-all duration-300">
                <div className="relative rounded-[26px] overflow-hidden aspect-[9/19.5] bg-white">
                  <Image
                    src={screen.src}
                    alt={screen.title}
                    width={472}
                    height={1024}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 text-center space-y-1">
                <h4 className="font-semibold text-sm text-tummy-dark">{screen.title}</h4>
                <p className="text-xs text-tummy-muted">{screen.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
