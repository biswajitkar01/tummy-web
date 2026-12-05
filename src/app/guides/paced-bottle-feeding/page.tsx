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
  title: 'Paced Bottle Feeding: Step-by-Step Guide for Breastfed & Formula Babies',
  description:
    'Learn how to do paced bottle feeding step by step. Prevent overfeeding, reduce newborn gas and spit-up, and protect breastfeeding when introducing bottles.',
  keywords: [
    'paced bottle feeding',
    'how to do paced bottle feeding',
    'paced bottle feeding breastfed baby',
    'slow flow nipple paced feeding',
    'prevent overfeeding bottle baby',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/paced-bottle-feeding` },
  openGraph: {
    title: 'Paced Bottle Feeding: Step-by-Step Guide (Prevent Gas & Overfeeding)',
    description: 'How to pace a bottle feed in 5 simple steps to mimic breastfeeding speed and reduce gas.',
    url: `${siteConfig.url}/guides/paced-bottle-feeding`,
    type: 'article',
  },
};

const howToSteps = [
  {
    name: 'Hold Baby Upright (Not Flat on Their Back)',
    text: 'Cradle your baby in a semi-upright, supported position so gravity does not dump milk rapidly down their throat.',
  },
  {
    name: 'Use a Slow-Flow Nipple & Tickle the Upper Lip',
    text: 'Choose a slow-flow or newborn nipple. Lightly brush the nipple against baby’s upper lip and wait for a wide-open latch rather than pushing the bottle in.',
  },
  {
    name: 'Hold the Bottle Nearly Horizontal',
    text: 'Tilt the bottle just enough to keep milk filling the nipple tip — not straight up — so your baby actively draws milk at their own rhythm.',
  },
  {
    name: 'Pause Every 3–5 Sucks & Burp Mid-Feed',
    text: 'Gently tip the bottle down (keeping the nipple in their mouth) for a brief breath every few swallows, and pause halfway through to burp.',
  },
  {
    name: 'Aim for 15–20 Minutes & Watch Fullness Cues',
    text: 'A paced bottle feed should take roughly 15–20 minutes. Stop when baby turns away, relaxes their hands, or stops sucking — never force them to finish the last drop.',
  },
];

const data: AeoGuideData = {
  breadcrumbLabel: 'Paced Bottle Feeding',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: 'Feeding Technique • Lactation & Formula',
  h1: 'Paced Bottle Feeding: How to Slow Feeds, Cut Gas & Prevent Overfeeding',
  hasUnitToggle: false,
  directAnswer:
    'Paced bottle feeding means holding your baby upright, using a slow-flow nipple, keeping the bottle nearly horizontal, and pausing every few swallows so a full feed takes 15 to 20 minutes. It lets your baby control the pace, prevents overfeeding and gas, and helps breastfed babies switch smoothly between breast and bottle.',
  quickStats: [
    { label: 'Ideal Feed Length', value: '15–20 mins', sublabel: 'Matches breast milk letdown', highlight: true },
    { label: 'Bottle Angle', value: 'Horizontal', sublabel: 'Just enough to fill nipple tip' },
    { label: 'Nipple Flow', value: 'Slow Flow', sublabel: 'Size 0 / 1 or Preemie' },
  ],
  howToTitle: '5 Steps to Do Paced Bottle Feeding',
  howToSteps,
  checklistTitle: 'Why Pediatricians & Lactation Consultants Recommend Paced Feeding',
  checklistItems: [
    { title: 'Prevents Overfeeding & Spit-Up', desc: 'It takes ~15 minutes for fullness hormones to signal the brain — slowing the bottle prevents guzzling past full.' },
    { title: 'Reduces Swallowed Air & Hiccups', desc: 'Upright posture and breathing breaks cut down on gas bubbles and post-feed fussiness.' },
    { title: 'Protects Breastfeeding', desc: 'Prevents bottle preference by mimicking the natural effort and pauses of nursing.' },
    { title: 'Easy for Partners & Caregivers', desc: 'Gives partners and grandparents a calm, repeatable bonding routine during bottle feeds.' },
  ],
  relatedLinks: [
    { href: '/guides/how-to-burp-a-newborn', tag: 'Step-by-Step', title: 'How to Burp a Newborn →' },
    { href: '/guides/how-to-warm-breast-milk', tag: 'CDC Safe Handling', title: 'How to Warm Breast Milk →' },
    { href: '/tools/baby-milk-calculator', tag: 'Free Calculator', title: 'Baby Milk Intake Calculator →' },
  ],
  faqTitle: 'Paced Bottle Feeding FAQs',
  faqs: [
    {
      question: 'Doesn’t holding the bottle horizontal make my baby swallow more air?',
      answer: 'Not when tilted just enough to keep milk in the tip of the nipple! Babies swallow far more air when guzzling frantically from a fast, vertical bottle.',
    },
    {
      question: 'Should formula-fed babies also do paced bottle feeding?',
      answer: 'Yes — paced feeding helps formula-fed babies avoid overeating, reduces spit-up and gas, and teaches healthy hunger-and-fullness regulation.',
    },
  ],
  ctaBadge: 'Log Bottle Volumes in Seconds',
  ctaTitle: 'Track breast milk & formula bottles with your partner',
  ctaDesc: 'Log bottle amounts, feeding duration, and daily milk targets in Tummy — synced privately via iCloud & local Wi-Fi.',
};

export default function PacedBottleFeedingPage() {
  const url = '/guides/paced-bottle-feeding';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: 'Paced Bottle Feeding', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Paced Bottle Feeding: Step-by-Step Guide for Breastfed & Formula Babies',
    description: 'Step-by-step paced bottle feeding guide to prevent overfeeding, reduce gas, and support combo feeding.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const howToSchema = generateHowToSchema({
    name: 'How to Do Paced Bottle Feeding',
    description: 'Five gentle steps for paced bottle feeding breastfed and formula-fed infants.',
    url,
    steps: howToSteps,
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult a lactation specialist.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Paced Bottle Feeding Technique & Benefits',
    description: 'Clinical parent guide to paced bottle feeding for infant comfort and breastfeeding support.',
    url,
    aspects: ['Paced bottle feeding', 'Preventing infant overfeeding'],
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
