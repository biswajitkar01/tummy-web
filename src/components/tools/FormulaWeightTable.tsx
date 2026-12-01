'use client';

import React from 'react';
import { useUnit } from '@/lib/UnitContext';

const weightRows = [
  { lbs: '8 lbs', kg: '3.6 kg', dailyOz: '20 oz', dailyMl: '590 ml', bottles: '8 bottles', perOz: '2.5 oz', perMl: '75 ml' },
  { lbs: '10 lbs', kg: '4.5 kg', dailyOz: '25 oz', dailyMl: '740 ml', bottles: '7 bottles', perOz: '3.5 oz', perMl: '105 ml' },
  { lbs: '12 lbs', kg: '5.4 kg', dailyOz: '30 oz', dailyMl: '890 ml', bottles: '6 bottles', perOz: '5 oz', perMl: '150 ml' },
  { lbs: '14 lbs', kg: '6.4 kg', dailyOz: '32 oz max', dailyMl: '950 ml max', bottles: '5–6 bottles', perOz: '5.5–6.5 oz', perMl: '160–190 ml' },
  { lbs: '16+ lbs', kg: '7.3+ kg', dailyOz: '28–32 oz', dailyMl: '830–950 ml', bottles: '4–5 bottles', perOz: '6–7.5 oz', perMl: '180–220 ml' },
];

export default function FormulaWeightTable() {
  const { unit, setUnit } = useUnit();

  return (
    <section className="mb-16 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
          Formula Intake by Baby Weight (Quick Reference)
        </h2>
        <div className="inline-flex items-center rounded-full bg-tummy-surface border border-tummy-card-border p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setUnit('oz')}
            className={`px-3 py-1 rounded-full transition-all ${
              unit === 'oz' ? 'bg-tummy-purple text-white shadow-sm' : 'text-tummy-muted hover:text-tummy-dark'
            }`}
          >
            US (oz / lbs)
          </button>
          <button
            type="button"
            onClick={() => setUnit('ml')}
            className={`px-3 py-1 rounded-full transition-all ${
              unit === 'ml' ? 'bg-tummy-purple text-white shadow-sm' : 'text-tummy-muted hover:text-tummy-dark'
            }`}
          >
            Metric (ml / kg)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-tummy-card-border shadow-tummy-card">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-tummy-surface border-b border-tummy-card-border text-xs uppercase tracking-wider text-tummy-muted">
              <th className="py-4 px-5 font-bold">Baby Weight</th>
              <th className="py-4 px-5 font-bold">Daily Formula Total</th>
              <th className="py-4 px-5 font-bold">Typical Bottles / Day</th>
              <th className="py-4 px-5 font-bold">Amount per Bottle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tummy-card-border bg-white">
            {weightRows.map((row) => (
              <tr key={row.lbs} className="hover:bg-tummy-purple-subtle/30 transition-colors">
                <td className="py-4 px-5 font-bold text-tummy-dark">{unit === 'oz' ? row.lbs : row.kg}</td>
                <td className="py-4 px-5 font-semibold text-tummy-purple">{unit === 'oz' ? row.dailyOz : row.dailyMl}</td>
                <td className="py-4 px-5 text-tummy-dark">{row.bottles}</td>
                <td className="py-4 px-5 font-semibold text-tummy-dark">{unit === 'oz' ? row.perOz : row.perMl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
