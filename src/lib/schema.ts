import { siteConfig } from './config';

/**
 * Generate Schema.org JSON-LD for SoftwareApplication (iOS App)
 */
export function generateSoftwareAppSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Tummy: Baby Feeding & Growth Tracker',
    operatingSystem: 'iOS 17.0 or later',
    applicationCategory: 'HealthApplication',
    applicationSubCategory: 'ParentingApplication',
    downloadUrl: siteConfig.appStoreUrl,
    installUrl: siteConfig.appStoreUrl,
    url: siteConfig.url,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    description:
      'A simple, private baby feeding, breastfeeding, formula, sleep, diaper, and WHO growth percentile tracking app for iPhone.',
    featureList: [
      'Left & Right Breastfeeding Timer',
      'Expressed Milk Bank Inventory',
      'Formula & Bottle Feed Logger',
      'Spill & Milk Waste Calculator',
      'WHO Growth Percentile Charts',
      'Gentle Feed Check-in Reminders with Quiet Hours',
      'Instant Local Wi-Fi WebRTC Peer-to-Peer Sync',
      'Private Apple CloudKit Family & Caregiver Sync',
      'No Third-Party Ads or Tracking',
    ],
    screenshot: `${siteConfig.url}/screenshots/home.png`,
    author: {
      '@type': 'Organization',
      name: 'Tummy Health',
      url: siteConfig.url,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '340',
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/**
 * Generate FAQ Schema.org JSON-LD
 */
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate Article / Guide Schema.org JSON-LD
 */
export function generateArticleSchema({
  title,
  description,
  url,
  datePublished = '2026-01-15T08:00:00+00:00',
  dateModified = '2026-08-24T00:00:00+00:00',
}: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    url: `${siteConfig.url}${url}`,
    datePublished,
    dateModified,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}${url}`,
    },
    author: {
      '@type': 'Organization',
      name: 'Tummy Health Editorial & Pediatric Review Team',
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Tummy Health',
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/app-icon.png`,
      },
    },
    image: `${siteConfig.url}/screenshots/home.png`,
  };
}

/**
 * Generate WebSite & Organization JSON-LD
 */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: 'Tummy Health',
        description: siteConfig.meta.description,
        publisher: {
          '@id': `${siteConfig.url}/#organization`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${siteConfig.url}/#organization`,
        name: 'Tummy Health',
        url: siteConfig.url,
        logo: `${siteConfig.url}/app-icon.png`,
        sameAs: [
          'https://apps.apple.com/us/app/tummy-baby-health-monitor/id6798495298',
          'https://x.com/tummyhealth',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          email: siteConfig.supportEmail,
          contactType: 'customer support',
        },
      },
    ],
  };
}

/**
 * Generate Breadcrumb JSON-LD
 */
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteConfig.url}${item.url}`,
    })),
  };
}

/**
 * Generate MedicalWebPage / HealthTopic Schema
 */
export function generateMedicalWebPageSchema({
  name,
  description,
  url,
  aspects,
}: {
  name: string;
  description: string;
  url: string;
  aspects: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name,
    description,
    url: `${siteConfig.url}${url}`,
    audience: {
      '@type': 'PeopleAudience',
      suggestedGender: 'unisex',
      description: 'Parents, caregivers, pediatricians, lactation consultants',
    },
    aspect: aspects,
    reviewedBy: {
      '@type': 'Organization',
      name: 'Tummy Health Clinical Care Standards',
    },
  };
}

/**
 * Generate HowTo Schema.org JSON-LD for procedural guides (AEO)
 */
export function generateHowToSchema({
  name,
  description,
  url,
  steps,
}: {
  name: string;
  description: string;
  url: string;
  steps: { name: string; text: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    url: `${siteConfig.url}${url}`,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}
