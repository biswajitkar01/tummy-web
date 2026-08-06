import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/config';
import { Shield, Lock, Cloud, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Tummy Privacy Policy — Clear, honest, and parent-friendly data handling practices.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <Navbar />

      <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="space-y-4 border-b border-tummy-card-border pb-10 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-semibold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            Privacy & Trust
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Privacy Policy</h1>
          <p className="text-tummy-muted text-sm sm:text-base">
            Last updated: August 6, 2026
          </p>
        </div>

        {/* Legal Body Content */}
        <article className="prose prose-slate max-w-none space-y-10 text-tummy-dark leading-relaxed text-base">
          {/* Summary Box */}
          <div className="p-6 rounded-2xl bg-tummy-purple-subtle border border-tummy-purple-light space-y-2">
            <h3 className="font-bold text-tummy-purple text-lg flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Summary of Our Privacy Commitment
            </h3>
            <p className="text-tummy-muted text-sm leading-relaxed">
              At Tummy, we respect your family&apos;s privacy. We do not sell your personal or baby tracking data to third parties. Your baby logs, feeding history, and growth metrics are stored locally on your device and synchronized securely via Apple&apos;s iCloud / CloudKit infrastructure when enabled.
            </p>
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">1. Information Collected</h2>
            <p className="text-tummy-muted">
              We collect minimal information required to provide you with seamless baby care tracking features.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">2. Information Users Provide</h2>
            <p className="text-tummy-muted">
              When you use Tummy, you directly input information into the app. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-tummy-muted">
              <li>Feeding logs (breastfeeding side & duration, expressed milk volume, formula volume).</li>
              <li>Baby growth metrics (weight measurements, date logged).</li>
              <li>Timers and custom reminder presets.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">3. Baby Profile Information</h2>
            <p className="text-tummy-muted">
              You may create baby profiles inside Tummy by entering a baby name or nickname, birth date, and optional profile notes. This information is used strictly within the application to organize logs and calculate baby age milestones.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">4. App Usage Information</h2>
            <p className="text-tummy-muted">
              Tummy operates locally on your iOS device. We do not track your location, browsing habits, or sell diagnostic telemetry to external advertising networks.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark flex items-center gap-2">
              <Cloud className="w-6 h-6 text-tummy-purple" />
              5. iCloud / CloudKit Synchronization
            </h2>
            <p className="text-tummy-muted">
              Tummy utilizes Apple&apos;s official <strong>iCloud / CloudKit</strong> infrastructure to synchronize your baby profiles, feeding logs, and growth history across your signed-in Apple devices (such as iPhone and iPad).
            </p>
            <p className="text-tummy-muted">
              When iCloud sync is active, your data is transmitted directly between your device and Apple&apos;s CloudKit servers. Apple secures CloudKit data in transit and at rest in accordance with Apple&apos;s standard iCloud Security Overview.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">6. Shared Caregiver & Family Functionality</h2>
            <p className="text-tummy-muted">
              If you choose to share a baby profile with another parent, partner, or caregiver, Tummy uses Apple&apos;s CloudKit Sharing mechanisms. Shared data is accessible only to the Apple IDs you explicitly invite.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">7. Local Notifications</h2>
            <p className="text-tummy-muted">
              Tummy allows you to set local feeding timers and reminders. Local notifications are processed entirely on your device by iOS and do not require external push notification servers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">8. Analytics</h2>
            <p className="text-tummy-muted">
              If anonymous crash logs or usage metrics are provided, they are handled through Apple&apos;s standard App Store Developer Analytics (if opt-in on your iOS device settings). We do not embed invasive third-party tracking SDKs or ad networks.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">9. Data Storage & Security</h2>
            <p className="text-tummy-muted">
              Your data is stored locally on your iOS device using standard system storage (Core Data / SwiftData) and synchronized via Apple iCloud. We employ standard industry practices to keep your app data safe on-device.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">10. Data Retention & Deletion</h2>
            <p className="text-tummy-muted">
              You maintain full ownership of your data. You can delete individual logs or baby profiles directly inside the Tummy app at any time. Deleting the app removes local data, and clearing your iCloud storage removes synced data from CloudKit.
            </p>
            <p className="text-tummy-muted">
              For step-by-step guidance on deleting your data, visit our <Link href="/delete-account" className="text-tummy-purple underline font-medium">Delete Account / Data page</Link>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-tummy-purple" />
              11. Children&apos;s Privacy
            </h2>
            <p className="text-tummy-muted">
              Tummy is designed for use by parents, legal guardians, and adult caregivers to track infant care routines. The application does not intentionally collect personal information directly from children under the age of 13.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">12. Third-Party Services</h2>
            <p className="text-tummy-muted">
              Tummy relies on Apple services (iOS system framework, Apple App Store, and Apple iCloud/CloudKit). Your use of these services is subject to Apple&apos;s Privacy Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">13. Changes to This Privacy Policy</h2>
            <p className="text-tummy-muted">
              We may update this Privacy Policy periodically. Any updates will be published on this page with an updated &quot;Last updated&quot; date.
            </p>
          </section>

          <section className="space-y-4 border-t border-tummy-card-border pt-8">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">14. Contact Us</h2>
            <p className="text-tummy-muted">
              If you have any questions or concerns regarding this Privacy Policy, please contact our support team at:
            </p>
            <div className="p-4 rounded-xl bg-tummy-purple-light/60 inline-block font-mono text-tummy-purple font-semibold">
              <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
