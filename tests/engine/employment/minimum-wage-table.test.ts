import { describe, expect, it } from 'vitest';
import { round2 } from '../../../src/engine/money';
import { MINIMUM_WAGE } from '../../../src/engine/employment/data/minimum-wage';
import { EMPLOYMENT_NORMS } from '../../../src/engine/employment/data/norms';
import {
  minimumWageFor,
  type MinimumWageRow,
  type MinimumWageTable,
} from '../../../src/engine/employment/minimum-wage';

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const row2026 = MINIMUM_WAGE.find((r) => r.year === 2026) as MinimumWageRow;
const last = MINIMUM_WAGE.at(-1) as MinimumWageRow;
const nextYear = last.year + 1;
const syntheticNext: MinimumWageRow = {
  ...last,
  year: nextYear,
  publishedOn: `${nextYear}-02-10`,
  effectsFrom: `${nextYear}-01-01`,
  effectsUntil: `${nextYear}-12-31`,
  monthly: last.monthly + 100,
  daily: last.daily + 3,
  annual: (last.monthly + 100) * 14,
};

describe('the minimum wage table', () => {
  it.each(MINIMUM_WAGE.map((r) => [r.year, r] as const))('%i is consistent', (year, r) => {
    expect(r.annual).toBe(r.monthly * 14);
    expect(Math.abs(r.daily * 30 - r.monthly)).toBeLessThanOrEqual(0.1);
    expect(r.effectsFrom).toBe(`${year}-01-01`);
    expect(r.effectsUntil).toBe(`${year}-12-31`);
    expect(r.publishedOn).toMatch(ISO);
    expect([`${year}`, `${year - 1}`]).toContain(r.publishedOn.slice(0, 4));
    expect(r.url.startsWith('https://www.boe.es/')).toBe(true);
    const norm = EMPLOYMENT_NORMS[r.norm];
    expect(norm.url).toBe(r.url);
    expect(norm.inForceSince > r.publishedOn).toBe(true);
    expect(norm.inForceUntil).toBe(r.effectsUntil);
  });

  it('runs over consecutive years without gaps', () => {
    const years = MINIMUM_WAGE.map((r) => r.year);
    expect(years).toEqual([2023, 2024, 2025, 2026, 2027]);
  });

  it('gives 2026 per fourteen and per twelve payments', () => {
    expect(row2026.annual).toBe(17094);
    expect(round2(row2026.annual / 14)).toBe(1221);
    expect(round2(row2026.annual / 12)).toBe(1424.5);
  });

  it('pays every loaded year from 1 January, as read in each decree', () => {
    expect(MINIMUM_WAGE.every((r) => r.retroactiveVerified)).toBe(true);
  });
});

describe('minimumWageFor', () => {
  it('finds a published year', () => {
    expect(minimumWageFor(2024, MINIMUM_WAGE)).toEqual({
      kind: 'published',
      row: MINIMUM_WAGE[1],
    });
  });

  it('never invents a year after the last decree: the last one is only a reference', () => {
    expect(minimumWageFor(nextYear, MINIMUM_WAGE)).toEqual({
      kind: 'not_published',
      year: nextYear,
      reference: last,
    });
  });

  it('says a year before the table is not loaded', () => {
    expect(minimumWageFor(2022, MINIMUM_WAGE)).toEqual({ kind: 'not_loaded', year: 2022 });
  });

  it('uses an injected next year once it is in the table', () => {
    const table: MinimumWageTable = [...MINIMUM_WAGE, syntheticNext];
    expect(minimumWageFor(nextYear, table)).toEqual({ kind: 'published', row: syntheticNext });
    expect(minimumWageFor(nextYear + 1, table)).toMatchObject({
      kind: 'not_published',
      reference: syntheticNext,
    });
  });

  it('with an empty table nothing is loaded', () => {
    expect(minimumWageFor(2026, [])).toEqual({ kind: 'not_loaded', year: 2026 });
  });
});
