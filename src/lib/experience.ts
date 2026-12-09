export type Experience = {
  /** Path under `public/`; `null` shows a monogram instead. */
  logo: string | null;
  company: string;
  position: string;
  type: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  skills: string[];
  isRemote: boolean;
};

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

/** Parses the `'Jul 2019'` format used by `startDate` / `endDate`. */
function parseMonthYear(value: string): Date {
  const [month, year] = value.split(' ');
  const index = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  if (index === -1 || !year) throw new Error(`Invalid month-year: ${value}`);
  return new Date(Number(year), index, 1);
}

/**
 * Whole years actually worked: each role counts from its start month to its
 * end month (or `now` for the current role), the same span `calculateDuration`
 * shows per role. Overlapping roles are merged and gaps between roles are not
 * counted. Today's data: 69 months → 5.
 */
export function yearsOfExperience(
  entries: readonly Pick<Experience, 'startDate' | 'endDate'>[],
  now: Date = new Date(),
): number {
  const monthIndex = (d: Date) => d.getFullYear() * 12 + d.getMonth();
  const spans = entries
    .map((e) => [
      monthIndex(parseMonthYear(e.startDate)),
      monthIndex(e.endDate ? parseMonthYear(e.endDate) : now),
    ])
    .sort((a, b) => a[0] - b[0]);

  let months = 0;
  let [curStart, curEnd] = spans[0] ?? [0, 0];
  for (const [start, end] of spans.slice(1)) {
    if (start <= curEnd) {
      curEnd = Math.max(curEnd, end);
    } else {
      months += curEnd - curStart;
      [curStart, curEnd] = [start, end];
    }
  }
  months += curEnd - curStart;

  return Math.floor(months / 12);
}

/** Drops the legal suffix for on-page display: "Black Chip Solution Co., Ltd." → "Black Chip Solution". */
export function shortCompany(name: string) {
  return name.replace(/\s*(Company|Co\.?)\s*,?\s*Ltd\.?$/i, '').trim();
}
