import { describe, expect, it } from 'vitest';
import { addMonthsClamped, parseDate, type CivilDate } from '../../../src/engine/date';
import { costCap } from '../../../src/engine/credit/cost-cap';
import { CREDIT_NORMS } from '../../../src/engine/credit/data/norms';
import { reviewCredit } from '../../../src/engine/credit/review';
import type { CreditInput } from '../../../src/engine/credit/types';
import { DEPS } from '../../credit/fixtures';
import { loan } from './input';

const DAY = parseDate('2027-02-25');
const DAY_BEFORE = parseDate('2027-02-24');
const TODAY = parseDate('2027-06-01');

const cap = (change: Partial<CreditInput>, today: CivilDate = TODAY) =>
  costCap(loan(change), today, CREDIT_NORMS);
const keys = (change: Partial<CreditInput>, today?: CivilDate) =>
  cap(change, today)?.calculation.map((p) => p.key.replace('information.cost_cap.', ''));
const varsOf = (change: Partial<CreditInput>, key: string, today?: CivilDate) =>
  cap(change, today)?.calculation.find((p) => p.key === `information.cost_cap.${key}`)?.vars;

// `count` equal instalments, a month apart from a month after the drawdown.
const credit = (
  principal: number,
  count: number,
  amount: number,
  change: Partial<CreditInput> = {},
): Partial<CreditInput> => ({
  agreedOn: DAY,
  drawnOn: DAY,
  principal,
  netDisbursed: null,
  charges: [],
  declaredApr: null,
  instalments: {
    kind: 'regular',
    count,
    amount,
    frequency: 'monthly',
    firstDueOn: addMonthsClamped(DAY, 1),
  },
  ...change,
});
// One payment a year on: its APR is what is paid over what was lent.
const yearly = (paid: number, change: Partial<CreditInput> = {}) =>
  credit(10_000, 1, paid, {
    instalments: {
      kind: 'schedule',
      rows: [{ dueOn: addMonthsClamped(DAY, 12), amount: paid }],
    },
    ...change,
  });

describe('the cap on the APR of a new contract', () => {
  it.each([
    [12_200, 'within', 22],
    [12_204, 'within', 22.04],
    [12_205, 'above', 22.05],
  ])('10.000 € that cost %s € a year on are %s it', (paid, position, percent) => {
    expect(keys(yearly(paid))?.slice(0, 2)).toEqual(['limit', position]);
    expect(varsOf(yearly(paid), position)).toEqual({ apr: { percent } });
  });

  it('says what a breach means, resting on arts. 70.1 and 75', () => {
    expect(keys(yearly(12_500))).toEqual(['limit', 'above', 'breach', 'high_cost']);
    expect(varsOf(yearly(12_500), 'limit')).toEqual({
      since: { date: '2027-02-25' },
      cap: { percent: 22 },
    });
    expect(varsOf(yearly(12_500), 'breach')).toEqual({ rate: { percent: 11 } });
    expect(cap(yearly(12_500))?.rules).toEqual(['cost_limit', 'tae_caps', 'cost_limit_breach']);
    expect(cap(yearly(12_000))?.rules).toEqual(['cost_limit', 'tae_caps']);
  });

  it('counts an insurance the lender did not require', () => {
    const insurance = { premium: 500, single: true, financed: false, required: false };
    expect(keys(yearly(12_000))).toEqual(['limit', 'within']);
    expect(keys(yearly(12_000, { insurance }))?.[1]).toBe('above');
  });

  it('tells both results when they turn on the day of the balloon', () => {
    const balloon = (amount: number) =>
      credit(10_000, 11, 100, { balloon: { amount, dueOn: null } });
    expect(keys(balloon(10_850))).toEqual(['limit', 'depends', 'breach', 'high_cost']);
    expect(varsOf(balloon(10_850), 'depends')).toEqual({
      lowest: { percent: 20.59 },
      highest: { percent: 22.55 },
    });
    // 11 payments of 100 € and 10.983 € a month after give 22,00 %.
    expect(varsOf(balloon(10_983), 'depends')).toMatchObject({ lowest: { percent: 22 } });
    // Over the cap on either day, the figure given is the one that holds on both.
    const above = varsOf(balloon(12_500), 'above') as { apr: { percent: number } };
    const dated = (dueOn: CivilDate) =>
      varsOf(credit(10_000, 11, 100, { balloon: { amount: 12_500, dueOn } }), 'above');
    expect(dated(addMonthsClamped(DAY, 12))).toEqual(above);
    expect(dated(addMonthsClamped(DAY, 11))).not.toEqual(above);
  });

  it('reads the stated APR without instalments, and only the cap without either', () => {
    const none = (declaredApr: number | null) =>
      credit(10_000, 1, 1, { instalments: null, declaredApr });
    expect(varsOf(none(24.9), 'above')).toEqual({ apr: { percent: 24.9 } });
    expect(keys({ ...none(24.9), principal: 1_000 })).toEqual([
      'limit',
      'above',
      'breach',
      'high_cost',
    ]);
    expect(keys(none(null))).toEqual(['limit']);
    expect(cap(none(null))?.rules).toEqual(['cost_limit', 'tae_caps']);
  });
});

