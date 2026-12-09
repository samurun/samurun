'use client';

import Image from 'next/image';

import { type NowPlaying, useSpotifyQuery } from '@/hooks/use-spotify-query';
import { SpotifyIcon } from './icons';
import { cn } from '@/lib/utils';

// Skeleton layer of the transitions.dev "Skeleton loader and reveal": its
// direct children pulse (.is-pulsing) until the data arrives.
const SpotifySkeleton = () => (
  <div
    aria-hidden='true'
    className='t-skel-skeleton is-pulsing border border-border/50 p-2.5 bg-card/50 rounded-lg flex items-center gap-3'
  >
    <div className='size-8 bg-secondary rounded-md' />
    <div className='space-y-1'>
      <div className='w-24 h-3 bg-secondary rounded' />
      <div className='w-16 h-2 bg-secondary rounded' />
    </div>
  </div>
);

const StatusIndicator = () => (
  <div aria-hidden='true' className='relative flex h-2 w-2'>
    <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75'></span>
    <span className='relative inline-flex rounded-full h-2 w-2 bg-success'></span>
  </div>
);

const NotPlaying = () => (
  <>
    <SpotifyIcon className='size-6 text-muted-foreground' />
    <p className='text-xs text-muted-foreground'>Not Playing</p>
  </>
);

export default function SpotifyPlayer() {
  const { data, isLoading } = useSpotifyQuery<NowPlaying>('now-playing');

  // Both layers stay mounted so .is-revealed can cross-fade between them.
  // The styled box sits inside .t-skel-content so its own transition-colors
  // isn't overridden by the layer's opacity/filter transition.
  return (
    <div
      className={cn('t-skel t-skel--stack', !isLoading && 'is-revealed')}
      aria-busy={isLoading}
    >
      <SpotifySkeleton />
      <div className='t-skel-content'>
        <div className='group border border-border/50 p-2.5 bg-card/50 hover:bg-card transition-colors rounded-lg h-full flex items-center gap-3'>
          {isLoading ? null : data?.isPlaying && data.song ? (
            <>
              <div className='size-8 relative rounded-md overflow-hidden'>
                <Image
                  fill
                  src={data.song.albumImageUrl}
                  alt={data.song.title}
                  className='object-cover'
                  sizes='32px'
                />
              </div>
              <div className='text-start'>
                <div className='flex items-center gap-2'>
                  <StatusIndicator />
                  <p className='text-[11px] font-semibold tracking-tight line-clamp-1 max-w-30'>
                    {data.song.title}
                  </p>
                </div>
                <p className='text-[10px] text-muted-foreground'>
                  {data.song.artist}
                </p>
              </div>
            </>
          ) : (
            <NotPlaying />
          )}
        </div>
      </div>
    </div>
  );
}
