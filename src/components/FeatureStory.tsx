'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Droplet, Plus, Clock, Users, Bell, AlertTriangle, Moon } from 'lucide-react';
import { useUnit } from '@/lib/UnitContext';

export default function FeatureStory() {
  const { unit } = useUnit();

  return (
    <section id="features" className="py-24 md:py-36 relative bg-white overflow-hidden">
      {/* Background Soft Blobs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-tummy-purple-light/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-tummy-orange-light/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-24">
          <span className="text-tummy-purple text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-tummy-purple-light inline-block">
            Designed for real parent life
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-tummy-dark leading-tight">
            Everything baby.<br />
            <span className="text-tummy-purple">One tiny place.</span>
          </h2>
          <p className="text-tummy-muted text-base sm:text-lg">
            No bloated menus or confusing setup. Just clear logs designed for sleep-deprived thumbs.
          </p>
        </div>

        {/* Flowing Section 1: Feed Tracking (Pink Accent) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-28">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-tummy-pink-light flex items-center justify-center text-tummy-pink shadow-sm">
              <Heart className="w-6 h-6 fill-tummy-pink" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-tummy-dark tracking-tight">
              Feed tracking &amp; milk bank
            </h3>
            <p className="text-tummy-muted text-base leading-relaxed">
              Track breastfeeding sessions with left/right side timers, log expressed milk bank availability, or record bottle volume and spills in a single tap.
            </p>

            <ul className="space-y-3 pt-2">
              <li className="flex items-center gap-3 text-sm text-tummy-dark font-medium">
                <span className="w-5 h-5 rounded-full bg-tummy-pink-light text-tummy-pink flex items-center justify-center text-xs font-bold">✓</span>
                Left &amp; Right Breastfeeding Timers (70m Left)
              </li>
              <li className="flex items-center gap-3 text-sm text-tummy-dark font-medium">
                <span className="w-5 h-5 rounded-full bg-tummy-purple-light text-tummy-purple flex items-center justify-center text-xs font-bold">✓</span>
                Expressed Milk Bank ({unit === 'oz' ? '1.3 oz' : '38 ml'} Available)
              </li>
              <li className="flex items-center gap-3 text-sm text-tummy-dark font-medium">
                <span className="w-5 h-5 rounded-full bg-tummy-orange-light text-tummy-orange flex items-center justify-center text-xs font-bold">✓</span>
                Smart Spill &amp; Waste Volume Calculator
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-pink-light/30 p-8 sm:p-10 rounded-3xl border border-tummy-card-border shadow-tummy-card"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Breastfeed Tile */}
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border shadow-sm flex flex-col justify-between hover:scale-[1.02] transition-transform">
                <div className="w-10 h-10 rounded-xl bg-tummy-pink-light flex items-center justify-center text-tummy-pink mb-4">
                  <Heart className="w-5 h-5 fill-tummy-pink" />
                </div>
                <div>
                  <span className="text-xs font-medium text-tummy-muted block">Breastfeeding</span>
                  <span className="text-xl font-bold text-tummy-dark">70m Left</span>
                  <span className="text-[11px] text-tummy-pink font-semibold block mt-1">Session 7 • 9:50 PM</span>
                </div>
              </div>

              {/* Express Tile */}
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border shadow-sm flex flex-col justify-between hover:scale-[1.02] transition-transform">
                <div className="w-10 h-10 rounded-xl bg-tummy-purple-light flex items-center justify-center text-tummy-purple mb-4">
                  <Droplet className="w-5 h-5 fill-tummy-purple" />
                </div>
                <div>
                  <span className="text-xs font-medium text-tummy-muted block">Expressed Milk</span>
                  <span className="text-xl font-bold text-tummy-purple">
                    {unit === 'oz' ? '1.3 oz' : '38 ml'}
                  </span>
                  <span className="text-[11px] text-tummy-purple/80 font-semibold block mt-1">Bank Available</span>
                </div>
              </div>

              {/* Spill Tile */}
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border shadow-sm flex flex-col justify-between hover:scale-[1.02] transition-transform">
                <div className="w-10 h-10 rounded-xl bg-tummy-orange-light flex items-center justify-center text-tummy-orange mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-medium text-tummy-muted block">Spill Log</span>
                  <span className="text-xl font-bold text-tummy-orange">
                    {unit === 'oz' ? '0.3 oz' : '10 ml'}
                  </span>
                  <span className="text-[11px] text-tummy-orange/90 font-semibold block mt-1">Tracked Wasted Milk</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Flowing Section 2: Reminders & Quiet Hours (Reversed Composition) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-28">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 order-2 lg:order-1 bg-gradient-to-tr from-tummy-purple-light/40 via-white to-tummy-purple-subtle p-8 sm:p-10 rounded-3xl border border-tummy-card-border shadow-tummy-card"
          >
            <div className="bg-white p-6 rounded-2xl border border-tummy-card-border space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-tummy-purple">Smart Check-ins</span>
                  <h4 className="text-xl font-bold text-tummy-dark">Remind me to log feed</h4>
                  <p className="text-xs text-tummy-muted">&quot;Did baby just have a feed?&quot; • Every 3 hrs</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-tummy-purple-light flex items-center justify-center text-tummy-purple">
                  <Bell className="w-5 h-5" />
                </div>
              </div>

              <div className="border-t border-tummy-card-border pt-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-tummy-dark font-medium">
                  <Moon className="w-4 h-4 text-tummy-purple" />
                  Quiet Hours (10:00 PM – 7:00 AM)
                </div>
                <span className="px-3 py-1 rounded-full bg-tummy-purple-light text-tummy-purple font-bold">Enabled</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6 order-1 lg:order-2"
          >
            <div className="w-12 h-12 rounded-2xl bg-tummy-purple-light flex items-center justify-center text-tummy-purple shadow-sm">
              <Bell className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-tummy-dark tracking-tight">
              Gentle Reminders &amp; Quiet Hours
            </h3>
            <p className="text-tummy-muted text-base leading-relaxed">
              Set customizable feed check-in alerts that automatically defer during night quiet hours so you rest undisturbed.
            </p>
          </motion.div>
        </div>

        {/* Flowing Section 3: History & Together (2 Asymmetric Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-10 rounded-3xl bg-tummy-surface border border-tummy-card-border space-y-6 hover:shadow-tummy-card transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-tummy-purple-light flex items-center justify-center text-tummy-purple">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-tummy-dark">Sessions History</h3>
            <p className="text-tummy-muted text-base leading-relaxed">
              Filter by All, Breastfeed, Express, or Formula. Review complete session groups with automatic intake totals.
            </p>
          </motion.div>

          {/* Together */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 sm:p-10 rounded-3xl bg-tummy-purple-subtle border border-tummy-purple-light space-y-6 hover:shadow-tummy-card transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-tummy-purple text-white flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-tummy-purple text-xs font-bold border border-tummy-purple/20">
                WebRTC + iCloud
              </span>
            </div>
            <h3 className="text-2xl font-bold text-tummy-dark">Caregivers Together &amp; Local Wi-Fi Sync</h3>
            <p className="text-tummy-muted text-base leading-relaxed">
              When at home on the same Wi-Fi network, Tummy syncs feeds and timers instantly peer-to-peer using <strong>WebRTC</strong> (sub-second zero latency). Away from home? It effortlessly switches to secure Apple CloudKit sync.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
