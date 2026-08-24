import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/config';
import { generateSoftwareAppSchema, generateWebSiteSchema } from '@/lib/schema';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  themeColor: '#7557F6',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.meta.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.meta.description,
  keywords: siteConfig.meta.keywords,
  authors: [{ name: 'Tummy Health' }],
  creator: 'Tummy Health',
  publisher: 'Tummy Health',
  icons: {
    icon: '/app-icon.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/screenshots/home.png`,
        width: 473,
        height: 1024,
        alt: 'Tummy iOS Baby Tracking App',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [`${siteConfig.url}/screenshots/home.png`],
    creator: '@tummyhealth',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'apple-itunes-app': 'app-id=6798495298',
  },
};

import { UnitProvider } from '@/lib/UnitContext';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const softwareAppJsonLd = generateSoftwareAppSchema();
  const websiteJsonLd = generateWebSiteSchema();

  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans bg-white text-tummy-dark antialiased selection:bg-tummy-purple-light selection:text-tummy-purple">
        <UnitProvider>{children}</UnitProvider>
      </body>
    </html>
  );
}
