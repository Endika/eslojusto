import { describe, expect, it } from 'vitest';
import type { CreditInput } from '../../src/engine/credit/types';
import { parseDate } from '../../src/engine/date';
import { CREDIT_NORMS } from '../../src/engine/credit/data/norms';
import { findingsOf } from '../../src/engine/credit/finding';
import { reviewCredit } from '../../src/engine/credit/review';
import { informationLetter, repaymentLetter } from '../../src/credit/letters';
import { creditReport } from '../../src/credit/report';
import { NO_DETAILS } from '../../src/documents/letter';
import { loan, repayment } from '../engine/credit/input';
import { pageTranslator } from '../support/page-strings';
import { DEPS } from './fixtures';

const tr = pageTranslator('credit');
const TODAY = parseDate('2028-06-01');

// The same loan, repaid early, concluded on the last day of one law or the first of the other.
const completed = (day: string, change: Partial<CreditInput> = {}) => {
  const input = loan({
    agreedOn: parseDate(day),
    drawnOn: parseDate(day),
    netDisbursed: null,
    charges: [],
    instalments: {
      kind: 'regular',
      count: 48,
      amount: 273.35,
      frequency: 'monthly',
      firstDueOn: parseDate('2027-02-25'),
    },
    insurance: { premium: 480, single: true, financed: true, required: true },
    earlyRepayment: repayment({
      on: parseDate('2028-01-25'),
      agreedEndOn: parseDate('2031-01-25'),
      compensationCharged: 120,
      remainingInterest: 45,
      discountLost: true,
    }),
    mentions: { a: false },
    ...change,
  });
  const r = reviewCredit(input, TODAY, DEPS);
  if (!r.ok) throw new Error(JSON.stringify(r.errors));
  return { input, review: r.review };
};

const papers = (day: string, change: Partial<CreditInput> = {}) => {
  const r = completed(day, change);
  return [
    creditReport(r, tr, TODAY),
    informationLetter(r, CREDIT_NORMS, NO_DETAILS, tr),
    repaymentLetter(r, NO_DETAILS, tr),
  ]
    .flatMap((m) => m.blocks.flatMap((b) => ('text' in b ? [b.text] : [])))
    .join('\n');
};

const MONTHLY_1200 = {
  kind: 'regular',
  count: 9,
  amount: 200,
  frequency: 'monthly',
  firstDueOn: parseDate('2027-03-25'),
} as const;

const CASES: readonly Partial<CreditInput>[] = [
  {},
  { rateType: 'variable' },
  { declaredApr: 5 },
  { declaredApr: null, product: 'car_loan' },
  {
    earlyRepayment: repayment({
      on: parseDate('2028-01-25'),
      agreedEndOn: parseDate('2028-06-25'),
      paidByInsurance: true,
    }),
  },
];

describe('the law a contract answers to', () => {
  it('names only the 2011 law, and what replaces it, up to 24-01-2027', () => {
    const all = CASES.map((c) => papers('2027-01-24', c)).join('\n');
    expect(all).toContain('(art. 30.2, Ley 16/2011, de contratos de crédito al consumo)');
    // The notice of the new law cites it; nothing else does.
    const review = all.split('\n').filter((l) => !l.startsWith('Real Decreto-ley 44/2026'));
    expect(review.join('\n')).not.toMatch(/art\. (31\.2|4[346]\.|74)/);
    expect(all).not.toMatch(/\{\w+\}/);
    expect(completed('2027-01-24').review.information.map((b) => b.id)).toContain('law_change');
  });

  it('names only RDL 44/2026 from 25-01-2027, but for the APR equation', () => {
    const all = CASES.map((c) => papers('2027-01-25', c)).join('\n');
    const lines = all.split('\n').filter((l) => /16\/2011|art\. (16|2[1689]|30)\b/.test(l));
    for (const line of lines) expect(line).toMatch(/art\. 32 y anexo I|art\. 16\.2\.a/);
    expect(all).not.toMatch(/\{\w+\}/);
    for (const cited of ['46.2', '46.3', '46.4.a', '46.5', '46.6', '44.1', '44.4', '44.5'])
      expect(all).toContain(`art. ${cited}`);
    for (const cited of [
      '31.2',
      '31.2.e',
      '31.2.j',
      '31.2.g',
      '74.2',
      '74.3',
      '43.4',
      '58.1',
      '58.5',
    ])
      expect(all).toContain(`art. ${cited}`);
    for (const cited of ['2.g', '39.1', '39.3']) expect(all).toContain(`art. ${cited}`);
    expect(completed('2027-01-25').review.information.map((b) => b.id)).not.toContain('law_change');
  });

  it('tells what an early repayment takes off the opening fee, under the decree only', () => {
    const fee = (day: string) => ({
      charges: [{ kind: 'opening', amount: 611.25, paidOn: parseDate(day), how: 'paid' }] as const,
    });
    const block = (day: string) =>
      completed(day, fee(day)).review.information.find((b) => b.id === 'opening_fee');
    expect(block('2027-01-24')).toBeUndefined();
    expect(block('2027-01-25')).toMatchObject({
      calculation: [{ vars: { over: { euros: 461.25 }, euros: { euros: 346.02 } } }],
      sources: [{ id: 'opening_fee_reduction' }],
    });
    expect(papers('2027-01-25', fee('2027-01-25'))).toContain('aquí son 461,25 €');
  });

  it('words the cap on what the credit costs from 25-02-2027', () => {
    const all = papers('2027-02-25', {
      principal: 1_200,
      instalments: MONTHLY_1200,
      insurance: null,
      earlyRepayment: null,
    });
    expect(all).toContain('contratado desde el 25-02-2027 no puede tener una TAE de más del 22,00');
    expect(all).toContain('que aquí son 84,00 €. El tuyo cuesta 600,00 €.');
    expect(all).not.toMatch(/\{\w+\}/);
    expect(papers('2027-02-24')).not.toContain('no puede tener una TAE');
  });

  it('takes the same euros over the cap under either law', () => {
    const over = (day: string) =>
      completed(day)
        .review.items.flatMap(findingsOf)
        .map((f) => [f.id, f.status, f.amount]);
    expect(over('2027-01-25')).toEqual(over('2027-01-24'));
    expect(over('2027-01-25')).toContainEqual(['early_repayment', 'above_general_cap', 75]);
  });
});
