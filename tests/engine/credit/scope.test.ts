import { describe, expect, it } from 'vitest';
import { parseDate } from '../../../src/engine/date';
import { scope, scopePhrases } from '../../../src/engine/credit/scope';
import type { CreditInput } from '../../../src/engine/credit/types';
import { loan } from './input';

const FULL = { inScope: true, indicatorOnly: false };
const reach = (change: Partial<CreditInput>) => scope(loan(change));

describe('credit scope', () => {
  it.each([
    ['2011-09-24', { inScope: false, reason: 'before_lcc' }],
    ['2011-09-25', FULL],
  ])('a loan concluded on %s', (day, expected) => {
    expect(reach({ agreedOn: parseDate(day) })).toEqual(expected);
  });

  it.each([
    ['2027-01-24', 199.99, { inScope: false, reason: 'under_200' }],
    ['2027-01-24', 200, FULL],
    ['2027-01-24', 100_000.01, FULL],
    ['2027-01-25', 199.99, FULL],
    ['2027-01-25', 100_000, FULL],
    ['2027-01-25', 100_000.01, { inScope: false, reason: 'over_100k' }],
  ])('a credit concluded on %s of %s €', (day, principal, expected) => {
    expect(reach({ agreedOn: parseDate(day), principal })).toEqual(expected);
  });

  it.each([
    ['business', { purpose: 'business' }],
    ['over_100k', { agreedOn: parseDate('2027-01-25'), principal: 150_000 }],
  ] as const)('stops a credit at the door: %s', (reason, change) => {
    expect(reach(change)).toEqual({ inScope: false, reason });
    expect(scopePhrases(reach(change))).toEqual([{ key: `scope.${reason}` }]);
  });
});
