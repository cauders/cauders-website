import type { Metadata } from 'next';
import PartnersPageContent from '@/components/cauders/PartnersPageContent';
import { partnerFaqs } from '@/lib/partner-faqs';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Strategic Partnerships',
  description:
    'Partner with Cauders through referrals, co-delivery, white-label engineering, or market and channel partnerships, with defined roles, clear commercial terms, and software, AI, and automation delivery.',
  path: '/partners',
  ogImage:
    'https://res.cloudinary.com/cauders/image/upload/v1797171994/Partnership_mgqxqc.jpg',
  ogAlt: 'Cauders Strategic Partnerships',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Partners', path: '/partners' },
    ]),
    {
      '@type': 'FAQPage',
      mainEntity: partnerFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function PartnersPage() {
  return (
    <div className="min-h-screen text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PartnersPageContent />
    </div>
  );
}
