import { describe, expect, it } from 'vitest';
import { parseDate } from '../../../src/engine/date';
import { BE1904 } from '../../../src/engine/credit/data/be1904';
import { RATES_TO_AUGUST } from './rates-to-august';
import { CREDIT_SOURCES } from '../../../src/engine/credit/data/sources';
import {
  averageRateIndicator,
  band,
  cardPayoff,
  loanSeries,
  type ComparedApr,
  type IndicatorDeps,
} from '../../../src/engine/credit/indicator';
import type { SourceTable } from '../../../src/engine/credit/norms';
import type { CreditProduct } from '../../../src/engine/credit/types';

const DEPS: IndicatorDeps = { sources: CREDIT_SOURCES, rates: BE1904 };

const TO_AUGUST: IndicatorDeps = { ...DEPS, rates: RATES_TO_AUGUST };

const declared = (value: number): ComparedApr => ({ value, origin: 'declared' });

const indicate = (
  product: CreditProduct,
  agreedOn: string,
  apr: ComparedApr | null,
  term: number | null = 48,
  deps: IndicatorDeps = DEPS,
  rateType: 'fixed' | 'variable' = 'fixed',
) => averageRateIndicator({ product, agreedOn: parseDate(agreedOn), rateType }, term, apr, deps);

const keys = (i: ReturnType<typeof indicate>) => i.calculation.map((p) => p.key);

// The loan criterion as it stood before it was read in its text.
const loanCriterionUnread: SourceTable = {
  ...CREDIT_SOURCES,
  sts366_2026: { ...CREDIT_SOURCES.sts366_2026, verified: false },
};

