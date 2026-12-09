'use client';

import { useEffect, useRef } from 'react';

import { type NowPlaying, useSpotifyQuery } from '@/hooks/use-spotify-query';
import type { LatestPush } from '@/lib/github';

type Sources = {
  job: string;
  push: LatestPush | null;
  song: NowPlaying['song'] | null;
};

const LINE_CLASS = 't-think-text';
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

function buildStates({ job, push, song }: Sources): string[] {
  const states = [job];
  if (push) states.push(`Last push · ${push.repo} · ${timeAgo(push.pushedAt)}`);
  if (song) states.push(`Listening · ${song.title} — ${song.artist}`);
  return states;
}

/**
 * Reads a `--think-*` duration from :root so JS timing follows the CSS.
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
 * Live status line under the hero copy. Cycles through the current role,
 * the latest GitHub push and what's playing on Spotify using the
 * transitions.dev "Thinking states" transition (shimmer while a state holds,
 * blurred swap to the next one).
 */
export default function HeroStatus({
  job,
  push,
}: {
  job: string;
  push: LatestPush | null;
}) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const sourcesRef = useRef<Sources>({ job, push, song: null });

  // Same query (and cache entry) as the header equalizer.
  const { data } = useSpotifyQuery<NowPlaying>('now-playing', {
    refetchInterval: 30_000,
    refetchIntervalInBackground: false,
  });
  const song = data?.isPlaying ? data.song : null;

  // The cycle reads the latest sources on every swap instead of restarting.
  useEffect(() => {
    sourcesRef.current = { job, push, song };
  }, [job, push, song]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    // React renders only the first line. Every later line is created
    // here, as in the reference orchestration, so React never reconciles
    // the nodes this effect adds and removes.
    box.querySelectorAll(`.${LINE_CLASS}.is-exit`).forEach((n) => n.remove());
    let live = box.querySelector<HTMLSpanElement>(
      `.${LINE_CLASS}:not(.is-exit)`,
    );
    let index = 0;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    const cycle = () => {
      later(() => {
        const states = buildStates(sourcesRef.current);
        if (!live || states.length < 2) return cycle();

        const swap = cssMs('--think-swap', 150);
        const gap = cssMs('--think-gap', 50);
        const leaving = live;
        index = (index + 1) % states.length;
        const text = states[index];

        leaving.classList.add('is-exit');

        const next = document.createElement('span');
        next.className = `${LINE_CLASS} is-enter-start`;
        next.textContent = text;
        next.setAttribute('data-text', text);
        box.appendChild(next);
        live = next;

        const release = () => {
          void next.offsetWidth; // flush the enter-start rest state
          next.classList.remove('is-enter-start');
        };
        if (gap > 0) later(release, gap);
        else release();

        later(() => {
          leaving.remove();
          cycle();
        }, swap + gap);
      }, cssMs('--think-hold', 3500));
    };

    cycle();
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  return (
    <p className='flex max-w-xl items-center gap-2.5 rounded-lg border border-border/60 bg-secondary/40 px-3.5 py-2 font-mono text-xs sm:text-sm'>
      <span aria-hidden='true' className='text-muted-foreground'>
        &gt;
      </span>
      {/* Screen readers get the stable line; the cycling copy is visual. */}
      <span className='sr-only'>{job}</span>
      <span
        ref={boxRef}
        aria-hidden='true'
        className='t-think t-think--fill min-w-0 flex-1'
      >
        <span className='t-think-sizer'>&nbsp;</span>
        <span className={LINE_CLASS} data-text={job}>
          {job}
        </span>
      </span>
    </p>
  );
}
