import type { Metadata } from 'next';
import { getServiceCategories, getServiceCategoryBySlug } from '@/lib/data';
import { notFound } from 'next/navigation';
import ServiceDetailPage from '@/components/cauders/ServiceDetailPage';
import FallbackPage from '@/components/cauders/FallbackPage';
import { detailedServices } from '@/lib/service-details';
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_URL } from '@/lib/seo';

export async function generateStaticParams() {
  const categories = getServiceCategories();
  const params: { category: string; service: string }[] = [];

  categories.forEach((category) => {
    category.services.forEach((service) => {
      params.push({
        category: category.slug,
        service: service.slug,
      });
    });
  });

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, service: serviceSlug } = await params;
  const category = getServiceCategoryBySlug(categorySlug);
  const service = category?.services.find((s) => s.slug === serviceSlug);
  const serviceData = detailedServices[serviceSlug];
  const canonicalPath = `/services/${categorySlug}/${serviceSlug}`;

  if (!category || !service || !serviceData) {
    return {
      title: 'Service Not Found',
      robots: { index: false, follow: true },
    };
  }

  const heroDesc = serviceData.hero.description || '';
  const overviewFallback = serviceData.overview?.paragraphs?.[0] || '';
  const rawDescription =
    heroDesc.length >= 120
      ? heroDesc
      : `${heroDesc} ${overviewFallback}`.trim() ||
        'Custom software engineering, cloud architecture, and digital product solutions by Cauders.';

  return buildPageMetadata({
    title: serviceData.hero.title,
    description: rawDescription,
    path: canonicalPath,
    ogImage: serviceData.hero.imageUrl,
    ogAlt: serviceData.hero.title,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}) {
  const { category: categorySlug, service: serviceSlug } = await params;
  const category = getServiceCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const service = category.services.find((s) => s.slug === serviceSlug);

  if (!service) {
    notFound();
  }

  const serviceData = detailedServices[service.slug];

  if (!serviceData) {
    return (
      <FallbackPage
        code="WIP"
        title="Content coming soon"
        description="We are currently migrating this service page to the new design. Please check back later."
      />
    );
  }

  const canonicalPath = `/services/${category.slug}/${service.slug}`;
  const graphItems: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: category.title, path: `/services/${category.slug}` },
      { name: serviceData.hero.title, path: canonicalPath },
    ]),
    {
      '@type': 'Service',
      name: serviceData.hero.title,
      description: serviceData.hero.description,
      url: `${SITE_URL}${canonicalPath}`,
      serviceType: category.title,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Worldwide',
    },
  ];

  if (serviceData.faqs && serviceData.faqs.length > 0) {
    graphItems.push({
      '@type': 'FAQPage',
      mainEntity: serviceData.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graphItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetailPage data={serviceData} />
    </>
  );
}
