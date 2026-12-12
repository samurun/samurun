import { ImageResponse } from 'next/og';

import { siteConfig } from '@/config/siteConfig';
import { hikeTotals, nf } from '@/lib/hikes';

export const alt = 'Up in the mountains: my hiking log';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const stats = [
  { value: nf.format(hikeTotals.trips), label: 'trips' },
  { value: `${nf.format(hikeTotals.km)} km`, label: 'on foot' },
  { value: `${nf.format(hikeTotals.climbedM)} m`, label: 'climbed' },
  { value: `${nf.format(hikeTotals.highestM)} m`, label: 'highest point' },
];

/** One footprint: a forefoot and a heel, like the site's trail. */
function Print({ x, y, flip }: { x: number; y: number; flip: boolean }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        transform: `rotate(${flip ? 12 : -12}deg)`,
      }}
    >
      <div
        style={{
          width: 22,
          height: 30,
          borderRadius: 999,
          background: '#3f3f3f',
        }}
      />
      <div
        style={{
          width: 16,
          height: 18,
          borderRadius: 999,
          background: '#3f3f3f',
        }}
      />
    </div>
  );
}

// A trail of prints walking up the right edge.
const trail = Array.from({ length: 6 }, (_, i) => ({
  x: 1040 + (i % 2 ? 34 : 0),
  y: 520 - i * 92,
  flip: i % 2 === 1,
}));

export default function HikingOpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        background: '#0a0a0a',
        color: '#fafafa',
      }}
    >
      {trail.map((p, i) => (
        <Print key={i} {...p} />
      ))}
      <div style={{ fontSize: 28, color: '#a3a3a3' }}>
        {`Off the clock · ${siteConfig.name}`}
      </div>
      <div
        style={{
          marginTop: 12,
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        Up in the mountains
      </div>
      <div style={{ display: 'flex', gap: 56, marginTop: 56 }}>
        {stats.map(({ value, label }) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1 }}>
              {value}
            </div>
            <div style={{ fontSize: 26, color: '#a3a3a3' }}>{label}</div>
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
