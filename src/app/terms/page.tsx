import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/config';
import { FileText, AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'Terms of Use',
  description: 'Tummy Terms of Use — Terms and conditions governing the use of the Tummy iOS app.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <Navbar />

      <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="space-y-4 border-b border-tummy-card-border pb-10 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tummy-purple-light text-tummy-purple text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            Legal Agreement
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Terms of Use</h1>
          <p className="text-tummy-muted text-sm sm:text-base">
            Last updated: August 6, 2026
          </p>
        </div>

        {/* Legal Body Content */}
        <article className="prose prose-slate max-w-none space-y-10 text-tummy-dark leading-relaxed text-base">
          {/* Medical Disclaimer Banner */}
          <div className="p-6 rounded-2xl bg-tummy-orange-light/80 border border-tummy-orange/30 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-tummy-orange font-bold text-lg">
              <AlertCircle className="w-5 h-5" />
              IMPORTANT MEDICAL DISCLAIMER
            </div>
            <p className="text-tummy-dark text-sm sm:text-base font-medium leading-relaxed">
              Tummy is intended solely as a tracking and organizational tool for personal use by parents and caregivers. Tummy is not a medical device, does not provide medical advice, and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your pediatrician or other qualified healthcare provider with any questions you may have regarding a medical condition.
            </p>
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">1. Acceptance of Terms</h2>
            <p className="text-tummy-muted">
              By downloading, installing, or using the Tummy application or website (collectively, the &quot;Service&quot;), you agree to be bound by these Terms of Use (&quot;Terms&quot;). If you do not agree to these Terms, please do not use Tummy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">2. Purpose of Tummy</h2>
            <p className="text-tummy-muted">
              Tummy provides a user interface for parents and caregivers to manually record and monitor baby feeding sessions (breastfeeding timers, expressed milk, formula volume), growth measurements, and daily routines for informational and tracking purposes.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">3. User Responsibilities</h2>
            <p className="text-tummy-muted">
              You are responsible for maintaining the confidentiality of your device and Apple ID account. You agree that all data logged in Tummy is entered accurately by you or your authorized caregivers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">4. Accounts & Apple iCloud</h2>
            <p className="text-tummy-muted">
              Tummy does not require a separate Tummy user account. Cloud synchronization and family sharing features rely on your personal Apple ID and Apple iCloud account. You remain responsible for maintaining your Apple ID credentials.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">5. Shared Caregiver Functionality</h2>
            <p className="text-tummy-muted">
              When sharing baby profiles with other caregivers via Apple CloudKit sharing, you grant those invited individuals permission to view, add, or modify feeding and growth logs within your shared profile.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">6. Data Accuracy & Backup</h2>
            <p className="text-tummy-muted">
              While we design Tummy to be reliable, you acknowledge that electronic logging systems may encounter device hardware failures, network interruptions, or software issues. We recommend maintaining routine backups via Apple iCloud.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">7. No Medical Advice & Non-Medical Device</h2>
            <p className="text-tummy-muted">
              Tummy is purely an organizational utility. It does not monitor vital signs, diagnose ailments, provide clinical calculations, or replace professional clinical judgment. Never disregard professional medical advice or delay seeking it because of information viewed inside Tummy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">8. Service Availability</h2>
            <p className="text-tummy-muted">
              We strive to keep Tummy available continuously, but we reserve the right to update, modify, or discontinue features of the app at any time without prior notice.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">9. Intellectual Property</h2>
            <p className="text-tummy-muted">
              All branding, logos, app interface design, graphics, typography, and original software code associated with Tummy are owned by Tummy and protected by applicable copyright, trademark, and intellectual property laws.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">10. Limitation of Liability</h2>
            <p className="text-tummy-muted">
              To the maximum extent permitted by applicable law, Tummy and its developers shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of (or inability to access or use) the Service.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">11. Changes to Terms</h2>
            <p className="text-tummy-muted">
              We reserve the right to modify these Terms at any time. Updated Terms will be posted on this website with a revised effective date. Continued use of Tummy constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section className="space-y-4 border-t border-tummy-card-border pt-8">
            <h2 className="text-2xl font-bold tracking-tight text-tummy-dark">12. Contact Information</h2>
            <p className="text-tummy-muted">
              If you have any questions regarding these Terms of Use, please reach out to:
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