describe('the indicator against the Bank of Spain average rate', () => {
  // STS 366/2026: the cards' 6 points are not directly applicable to a loan.
  it('never gives a loan a band, read or not, and says when the ruling was not read', () => {
    const unread = indicate('personal_loan', '2019-02-15', declared(16.61), 48, {
      ...DEPS,
      sources: loanCriterionUnread,
    });
    expect(unread.status).toBe('distance_only');
    expect(keys(unread)).toContain('indicator.loan_criterion_unread');
  });

  it.each([
    [24.29, 'above', 6.07],
    [24.6, 'above', 6.38],
    [23.9, 'below', 5.68],
  ] as const)(
    'a revolving card of August 2026 at %s %% is %s (%s points)',
    (apr, status, points) => {
      // Revolving average of August 2026: 18,2205 %.
      const i = indicate('revolving', '2026-08-20', declared(apr), null);
      expect(i).toMatchObject({
        status,
        points,
        reference: { series: 'BE_19_4.7', month: '2026-08', value: 18.2205 },
      });
      expect(keys(i)).toContain(`indicator.${status}`);
      expect(keys(i)).toContain('indicator.revolving_criterion');
      expect(i.sources.map((s) => s.id)).toEqual(['sts258_2023', 'bde_be1904']);
    },
  );

  it('explains the edge band against the 2010 reference: 19,32 % carries no charges', () => {
    // 25,42 % against 19,32 %: 6,10 points.
    const i = indicate('revolving', '2008-05-10', declared(25.42), null);
    expect(i.status).toBe('edge');
    expect(keys(i)).toContain('indicator.edge_reason');
    expect(keys(indicate('revolving', '2026-08-20', declared(24.29), null))).not.toContain(
      'indicator.edge_reason',
    );
  });

  it.each([[6, 'below']] as const)(
    'against the monthly series, %s points is %s: six points, no edge',
    (points, expected) => {
      expect(band(points, false)).toBe(expected);
    },
  );

  it('takes the 19,32 % of STS 258/2023 for a card concluded before June 2010', () => {
    const i = indicate('revolving', '2008-05-10', declared(26), null);
    expect(i).toMatchObject({
      status: 'above',
      reference: { kind: 'ruling_2010', value: 19.32 },
      points: 6.68,
    });
    expect(i.sources.map((s) => s.id)).toEqual(['sts258_2023']);
    expect(indicate('revolving', '2010-06-01', declared(26), null).reference).toMatchObject({
      kind: 'series',
      value: 19.1504,
    });
  });

  it('reads the series of the month, never the month before', () => {
    const i = indicate('revolving', '2026-09-03', declared(24.29), null, TO_AUGUST);
    expect(i).toMatchObject({ status: 'not_published', reference: null, points: null });
    expect(i.calculation[0]).toEqual({
      key: 'indicator.not_published',
      vars: { month: { month: '2026-09' } },
    });
  });

  it('puts a variable-rate loan in the series up to one year, whatever its term', () => {
    expect(loanSeries(84, 'variable')).toBe('BE_19_4.9');
    const i = indicate('car_loan', '2019-02-15', declared(10), 84, DEPS, 'variable');
    expect(i.reference).toMatchObject({ series: 'BE_19_4.9' });
    expect(keys(i)).toContain('indicator.variable_rate_series');
    expect(
      i.calculation.find((p) => p.key === 'indicator.reference_loan')?.vars,
    ).not.toHaveProperty('term');
    expect(indicate('car_loan', '2019-02-15', declared(10), null, DEPS, 'variable').status).toBe(
      'distance_only',
    );
  });

  it('says nothing was entered without an APR, or without a loan term', () => {
    expect(indicate('personal_loan', '2019-02-15', null).status).toBe('not_entered');
    expect(indicate('personal_loan', '2019-02-15', declared(10), null).status).toBe('not_entered');
  });

  const CLOSING = [{ key: 'indicator.judge' }, { key: 'indicator.channels' }];
  const month = (m: string) => ({ month: { month: m } });

  it.each([
    [
      'a loan with its distance',
      () => indicate('personal_loan', '2019-02-15', { value: 16.61, origin: 'recalculated' }),
      [
        { key: 'indicator.apr_recalculated', vars: { apr: { percent: 16.61 } } },
        {
          key: 'indicator.reference_loan',
          vars: { ...month('2019-02'), rate: { percent: 8.0989 }, term: { integer: 48 } },
        },
        { key: 'indicator.distance', vars: { points: { points: 8.51 } } },
        { key: 'indicator.loan_criterion' },
      ],
    ],

    [
      'a card against the 2010 ruling',
      () => indicate('revolving', '2008-05-10', declared(25.42), null),
      [
        { key: 'indicator.apr_declared', vars: { apr: { percent: 25.42 } } },
        { key: 'indicator.reference_2010', vars: { rate: { percent: 19.32 } } },
        { key: 'indicator.edge', vars: { points: { points: 6.1 } } },
        { key: 'indicator.revolving_criterion' },
        { key: 'indicator.edge_reason' },
      ],
    ],

    [
      'a month before the series',
      () => indicate('personal_loan', '2002-12-10', declared(10)),
      [{ key: 'indicator.no_data', vars: month('2002-12') }],
    ],
  ])('spells out the calculation of %s', (_, indicator, calculation) => {
    expect(indicator().calculation).toStrictEqual([...calculation, ...CLOSING]);
  });

  it('has no data for a month before the series starts', () => {
    expect(indicate('personal_loan', '2002-12-10', declared(10)).status).toBe('no_data');
  });

  it('always closes with the judge and the official channels, and carries no amount', () => {
    for (const i of [
      indicate('personal_loan', '2019-02-15', declared(16.61)),
      indicate('revolving', '2026-08-20', declared(30), null),
      indicate('revolving', '2026-09-03', declared(30), null, TO_AUGUST),
      indicate('personal_loan', '2019-02-15', null),
    ]) {
      expect(keys(i).slice(-2)).toEqual(['indicator.judge', 'indicator.channels']);
      expect(Object.keys(i)).not.toContain('amount');
    }
  });
});

describe('revolving statement arithmetic', () => {
  it('works out the months and the interest to clear a balance with no new purchases', () => {
    // 1.200 € at 0 % with 100 € a month: 12 months, no interest.
    expect(cardPayoff(1_200, 0, 100)).toEqual({
      kind: 'pays_off',
      months: 12,
      interest: 0,
      totalPaid: 1_200,
    });
    // 1.000 € at 12 % a year, 1 % a month, with 100 € a month: 11 months, 58,98 € of interest.
    const payoff = cardPayoff(1_000, 12, 100);
    expect(payoff).toMatchObject({ kind: 'pays_off', months: 11 });
    if (payoff.kind === 'pays_off') expect(payoff.interest).toBeCloseTo(58.98, 1);
  });
});
