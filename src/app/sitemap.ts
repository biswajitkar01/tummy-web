import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' }[] = [
    { path: '', priority: 1.0, changeFrequency: 'daily' },
    { path: '/tools/baby-milk-calculator', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/tools/breast-milk-storage-checker', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/tools/formula-feeding-calculator', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/guides/baby-feeding-chart', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/newborn-feeding-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/1-month-old-feeding-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/2-month-old-feeding-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/3-month-old-feeding-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/4-month-old-feeding-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/6-month-old-feeding-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/formula-feeding-chart', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/cluster-feeding-newborn', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/how-to-warm-breast-milk', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/exclusive-pumping-schedule', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/power-pumping-schedule', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/paced-bottle-feeding', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/newborn-hiccups', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/how-to-burp-a-newborn', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/4-month-sleep-regression', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/newborn-sleep-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/2-month-old-sleep-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/3-month-old-sleep-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/4-month-old-sleep-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/5-month-old-sleep-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/6-month-old-sleep-schedule', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/guides/breastfeeding-pumping-guide', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/newborn-wake-windows-sleep', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/baby-growth-percentiles', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/baby-diaper-tracker', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/compare/best-baby-tracker-apps', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/compare/tummy-vs-huckleberry', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/compare/tummy-vs-nara-baby', priority: 0.95, changeFrequency: 'monthly' },
    { path: '/compare/tummy-vs-baby-tracker', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/compare/tummy-vs-sprout-baby', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/support', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/terms', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/delete-account', priority: 0.6, changeFrequency: 'monthly' },
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
