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
  title: 'How to Burp a Newborn: 3 Pediatric Positions & Step-by-Step Guide',
  description:
    'Learn how to burp a newborn safely with 3 pediatrician-approved positions (over-the-shoulder, sitting on lap, face-down across lap), how long to try, and when to stop.',
  keywords: [
    'how to burp a newborn',
    'best way to burp a newborn',
    'newborn burping positions',
    'how long to burp a baby',
    'what if newborn wont burp',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/how-to-burp-a-newborn` },
  openGraph: {
    title: 'How to Burp a Newborn: 3 Best Positions (Step-by-Step)',
    description: 'Easy, gentle burping positions for newborns plus what to do if your baby falls asleep without burping.',
    url: `${siteConfig.url}/guides/how-to-burp-a-newborn`,
    type: 'article',
  },
};

const howToSteps = [
  {
    name: 'Position 1: Over-the-Shoulder Hold',
    text: 'Place a burp cloth on your shoulder and rest your newborn’s chin gently over it while supporting their bottom with one hand. Use your other hand (slightly cupped) to gently pat or rub upward on their back.',
  },
  {
    name: 'Position 2: Sitting Upright on Your Lap',
    text: 'Sit your baby upright on your lap facing sideways. Support their chest and chin (never the throat) with one palm, lean them slightly forward, and gently pat or rub their upper back.',
  },
  {
    name: 'Position 3: Face-Down Across Your Lap',
    text: 'Lay your newborn tummy-down across your knees with their head turned to the side and slightly higher than their chest. Gently pat or rub their back to release stubborn gas.',
  },
  {
    name: 'Try for 3–5 Minutes, Then Switch Positions',
    text: 'If no burp comes after 1–2 minutes in one hold, smoothly switch to another position (for example, sitting on lap to over-the-shoulder) to help air bubbles rise.',
  },
];

const data: AeoGuideData = {
  breadcrumbLabel: 'How to Burp a Newborn',
  parentBreadcrumb: { name: 'Newborn Feeding Schedule', href: '/guides/newborn-feeding-schedule' },
  badge: 'Step-by-Step • Newborn Care',
  h1: 'How to Burp a Newborn: 3 Easy Pediatrician-Approved Positions',
  hasUnitToggle: false,
  directAnswer:
    'To burp a newborn, hold them upright over your shoulder, seated slightly forward on your lap (supporting their chin and chest), or tummy-down across your knees, and gently pat or rub upward on their back for 2 to 5 minutes. Burp bottle-fed babies every 2–3 oz and breastfed babies when switching sides.',
  quickStats: [
    { label: 'How Long to Try', value: '2–5 mins', sublabel: 'Switch positions if needed', highlight: true },
    { label: 'When to Burp', value: 'Mid & Post-Feed', sublabel: 'Between breasts or mid-bottle' },
    { label: 'Age Outgrown', value: '4–6 Months', sublabel: 'Once sitting & digesting well' },
  ],
  howToTitle: 'How to Burp a Newborn Step-by-Step',
  howToSteps,
  checklistTitle: 'Helpful Newborn Burping Tips',
  checklistItems: [
    { title: 'Cup Your Hand Slightly', desc: 'A gently cupped palm is softer and more effective at vibrating air bubbles upward than a flat slap.' },
    { title: 'Try Gentle Back Circles & Upward Sweeps', desc: 'Some newborns release gas faster with firm upward rubs from lower back to shoulders.' },
    { title: 'Don’t Panic If Baby Doesn’t Burp', desc: 'Not every feed traps air — especially breastfed babies with a deep latch. If baby is relaxed after 5 minutes, you can stop.' },
    { title: 'Hold Upright 10–15 Mins for Spit-Up', desc: 'Keeping your baby upright after feeds helps milk settle before lying flat.' },
  ],
  relatedLinks: [
    { href: '/guides/newborn-hiccups', tag: 'Common Trigger', title: 'Newborn Hiccups Guide →' },
    { href: '/guides/paced-bottle-feeding', tag: 'Less Gas', title: 'Paced Bottle Feeding Guide →' },
    { href: '/guides/newborn-feeding-schedule', tag: 'Weeks 1–4', title: 'Newborn Feeding Schedule →' },
  ],
  faqTitle: 'Newborn Burping FAQs',
  faqs: [
    {
      question: 'Should I wake a sleeping newborn to burp them?',
      answer: 'No — if your newborn falls asleep peacefully after feeding, simply hold them upright against your chest for 5–10 minutes and gently rub their back. If no burp comes, it is fine to place them safely on their back to sleep.',
    },
    {
      question: 'When can I stop burping my baby?',
      answer: 'Most babies outgrow needing help burping between 4 and 6 months once they sit with support, swallow less air, and burp independently.',
    },
  ],
  ctaBadge: 'Built for One-Handed Newborn Care',
  ctaTitle: 'Log feeds, diapers & sleep while holding baby',
  ctaDesc: 'Tummy is designed for one-handed logging at 3 AM — private Apple iCloud sync, local Wi-Fi partner sync, and zero ads.',
};

export default function HowToBurpANewbornPage() {
  const url = '/guides/how-to-burp-a-newborn';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Newborn Feeding Schedule', url: '/guides/newborn-feeding-schedule' },
    { name: 'How to Burp a Newborn', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'How to Burp a Newborn: 3 Pediatric Positions & Step-by-Step Guide',
    description: 'Step-by-step guide to the 3 safest newborn burping positions and when to burp during feeds.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const howToSchema = generateHowToSchema({
    name: 'How to Burp a Newborn',
    description: 'Three pediatrician-approved positions to gently burp a newborn after feeding.',
    url,
    steps: howToSteps,
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Newborn Burping Positions & Gas Relief Guide',
    description: 'Safe newborn burping techniques during and after feeding.',
    url,
    aspects: ['How to burp a newborn', 'Infant gas relief'],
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
