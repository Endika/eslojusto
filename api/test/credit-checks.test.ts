import { describe, expect, it } from 'vitest';
import { creditFailedChecks, creditIncomplete } from '../src/domain/credit-checks';
import { creditMerge } from '../src/domain/credit-merge';
import { parseReading } from '../src/domain/extraction';
import { f, page } from './support/fields';

const PAGES = [
  page(1, 'credit_agreement'),
  page(2, 'amortization_schedule'),
  page(3, 'early_repayment_statement'),
  page(4, 'card_statement'),
];
const checks = (input: Record<string, unknown>) =>
  creditFailedChecks(parseReading({ pages: PAGES, ...input }, PAGES.length, 'credit'));
const row = (values: Record<string, unknown>) => ({ ...values, confidence: 'high' });

describe('creditFailedChecks', () => {
  it('passes a coherent pack', () => {
    expect(
      checks({
        credit_agreement: {
          principal: f(10500),
          netDisbursed: f(9738.75),
          instalmentCount: f(48),
          instalmentAmount: f(273.35),
          declaredTotalPayable: f(13120.8),
          agreedEndOn: f('2023-02-05'),
        },
        amortization_schedule: {
          schedule: [
            row({
              dueOn: '2019-03-05',
              amount: 273.35,
              interest: 105,
              principal: 168.35,
              balance: 10331.65,
            }),
            row({
              dueOn: '2019-04-05',
              amount: 273.35,
              interest: 103.32,
              principal: 170.03,
              balance: 10161.62,
            }),
          ],
        },
        early_repayment_statement: { repaidOn: f('2021-06-05') },
        card_statement: {
          statements: [row({ statementOn: '2026-08-01', balance: 1500, totalToPay: 2100 })],
        },
      }),
    ).toEqual([]);
  });

  it.each([
    ['net_above_principal', { credit_agreement: { principal: f(10000), netDisbursed: f(10200) } }],
    [
      'declared_total_mismatch',
      {
        credit_agreement: {
          instalmentCount: f(48),
          instalmentAmount: f(273.35),
          balloonAmount: f(1000),
          declaredTotalPayable: f(13120.8),
        },
      },
    ],
    [
      'schedule_rows_do_not_sum',
      {
        amortization_schedule: {
          schedule: [row({ dueOn: '2019-03-05', amount: 273.35, interest: 105, principal: 150 })],
        },
      },
    ],
    [
      'schedule_balance_jump',
      {
        amortization_schedule: {
          schedule: [
            row({ dueOn: '2019-03-05', amount: 273.35, balance: 10331.65 }),
            row({ dueOn: '2019-04-05', amount: 273.35, principal: 170.03, balance: 9000 }),
          ],
        },
      },
    ],
    [
      'repayment_after_end',
      {
        credit_agreement: { agreedEndOn: f('2023-02-05') },
        early_repayment_statement: { repaidOn: f('2023-06-05') },
      },
    ],
    [
      'statement_total_below_balance',
      {
        card_statement: {
          statements: [row({ statementOn: '2026-08-01', balance: 1500, totalToPay: 900 })],
        },
      },
    ],
  ])('flags %s', (check, input) => {
    expect(checks(input)).toEqual([check]);
  });

  it('takes a total above the instalments for charges paid apart, not a mismatch', () => {
    expect(
      checks({
        credit_agreement: {
          instalmentCount: f(60),
          instalmentAmount: f(405.53),
          declaredTotalPayable: f(25121.8),
        },
      }),
    ).toEqual([]);
  });
});

