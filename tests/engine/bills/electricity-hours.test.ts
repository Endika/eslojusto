import { describe, expect, it } from 'vitest';
import { parseDate } from '../../../src/engine/date';
import { TOLL_HOLIDAYS } from '../../../src/engine/bills/data/holidays-20td';
import { energyPeriodAt } from '../../../src/engine/bills/electricity-hours';

const at = (day: string, hour: number) => energyPeriodAt(parseDate(day), hour, TOLL_HOLIDAYS);

describe('the 2.0TD period of an hour', () => {
  it('says so for a year the calendar has not loaded', () => {
    expect(at('2099-01-05', 12)).toBe('missing');
  });

  it('is P3 all day on the 2027 holidays of a fixed date that no region may replace', () => {
    expect(at('2027-11-01', 12)).toBe('p3');
    expect(at('2027-12-06', 12)).toBe('p3');
    // Good Friday has no fixed date, and the Monday after 15 August may be replaced.
    expect(at('2027-03-26', 12)).toBe('p1');
    expect(at('2027-08-16', 12)).toBe('p1');
  });
});
