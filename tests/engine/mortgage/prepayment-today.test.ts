import { describe, expect, it } from 'vitest';
import { parseDate, toIso } from '../../../src/engine/date';
import {
  prepaymentToday,
  TODAY_EXAMPLE,
  type TodayCap,
  type TodayItem,
} from '../../../src/engine/mortgage/fees';
import type { MortgageInput } from '../../../src/engine/mortgage/types';
import { DEPS, mortgage } from './input';

const d = parseDate;
const TODAY = d('2026-10-19');

const run = (change: Partial<MortgageInput>): TodayItem =>
  prepaymentToday(mortgage(change), TODAY, DEPS);

const only = (change: Partial<MortgageInput>): TodayCap => {
  const item = run(change);
  if (item.kind !== 'single') throw new Error(`expected a single finding, got ${item.kind}`);
  return item.finding;
};

const brief = (c: TodayCap) => [
  c.status,
  c.capPercent,
  c.deedPercent,
  c.cap,
  c.next === null ? null : [toIso(c.next.on), c.next.percent],
];
const keys = (c: TodayCap) => c.calculation.map((x) => x.key);
const sourceIds = (c: TodayCap) => c.sources.map((s) => s.id);

describe('repaying capital today', () => {
  it('is worked out on 10.000 €', () => {
    expect(TODAY_EXAMPLE).toBe(10_000);
  });

  it('variable rate of 2024, option a: 0,15 % is 15 €, and nothing from its fifth anniversary', () => {
    const c = only({ deedOn: d('2024-06-01'), rateType: 'variable', prepaymentOption: 'a_015_5y' });
    expect(brief(c)).toEqual(['cap', 0.15, null, 15, ['2029-06-01', 0]]);
    expect(keys(c)).toEqual(['fees.lcci_variable', 'fees.financial_loss']);
    expect(sourceIds(c)).toEqual(['prepayment_lcci_variable', 'financial_loss_cap']);
  });

  it('fixed rate of 2023: 2 % is 200 €, and 1,5 % from its tenth anniversary', () => {
    const c = only({ deedOn: d('2023-02-01'), rateType: 'fixed' });
    expect(brief(c)).toEqual(['cap', 2, null, 200, ['2033-02-01', 1.5]]);
    expect(keys(c)).toEqual(['fees.lcci_fixed_first', 'fees.financial_loss']);
  });

  it('variable rate of 2010 revised yearly: Ley 41/2007 allows 0,25 % after its first five years', () => {
    const c = only({ deedOn: d('2010-05-01'), rateType: 'variable', rateRevisionMonths: 12 });
    expect(brief(c)).toEqual(['cap', 0.25, null, 25, null]);
    expect(keys(c)).toEqual(['fees.law41_after']);
  });
});

describe('the next change, reading by reading', () => {
  const at = (change: Partial<MortgageInput>, today: string) => {
    const item = prepaymentToday(mortgage(change), d(today), DEPS);
    return item.kind === 'readings'
      ? item.readings.map((r) => [r.when, ...brief(r.finding)])
      : ['single', ...brief(item.finding)];
  };

  it('a variable reading under Ley 41/2007 ignores the fixed reading of a mixed rate', () => {
    expect(
      at({ deedOn: d('2015-01-01'), rateType: 'mixed', rateRevisionMonths: 12 }, '2018-06-01'),
    ).toEqual([
      ['fixed', 'not_checkable', null, null, null, null],
      ['variable', 'cap', 0.5, null, 50, ['2020-01-01', 0.25]],
    ]);
  });

  const lcci2020 = {
    deedOn: d('2020-03-01'),
    rateType: 'variable' as const,
    prepaymentOption: 'a_015_5y' as const,
  };

  it.each([
    ['before the window, its first day', '2022-06-01', 0.15, ['2022-11-24', 0]],
    ['inside the window, the day after it', '2023-05-10', 0, ['2025-01-01', 0.15]],
    ['after the window and the five years, no more changes', '2026-10-19', 0, null],
  ] as const)('option a of 2020, %s', (_, today, percent, next) => {
    expect(at(lcci2020, today)).toEqual([
      'single',
      'cap',
      percent,
      null,
      (percent * TODAY_EXAMPLE) / 100,
      next,
    ]);
  });

  it('an unknown option keeps each option to its own next change', () => {
    expect(at({ deedOn: d('2025-02-01'), rateType: 'variable' }, '2026-10-19')).toEqual([
      ['variable.option_a', 'cap', 0.15, null, 15, ['2030-02-01', 0]],
      ['variable.option_b', 'cap', 0.25, null, 25, ['2028-02-01', 0]],
    ]);
  });

  it('a revision unknown keeps each reading to its own next change', () => {
    expect(at({ deedOn: d('2012-05-10'), rateRevisionMonths: null }, '2013-01-01')).toEqual([
      ['variable.revised_yearly', 'cap', 0.5, null, 50, ['2017-05-10', 0.25]],
      ['variable.revised_less_often', 'not_checkable', null, null, null, null],
    ]);
  });

  it('a reading of the deed regime inside the window follows its own next change, not the LCCI’s', () => {
    expect(at({ deedOn: d('2019-01-10'), rateRevisionMonths: 12 }, '2023-05-10')).toEqual([
      ['variable.deed_regime', 'cap', 0.5, null, 50, ['2024-01-10', 0.25]],
      ['variable.lcci_reach', 'cap', 0, null, 0, null],
    ]);
  });

  it('readings that disagree on the next cap give no next change', () => {
    expect(
      at(
        { deedOn: d('2019-07-01'), rateType: 'mixed', prepaymentOption: 'a_015_5y' },
        '2026-10-19',
      ),
    ).toEqual([
      ['fixed', 'cap', 2, null, 200, null],
      ['variable.option_a', 'cap', 0, null, 0, null],
    ]);
  });

  it('a next day whose cap cannot be told gives no next change', () => {
    const pending = {
      ...DEPS,
      norms: {
        ...DEPS.norms,
        rdl19_2022: { ...DEPS.norms.rdl19_2022, status: 'pending_validation' },
      },
    } as typeof DEPS;
    const item = prepaymentToday(mortgage(lcci2020), d('2022-06-01'), pending);
    expect(item.kind === 'single' && brief(item.finding)).toEqual(['cap', 0.15, null, 15, null]);
  });
});

