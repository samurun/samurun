import type { MetadataRoute } from 'next';

import { siteConfig } from '@/config/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/hiking`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
