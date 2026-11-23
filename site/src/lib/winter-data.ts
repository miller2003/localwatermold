// County winter-freeze figures for the root pages (national build). Used by the winter research
// guide and the vacant-home guide so their tables always match the county pages they link to.
// Weather is the NOAA nClimGrid-Daily county average for DATA_META.weatherPeriod; housing is Census ACS.
import { STATE_SUMMARIES, countiesOf } from "./national";

interface Row {
  name: string; short: string; slug: string; pilot: boolean; population: number; housingUnits: number;
  vacancyPct: number; builtPre1960Pct: number; builtPre1980Pct: number; ownerPct: number;
  weather?: { pipeRiskNights: number; freezeNights: number; belowZeroNights: number; coldestTemp: number; coldestDate: string };
}

export interface WinterCounty {
  name: string; short: string; slug: string; state: string; abbr: string; stateSlug: string; url: string;
  population: number; housingUnits: number; vacancyPct: number; pre1960: number; pre1980: number;
  pipeNights: number; freezeNights: number; belowZeroNights: number; coldest: number; coldestDate: string;
}

// Every county that has a page and weather data.
export const WINTER_COUNTIES: WinterCounty[] = STATE_SUMMARIES.flatMap((s) =>
  (countiesOf(s.key) as unknown as Row[])
    .filter((c) => c.pilot && c.weather)
    .map((c) => ({
      name: c.name, short: c.short, slug: c.slug, state: s.name, abbr: s.abbr, stateSlug: s.slug,
      url: `/${s.slug}/counties/${c.slug}/`,
      population: c.population, housingUnits: c.housingUnits, vacancyPct: c.vacancyPct,
      pre1960: c.builtPre1960Pct, pre1980: c.builtPre1980Pct,
      pipeNights: c.weather!.pipeRiskNights, freezeNights: c.weather!.freezeNights,
      belowZeroNights: c.weather!.belowZeroNights, coldest: c.weather!.coldestTemp, coldestDate: c.weather!.coldestDate,
    })),
);

const sorted = (rows: WinterCounty[], key: (c: WinterCounty) => number, dir: 1 | -1 = -1) =>
  [...rows].sort((a, b) => dir * (key(a) - key(b)));

// One row per state, so a ranking isn't a list of five neighbouring counties.
export function onePerState(rows: WinterCounty[], n: number) {
  const seen = new Set<string>();
  const out: WinterCounty[] = [];
  for (const c of rows) {
    if (seen.has(c.abbr)) continue;
    seen.add(c.abbr);
    out.push(c);
    if (out.length === n) break;
  }
  return out;
}

export const label = (c: WinterCounty) => `${c.short}, ${c.abbr}`;
export const monthDay = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// Cold every winter: the most pipe-freeze nights (low of 20°F or colder) in an average year.
export const REGULAR_FREEZE = (min = 10000) => sorted(WINTER_COUNTIES.filter((c) => c.population >= min), (c) => c.pipeNights);

// Rarely this cold, but deep when it comes: few pipe-freeze nights a year, yet a coldest day of 5°F or lower
// in the period. Houses in these counties are least likely to have frost-proofed plumbing.
export const RARE_DEEP_FREEZE = (minPop = 50000) =>
  sorted(WINTER_COUNTIES.filter((c) => c.population >= minPop && c.pipeNights < 25 && c.coldest <= 5), (c) => c.coldest, 1);

// Seasonal and second homes: Census counts them as vacant. Where many homes sit empty and winters are hard,
// a burst pipe can run for weeks.
export const SEASONAL_FREEZE = (minVacancy = 25, minNights = 60) =>
  sorted(WINTER_COUNTIES.filter((c) => c.vacancyPct >= minVacancy && c.pipeNights >= minNights), (c) => c.vacancyPct);

// Old plumbing in a hard-freeze climate: the most pipe-freeze nights among counties where at least
// 45% of homes were built before 1960.
export const OLD_HOMES_FREEZE = (minPop = 25000, minPre1960 = 45) =>
  sorted(WINTER_COUNTIES.filter((c) => c.population >= minPop && c.pre1960 >= minPre1960 && c.pipeNights >= 30), (c) => c.pipeNights);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthLabel = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;

// The cold events that set each county's coldest day of the period, most widespread first.
export function coldestEvents(n = 5) {
  const counts = new Map<string, number>();
  for (const c of WINTER_COUNTIES) counts.set(c.coldestDate.slice(0, 7), (counts.get(c.coldestDate.slice(0, 7)) ?? 0) + 1);
  const all = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const top = all.slice(0, n).map(([ym, count]) => ({ ym, label: monthLabel(ym), count }));
  return { top, covered: top.reduce((s, e) => s + e.count, 0), total: WINTER_COUNTIES.length };
}

// Headline counts for the research guide.
export function winterSummary() {
  const all = WINTER_COUNTIES;
  const mild = all.filter((c) => c.pipeNights < 25);
  return {
    counties: all.length,
    belowZero: all.filter((c) => c.coldest <= 0).length,
    mild: mild.length,
    mildBelowZero: mild.filter((c) => c.coldest <= 0).length,
    mildTenOrLess: mild.filter((c) => c.coldest <= 10).length,
  };
}
