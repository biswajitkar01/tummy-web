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
  generateMedicalWebPageSchema,
} from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Cluster Feeding Newborn: Why It Happens, Peak Ages & Survival Guide',
  description:
    'Everything parents need to know about newborn cluster feeding. Learn peak cluster feeding ages (Day 2, 3 weeks, 6 weeks), how long it lasts, and how to know milk supply is fine.',
  keywords: [
    'cluster feeding newborn',
    'when does cluster feeding peak',
    'how long does cluster feeding last',
    'evening cluster feeding baby',
    'is cluster feeding low milk supply',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/cluster-feeding-newborn` },
  openGraph: {
    title: 'Cluster Feeding Newborn: Peak Ages, Timeline & Parent Survival Guide',
    description: 'Why newborns cluster feed in the evening, when it peaks, and how to tell your baby is still getting enough milk.',
    url: `${siteConfig.url}/guides/cluster-feeding-newborn`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: 'Cluster Feeding Newborn',
  parentBreadcrumb: { name: 'Feeding Chart', href: '/guides/baby-feeding-chart' },
  badge: 'Newborn Behavior • Lactation Guide',
  h1: 'Cluster Feeding Newborn: Why It Happens, Peak Ages & How Long It Lasts',
  hasUnitToggle: false,
  directAnswer:
    'Cluster feeding is when a newborn feeds very closely together (every 30 to 60 minutes) for several hours — most commonly in the late afternoon and evening. It is biologically normal, peaks around Day 2–3, 3 weeks, and 6 weeks during growth spurts, usually lasts 2 to 4 days, and does NOT mean you have low milk supply.',
  quickStats: [
    { label: 'Typical Window', value: '5 PM – 10 PM', sublabel: 'Most common in evenings', highlight: true },
    { label: 'Peak Ages', value: 'Day 2, Wk 3 & 6', sublabel: 'Matches growth spurts' },
    { label: 'Duration', value: '2–4 days', sublabel: 'Temporary phase' },
  ],
  table: {
    title: 'Newborn Cluster Feeding Timeline by Age',
    columns: ['Age Window', 'Why It Happens', 'Typical Duration'],
    rows: [
      ['Days 2–3 (Second Night)', 'Signals your body to transition from colostrum to mature milk', '24–48 hours'],
      ['2–3 Weeks', 'First major newborn growth spurt', '2–3 days'],
      ['6 Weeks', 'Major physical & developmental growth spurt (peak fussiness)', '2–4 days'],
      ['3 Months', 'Calorie boost & milk supply recalibration', '2–3 days'],
    ],
  },
  checklistTitle: 'Cluster Feeding vs. Low Milk Supply: How to Tell',
  checklistItems: [
    { title: '6+ Heavy Wet Diapers per Day', desc: 'Steady pale yellow urine after Day 5 is the #1 sign your baby is well hydrated.' },
    { title: 'Steady Weight Gain', desc: 'Consistent weight gain along their pediatric curve confirms adequate calories.' },
    { title: 'Calm Windows Earlier in the Day', desc: 'Cluster feeders typically have relaxed, satisfied morning feeds before fussy evenings.' },
    { title: 'Stay Hydrated & Set Up a Station', desc: 'Keep water, snacks, phone charger, and burp cloths within arm’s reach before 5 PM.' },
  ],
  relatedLinks: [
    { href: '/guides/newborn-feeding-schedule', tag: 'Weeks 1–4', title: 'Newborn Feeding Schedule →' },
    { href: '/guides/breastfeeding-pumping-guide', tag: 'Lactation Guide', title: 'Breastfeeding & Pumping Guide →' },
    { href: '/guides/baby-diaper-tracker', tag: 'Hydration Check', title: 'Baby Diaper Count Guide →' },
  ],
  faqTitle: 'Newborn Cluster Feeding FAQs',
  faqs: [
    {
      question: 'Does cluster feeding mean I don’t have enough breast milk?',
      answer: 'No. Cluster feeding is actually how newborns naturally stimulate prolactin to increase your milk supply for an upcoming growth spurt. As long as wet diapers (6+/day after Day 5) and weight gain are on track, your supply is doing its job.',
    },
    {
      question: 'Do formula-fed newborns cluster feed too?',
      answer: 'Yes. Formula-fed babies can also cluster feed during growth spurts or seek extra comfort in the evening. Offer smaller top-up feeds using paced bottle feeding so you do not overfill their tummy.',
    },
    {
      question: 'When should I call a pediatrician or lactation consultant?',
      answer: 'Reach out if feeds are consistently painful, your baby has fewer than 6 wet diapers in 24 hours (after Day 5), seems lethargic, or is not gaining weight.',
    },
  ],
  ctaBadge: 'Track Every Session Effortlessly',
  ctaTitle: 'Log cluster feeds & wet diapers in one tap',
  ctaDesc: 'See your exact 24-hour feed count and wet diapers at a glance in Tummy — so you have peace of mind during intense evenings.',
};

export default function ClusterFeedingNewbornPage() {
  const url = '/guides/cluster-feeding-newborn';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Baby Feeding Chart', url: '/guides/baby-feeding-chart' },
    { name: 'Cluster Feeding Newborn', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Cluster Feeding Newborn: Why It Happens, Peak Ages & Survival Guide',
    description: 'Evidence-based guide to newborn cluster feeding timelines, growth spurts, and hydration signs.',
    url,
    datePublished: '2026-12-01T08:00:00+00:00',
    dateModified: '2026-12-01T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult AAP guidelines.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Newborn Cluster Feeding Causes, Peak Ages & Hydration Signs',
    description: 'Clinical parent guide to newborn cluster feeding and milk supply reassurance.',
    url,
    aspects: ['Cluster feeding newborn', 'Newborn growth spurts', 'Breastfeeding supply'],
  });

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />
      <Navbar />
      <AeoGuideBody data={data} />
      <Footer />
    </div>
  );
}
