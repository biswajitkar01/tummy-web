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
  title: 'How to Warm Breast Milk Safely (CDC Step-by-Step Guide)',
  description:
    'Learn how to warm refrigerated or frozen breast milk safely without destroying nutrients. Step-by-step CDC water bath method, safe temperatures, and what never to do.',
  keywords: [
    'how to warm breast milk',
    'how to heat up breast milk',
    'how to warm frozen breast milk',
    'can you reheat breast milk',
    'cdc warming breast milk guidelines',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/how-to-warm-breast-milk` },
  openGraph: {
    title: 'How to Warm Breast Milk Safely (CDC Step-by-Step Guide)',
    description: 'Safe warm-water bath steps to heat expressed breast milk while preserving protective antibodies.',
    url: `${siteConfig.url}/guides/how-to-warm-breast-milk`,
    type: 'article',
  },
};

const howToSteps = [
  {
    name: 'Thaw Frozen Milk First (If Frozen)',
    text: 'Thaw frozen breast milk overnight in the refrigerator, or hold the sealed bag under cool-to-lukewarm running water. Always use oldest milk first.',
  },
  {
    name: 'Place Sealed Bottle in a Warm Water Bath',
    text: 'Set the sealed bottle or storage bag inside a mug or bowl of warm (not boiling) tap water for 3 to 5 minutes, keeping the bottle nipple above the waterline.',
  },
  {
    name: 'Swirl Gently to Mix Fat Layers',
    text: 'Chilled breast milk naturally separates into cream and watery layers. Gently swirl the bottle in a circle to re-blend without shaking.',
  },
  {
    name: 'Test Temperature on Your Inner Wrist',
    text: 'Drip 1–2 drops onto the inside of your wrist. It should feel lukewarm or body temperature (~98.6°F / 37°C) — never hot.',
  },
  {
    name: 'Feed Within 2 Hours',
    text: 'Once warmed and offered to your baby, use the bottle within 2 hours and discard any leftover milk afterward.',
  },
];

const data: AeoGuideData = {
  breadcrumbLabel: 'How to Warm Breast Milk',
  parentBreadcrumb: { name: 'Breast Milk Storage Checker', href: '/tools/breast-milk-storage-checker' },
  badge: 'CDC Safe Handling • Step-by-Step',
  h1: 'How to Warm Breast Milk Safely (Without Destroying Nutrients)',
  hasUnitToggle: false,
  directAnswer:
    'To warm breast milk safely, place the sealed bottle or bag in a bowl of warm (not boiling) water for 3–5 minutes or run it under warm tap water, gently swirl to mix separated fat, and test a drop on your wrist so it feels lukewarm. Never microwave breast milk or boil it on the stove.',
  quickStats: [
    { label: 'Target Temp', value: '~98.6°F / 37°C', sublabel: 'Lukewarm on inner wrist', highlight: true },
    { label: 'Warming Time', value: '3–5 mins', sublabel: 'In warm water bath' },
    { label: 'After Feeding', value: 'Use within 2 hrs', sublabel: 'Never re-warm leftovers' },
  ],
  howToTitle: '5 Safe Steps to Warm Breast Milk (CDC Method)',
  howToSteps,
  checklistTitle: 'What NEVER to Do When Heating Breast Milk',
  checklistItems: [
    { title: 'Never Use a Microwave', desc: 'Microwaves heat unevenly (creating scalding hot spots) and destroy protective immune antibodies.' },
    { title: 'Never Boil or Heat Directly on a Stove', desc: 'High heat degrades enzymes, vitamins, and beneficial proteins in breast milk.' },
    { title: 'Never Refreeze Thawed Milk', desc: 'Use thawed breast milk within 24 hours in the fridge or 1–2 hours at room temperature.' },
    { title: 'Remember: Cold Milk Is Safe Too', desc: 'If your baby happily drinks breast milk straight from the fridge or at room temperature, warming is optional.' },
  ],
  toolCallout: {
    badge: 'Interactive CDC Checker',
    title: 'Not sure if a bottle or freezer bag is still safe?',
    desc: 'Check exact CDC shelf life for room temp, fridge, freezer, thawed, and leftover breast milk.',
    href: '/tools/breast-milk-storage-checker',
    buttonLabel: 'Open Storage Checker',
  },
  relatedLinks: [
    { href: '/tools/breast-milk-storage-checker', tag: 'CDC Tool', title: 'Breast Milk Storage Checker →' },
    { href: '/guides/exclusive-pumping-schedule', tag: 'Pumping Guide', title: 'Exclusive Pumping Schedule →' },
    { href: '/guides/breastfeeding-pumping-guide', tag: 'Master Guide', title: 'Breastfeeding & Pumping Guide →' },
  ],
  faqTitle: 'Warming Breast Milk FAQs',
  faqs: [
    {
      question: 'Can you reheat breast milk a second time?',
      answer: 'The CDC advises against repeatedly reheating breast milk. Once warmed and offered to your baby, any remaining milk should be used within 2 hours and discarded afterward.',
    },
    {
      question: 'Do you have to warm breast milk at all?',
      answer: 'No — warming is purely a comfort preference. Cold or room-temperature breast milk is completely safe and nutritious for healthy term infants.',
    },
  ],
  ctaBadge: 'Built-In Expressed Milk Bank',
  ctaTitle: 'Track pumped bottles & freezer stash on iPhone',
  ctaDesc: 'Log pumped sessions, expressed milk inventory, and bottle feeds in Tummy — 100% private with iCloud & local Wi-Fi sync.',
};

export default function HowToWarmBreastMilkPage() {
  const url = '/guides/how-to-warm-breast-milk';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Breast Milk Storage Checker', url: '/tools/breast-milk-storage-checker' },
    { name: 'How to Warm Breast Milk', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'How to Warm Breast Milk Safely (CDC Step-by-Step Guide)',
    description: 'Safe step-by-step CDC method to warm refrigerated or frozen breast milk while protecting antibodies.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const howToSchema = generateHowToSchema({
    name: 'How to Warm Breast Milk Safely',
    description: 'CDC-recommended warm water bath method for warming expressed breast milk.',
    url,
    steps: howToSteps,
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Follow CDC guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Safe Breast Milk Warming & Handling Guidelines',
    description: 'CDC-aligned safety steps for warming expressed breast milk.',
    url,
    aspects: ['Warming breast milk', 'Safe thawing breast milk'],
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
