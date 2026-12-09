import type { Metadata } from 'next';
import Link from 'next/link';

import { HikeIntro, HikeTimeline, STRAVA_NOTE } from '@/components/hikes';

export const metadata: Metadata = {
  title: 'Hiking',
  description:
    'Every hiking trip I have logged: dates, days on the trail, distance and the highest point.',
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
