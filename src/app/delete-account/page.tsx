import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/config';
import { Trash2, ShieldAlert, Mail } from 'lucide-react';

export const metadata = {
  title: 'Delete Account & Data',
  description: 'Step-by-step instructions on how to delete your Tummy app data, baby profiles, and iCloud sync history.',
};

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-tummy-dark">
      <Navbar />

      <main className="pt-32 pb-24 px-6 max-w-3xl mx-auto w-full">
        {/* Header */}
        <div className="space-y-4 border-b border-tummy-card-border pb-10 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-semibold uppercase tracking-wider border border-red-100">
            <Trash2 className="w-3.5 h-3.5" />
            Data Control & Ownership
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Delete Account &amp; Data
          </h1>
          <p className="text-tummy-muted text-base">
            You are always in complete control of your family&apos;s data. Here is how you can erase your baby profiles and tracking history.
          </p>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="space-y-10 text-tummy-dark text-base leading-relaxed">
          {/* Method 1: In-App Deletion */}
          <section className="p-8 rounded-3xl bg-tummy-surface border border-tummy-card-border space-y-4 shadow-sm">
            <h2 className="text-2xl font-bold text-tummy-dark flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-tummy-purple text-white text-sm flex items-center justify-center font-bold">1</span>
              Delete Directly In the iOS App
            </h2>
            <p className="text-tummy-muted">
              You can delete individual feeding sessions, growth logs, or entire baby profiles directly from within the app at any time:
            </p>
            <ol className="list-decimal pl-6 space-y-3 text-tummy-dark font-medium">
              <li>
                <strong>To delete a single feed or growth entry:</strong> Go to the <em>Sessions</em> or <em>Growth</em> tab, tap on the item, and press <em>Delete</em>.
              </li>
              <li>
                <strong>To delete a baby profile:</strong> Go to <em>More Settings &gt; Baby Profiles</em>, swipe left on the profile, or select <em>Edit Profile</em> and tap <em>Delete Profile &amp; History</em>.
              </li>
              <li>
                <strong>To remove local app storage:</strong> Delete the Tummy application from your iOS home screen.
              </li>
            </ol>
          </section>

          {/* Method 2: iCloud Data Wipe */}
          <section className="p-8 rounded-3xl bg-tummy-purple-subtle border border-tummy-purple-light space-y-4 shadow-sm">
            <h2 className="text-2xl font-bold text-tummy-dark flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-tummy-purple text-white text-sm flex items-center justify-center font-bold">2</span>
              Clear iCloud / CloudKit Synced Data
            </h2>
            <p className="text-tummy-muted">
              Because Tummy uses your personal Apple iCloud account to sync logs across your iOS devices, you can remove all app data stored in iCloud via iOS Settings:
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-tummy-dark font-medium">
              <li>Open <strong>Settings</strong> on your iPhone or iPad.</li>
              <li>Tap your <strong>Apple ID Name</strong> at the top.</li>
              <li>Tap <strong>iCloud &gt; Saved to iCloud &gt; See All</strong>.</li>
              <li>Locate <strong>Tummy</strong>, tap <strong>Manage Storage</strong>, and select <strong>Delete Data from iCloud</strong>.</li>
            </ol>
          </section>

          {/* Method 3: Request Assistance via Support */}
          <section className="p-8 rounded-3xl bg-amber-50/60 border border-amber-200/80 space-y-4">
            <h2 className="text-2xl font-bold text-amber-950 flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-amber-700" />
              Need Assistance or Manual Deletion?
            </h2>
            <p className="text-amber-900">
              If you have any difficulty deleting your data or if you wish to confirm complete deletion of shared caregiver links, please send an email request to our support team. We will guide you through the process immediately.
            </p>
            <div className="pt-2">
              <a
                href={`mailto:${siteConfig.supportEmail}?subject=Data%20Deletion%20Request`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-900 text-white font-semibold text-sm hover:bg-amber-950 transition-all shadow-sm"
              >
                <Mail className="w-4 h-4" />
                Request Data Deletion Assistance
              </a>
            </div>
            <p className="text-xs text-amber-800 font-mono pt-1">
              Contact: {siteConfig.supportEmail}
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
