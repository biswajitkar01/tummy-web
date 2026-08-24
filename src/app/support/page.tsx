import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import { siteConfig } from '@/lib/config';
import { HelpCircle, Mail, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Support & Help Center',
  description: 'Need a hand with Tummy? Find answers to frequently asked questions about iCloud sync, caregiver sharing, and feeding logs.',
};

const faqList: FAQItem[] = [
  {
    question: 'How do I add a baby?',
    answer:
      'Open Tummy, tap on the baby profile name at the top left of the Home tab (e.g. "Tubu"), and select "Add Baby Profile". Enter your baby\'s name, birth date, and optional photo or color theme.',
  },
  {
    question: 'How does iCloud syncing work?',
    answer:
      'Tummy uses Apple\'s built-in iCloud / CloudKit service. As long as you are signed into your Apple ID on your iPhone and have iCloud turned on for Tummy, your logs will automatically sync securely across your devices without needing a separate account login.',
  },
  {
    question: 'How does Local Wi-Fi (WebRTC) Sync work?',
    answer:
      'Tummy includes an innovative instant local synchronization engine powered by WebRTC. When you and your partner or caregiver are connected to the same home Wi-Fi network, baby logs, feeds, and timers sync peer-to-peer within milliseconds without needing a cloud roundtrip. When away from home, Tummy automatically and securely syncs via Apple iCloud.',
  },
  {
    question: 'How do I share a baby with another caregiver?',
    answer:
      'Go to the "More" tab in Tummy, tap "Shared Caregivers", and select "Invite Caregiver". You can send an invite link directly via iMessage, WhatsApp, or Email. Once accepted, both caregivers can view and log feeds in real time.',
  },
  {
    question: 'Why isn\'t my data syncing?',
    answer: (
      <span>
        If data is not syncing between devices, check that:
        <br />
        1. Both devices are signed into the same Apple ID (or accepted a shared caregiver invite).
        <br />
        2. iCloud Drive and Tummy are enabled under iOS Settings &gt; [Your Name] &gt; iCloud.
        <br />
        3. Both devices have an active Wi-Fi or cellular internet connection.
      </span>
    ),
  },
  {
    question: 'How do I change feeding information?',
    answer:
      'To edit or delete any logged feed, go to the "Sessions" tab, tap on the feed entry you wish to modify, and select "Edit" or "Delete".',
  },
  {
    question: 'How do I delete my data?',
    answer: (
      <span>
        You can delete individual feeds or entire baby profiles from the app settings. To learn step-by-step instructions on wiping all stored iCloud and local data, visit our{' '}
        <Link href="/delete-account" className="text-tummy-purple underline font-semibold">
          Delete Account & Data page
        </Link>.
      </span>
    ),
  },
  {
    question: 'How do I contact support?',
    answer: (
      <span>
        We are always here to help parents! Send us an email anytime at{' '}
        <a href={`mailto:${siteConfig.supportEmail}`} className="text-tummy-purple font-semibold underline">
          {siteConfig.supportEmail}
        </a>{' '}
        and we will reply as quickly as possible.
      </span>
    ),
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <Navbar />

      <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto w-full">
        {/* Page Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            Support Center
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Need a hand?</h1>
          <p className="text-tummy-muted text-base sm:text-lg max-w-xl mx-auto">
            Find answers to common questions about tracking, iCloud sync, and caregiver sharing below.
          </p>
        </div>

        {/* FAQ Accordions */}
        <div className="mb-20">
          <FAQAccordion items={faqList} />
        </div>

        {/* Direct Email Support Box */}
        <div className="rounded-3xl bg-tummy-purple-subtle border border-tummy-purple-light p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-tummy-purple text-white flex items-center justify-center mx-auto shadow-md">
            <MessageSquare className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-tummy-dark">Still have questions?</h3>
            <p className="text-tummy-muted text-sm sm:text-base">
              We&apos;re an indie app built by parents for parents. Send us a message and we&apos;ll be happy to assist you.
            </p>
          </div>
          <div>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-tummy-purple text-white font-semibold text-base shadow-tummy-button hover:bg-tummy-purple-hover hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Mail className="w-5 h-5" />
              Email Support
            </a>
          </div>
          <p className="text-xs text-tummy-muted font-mono">{siteConfig.supportEmail}</p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
