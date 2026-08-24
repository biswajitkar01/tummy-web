'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Baby,
  Calculator,
  Droplet,
  Heart,
  Info,
  Sparkles,
  ArrowRight,
  Apple,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '@/lib/config';

export default function MilkCalculator() {
  const [unit, setUnit] = useState<'lbs' | 'kg'>('lbs');
  const [weight, setWeight] = useState<number>(11); // in current unit
  const [feedFrequency, setFeedFrequency] = useState<number>(7); // feeds per day
  const [ageRange, setAgeRange] = useState<string>('1-2m'); // 'newborn', '1-2m', '2-4m', '4-6m', '6m+'
  const [feedType, setFeedType] = useState<'breastmilk' | 'formula' | 'combo'>('combo');

  // Convert weight to lbs for internal AAP calculation (approx 2.5 oz per lb)
  const weightInLbs = useMemo(() => {
    return unit === 'lbs' ? weight : weight * 2.20462;
  }, [unit, weight]);

  // AAP clinical rule of thumb: ~2.5 oz per pound of body weight per 24 hours (capped between 16 and 32 oz for typical infants)
  const calculationResults = useMemo(() => {
    let dailyMinOz = Math.max(14, Math.round(weightInLbs * 2.3 * 10) / 10);
    let dailyMaxOz = Math.min(34, Math.round(weightInLbs * 2.7 * 10) / 10);
    let dailyAvgOz = Math.round(weightInLbs * 2.5 * 10) / 10;

    // Age adjustments
    if (ageRange === 'newborn') {
      dailyAvgOz = Math.min(dailyAvgOz, 22);
      dailyMinOz = Math.min(dailyMinOz, 18);
      dailyMaxOz = Math.min(dailyMaxOz, 24);
    } else if (ageRange === '6m+') {
      dailyAvgOz = Math.min(dailyAvgOz, 32);
    }

    const dailyAvgMl = Math.round(dailyAvgOz * 29.5735);
    const perFeedOz = Math.round((dailyAvgOz / feedFrequency) * 10) / 10;
    const perFeedMl = Math.round(perFeedOz * 29.5735);
    const perFeedMinOz = Math.round((dailyMinOz / feedFrequency) * 10) / 10;
    const perFeedMaxOz = Math.round((dailyMaxOz / feedFrequency) * 10) / 10;

    return {
      dailyAvgOz,
      dailyAvgMl,
      dailyMinOz,
      dailyMaxOz,
      perFeedOz,
      perFeedMl,
      perFeedMinOz,
      perFeedMaxOz,
    };
  }, [weightInLbs, feedFrequency, ageRange]);

  return (
    <div className="w-full bg-white rounded-3xl border border-tummy-card-border shadow-tummy-card p-6 sm:p-10">
      {/* Unit Toggle & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-tummy-card-border">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5" />
            AAP Clinical Formula
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Baby Milk Intake Calculator
          </h2>
          <p className="text-sm text-tummy-muted mt-1">
            Based on American Academy of Pediatrics (AAP) weight-volume benchmarks.
          </p>
        </div>

        {/* Unit Selector */}
        <div className="flex items-center self-start sm:self-auto bg-tummy-purple-light/60 p-1 rounded-2xl border border-tummy-purple/20">
          <button
            onClick={() => {
              if (unit !== 'lbs') {
                setUnit('lbs');
                setWeight(Math.round(weight * 2.20462 * 10) / 10);
              }
            }}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              unit === 'lbs'
                ? 'bg-tummy-purple text-white shadow-sm'
                : 'text-tummy-muted hover:text-tummy-dark'
            }`}
          >
            Pounds (lbs / oz)
          </button>
          <button
            onClick={() => {
              if (unit !== 'kg') {
                setUnit('kg');
                setWeight(Math.round((weight / 2.20462) * 10) / 10);
              }
            }}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              unit === 'kg'
                ? 'bg-tummy-purple text-white shadow-sm'
                : 'text-tummy-muted hover:text-tummy-dark'
            }`}
          >
            Kilograms (kg / ml)
          </button>
        </div>
      </div>

      {/* Input Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-8 items-start">
        {/* Left Inputs Column */}
        <div className="lg:col-span-6 space-y-6">
          {/* Baby Age Range */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-tummy-dark mb-2">
              Baby Age Stage
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {[
                { id: 'newborn', label: '0–4 Wks' },
                { id: '1-2m', label: '1–2 Mo' },
                { id: '2-4m', label: '2–4 Mo' },
                { id: '4-6m', label: '4–6 Mo' },
                { id: '6m+', label: '6–12 Mo' },
              ].map((age) => (
                <button
                  key={age.id}
                  onClick={() => setAgeRange(age.id)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                    ageRange === age.id
                      ? 'bg-tummy-purple text-white border-tummy-purple shadow-sm'
                      : 'bg-white text-tummy-muted border-tummy-card-border hover:border-tummy-purple/40 hover:text-tummy-dark'
                  }`}
                >
                  {age.label}
                </button>
              ))}
            </div>
          </div>

          {/* Baby Weight Slider */}
          <div className="bg-tummy-surface p-5 rounded-2xl border border-tummy-card-border space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-tummy-dark flex items-center gap-1.5">
                <Baby className="w-4 h-4 text-tummy-purple" />
                Baby Weight
              </label>
              <span className="text-lg font-bold text-tummy-purple">
                {weight} {unit}
              </span>
            </div>
            <input
              type="range"
              min={unit === 'lbs' ? 5 : 2.3}
              max={unit === 'lbs' ? 26 : 12}
              step={0.1}
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value))}
              className="w-full h-2 bg-tummy-purple-light rounded-lg appearance-none cursor-pointer accent-tummy-purple"
            />
            <div className="flex justify-between text-[11px] text-tummy-muted font-medium">
              <span>{unit === 'lbs' ? '5 lbs (Premie/Small)' : '2.3 kg'}</span>
              <span>{unit === 'lbs' ? '26 lbs (1 Year)' : '12 kg'}</span>
            </div>
          </div>

          {/* Daily Feeds Count */}
          <div className="bg-tummy-surface p-5 rounded-2xl border border-tummy-card-border space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-tummy-dark flex items-center gap-1.5">
                <Droplet className="w-4 h-4 text-tummy-purple" />
                Feeds Per 24 Hours
              </label>
              <span className="text-lg font-bold text-tummy-purple">
                {feedFrequency} feeds
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={12}
              step={1}
              value={feedFrequency}
              onChange={(e) => setFeedFrequency(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-tummy-purple-light rounded-lg appearance-none cursor-pointer accent-tummy-purple"
            />
            <div className="flex justify-between text-[11px] text-tummy-muted font-medium">
              <span>4 feeds (Older baby)</span>
              <span>8 feeds (Typical)</span>
              <span>12 feeds (Newborn)</span>
            </div>
          </div>

          {/* Feed Type Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-tummy-dark mb-2">
              Feeding Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'breastmilk', label: 'Breast Milk / Expressed' },
                { id: 'formula', label: 'Formula' },
                { id: 'combo', label: 'Combo Feeding' },
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setFeedType(type.id as any)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                    feedType === type.id
                      ? 'bg-tummy-purple text-white border-tummy-purple shadow-sm'
                      : 'bg-white text-tummy-muted border-tummy-card-border hover:border-tummy-purple/40 hover:text-tummy-dark'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Results Cards */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-pink-light/30 p-6 sm:p-8 rounded-3xl border border-tummy-card-border shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-tummy-card-border pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-tummy-purple flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Recommended Target
              </span>
              <span className="text-xs font-semibold text-tummy-muted">
                {feedFrequency} sessions / day
              </span>
            </div>

            {/* Main Result Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Per Feed Card */}
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border shadow-sm">
                <span className="text-xs font-medium text-tummy-muted block">
                  Per Feed Bottle Volume
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-tummy-dark">
                    {calculationResults.perFeedOz}
                  </span>
                  <span className="text-sm font-bold text-tummy-purple">oz</span>
                </div>
                <span className="text-xs font-semibold text-tummy-muted block mt-1">
                  ≈ {calculationResults.perFeedMl} ml per bottle
                </span>
                <div className="mt-3 pt-3 border-t border-tummy-card-border text-[11px] text-tummy-muted">
                  Range: {calculationResults.perFeedMinOz}–{calculationResults.perFeedMaxOz} oz
                </div>
              </div>

              {/* Total Daily Card */}
              <div className="bg-white p-5 rounded-2xl border border-tummy-card-border shadow-sm">
                <span className="text-xs font-medium text-tummy-muted block">
                  Total Daily Intake (24h)
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-tummy-purple">
                    {calculationResults.dailyAvgOz}
                  </span>
                  <span className="text-sm font-bold text-tummy-purple">oz</span>
                </div>
                <span className="text-xs font-semibold text-tummy-muted block mt-1">
                  ≈ {calculationResults.dailyAvgMl} ml / 24 hours
                </span>
                <div className="mt-3 pt-3 border-t border-tummy-card-border text-[11px] text-tummy-muted">
                  Range: {calculationResults.dailyMinOz}–{calculationResults.dailyMaxOz} oz
                </div>
              </div>
            </div>

            {/* Quick Context Tip */}
            <div className="bg-tummy-purple-light/80 p-4 rounded-2xl flex items-start gap-3 text-xs text-tummy-dark leading-relaxed">
              <Info className="w-5 h-5 text-tummy-purple flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-tummy-purple block font-semibold mb-0.5">
                  Feeding On Cue vs Schedule:
                </strong>
                Always follow your baby&apos;s hunger and fullness cues (rooting, hand sucking vs turning away). Formula and expressed milk volumes naturally fluctuate during growth spurts at 3 weeks, 6 weeks, and 3 months.
              </div>
            </div>
          </div>

          {/* App Conversion Callout */}
          <div className="bg-tummy-dark text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-base font-bold text-white flex items-center justify-center sm:justify-start gap-2">
                <Heart className="w-4 h-4 text-tummy-pink fill-tummy-pink" />
                Track every ounce in Tummy
              </h4>
              <p className="text-xs text-white/70">
                Log milk bottles, nursing timers &amp; spills in one tap on your iPhone.
              </p>
            </div>
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-tummy-purple text-white text-xs font-bold shadow-tummy-button hover:bg-tummy-purple-hover transition-all whitespace-nowrap"
            >
              <Apple className="w-4 h-4 fill-current" />
              Download Free App
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
