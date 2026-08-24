'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/config';
import { Apple, ArrowDown, Droplet, Heart, ShieldCheck } from 'lucide-react';
import { useUnit } from '@/lib/UnitContext';

export default function Hero() {
  const { unit, formatVolume } = useUnit();

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Subtle Organic Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-tummy-purple-light via-tummy-purple-subtle to-tummy-pink-light/50 rounded-full blur-3xl opacity-70 -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-gradient-to-br from-tummy-orange-light/60 to-tummy-purple-light/40 rounded-full blur-3xl opacity-60 -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
          className="lg:col-span-6 space-y-8 text-center lg:text-left z-10"
        >
          {/* Indie Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light/80 border border-tummy-purple/20 text-tummy-purple text-xs font-semibold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-tummy-purple animate-pulse" />
            Designed for iOS • Private & Simple
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-tummy-dark leading-[1.12]">
            Baby days are busy.{' '}
            <span className="text-tummy-purple underline decoration-tummy-purple/30 underline-offset-8">
              Tracking them shouldn&apos;t be.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-lg sm:text-xl text-tummy-muted font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
            Tummy keeps feeds, growth and everyday baby moments together — so you can spend less time remembering and more time being there.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-tummy-purple text-white text-base font-semibold shadow-tummy-button hover:bg-tummy-purple-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-tummy-purple/50"
            >
              <Apple className="w-5 h-5 fill-current" />
              Download for iPhone
            </a>

            <a
              href="#features"
              className="inline-flex items-center gap-2 text-tummy-muted hover:text-tummy-dark text-sm font-medium px-4 py-3 rounded-full hover:bg-tummy-purple-light/50 transition-all group"
            >
              Explore Tummy
              <ArrowDown className="w-4 h-4 text-tummy-purple group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Micro Trust Details */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-tummy-muted-light font-medium pt-2">
            <span className="flex items-center gap-1.5 text-tummy-dark font-semibold">
              <ShieldCheck className="w-4 h-4 text-tummy-purple" />
              Private iCloud &amp; Local Wi-Fi Sync
            </span>
            <span>•</span>
            <span className="text-tummy-purple font-semibold">Instant WebRTC P2P</span>
            <span>•</span>
            <span>Zero Ads</span>
          </div>
        </motion.div>

        {/* Right Column: Oversized Floating iPhone Frame */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          {/* Subtle Radial Halo behind iPhone */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[640px] bg-tummy-purple/15 rounded-full blur-2xl -z-10" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:-mr-12 xl:-mr-16"
          >
            {/* iPhone Frame Shell */}
            <div className="relative w-[280px] sm:w-[320px] md:w-[340px] rounded-[50px] p-3 bg-gradient-to-b from-[#33323B] via-[#1D1C24] to-[#121118] shadow-tummy-phone border border-white/20 animate-float-slow">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-30 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-slate-900 mr-4" />
                <div className="w-2.5 h-2.5 rounded-full bg-blue-950/80" />
              </div>

              {/* Screen Content Container */}
              <div className="relative rounded-[40px] overflow-hidden bg-white aspect-[9/19.5]">
                <Image
                  src="/screenshots/home.png"
                  alt="Tummy App Home Screen"
                  width={473}
                  height={1024}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>

            {/* Decorative Floating Pill Badges from Tummy UI */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -left-6 sm:-left-12 top-1/4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-tummy-card border border-tummy-purple-light flex items-center gap-2.5 text-xs font-semibold text-tummy-dark animate-pulse-subtle"
            >
              <div className="w-7 h-7 rounded-full bg-tummy-purple-light flex items-center justify-center text-tummy-purple">
                <Droplet className="w-3.5 h-3.5 fill-tummy-purple" />
              </div>
              <div>
                <span className="block text-[10px] uppercase text-tummy-muted font-bold tracking-wider">Express</span>
                <span className="text-tummy-purple font-bold">
                  {unit === 'oz' ? '3.1 oz' : '92 ml'}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -right-4 sm:-right-8 bottom-1/3 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-tummy-card border border-tummy-pink-light/80 flex items-center gap-2.5 text-xs font-semibold text-tummy-dark"
            >
              <div className="w-7 h-7 rounded-full bg-tummy-pink-light flex items-center justify-center text-tummy-pink">
                <Heart className="w-3.5 h-3.5 fill-tummy-pink" />
              </div>
              <div>
                <span className="block text-[10px] uppercase text-tummy-muted font-bold tracking-wider">Last Feed</span>
                <span>25m Right Side</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="absolute left-6 -bottom-6 bg-tummy-purple text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg tracking-wide flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Tubu • 3 Weeks
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
