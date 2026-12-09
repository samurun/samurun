/**
 * Builds src/data/hikes.json from a Strava bulk export (Settings → My
 * Account → Download or Delete Your Account → Request your archive).
 * Uses the owner's own export rather than the Strava API, whose policy only
 * lets an app show an athlete's data to that athlete.
 *
 *   bun scripts/import-hikes.ts ~/Desktop/export_<id>
 *
 * Hike activities on consecutive days (Bangkok time) become one trip. Trip
 * names come from src/data/hike-names.json, keyed by the trip's start date;
 * the script lists any trip without a name so it can be added there (the
 * page shows unnamed trips with a placeholder title).
 * Only totals are written: no routes, coordinates, notes or activity ids.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const exportDir = process.argv[2];
if (!exportDir) {
  console.error('Usage: bun scripts/import-hikes.ts <strava-export-dir>');
  process.exit(1);
}

const BANGKOK_OFFSET_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** RFC 4180 CSV: quoted fields may hold commas, quotes and newlines. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += ch;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows;
}

const [header, ...records] = parseCsv(
  readFileSync(join(exportDir, 'activities.csv'), 'utf8'),
);

// The export repeats some column names (Distance is km first, then metres),
// so look columns up by name and occurrence.
function column(name: string, occurrence = 0) {
  const indexes = header.flatMap((h, i) => (h === name ? [i] : []));
  const index = indexes[occurrence];
  if (index === undefined) throw new Error(`Missing column: ${name}`);
  return index;
}
const col = {
  date: column('Activity Date'),
  type: column('Activity Type'),
  metres: column('Distance', 1),
  gain: column('Elevation Gain'),
  high: column('Elevation High'),
  moving: column('Moving Time'),
};

const num = (value: string | undefined) => Number(value) || 0;

/** "Jul 22, 2026, 10:06:55 AM" (UTC) → Bangkok calendar date "2026-07-22". */
function bangkokDate(value: string) {
  const utc = Date.parse(`${value.replace(/\s+/g, ' ')} UTC`);
  if (Number.isNaN(utc)) throw new Error(`Bad date: ${value}`);
  return new Date(utc + BANGKOK_OFFSET_MS).toISOString().slice(0, 10);
}

const activities = records
  .filter((r) => r[col.type] === 'Hike')
  .map((r) => ({
    date: bangkokDate(r[col.date]),
    km: num(r[col.metres]) / 1000,
    gain: num(r[col.gain]),
    high: num(r[col.high]),
    moving: num(r[col.moving]),
  }))
  .sort((a, b) => a.date.localeCompare(b.date));

type Activity = (typeof activities)[number];
const trips: Activity[][] = [];
for (const activity of activities) {
  const current = trips.at(-1);
  const last = current?.at(-1);
  const gapDays = last
    ? (Date.parse(activity.date) - Date.parse(last.date)) / DAY_MS
    : Infinity;
  if (current && gapDays <= 1) current.push(activity);
  else trips.push([activity]);
}

const dataFile = (name: string) =>
  fileURLToPath(new URL(`../src/data/${name}`, import.meta.url));

const namesPath = dataFile('hike-names.json');
const names: Record<string, string> = JSON.parse(
  readFileSync(namesPath, 'utf8'),
);

const round1 = (n: number) => Math.round(n * 10) / 10;
const output = trips.map((trip) => ({
  start: trip[0].date,
  end: trip.at(-1)!.date,
  name: names[trip[0].date] ?? null,
  distanceKm: round1(trip.reduce((n, a) => n + a.km, 0)),
  elevationGainM: Math.round(trip.reduce((n, a) => n + a.gain, 0)),
  highestPointM: Math.round(Math.max(...trip.map((a) => a.high))),
  movingTimeMin: Math.round(trip.reduce((n, a) => n + a.moving, 0) / 60),
}));

writeFileSync(
  dataFile('hikes.json'),
  `${JSON.stringify(output, null, 2)}\n`,
);

const unnamed = output.filter((t) => !t.name);
console.log(
  `Wrote ${output.length} trips (${output.length - unnamed.length} named) to src/data/hikes.json`,
);
for (const t of unnamed) {
  console.log(
    `  unnamed: ${t.start} → ${t.end}  ${t.distanceKm} km, +${t.elevationGainM} m, high ${t.highestPointM} m`,
  );
}
const unused = Object.keys(names).filter(
  (date) => !output.some((t) => t.start === date),
);
for (const date of unused) console.log(`  name with no trip: ${date}`);
