import Link from 'next/link';

import { HikeIntro, LatestHikes, trips } from './hikes';
import { LearnChevron } from './learn-chevron';
import { buttonVariants } from './ui/button';

import { cn } from '@/lib/utils';

/** Home teaser: totals and the latest trips; the full timeline is /hiking. */
export default function OffTheClock() {
  return (
    <section id='hiking' className='scroll-mt-14 border-b border-border/50'>
      <div className='container py-20'>
        <HikeIntro />
        <div className='mt-12'>
          <LatestHikes count={3} />
        </div>
        <Link
          href='/hiking'
          className={cn(
            buttonVariants({ variant: 'link' }),
            't-learn mt-6 gap-1 px-0 text-sm text-muted-foreground',
          )}
        >
          All {trips.length} trips <LearnChevron />
        </Link>
      </div>
    </section>
  );
}
