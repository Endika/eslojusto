import { describe, expect, it } from 'vitest';
import { parseDate, toIso } from '../../../src/engine/date';
import { withdrawalEnd, withdrawalLimit } from '../../../src/engine/law/withdrawal';

describe('the withdrawal period', () => {
  it.each([
    ['2027-01-25', '2027-02-08'],
    ['2028-02-20', '2028-03-05'],
  ])('from %s ends fourteen days later', (start, end) => {
    expect(toIso(withdrawalEnd(parseDate(start)))).toBe(end);
  });

  it.each([
    ['2027-01-25', '2028-02-08'],
    ['2027-02-28', '2028-03-13'],
    ['2028-02-29', '2029-03-14'],
  ])('of a contract of %s without its terms ends at the latest on %s', (day, limit) => {
    expect(toIso(withdrawalLimit(parseDate(day)))).toBe(limit);
  });
});
