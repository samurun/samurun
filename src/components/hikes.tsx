import type { ReactNode } from 'react';

import RevealOnView from './reveal-on-view';

import { hikeTotals, nf, type Trip, tripDays, trips } from '@/lib/hikes';

export { trips };

// Shared by the home teaser (OffTheClock) and the /hiking page.
// Trips not yet named in hike-names.json get a placeholder title from their
// month.

const monthFormat = new Intl.DateTimeFormat('en', {
  month: 'short',
  timeZone: 'UTC',
});
const monthYearFormat = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "22 Jul", "12–14 Apr", "31 Jan – 2 Feb" (the year is on the group). */
function dateRange(t: Trip) {
  const start = new Date(t.start);
  const end = new Date(t.end);
  const day = (d: Date) => d.getUTCDate();
  const month = (d: Date) => monthFormat.format(d);
  if (t.start === t.end) return `${day(start)} ${month(start)}`;
  if (month(start) === month(end))
    return `${day(start)}–${day(end)} ${month(start)}`;
  return `${day(start)} ${month(start)} – ${day(end)} ${month(end)}`;
}

/** 301 → "5h 1m", 42 → "42m" */
function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h${m ? ` ${m}m` : ''}` : `${m}m`;
}

const tripName = (t: Trip) =>
  t.name ?? `Hike · ${monthYearFormat.format(new Date(t.start))}`;

const newestFirst = [...trips].sort((a, b) => b.start.localeCompare(a.start));

/** Newest year first, newest trip first within a year. */
const years = [
  ...newestFirst.reduce((byYear, t) => {
    const year = t.start.slice(0, 4);
    return byYear.set(year, [...(byYear.get(year) ?? []), t]);
  }, new Map<string, Trip[]>()),
];

const stats = [
  { value: nf.format(hikeTotals.trips), label: 'trips' },
  { value: nf.format(hikeTotals.days), label: 'days on the trail' },
  { value: `${nf.format(hikeTotals.hours)} h`, label: 'walking' },
  { value: `${nf.format(hikeTotals.km)} km`, label: 'on foot' },
  { value: `${nf.format(hikeTotals.climbedM)} m`, label: 'climbed' },
  { value: `${nf.format(hikeTotals.highestM)} m`, label: 'highest point' },
];

/** Hiking boot sole print: forefoot with chevron lugs, heel with bars. */
function BootPrint({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 14 24'
      fill='none'
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={className}
    >
      {/* Outline: forefoot, narrow arch, heel */}
      <path
        strokeWidth='1.2'
        d='M7 .8c3.3 0 5.6 2.6 5.6 6.4 0 2.6-1 4.3-2 5.6-.6.8-.8 1.6-.6 2.4.6 1.2.9 2.3.9 3.6 0 2.6-1.7 4.4-3.9 4.4s-3.9-1.8-3.9-4.4c0-1.3.3-2.4.9-3.6.2-.8 0-1.6-.6-2.4-1-1.3-2-3-2-5.6C1.4 3.4 3.7.8 7 .8Z'
      />
      {/* Lugs */}
      <path
        strokeWidth='1.4'
        d='M4.2 4.4 7 5.8l2.8-1.4M3.6 7.4 7 9.1l3.4-1.7M4.4 10.4 7 11.7l2.6-1.3M5 17.6h4M4.9 20.2h4.2'
      />
    </svg>
  );
}

function RevealOnLoad({ children }: { children: ReactNode }) {
  return <div className='t-stagger is-shown'>{children}</div>;
}

/**
 * Hiking intro: eyebrow, heading, blurb and the all-time totals. As a page
 * heading (h1, top of /hiking) it plays the texts reveal on load like the
 * Hero (.is-shown + @starting-style); as a section it reveals on scroll.
 */
export function HikeIntro({ as: Heading = 'h2' }: { as?: 'h1' | 'h2' }) {
  const Reveal = Heading === 'h1' ? RevealOnLoad : RevealOnView;
  return (
    <Reveal>
      <p className='t-stagger-line t-stagger-line--1 text-sm text-muted-foreground'>
        Off the clock
      </p>
      <Heading className='t-stagger-line t-stagger-line--2 mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl'>
        Up in the mountains
      </Heading>
      <p className='t-stagger-line t-stagger-line--3 mt-4 max-w-xl text-muted-foreground'>
        Away from the keyboard I hike, mostly multi-day trips across
        Thailand&apos;s national parks and mountains.
      </p>
      {/* Wrapper carries the stagger class: .t-stagger-line sets
          display: block and would override the list's flex. */}
      <div className='t-stagger-line t-stagger-line--4 mt-8'>
        <dl className='flex flex-wrap gap-x-10 gap-y-4'>
          {stats.map(({ value, label }) => (
            <div key={label} className='flex flex-col-reverse'>
              <dt className='text-sm text-muted-foreground'>{label}</dt>
              <dd className='text-3xl font-extrabold tracking-tight'>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

/**
 * One trip on the trail. `trail` draws the footprints down to the next
 * boot: 'row' into the next row, 'year' across the year gap (desktop only;
 * on mobile the year heading sits in between, so the trail breaks there).
 */
function TripItem({
  trip: t,
  trail,
  withYear = false,
}: {
  trip: Trip;
  trail?: 'row' | 'year';
  withYear?: boolean;
}) {
  const days = tripDays(t);
  const facts = [
    withYear ? `${dateRange(t)} ${t.end.slice(0, 4)}` : dateRange(t),
    `${days} ${days === 1 ? 'day' : 'days'}`,
    `${duration(t.movingTimeMin)} walking`,
    `${nf.format(t.distanceKm)} km`,
    `highest ${nf.format(t.highestPointM)} m`,
  ];
  return (
    <li className='relative py-3'>
      {/* Trail from under this boot (bullet spans 8–40px) to the top of the
          next one: 8px into the next row, or across the year gap (pb-10). */}
      {trail && (
        <span
          aria-hidden='true'
          className={`footprint-trail absolute top-10 -left-8 w-4 ${
            trail === 'year' ? 'hidden md:block md:-bottom-12' : '-bottom-2'
          }`}
        />
      )}
      {/* bg-background masks the trail behind the boot. */}
      <span
        aria-hidden='true'
        className='absolute top-2 -left-[33px] bg-background px-0.5 py-1'
      >
        <BootPrint className='block h-6 w-3.5 text-foreground' />
      </span>
      <p
        className={t.name ? 'font-medium' : 'font-medium text-muted-foreground'}
      >
        {tripName(t)}
      </p>
      {/* Each fact stays on one line; wraps only between them. */}
      <p className='mt-0.5 flex flex-wrap gap-x-1.5 text-xs text-muted-foreground'>
        {facts.map((fact, i) => (
          <span key={fact} className='whitespace-nowrap'>
            {i > 0 && <span aria-hidden='true'>· </span>}
            {fact}
          </span>
        ))}
      </p>
    </li>
  );
}

/** The latest few trips on one trail, dates with their year. */
export function LatestHikes({ count }: { count: number }) {
  const latest = newestFirst.slice(0, count);
  return (
    <ol className='relative pl-9'>
      {latest.map((t, i) => (
        <TripItem
          key={t.start}
          trip={t}
          trail={i < latest.length - 1 ? 'row' : undefined}
          withYear
        />
      ))}
    </ol>
  );
}

/** Every trip, grouped by year, on a trail of footprints (.footprint-trail
    in globals.css) walking up toward the latest trip. */
export function HikeTimeline() {
  return (
    <ol>
      {years.map(([year, yearTrips], yi) => {
        const lastYear = yi === years.length - 1;
        return (
          <li key={year} className='grid gap-x-10 md:grid-cols-[8rem_1fr]'>
            <div className='pb-2 md:pb-0 md:pt-1.5'>
              <div className='md:sticky md:top-20'>
                <h2 className='text-2xl font-extrabold tracking-tight'>
                  {year}
                </h2>
                <p className='text-sm text-muted-foreground'>
                  {yearTrips.length} {yearTrips.length === 1 ? 'trip' : 'trips'}
                </p>
              </div>
            </div>
            <ol className={`relative pl-9 ${lastYear ? '' : 'pb-10'}`}>
              {yearTrips.map((t, ti) => {
                const lastInYear = ti === yearTrips.length - 1;
                return (
                  <TripItem
                    key={t.start}
                    trip={t}
                    trail={!lastInYear ? 'row' : lastYear ? undefined : 'year'}
                  />
                );
              })}
            </ol>
          </li>
        );
      })}
    </ol>
  );
}

export const STRAVA_NOTE = 'Numbers from my Strava activity export.';
