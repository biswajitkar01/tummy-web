'use client';

import React from 'react';
import Link from 'next/link';
import { useUnit } from '@/lib/UnitContext';
import { Heart, Droplet, ChevronRight } from 'lucide-react';

interface FeedingRow {
  age: string;
  frequency: string;
  minOz: number;
  maxOz: number;
  minMl: number;
  maxMl: number;
  totalMinOz: number;
  totalMaxOz: number;
  totalMinMl: number;
  totalMaxMl: number;
  solids: string;
}

const feedingData: FeedingRow[] = [
  {
    age: 'Newborn (0–2 Wks)',
    frequency: 'Every 2–3 hours (8–12×)',
    minOz: 1.5,
    maxOz: 3.0,
    minMl: 45,
    maxMl: 90,
    totalMinOz: 16,
    totalMaxOz: 24,
    totalMinMl: 480,
    totalMaxMl: 720,
    solids: 'None',
  },
  {
    age: '1 Month',
    frequency: 'Every 3–4 hours (7–8×)',
    minOz: 3.0,
    maxOz: 4.0,
    minMl: 90,
    maxMl: 120,
    totalMinOz: 24,
    totalMaxOz: 28,
    totalMinMl: 720,
    totalMaxMl: 840,
    solids: 'None',
  },
  {
    age: '2–3 Months',
    frequency: 'Every 3–4 hours (6–7×)',
    minOz: 4.0,
    maxOz: 6.0,
    minMl: 120,
    maxMl: 180,
    totalMinOz: 26,
    totalMaxOz: 32,
    totalMinMl: 780,
    totalMaxMl: 960,
    solids: 'None',
  },
  {
    age: '4–5 Months',
    frequency: 'Every 4 hours (5–6×)',
    minOz: 6.0,
    maxOz: 7.0,
    minMl: 180,
    maxMl: 210,
    totalMinOz: 28,
    totalMaxOz: 32,
    totalMinMl: 840,
    totalMaxMl: 960,
    solids: 'Optional single purees (if approved)',
  },
  {
    age: '6–8 Months',
    frequency: '4–5 bottles / feeds',
    minOz: 6.0,
    maxOz: 8.0,
    minMl: 180,
    maxMl: 240,
    totalMinOz: 24,
    totalMaxOz: 32,
    totalMinMl: 720,
    totalMaxMl: 960,
    solids: '2–3 solid meals daily (purees / BLW)',
  },
  {
    age: '9–12 Months',
    frequency: '3–4 bottles / feeds',
    minOz: 7.0,
    maxOz: 8.0,
    minMl: 210,
    maxMl: 240,
    totalMinOz: 20,
    totalMaxOz: 28,
    totalMinMl: 600,
    totalMaxMl: 840,
    solids: '3 solid meals + 1–2 healthy snacks',
  },
];

export default function BabyFeedingChartContent() {
  const { unit, formatVolumeRange } = useUnit();

  return (
    <div className="space-y-14">
      {/* Feeding Table Master Chart */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            Complete Month-by-Month Baby Feeding Chart
          </h2>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold self-start sm:self-auto">
            Showing values in {unit === 'oz' ? 'Ounces (oz)' : 'Milliliters (ml)'}
          </span>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
              <tr>
                <th className="p-4 sm:p-5">Age</th>
                <th className="p-4 sm:p-5">Frequency (24h)</th>
                <th className="p-4 sm:p-5">
                  Volume per Bottle ({unit})
                </th>
                <th className="p-4 sm:p-5">
                  Total 24h Intake ({unit})
                </th>
                <th className="p-4 sm:p-5">Solid Foods</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
              {feedingData.map((row) => (
                <tr key={row.age} className="hover:bg-tummy-surface transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-tummy-dark">{row.age}</td>
                  <td className="p-4 sm:p-5">{row.frequency}</td>
                  <td className="p-4 sm:p-5 font-semibold text-tummy-dark">
                    {unit === 'oz'
                      ? `${row.minOz}–${row.maxOz} oz`
                      : `${row.minMl}–${row.maxMl} ml`}
                  </td>
                  <td className="p-4 sm:p-5 font-semibold text-tummy-purple">
                    {unit === 'oz'
                      ? `${row.totalMinOz}–${row.totalMaxOz} oz`
                      : `${row.totalMinMl}–${row.totalMaxMl} ml`}
                  </td>
                  <td className="p-4 sm:p-5">{row.solids}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section: Breastfeeding vs Formula */}
      <article className="space-y-12 text-tummy-muted leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-tummy-dark">
            Breastfeeding vs. Formula Feeding: Understanding Volume Differences
          </h2>
          <p>
            One of the most common surprises for new parents is that{' '}
            <strong>breastfed babies and formula-fed babies do not follow the exact same volume trajectory</strong>{' '}
            after the first month:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-6 rounded-3xl bg-tummy-pink-light/40 border border-tummy-pink/20 space-y-3">
              <div className="flex items-center gap-2 text-tummy-pink font-bold text-base">
                <Heart className="w-5 h-5 fill-tummy-pink" />
                Breastfed Babies
              </div>
              <p className="text-xs text-tummy-dark leading-relaxed">
                Breast milk changes dynamically in caloric density and immunological composition over time. Because of this, breastfed infants generally plateau at{' '}
                <strong className="text-tummy-purple font-bold">
                  {unit === 'oz' ? '25 to 30 oz daily' : '750 to 900 ml daily'}
                </strong>{' '}
                between months 1 and 6 without needing larger bottle volumes.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-tummy-purple-light/50 border border-tummy-purple/20 space-y-3">
              <div className="flex items-center gap-2 text-tummy-purple font-bold text-base">
                <Droplet className="w-5 h-5 fill-tummy-purple" />
                Formula-Fed Babies
              </div>
              <p className="text-xs text-tummy-dark leading-relaxed">
                Formula has a consistent caloric density. As formula-fed infants gain weight, their intake increases steadily, usually peaking around{' '}
                <strong className="text-tummy-purple font-bold">
                  {unit === 'oz' ? '30 to 32 oz daily' : '900 to 960 ml daily'}
                </strong>{' '}
                before tapering slightly as solid foods are established.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Calculator Callout */}
        <div className="bg-tummy-surface p-8 rounded-3xl border border-tummy-card-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-bold text-tummy-purple uppercase tracking-wider">Free Tool</span>
            <h3 className="text-xl font-bold text-tummy-dark">Want custom numbers for your baby’s exact weight?</h3>
            <p className="text-sm text-tummy-muted">Use our interactive milk calculator to compute daily and per-feed targets in {unit}.</p>
          </div>
          <Link
            href="/tools/baby-milk-calculator"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tummy-purple text-white text-sm font-semibold shadow-tummy-button hover:bg-tummy-purple-hover transition-all whitespace-nowrap"
          >
            Open Milk Calculator
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}
