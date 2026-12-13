import { MetadataRoute } from 'next';
import { getAiCategories, getServiceCategories } from '@/lib/data';
import { caseStudiesData } from '@/lib/case-studies-data';
import { SITE_URL } from '@/lib/seo';

const DEFAULT_LAST_MODIFIED = '2026-11-05';
const RECENT_LAST_MODIFIED = '2026-12-13';

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Core indexable landing & legal pages (excludes redirected and noindex routes)
  const coreRoutes: {
    path: string;
    priority: number;
    changeFrequency: 'weekly' | 'monthly';
    lastModified?: string;
  }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly', lastModified: RECENT_LAST_MODIFIED },
    { path: '/services', priority: 0.95, changeFrequency: 'weekly', lastModified: RECENT_LAST_MODIFIED },
    { path: '/case-studies', priority: 0.9, changeFrequency: 'weekly', lastModified: RECENT_LAST_MODIFIED },
    { path: '/industries', priority: 0.9, changeFrequency: 'weekly', lastModified: DEFAULT_LAST_MODIFIED },
    { path: '/about', priority: 0.85, changeFrequency: 'monthly', lastModified: DEFAULT_LAST_MODIFIED },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly', lastModified: DEFAULT_LAST_MODIFIED },
    { path: '/careers', priority: 0.8, changeFrequency: 'weekly', lastModified: DEFAULT_LAST_MODIFIED },
    { path: '/partners', priority: 0.8, changeFrequency: 'monthly', lastModified: RECENT_LAST_MODIFIED },
    { path: '/faq', priority: 0.75, changeFrequency: 'monthly', lastModified: DEFAULT_LAST_MODIFIED },
    { path: '/privacy-policy', priority: 0.4, changeFrequency: 'monthly', lastModified: RECENT_LAST_MODIFIED },
    { path: '/terms-of-service', priority: 0.4, changeFrequency: 'monthly', lastModified: DEFAULT_LAST_MODIFIED },
    { path: '/cookies-policy', priority: 0.4, changeFrequency: 'monthly', lastModified: DEFAULT_LAST_MODIFIED },
    { path: '/legal-information', priority: 0.4, changeFrequency: 'monthly', lastModified: DEFAULT_LAST_MODIFIED },
  ];

  // 2. All Service categories & Service detail routes
  const serviceCategories = getServiceCategories();
  const serviceCategoryUrls: MetadataRoute.Sitemap = [];
  const serviceDetailUrls: MetadataRoute.Sitemap = [];

  for (const category of serviceCategories) {
    serviceCategoryUrls.push({
      url: `${SITE_URL}/services/${category.slug}`,
      lastModified: DEFAULT_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
    for (const service of category.services) {
      serviceDetailUrls.push({
        url: `${SITE_URL}/services/${category.slug}/${service.slug}`,
        lastModified: RECENT_LAST_MODIFIED,
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    }
  }

  // 3. All AI categories & AI detail routes
  const aiCategories = getAiCategories();
  const aiCategoryUrls: MetadataRoute.Sitemap = [];
  const aiDetailUrls: MetadataRoute.Sitemap = [];

  for (const category of aiCategories) {
    aiCategoryUrls.push({
      url: `${SITE_URL}/ai/${category.slug}`,
      lastModified: DEFAULT_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
    for (const service of category.services) {
      aiDetailUrls.push({
        url: `${SITE_URL}/ai/${category.slug}/${service.slug}`,
        lastModified: DEFAULT_LAST_MODIFIED,
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    }
  }

  // 4. All verified Case Study detail routes
  const caseStudyUrls: MetadataRoute.Sitemap = caseStudiesData.map((study) => ({
    url: `${SITE_URL}/case-studies/${study.slug}`,
    lastModified:
      study.slug === 'cognitive-fitness-gamified-platform'
        ? RECENT_LAST_MODIFIED
        : DEFAULT_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [
    ...coreRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: route.lastModified ?? DEFAULT_LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceDetailUrls,
    ...aiDetailUrls,
    ...serviceCategoryUrls,
    ...aiCategoryUrls,
    ...caseStudyUrls,
  ];
}
