import type { Metadata } from 'next';
import Link from 'next/link';

import { HikeIntro, HikeTimeline, STRAVA_NOTE } from '@/components/hikes';
import { siteConfig } from '@/config/siteConfig';

const description =
  'Every hiking trip I have logged: dates, days on the trail, distance and the highest point.';

// openGraph/twitter replace the root layout's objects, so restate them.
// The image comes from ./opengraph-image.tsx.
export const metadata: Metadata = {
  title: 'Hiking',
  description,
  openGraph: {
    type: 'website',
    url: '/hiking',
    siteName: siteConfig.name,
    title: `Hiking | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `Hiking | ${siteConfig.name}`,
    description,
  },
};

export default function HikingPage() {
  return (
    <div className='container py-16'>
      <Link
        href='/#hiking'
        className='text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        ← Home
      </Link>
      <div className='mt-8'>
        <HikeIntro as='h1' />
      </div>
      <div className='mt-12'>
        <HikeTimeline />
      </div>
      <p className='mt-10 text-xs text-muted-foreground'>{STRAVA_NOTE}</p>
    </div>
  );
}
