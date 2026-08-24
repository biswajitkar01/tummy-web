'use client';

import React, { useState } from 'react';
import { ShieldCheck, Thermometer, Clock, AlertCircle, CheckCircle, Info } from 'lucide-react';

interface StorageRule {
  location: string;
  temperature: string;
  maxDuration: string;
  bestDuration: string;
  notes: string;
  badgeColor: string;
}

const storageRules: Record<string, StorageRule> = {
  roomTemp: {
    location: 'Countertop / Room Temperature',
    temperature: 'Up to 77°F (25°C)',
    maxDuration: 'Up to 4 Hours',
    bestDuration: 'Use within 2 hours for newborns',
    notes: 'Keep covered and out of direct sunlight. Discard after 4 hours.',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
  },
  cooler: {
    location: 'Insulated Cooler Bag',
    temperature: 'With frozen ice packs',
    maxDuration: 'Up to 24 Hours',
    bestDuration: 'Ideal for commutes & travel',
    notes: 'Keep ice packs in contact with milk containers. Keep cooler closed.',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-300',
  },
  refrigerator: {
    location: 'Refrigerator (Back Shelf)',
    temperature: '40°F (4°C) or colder',
    maxDuration: 'Up to 4 Days (96 Hours)',
    bestDuration: 'Best used within 48–72 hours',
    notes: 'Store at the back of refrigerator where temperature is coldest. Never in the door.',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
  },
  freezer: {
    location: 'Freezer / Deep Freeze',
    temperature: '0°F (-18°C) or colder',
    maxDuration: 'Up to 12 Months',
    bestDuration: 'Optimal within 6 months',
    notes: 'Store in airtight breast milk bags with date and volume labeled clearly.',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  },
  thawed: {
    location: 'Thawed (Previously Frozen)',
    temperature: 'Refrigerator (40°F / 4°C)',
    maxDuration: 'Within 24 Hours',
    bestDuration: '1–2 hours at room temperature',
    notes: 'NEVER refreeze breast milk once thawed. Gently swirl to mix fat layers.',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
  },
  leftover: {
    location: 'Leftover from a Feed',
    temperature: 'Any Temperature',
    maxDuration: 'Within 2 Hours',
    bestDuration: 'Discard immediately after 2h',
    notes: 'Bacteria from baby’s mouth enters bottle during feeding. Must be discarded after 2 hours.',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
  },
};

export default function MilkStorageChecker() {
  const [selectedKey, setSelectedKey] = useState<string>('refrigerator');
  const activeRule = storageRules[selectedKey];

  return (
    <div className="w-full bg-white rounded-3xl border border-tummy-card-border shadow-tummy-card p-6 sm:p-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          CDC &amp; AAP Breast Milk Guidelines
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold text-tummy-dark">
          Expressed Breast Milk Storage Duration Checker
        </h3>
        <p className="text-sm text-tummy-muted">
          Select a storage environment to check safe shelf life and temperature parameters.
        </p>
      </div>

      {/* Environment Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {[
          { key: 'roomTemp', label: 'Room Temp' },
          { key: 'cooler', label: 'Cooler Bag' },
          { key: 'refrigerator', label: 'Refrigerator' },
          { key: 'freezer', label: 'Freezer' },
          { key: 'thawed', label: 'Thawed Milk' },
          { key: 'leftover', label: 'Leftover Bottle' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setSelectedKey(item.key)}
            className={`py-3 px-3 rounded-2xl text-xs font-bold border transition-all text-center ${
              selectedKey === item.key
                ? 'bg-tummy-purple text-white border-tummy-purple shadow-sm'
                : 'bg-tummy-surface text-tummy-muted border-tummy-card-border hover:border-tummy-purple/40 hover:text-tummy-dark'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Active Rule Details Card */}
      <div className="bg-gradient-to-br from-tummy-purple-subtle via-white to-tummy-purple-light/20 p-6 sm:p-8 rounded-3xl border border-tummy-card-border space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-tummy-card-border pb-4">
          <h4 className="text-xl font-bold text-tummy-dark flex items-center gap-2">
            {activeRule.location}
          </h4>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${activeRule.badgeColor}`}>
            Safe Shelf Life: {activeRule.maxDuration}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-tummy-card-border">
            <span className="text-xs font-semibold text-tummy-muted flex items-center gap-1.5 mb-1">
              <Thermometer className="w-3.5 h-3.5 text-tummy-purple" />
              Target Temperature
            </span>
            <span className="text-base font-bold text-tummy-dark">{activeRule.temperature}</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-tummy-card-border">
            <span className="text-xs font-semibold text-tummy-muted flex items-center gap-1.5 mb-1">
              <Clock className="w-3.5 h-3.5 text-tummy-purple" />
              Maximum Duration
            </span>
            <span className="text-base font-bold text-tummy-purple">{activeRule.maxDuration}</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-tummy-card-border">
            <span className="text-xs font-semibold text-tummy-muted flex items-center gap-1.5 mb-1">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              Optimal Recommendation
            </span>
            <span className="text-sm font-bold text-tummy-dark">{activeRule.bestDuration}</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-tummy-card-border flex items-start gap-3 text-xs text-tummy-dark">
          <Info className="w-4 h-4 text-tummy-purple flex-shrink-0 mt-0.5" />
          <p>
            <strong>Storage Protocol:</strong> {activeRule.notes}
          </p>
        </div>
      </div>
    </div>
  );
}
