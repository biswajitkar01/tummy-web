'use client';

import React from 'react';
import { useUnit } from '@/lib/UnitContext';

interface GuideRow {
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
  extraNote?: string;
}

const guideRows: GuideRow[] = [
  {
    age: '0–2 Weeks',
    frequency: 'Every 2–3 hours (8–12×)',
    minOz: 1.5,
    maxOz: 3.0,
    minMl: 45,
    maxMl: 90,
    totalMinOz: 16,
    totalMaxOz: 24,
    totalMinMl: 480,
    totalMaxMl: 720,
  },
  {
    age: '1–2 Months',
    frequency: 'Every 3–4 hours (6–8×)',
    minOz: 3.0,
    maxOz: 4.5,
    minMl: 90,
    maxMl: 135,
    totalMinOz: 24,
    totalMaxOz: 28,
    totalMinMl: 720,
    totalMaxMl: 840,
  },
  {
    age: '2–4 Months',
    frequency: 'Every 3–4 hours (5–7×)',
    minOz: 4.0,
    maxOz: 6.0,
    minMl: 120,
    maxMl: 180,
    totalMinOz: 26,
    totalMaxOz: 32,
    totalMinMl: 780,
    totalMaxMl: 960,
  },
  {
    age: '4–6 Months',
    frequency: 'Every 4–5 hours (4–6×)',
    minOz: 6.0,
    maxOz: 8.0,
    minMl: 180,
    maxMl: 240,
    totalMinOz: 28,
    totalMaxOz: 32,
    totalMinMl: 840,
    totalMaxMl: 960,
  },
  {
    age: '6–12 Months',
    frequency: '4–5 feeds + solids',
    minOz: 6.0,
    maxOz: 8.0,
    minMl: 180,
    maxMl: 240,
    totalMinOz: 24,
    totalMaxOz: 30,
    totalMinMl: 720,
    totalMaxMl: 900,
    extraNote: '+ solid foods',
  },
];

export default function MilkCalculatorEditorial() {
  const { unit, weightUnit } = useUnit();

  return (
    <article className="space-y-12 mb-20">
      {/* Formula Explanation */}
      <section className="bg-tummy-surface p-8 sm:p-10 rounded-3xl border border-tummy-card-border space-y-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
          How the AAP Milk Intake Calculation Works
        </h2>
        <p className="text-tummy-muted leading-relaxed">
          For healthy, full-term infants who have not yet started solid foods, the American Academy of Pediatrics recommends calculating total 24-hour intake using the formula:
        </p>
        <div className="bg-white p-5 rounded-2xl border border-tummy-purple-light/80 text-center font-mono text-sm sm:text-base text-tummy-purple font-bold">
          {unit === 'oz'
            ? 'Total Daily Intake (oz) = Baby Weight (lbs) × 2.5'
            : 'Total Daily Intake (ml) = Baby Weight (kg) × 165'}
        </div>
        <p className="text-tummy-muted text-sm leading-relaxed">
          {unit === 'oz' ? (
            <>
              To determine bottle size per feed, divide this total by the number of feeds your baby drinks throughout the 24-hour cycle. For example, if a 12-pound baby feeds 6 times a day:{' '}
              <strong className="text-tummy-purple font-bold">30 oz ÷ 6 = 5.0 oz per bottle</strong>.
            </>
          ) : (
            <>
              To determine bottle size per feed, divide this total by the number of feeds your baby drinks throughout the 24-hour cycle. For example, if a 5.5-kg baby feeds 6 times a day:{' '}
              <strong className="text-tummy-purple font-bold">900 ml ÷ 6 = 150 ml per bottle</strong>.
            </>
          )}
        </p>
      </section>

      {/* Reference Table */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
            General Feeding Guidelines by Baby Age
          </h2>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold self-start sm:self-auto">
            Showing values in {unit === 'oz' ? 'Ounces (oz)' : 'Milliliters (ml)'}
          </span>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-tummy-purple-subtle text-tummy-dark font-bold text-xs uppercase tracking-wider border-b border-tummy-card-border">
              <tr>
                <th className="p-4 sm:p-5">Baby Age</th>
                <th className="p-4 sm:p-5">Feeding Frequency</th>
                <th className="p-4 sm:p-5">Volume per Feed ({unit})</th>
                <th className="p-4 sm:p-5">Daily 24h Average ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tummy-card-border font-medium text-tummy-muted">
              {guideRows.map((row) => (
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
                    {row.extraNote && ` ${row.extraNote}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
