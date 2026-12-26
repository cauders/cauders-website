import type { Metadata } from 'next';
import { getAiCategories, getAiCategoryBySlug } from '@/lib/data';
import { notFound } from 'next/navigation';
import ServiceCategoryPage from '@/components/cauders/ServiceCategoryPage';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateStaticParams() {
  const categories = getAiCategories();
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getAiCategoryBySlug(categorySlug);
  if (!category) {
    return {
      title: 'AI Category Not Found',
      robots: { index: false, follow: true },
    };
  }

  return buildPageMetadata({
    title: `${category.title} Solutions`,
    description: category.heroDescription || category.description,
    path: `/ai/${category.slug}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getAiCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'AI & Automation', path: '/services' },
    { name: category.title, path: `/ai/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ServiceCategoryPage category={category} basePath="/ai" />
    </>
  );
}
