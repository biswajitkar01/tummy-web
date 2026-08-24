'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type VolumeUnit = 'oz' | 'ml';
export type WeightUnit = 'lbs' | 'kg';

interface UnitContextType {
  unit: VolumeUnit;
  weightUnit: WeightUnit;
  setUnit: (unit: VolumeUnit) => void;
  toggleUnit: () => void;
  formatVolume: (ozVal: number, customMl?: number) => string;
  formatVolumeRange: (minOz: number, maxOz: number, minMl?: number, maxMl?: number) => string;
  formatWeight: (lbsVal: number, customKg?: number) => string;
}

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export function UnitProvider({ children }: { children: ReactNode }) {
  const [unit, setUnitState] = useState<VolumeUnit>('oz');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tummy_unit_preference');
      if (saved === 'oz' || saved === 'ml') {
        setUnitState(saved);
      }
    } catch (e) {
      // ignore in environments without localStorage
    }
  }, []);

  const setUnit = (newUnit: VolumeUnit) => {
    setUnitState(newUnit);
    try {
      localStorage.setItem('tummy_unit_preference', newUnit);
    } catch (e) {
      // ignore
    }
  };

  const toggleUnit = () => {
    setUnit(unit === 'oz' ? 'ml' : 'oz');
  };

  const weightUnit: WeightUnit = unit === 'oz' ? 'lbs' : 'kg';

  const formatVolume = (ozVal: number, customMl?: number): string => {
    if (unit === 'oz') {
      return `${ozVal} oz`;
    }
    const ml = customMl !== undefined ? customMl : Math.round(ozVal * 29.5735);
    return `${ml} ml`;
  };

  const formatVolumeRange = (
    minOz: number,
    maxOz: number,
    minMl?: number,
    maxMl?: number
  ): string => {
    if (unit === 'oz') {
      return `${minOz}–${maxOz} oz`;
    }
    const calculatedMinMl = minMl !== undefined ? minMl : Math.round(minOz * 29.5735);
    const calculatedMaxMl = maxMl !== undefined ? maxMl : Math.round(maxOz * 29.5735);
    return `${calculatedMinMl}–${calculatedMaxMl} ml`;
  };

  const formatWeight = (lbsVal: number, customKg?: number): string => {
    if (weightUnit === 'lbs') {
      return `${lbsVal} lbs`;
    }
    const kg = customKg !== undefined ? customKg : Math.round((lbsVal / 2.20462) * 10) / 10;
    return `${kg} kg`;
  };

  return (
    <UnitContext.Provider
      value={{
        unit,
        weightUnit,
        setUnit,
        toggleUnit,
        formatVolume,
        formatVolumeRange,
        formatWeight,
      }}
    >
      {children}
    </UnitContext.Provider>
  );
}

export function useUnit() {
  const context = useContext(UnitContext);
  if (!context) {
    // Fallback safe default if used outside of provider
    return {
      unit: 'oz' as VolumeUnit,
      weightUnit: 'lbs' as WeightUnit,
      setUnit: () => {},
      toggleUnit: () => {},
      formatVolume: (ozVal: number) => `${ozVal} oz`,
      formatVolumeRange: (minOz: number, maxOz: number) => `${minOz}–${maxOz} oz`,
      formatWeight: (lbsVal: number) => `${lbsVal} lbs`,
    };
  }
  return context;
}