describe('a small purchase over the cap', () => {
  it.each([
    ['1.500 € in 11 months', credit(1_500, 11, 160), true],
    ['1.500,01 €', credit(1_500.01, 11, 160), false],
    ['12 months', credit(1_500, 12, 150), false],
  ])('%s', (_, change, told) => {
    expect(keys(change)?.[1]).toBe('above');
    expect(keys(change)?.includes('small_purchase')).toBe(told);
  });

  it('puts 7 % of the credit beside what it costs', () => {
    expect(varsOf(credit(1_500, 11, 160), 'small_purchase')).toEqual({
      allowance: { euros: 105 },
      cost: { euros: 260 },
    });
  });

  it('never for a card, whose APR is worked out over a year', () => {
    const card = { limit: 1_000, nominalRate: 24, annualFee: 0, minimumPayment: 60, balance: 0 };
    const change = credit(1_000, 1, 1, { product: 'revolving', instalments: null, card });
    expect(keys(change)).toEqual(['limit', 'above', 'breach', 'high_cost']);
  });
});

describe('the cap on the rate of a card from before the decree', () => {
  const card = (nominalRate: number, day = '2020-05-10'): Partial<CreditInput> => ({
    product: 'revolving',
    agreedOn: parseDate(day),
    drawnOn: parseDate(day),
    instalments: null,
    card: { limit: 3_000, nominalRate, annualFee: 0, minimumPayment: 60, balance: 0 },
  });

  it.each([
    [22, ['card']],
    [22.01, ['card', 'card_above']],
  ])('a rate of %s %%', (rate, expected) => {
    expect(keys(card(rate))).toEqual(expected);
    expect(varsOf(card(rate), 'card')).toEqual({
      since: { date: '2027-02-25' },
      cap: { percent: 22 },
      rate: { percent: rate },
    });
    expect(cap(card(rate))?.rules).toEqual(['card_rate_cap']);
  });

  it('reads the rate of the contract when the card was not entered', () => {
    expect(varsOf({ ...card(1), card: null, nominalRate: 23 }, 'card')).toMatchObject({
      rate: { percent: 23 },
    });
  });

  it.each([
    ['before the caps start', card(24), DAY_BEFORE, false],
    ['on the day they start', card(24), DAY, true],
    ['a card of the last day before the decree', card(24, '2027-01-24'), TODAY, true],
    ['a card of the first day of the decree', card(24, '2027-01-25'), TODAY, false],
    ['a loan', { agreedOn: parseDate('2020-05-10') }, TODAY, false],
    ['a loan of the day before the caps', yearly(12_500, { agreedOn: DAY_BEFORE }), TODAY, false],
  ])('%s', (_, change, today, told) => {
    expect(cap(change, today) !== null).toBe(told);
  });

  it.each(['2005-05-10', '2020-05-10'])(
    'is the first block of a card of %s, out of the total',
    (day) => {
      const r = reviewCredit(loan(card(24, day)), TODAY, DEPS);
      if (!r.ok) throw new Error(JSON.stringify(r.errors));
      const [first] = r.review.information;
      expect(first?.id).toBe('cost_cap');
      expect(first?.sources.map((s) => s.id)).toEqual(['card_rate_cap']);
      expect(r.review.totals.overCharged).toEqual({ counted: 0, upTo: 0 });
    },
  );
});
