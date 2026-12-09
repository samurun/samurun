'use client';

import { useEffect, useRef, useState } from 'react';

import { type NowPlaying, useSpotifyQuery } from '@/hooks/use-spotify-query';
import type { LatestPush } from '@/lib/github';

type Sources = {
  job: string;
  push: LatestPush | null;
  song: NowPlaying['song'] | null;
};

type Entry = { cmd: string; out: string };

const relativeTime = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

/** "2 hours ago", "yesterday", … — computed in the browser so it stays fresh. */
function timeAgo(iso: string): string {
  const minutes = Math.round((new Date(iso).getTime() - Date.now()) / 60_000);
  if (Math.abs(minutes) < 60) return relativeTime.format(minutes, 'minute');
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return relativeTime.format(hours, 'hour');
  const days = Math.round(hours / 24);
  if (Math.abs(days) < 30) return relativeTime.format(days, 'day');
  return relativeTime.format(Math.round(days / 30), 'month');
}

function buildEntries({ job, push, song }: Sources): Entry[] {
  const entries = [{ cmd: 'whoami', out: job }];
  if (push)
    entries.push({
      cmd: 'git log -1',
      out: `pushed ${push.repo} · ${timeAgo(push.pushedAt)}`,
    });
  if (song)
    entries.push({
      cmd: 'now-playing',
      out: `♪ ${song.title} — ${song.artist}`,
    });
  return entries;
}

/**
 * Reads a `--term-*` duration from :root so JS timing follows the CSS.
 * Handles both units: the CSS minifier rewrites `3500ms` as `3.5s`.
 */
function cssMs(name: string, fallback: number): number {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const value = parseFloat(raw);
  if (!Number.isFinite(value)) return fallback;
  return raw.endsWith('ms') ? value : raw.endsWith('s') ? value * 1000 : value;
}

/**
 * Small terminal under the hero copy. It types a command, prints its
 * output, holds, then moves on: the current role, the latest GitHub push
 * and what's playing on Spotify (only while something plays).
 *
 * The server renders the first command already run, so the box is never
 * empty, and it is always two lines tall so nothing below it moves.
 */
export default function HeroStatus({
  job,
  push,
}: {
  job: string;
  push: LatestPush | null;
}) {
  const [entry, setEntry] = useState<Entry>({ cmd: 'whoami', out: job });
  const [typed, setTyped] = useState('whoami'.length);
  const [shown, setShown] = useState(true);
  const indexRef = useRef(0);
  const sourcesRef = useRef<Sources>({ job, push, song: null });

  // Same query (and cache entry) as the header equalizer.
  const { data } = useSpotifyQuery<NowPlaying>('now-playing', {
    refetchInterval: 30_000,
    refetchIntervalInBackground: false,
  });
  const song = data?.isPlaying ? data.song : null;

  // The cycle reads the latest sources at each new command.
  useEffect(() => {
    sourcesRef.current = { job, push, song };
  }, [job, push, song]);

  // One step per timer: type a character, print the output, or (after
  // the hold) start the next command.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let id: number;
    if (typed < entry.cmd.length) {
      id = window.setTimeout(
        () => setTyped(reduce.matches ? entry.cmd.length : typed + 1),
        cssMs('--term-type', 35),
      );
    } else if (!shown) {
      id = window.setTimeout(() => setShown(true), 120);
    } else {
      id = window.setTimeout(
        () => {
          const entries = buildEntries(sourcesRef.current);
          indexRef.current = (indexRef.current + 1) % entries.length;
          // A new object even when it's the same command, so a lone
          // entry still re-arms this timer and picks up new sources later.
          setEntry({ ...entries[indexRef.current] });
          if (entries.length > 1) {
            setTyped(0);
            setShown(false);
          }
        },
        cssMs('--term-hold', 3500),
      );
    }
    return () => window.clearTimeout(id);
  }, [entry, typed, shown]);

  return (
    <div className='max-w-xl overflow-hidden rounded-lg border border-border/60 bg-secondary/40 font-mono text-xs sm:text-sm'>
      <div
        aria-hidden='true'
        className='flex items-center gap-1.5 border-b border-border/60 px-3.5 py-2'
      >
        <span className='size-2 rounded-full bg-muted-foreground/30' />
        <span className='size-2 rounded-full bg-muted-foreground/30' />
        <span className='size-2 rounded-full bg-muted-foreground/30' />
        <span className='ml-2 text-[0.6875rem] text-muted-foreground'>
          ~/samurun
        </span>
      </div>
      {/* Screen readers get the stable line; the cycling copy is visual. */}
      <p className='sr-only'>Currently {job}</p>
      <div aria-hidden='true' className='px-3.5 py-2.5 leading-relaxed'>
        <p className='truncate'>
          <span className='text-success'>~ $</span> {entry.cmd.slice(0, typed)}
          <span className='t-term-cursor text-muted-foreground' />
        </p>
        <p
          className='t-term-out truncate text-muted-foreground'
          data-hidden={shown ? undefined : ''}
        >
          {/* The zero-width space keeps the line's height when empty. */}
          {entry.out}&#8203;
        </p>
      </div>
    </div>
  );
}
