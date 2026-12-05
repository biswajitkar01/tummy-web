import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AeoGuideBody, { AeoGuideData } from '@/components/guides/AeoGuideBody';
import { siteConfig } from '@/lib/config';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateHowToSchema,
  generateMedicalWebPageSchema,
} from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Power Pumping Schedule: 1-Hour Formula to Boost Breast Milk Supply',
  description:
    'Exact power pumping schedule (20-10-10-10-10 minute method) to mimic cluster feeding and increase breast milk supply. Best time of day, how many days it takes, and safety tips.',
  keywords: [
    'power pumping schedule',
    'how to power pump',
    'power pumping to increase milk supply',
    'best time of day to power pump',
    'how long does power pumping take to work',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/power-pumping-schedule` },
  openGraph: {
    title: 'Power Pumping Schedule: 1-Hour Formula to Boost Milk Supply',
    description: 'Step-by-step 20-10-10-10-10 power pumping timer schedule, best time of day, and when to expect results.',
    url: `${siteConfig.url}/guides/power-pumping-schedule`,
    type: 'article',
  },
};

const howToSteps = [
  { name: 'Minutes 0–20: Pump Both Breasts (20 mins)', text: 'Start in stimulation/letdown mode for ~2 minutes, then switch to expression mode for the remaining 18 minutes.' },
  { name: 'Minutes 20–30: Rest (10 mins)', text: 'Drink a full glass of water, have a quick snack, and leave flanges clean or in a cool spot while your breasts refill.' },
  { name: 'Minutes 30–40: Pump Again (10 mins)', text: 'Pump for 10 minutes — even if output is small, empty-breast stimulation sends the strongest prolactin signal.' },
  { name: 'Minutes 40–50: Rest (10 mins)', text: 'Take a second 10-minute break to relax (stress inhibits letdown).' },
  { name: 'Minutes 50–60: Final Pump (10 mins)', text: 'Finish with a final 10-minute session. Combine and chill your milk per CDC guidelines.' },
];

const data: AeoGuideData = {
  breadcrumbLabel: 'Power Pumping Schedule',
  parentBreadcrumb: { name: 'Exclusive Pumping Schedule', href: '/guides/exclusive-pumping-schedule' },
  badge: 'Lactation Supply Boost • 1-Hour Method',
  h1: 'Power Pumping Schedule: The 20-10-10-10-10 Plan to Boost Milk Supply',
  hasUnitToggle: false,
  directAnswer:
    'A standard power pumping session takes 1 hour once per day and mimics newborn cluster feeding: pump 20 minutes, rest 10 minutes, pump 10 minutes, rest 10 minutes, and pump 10 minutes. Repeat once daily for 3 to 7 consecutive days — most parents see a noticeable milk supply increase within 3 to 5 days.',
  quickStats: [
    { label: 'Classic Formula', value: '20-10-10-10-10', sublabel: '40m pumping + 20m rest', highlight: true },
    { label: 'How Often', value: '1× per Day', sublabel: 'Replaces 1 regular pump' },
    { label: 'Time to Results', value: '3–7 Days', sublabel: 'Consistency is key' },
  ],
  howToTitle: 'The 1-Hour Power Pumping Schedule (Double Electric Pump)',
  howToSteps,
  checklistTitle: 'Pro Tips to Maximize Power Pumping Results',
  checklistItems: [
    { title: 'Best Time of Day: Morning or Evening', desc: 'Morning sessions (prolactin is highest) yield more immediate milk; evening sessions mimic natural cluster feeding.' },
    { title: 'Check Your Flange Size First', desc: 'Correctly sized flanges dramatically improve milk emptying and prevent nipple soreness during 1-hour sessions.' },
    { title: 'Don’t Judge Output During the Session', desc: 'Power pumping is placing an “order” for more milk tomorrow — small drops in the final 10 minutes still trigger the supply boost.' },
    { title: 'Track Daily Total Output Over 7 Days', desc: 'Logging every session’s total lets you see the real upward trend across the week.' },
  ],
  relatedLinks: [
    { href: '/guides/exclusive-pumping-schedule', tag: 'Full Timetable', title: 'Exclusive Pumping Schedule →' },
    { href: '/tools/breast-milk-storage-checker', tag: 'CDC 4-4-6 Tool', title: 'Breast Milk Storage Checker →' },
    { href: '/guides/cluster-feeding-newborn', tag: 'Natural Supply Boost', title: 'Cluster Feeding Newborn Guide →' },
  ],
  faqTitle: 'Power Pumping FAQs',
  faqs: [
    {
      question: 'How many days in a row should I power pump?',
      answer: 'Most lactation consultants recommend power pumping once daily for 3 to 7 days in a row, then returning to your normal pumping schedule while monitoring daily total output.',
    },
    {
      question: 'Can I power pump with a single pump?',
      answer: 'Yes — alternate 10 minutes left, 10 minutes right without breaks for 45–60 minutes total so each breast gets rest while you pump the other side.',
    },
  ],
  ctaBadge: 'Track Supply Growth Day by Day',
  ctaTitle: 'Log every pump session & watch your daily total climb',
  ctaDesc: 'Tummy tracks left/right pump volumes, daily output totals, and expressed milk bank inventory privately on iPhone.',
};

export default function PowerPumpingSchedulePage() {
  const url = '/guides/power-pumping-schedule';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Exclusive Pumping Schedule', url: '/guides/exclusive-pumping-schedule' },
    { name: 'Power Pumping Schedule', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Power Pumping Schedule: 1-Hour Formula to Boost Breast Milk Supply',
    description: 'Step-by-step 20-10-10-10-10 power pumping schedule to increase breast milk supply safely.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const howToSchema = generateHowToSchema({
    name: 'How to Follow a 1-Hour Power Pumping Schedule',
    description: 'The 20-10-10-10-10 minute power pumping formula to stimulate breast milk supply.',
    url,
    steps: howToSteps,
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult a lactation specialist.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Power Pumping Schedule & Lactation Supply Guidelines',
    description: 'Evidence-based power pumping schedule for increasing expressed breast milk supply.',
    url,
    aspects: ['Power pumping schedule', 'Increasing breast milk supply'],
  });

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />
      <Navbar />
      <AeoGuideBody data={data} />
      <Footer />
    </div>
  );
}