describe('creditFailedChecks boundaries', () => {
  const instalments = (extra: Record<string, unknown>) => ({
    credit_agreement: { instalmentCount: f(10), instalmentAmount: f(100), ...extra },
  });
  const schedule = (rows: Record<string, unknown>[]) => ({
    amortization_schedule: { schedule: rows.map((r) => row({ dueOn: '2019-03-05', ...r })) },
  });

  it('lets a total fall short of the instalments by 1 € and no more', () => {
    expect(checks(instalments({ declaredTotalPayable: f(999) }))).toEqual([]);
    expect(checks(instalments({ declaredTotalPayable: f(998.99) }))).toEqual([
      'declared_total_mismatch',
    ]);
  });

  it('adds the balloon payment to the instalments', () => {
    const withBalloon = (declaredTotalPayable: number) =>
      checks(instalments({ balloonAmount: f(500), declaredTotalPayable: f(declaredTotalPayable) }));
    expect(withBalloon(1500)).toEqual([]);
    expect(withBalloon(1498.99)).toEqual(['declared_total_mismatch']);
  });

  it.each([
    [
      'the count',
      { instalmentAmount: f(100), balloonAmount: f(1000), declaredTotalPayable: f(500) },
    ],
    [
      'the amount',
      { instalmentCount: f(10), balloonAmount: f(1000), declaredTotalPayable: f(500) },
    ],
    ['the total', { instalmentCount: f(10), instalmentAmount: f(100), balloonAmount: f(1000) }],
  ])('leaves the total alone without %s', (_, fields) => {
    expect(checks({ credit_agreement: fields })).toEqual([]);
  });

  it('lets a row be 1 € away from its instalment and no more', () => {
    const parts = (interest: number) =>
      checks(schedule([{ amount: 273.35, interest, principal: 168.35 }]));
    expect(parts(106)).toEqual([]);
    expect(parts(104)).toEqual([]);
    expect(parts(106.01)).toEqual(['schedule_rows_do_not_sum']);
    expect(parts(103.99)).toEqual(['schedule_rows_do_not_sum']);
  });

  it('counts the charges of a row in its instalment', () => {
    const charged = (amount: number) =>
      checks(schedule([{ amount, interest: 100, principal: 150, fees: 23.35 }]));
    expect(charged(273.35)).toEqual([]);
    expect(charged(250)).toEqual(['schedule_rows_do_not_sum']);
  });

  it.each([
    ['interest', { amount: 273.35, principal: 168.35 }],
    ['capital', { amount: 273.35, interest: 105 }],
  ])('leaves a row without its %s alone', (_, values) => {
    expect(checks(schedule([values]))).toEqual([]);
  });

  it('lets a balance be 1 € away from the previous one less the capital, and no more', () => {
    const next = (balance: number) =>
      checks(
        schedule([
          { amount: 100, balance: 1000 },
          { amount: 100, principal: 100, balance },
        ]),
      );
    expect(next(900)).toEqual([]);
    expect(next(901)).toEqual([]);
    expect(next(899)).toEqual([]);
    expect(next(901.01)).toEqual(['schedule_balance_jump']);
    expect(next(898.99)).toEqual(['schedule_balance_jump']);
  });

  it.each([
    ['the previous balance', [{ amount: 100 }, { amount: 100, principal: 100, balance: 5000 }]],
    [
      'the balance',
      [
        { amount: 100, balance: 10000 },
        { amount: 100, principal: 100 },
      ],
    ],
    [
      'the capital',
      [
        { amount: 100, balance: 10000 },
        { amount: 100, balance: 5000 },
      ],
    ],
  ])('leaves a balance alone without %s', (_, rows) => {
    expect(checks(schedule(rows))).toEqual([]);
  });

  it('flags a balance jump after the first row, not at it', () => {
    expect(checks(schedule([{ amount: 100, principal: 100, balance: 5000 }]))).toEqual([]);
  });

  it('takes a net equal to the principal, or no principal to set it against, for coherent', () => {
    const credit = (fields: Record<string, unknown>) => checks({ credit_agreement: fields });
    expect(credit({ principal: f(10000), netDisbursed: f(10000) })).toEqual([]);
    expect(credit({ principal: f(10000), netDisbursed: f(10000.01) })).toEqual([
      'net_above_principal',
    ]);
    expect(credit({ netDisbursed: f(10000) })).toEqual([]);
    expect(credit({ principal: f(10000) })).toEqual([]);
  });

  it('lets a statement total fall short of the balance by 1 € and no more', () => {
    const statement = (values: Record<string, unknown>) =>
      checks({ card_statement: { statements: [row({ statementOn: '2026-08-01', ...values })] } });
    expect(statement({ balance: 1500, totalToPay: 1499 })).toEqual([]);
    expect(statement({ balance: 1500, totalToPay: 1498.99 })).toEqual([
      'statement_total_below_balance',
    ]);
    expect(statement({ balance: 1500 })).toEqual([]);
  });

  it('takes the end of the credit from the repayment statement before the contract', () => {
    const repaid = (statementEnd: string, contractEnd: string) =>
      checks({
        credit_agreement: { agreedEndOn: f(contractEnd) },
        early_repayment_statement: { repaidOn: f('2023-06-05'), agreedEndOn: f(statementEnd) },
      });
    expect(repaid('2023-12-31', '2023-02-05')).toEqual([]);
    expect(repaid('2023-02-05', '2023-12-31')).toEqual(['repayment_after_end']);
  });

  it('does not flag a repayment on the day the credit ends', () => {
    expect(
      checks({
        credit_agreement: { agreedEndOn: f('2023-06-05') },
        early_repayment_statement: { repaidOn: f('2023-06-05') },
      }),
    ).toEqual([]);
  });
});

describe('creditIncomplete', () => {
  const incomplete = (input: Record<string, unknown>, pages = [page(1, 'credit_agreement')]) => {
    const reading = parseReading({ pages, ...input }, pages.length, 'credit');
    return creditIncomplete(reading, creditMerge(reading, input));
  };

  it('doubts a legible contract with neither its amount nor its instalments', () => {
    expect(incomplete({ credit_agreement: { agreedOn: f('2024-01-15') } })).toBe(true);
    expect(incomplete({ credit_agreement: { instalmentAmount: f(421.45) } })).toBe(false);
  });

  it('doubts a legible card contract with neither its limit nor its rate', () => {
    const pages = [page(1, 'revolving_agreement')];
    expect(incomplete({ revolving_agreement: { annualFee: f(0) } }, pages)).toBe(true);
    expect(incomplete({ revolving_agreement: { nominalRate: f(21.94) } }, pages)).toBe(false);
  });

  it('looks for the contract among every page of the pack', () => {
    const pages = [page(1, 'card_statement'), page(2, 'credit_agreement')];
    expect(incomplete({ credit_agreement: { agreedOn: f('2024-01-15') } }, pages)).toBe(true);
  });

  it('is content with any one of the amount, the count or the instalment', () => {
    const doubts = (fields: Record<string, unknown>) =>
      incomplete({ credit_agreement: { agreedOn: f('2024-01-15'), ...fields } });
    expect(doubts({ principal: f(10000) })).toBe(false);
    expect(doubts({ instalmentCount: f(48) })).toBe(false);
    expect(doubts({ instalmentAmount: f(100) })).toBe(false);
  });

  it('is content with either the limit or the rate of a card contract', () => {
    const pages = [page(1, 'revolving_agreement')];
    expect(incomplete({ revolving_agreement: { creditLimit: f(3000) } }, pages)).toBe(false);
  });

  it('does not doubt a pack with no contract in it', () => {
    expect(incomplete({}, [page(1, 'card_statement')])).toBe(false);
  });
});