describe('a lower percentage in the deed', () => {
  const fixed2023 = { deedOn: d('2023-02-01'), rateType: 'fixed' as const };

  it.each([
    [
      'as high as the law’s is ignored',
      { fixed: 2 },
      ['cap', 2, null, 200, ['2033-02-01', 1.5]],
      [],
    ],
    [
      'of 1,5 % makes the law’s own 1,5 % no change',
      { fixed: 1.5 },
      ['cap', 2, 1.5, 150, null],
      ['fees.deed_lower'],
    ],
    [
      'for the other rate is ignored',
      { variable: 1 },
      ['cap', 2, null, 200, ['2033-02-01', 1.5]],
      [],
    ],
  ] as const)('%s', (_, deedPercents, expected, deedKeys) => {
    const c = only({ ...fixed2023, deedPercents });
    expect(brief(c)).toEqual(expected);
    expect(keys(c).filter((k) => k === 'fees.deed_lower')).toEqual(deedKeys);
  });

  it('is read by the rate of each reading, and a next change below it stands', () => {
    const item = run({
      deedOn: d('2025-02-01'),
      rateType: 'mixed',
      prepaymentOption: 'a_015_5y',
      deedPercents: { fixed: 1.5, variable: 0.1 },
    });
    const found = item.kind === 'readings' ? item.readings.map((r) => r.finding) : [];
    expect(found.map(brief)).toEqual([
      ['cap', 2, 1.5, 150, null],
      ['cap', 0.15, 0.1, 10, ['2030-02-01', 0]],
    ]);
    expect(found.map((c) => c.calculation)).toEqual([
      [
        { key: 'fees.lcci_fixed_first', vars: { years: { integer: 10 } } },
        { key: 'fees.deed_lower', vars: { percent: { percent: 1.5 } } },
        { key: 'fees.financial_loss' },
      ],
      [
        { key: 'fees.lcci_variable', vars: { percent: { percent: 0.15 }, years: { integer: 5 } } },
        { key: 'fees.deed_lower', vars: { percent: { percent: 0.1 } } },
        { key: 'fees.financial_loss' },
      ],
    ]);
  });

  it('a deed percentage of nothing leaves no loss to bound, and no next change', () => {
    const c = only({
      deedOn: d('2010-05-01'),
      rateType: 'variable',
      rateRevisionMonths: 12,
      deedPercents: { variable: 0 },
    });
    expect(brief(c)).toEqual(['cap', 0.25, 0, 0, null]);
    expect(keys(c)).toEqual(['fees.law41_after', 'fees.deed_lower']);
    expect(sourceIds(c)).toEqual(['prepayment_law41']);
  });

  it('a deed percentage of nothing under the LCCI leaves no loss to bound either', () => {
    const c = only({
      deedOn: d('2024-06-01'),
      rateType: 'variable',
      prepaymentOption: 'a_015_5y',
      deedPercents: { variable: 0 },
    });
    expect(brief(c)).toEqual(['cap', 0.15, 0, 0, null]);
    expect(keys(c)).toEqual(['fees.lcci_variable', 'fees.deed_lower']);
    expect(sourceIds(c)).toEqual(['prepayment_lcci_variable']);
  });

  it('a deed percentage with the law’s cap at its end has no next change to compare', () => {
    expect(brief(only({ deedOn: d('2010-05-01'), deedPercents: { variable: 0.2 } }))).toEqual([
      'cap',
      0.25,
      0.2,
      20,
      null,
    ]);
  });
});
