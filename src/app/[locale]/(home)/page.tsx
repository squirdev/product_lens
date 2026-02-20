import type { Metadata } from 'next';
import { generateMetadata as generateSEOMetadata } from '@/utils/seo';
import HomePageContent from './page-content';

export const metadata: Metadata = generateSEOMetadata({
  title: 'ProductLens.ai - Turn Any Product Into an ISO-Compliant Sustainability Report',
  description: 'AI-powered computer vision transforms product images into lifecycle carbon assessment, environmental impact analysis, and supply-chain mapping. ISO 14044 compliant, IPCC AR6 aligned. Patent pending.',
  keywords: [
    'product intelligence',
    'AI image recognition',
    'sustainability analysis',
    'carbon footprint',
    'LCA analysis',
    'supply chain traceability',
    'ISO 14040',
    'IPCC AR6',
    'decarbonisation roadmap',
    'market intelligence',
  ],
  canonical: '/',
  ogType: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': 'Product Lens - AI Product Intelligence & Sustainability Platform',
    'description': 'Transform product analysis with instant AI image recognition. Get comprehensive market intelligence, sustainability reports, and carbon tracking in seconds.',
    'url': 'https://productlens.ai',
    'mainEntity': {
      '@type': 'SoftwareApplication',
      'name': 'Product Lens',
      'applicationCategory': 'ProductivityApplication',
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'USD',
      },
    },
  },
});

export default function Home() {
  return <HomePageContent />;
}
