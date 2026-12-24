import { describe, expect, it } from 'vitest';
import { parseDate } from '../../../src/engine/date';
import { CREDIT_NORMS } from '../../../src/engine/credit/data/norms';
import type { CreditFinding } from '../../../src/engine/credit/finding';
import type { CreditInput } from '../../../src/engine/credit/types';
import { checkWithdrawal } from '../../../src/engine/credit/withdrawal';
import { loan } from './input';

const withdraw = (change: Partial<CreditInput>, today: string): CreditFinding => {
  const item = checkWithdrawal(loan(change), parseDate(today), CREDIT_NORMS);
  if (item.kind !== 'single') throw new Error('expected a single reading');
  return item.finding;
};

const oct1 = { agreedOn: parseDate('2026-10-01'), drawnOn: parseDate('2026-10-01') };

describe('item 4: the withdrawal period', () => {
  it('ends 14 calendar days after the contract: 01-10 → 15-10', () => {
    expect(withdraw(oct1, '2026-10-09')).toMatchObject({
      status: 'open',
      lastDay: '2026-10-15',
      daysLeft: 6,
    });
    expect(withdraw(oct1, '2026-10-15')).toMatchObject({ status: 'open', daysLeft: 0 });
  });

  it('has ended the day after', () => {
    const f = withdraw(oct1, '2026-10-16');
    expect(f).toMatchObject({ status: 'ended', lastDay: '2026-10-15', daysLeft: null });
    expect(f.calculation[1]).toEqual({
      key: 'withdrawal.ended',
      vars: { day: { date: '2026-10-15' } },
    });
  });

  it('runs from the later arrival of the terms: 05-10 → 19-10', () => {
    const f = withdraw({ ...oct1, infoReceivedOn: parseDate('2026-10-05') }, '2026-10-09');
    expect(f).toMatchObject({ status: 'open', lastDay: '2026-10-19', daysLeft: 10 });
    expect(f.calculation[0]?.key).toBe('withdrawal.start_on_terms');
  });

  it('has not started while the terms have not arrived', () => {
    const f = withdraw({ ...oct1, infoReceived: false }, '2026-10-09');
    expect(f).toMatchObject({ id: 'withdrawal', status: 'not_started', lastDay: null });
    expect(f.calculation).toStrictEqual([
      { key: 'withdrawal.not_started' },
      { key: 'withdrawal.effects' },
    ]);
  });

  it('counts from the contract when the day of receipt is unknown, and says so', () => {
    const f = withdraw({ ...oct1, infoReceived: null }, '2026-10-09');
    expect(f.lastDay).toBe('2026-10-15');
    expect(f.calculation.map((p) => p.key)).toContain('withdrawal.receipt_unknown');
  });

  it.each([
    [
      'terms of unknown receipt, with the day given',
      { infoReceived: null, infoReceivedOn: parseDate('2026-10-05') },
    ],
  ])('does not say the receipt is unknown for %s', (_, change) => {
    expect(
      withdraw({ ...oct1, ...change }, '2026-10-09').calculation.map((p) => p.key),
    ).not.toContain('withdrawal.receipt_unknown');
  });

  it('says sending is enough and what follows, citing art. 28 and the counting of days', () => {
    const f = withdraw(oct1, '2026-10-09');
    expect(f.calculation).toStrictEqual([
      { key: 'withdrawal.start', vars: { day: { date: '2026-10-01' } } },
      {
        key: 'withdrawal.days_left',
        vars: { days: { days: 6 }, day: { date: '2026-10-15' } },
      },
      { key: 'withdrawal.send_by' },
      { key: 'withdrawal.effects' },
    ]);
    expect(f.sources.map((s) => s.id)).toEqual(['withdrawal', 'period_count']);
  });
});

describe('the withdrawal period under RDL 44/2026', () => {
  // Concluded on 28-02-2027: twelve months are 28-02-2028, and 14 days later, in a leap year,
  // 13-03-2028.
  const feb28 = { agreedOn: parseDate('2027-02-28'), drawnOn: parseDate('2027-02-28') };
  const LIMIT = { day: { date: '2028-03-13' } };
  const keys = (f: CreditFinding) => f.calculation.map((p) => p.key);

  it.each([
    ['2028-03-13', 'not_started', ['withdrawal.not_started', 'withdrawal.outer_limit']],
    ['2028-03-14', 'review_it', ['withdrawal.outer_limit_passed']],
  ])('without the terms, on %s it is %s', (today, status, first) => {
    const f = withdraw({ ...feb28, infoReceived: false }, today);
    expect(f).toMatchObject({ id: 'withdrawal', status, lastDay: null });
    expect(keys(f)).toEqual([...first, 'withdrawal.effects', 'withdrawal.linked_purchase']);
    expect(f.calculation[first.length - 1]?.vars).toEqual(LIMIT);
    expect(f.sources.map((s) => s.id)).toEqual([
      'withdrawal_rdl44',
      'period_count',
      'withdrawal_cap_12m',
    ]);
  });

  it.each([
    ['2028-03-13', { status: 'open', lastDay: '2028-03-27' }],
    ['2028-03-14', { status: 'review_it', lastDay: null }],
  ])('terms that arrive on %s', (day, expected) => {
    const f = withdraw({ ...feb28, infoReceivedOn: parseDate(day) }, '2028-03-20');
    expect(f).toMatchObject(expected);
  });

  it('runs 14 days from the terms as before, with what a financed purchase adds', () => {
    const f = withdraw(feb28, '2027-03-14');
    expect(f).toMatchObject({ status: 'open', lastDay: '2027-03-14', daysLeft: 0 });
    expect(keys(f).slice(-2)).toEqual(['withdrawal.effects', 'withdrawal.linked_purchase']);
    expect(f.sources.map((s) => s.id)).toEqual(['withdrawal_rdl44', 'period_count']);
    expect(keys(withdraw({ ...feb28, product: 'revolving' }, '2027-03-14'))).not.toContain(
      'withdrawal.linked_purchase',
    );
  });

  it('has no limit for a contract of the day before the decree', () => {
    const jan24 = { agreedOn: parseDate('2027-01-24'), drawnOn: parseDate('2027-01-24') };
    expect(withdraw({ ...jan24, infoReceived: false }, '2030-01-01').status).toBe('not_started');
    const late = withdraw({ ...jan24, infoReceivedOn: parseDate('2028-06-01') }, '2028-06-02');
    expect(late).toMatchObject({ status: 'open', lastDay: '2028-06-15' });
  });
});
