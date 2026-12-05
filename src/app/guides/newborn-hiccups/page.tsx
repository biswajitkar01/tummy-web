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
  title: 'Newborn Hiccups: Why They Happen, How to Help & When to Call a Doctor',
  description:
    'Are newborn hiccups normal? Learn why newborns get hiccups after feeding, safe pediatrician-approved ways to soothe them, what to avoid, and when to check with your doctor.',
  keywords: [
    'newborn hiccups',
    'how to get rid of newborn hiccups',
    'why do newborns get hiccups after eating',
    'baby hiccups after feeding',
    'are newborn hiccups normal',
  ],
  alternates: { canonical: `${siteConfig.url}/guides/newborn-hiccups` },
  openGraph: {
    title: 'Newborn Hiccups: Causes, Safe Remedies & Pediatric Guidance',
    description: 'Why newborns hiccup frequently after feeds and safe, gentle ways to help them pass.',
    url: `${siteConfig.url}/guides/newborn-hiccups`,
    type: 'article',
  },
};

const data: AeoGuideData = {
  breadcrumbLabel: 'Newborn Hiccups',
  parentBreadcrumb: { name: 'Newborn Feeding Schedule', href: '/guides/newborn-feeding-schedule' },
  badge: 'Newborn Care • Pediatric Guide',
  h1: 'Newborn Hiccups: Why They Happen & Safe Ways to Help',
  hasUnitToggle: false,
  directAnswer:
    'Newborn hiccups are completely normal, painless, and caused by tiny spasms of an immature diaphragm — often triggered by feeding quickly, swallowing air, or a full tummy. Most bouts stop on their own within 5 to 15 minutes without needing treatment. Gentle burping, paced feeding, or offering a pacifier can help them pass.',
  quickStats: [
    { label: 'Typical Duration', value: '5–15 mins', sublabel: 'Usually resolves on its own', highlight: true },
    { label: 'Common Trigger', value: 'Swallowed Air', sublabel: 'Fast feeding or full tummy' },
    { label: 'Usually Outgrown', value: '6–12 Months', sublabel: 'As diaphragm matures' },
  ],
  table: {
    title: 'Safe Ways to Soothe Newborn Hiccups vs. What to Avoid',
    columns: ['Safe & Helpful', 'Why It Works', 'Avoid Doing'],
    rows: [
      ['Pause & Burp Mid-Feed', 'Releases trapped air before the stomach overfills', 'Never startle or scare a baby'],
      ['Try Paced Bottle Feeding', 'Slows milk flow and cuts swallowed air', 'Never pull on baby’s tongue'],
      ['Offer a Pacifier or Gentle Nurse', 'Rhythmic sucking helps relax the diaphragm', 'Never give plain water to a newborn (<6m)'],
      ['Hold Upright 15–20 Mins After Feeds', 'Aids digestion and reduces reflux irritation', 'Avoid unapproved gripe water without pediatrician advice'],
    ],
  },
  checklistTitle: 'When to Mention Hiccups to Your Pediatrician',
  checklistItems: [
    { title: 'Hiccups Accompanied by Frequent Painful Spit-Up', desc: 'Arching the back, crying during feeds, or projectile vomiting can signal infant reflux (GERD).' },
    { title: 'Hiccups Lasting Over an Hour Regularly', desc: 'Occasional long bouts happen, but frequent episodes disrupting sleep or feeding deserve a check-in.' },
    { title: 'Trouble Breathing or Color Change', desc: 'Seek immediate medical care if hiccups occur with wheezing, coughing fits, or breathing distress.' },
    { title: 'Track Feed Timing to Spot Triggers', desc: 'Logging feed durations and burp breaks helps you see if fast letdown or bottle nipple flow is causing air swallowing.' },
  ],
  relatedLinks: [
    { href: '/guides/how-to-burp-a-newborn', tag: 'Step-by-Step', title: 'How to Burp a Newborn →' },
    { href: '/guides/paced-bottle-feeding', tag: 'Feeding Technique', title: 'Paced Bottle Feeding Guide →' },
    { href: '/guides/newborn-feeding-schedule', tag: 'Weeks 1–4', title: 'Newborn Feeding Schedule →' },
  ],
  faqTitle: 'Newborn Hiccups FAQs',
  faqs: [
    {
      question: 'Do hiccups hurt or bother my newborn?',
      answer: 'Rarely! Unlike adults, newborns are used to hiccuping from the womb (many babies hiccup daily in the third trimester) and can even fall asleep while hiccuping.',
    },
    {
      question: 'Can I put my newborn to sleep while they have hiccups?',
      answer: 'Yes — as long as your baby is placed safely on their back on a firm, flat mattress, mild hiccups are completely safe during sleep and will subside naturally.',
    },
  ],
  ctaBadge: 'Spot Feeding & Reflux Patterns',
  ctaTitle: 'Log newborn feeds, burps & sleep in one calm app',
  ctaDesc: 'Tummy helps you track feed timing, bottle sizes, diapers, and naps on iPhone — private iCloud sync, zero ads.',
};

export default function NewbornHiccupsPage() {
  const url = '/guides/newborn-hiccups';
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Newborn Feeding Schedule', url: '/guides/newborn-feeding-schedule' },
    { name: 'Newborn Hiccups', url },
  ]);
  const articleSchema = generateArticleSchema({
    title: 'Newborn Hiccups: Why They Happen, How to Help & When to Call a Doctor',
    description: 'Pediatric guide explaining why newborns get hiccups after feeding and safe ways to soothe them.',
    url,
    datePublished: '2026-12-05T08:00:00+00:00',
    dateModified: '2026-12-05T08:00:00+00:00',
  });
  const faqSchema = generateFAQSchema(
    data.faqs.map((f) => ({ question: f.question, answer: typeof f.answer === 'string' ? f.answer : 'Consult your pediatrician.' }))
  );
  const medicalSchema = generateMedicalWebPageSchema({
    name: 'Newborn Hiccups Causes & Safe Soothing Methods',
    description: 'Evidence-based pediatric guidance on infant hiccups after feeding.',
    url,
    aspects: ['Newborn hiccups', 'Infant burping', 'Paced bottle feeding'],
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
