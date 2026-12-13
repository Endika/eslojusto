import { describe, expect, it } from 'vitest';
import {
  failedChecks,
  hasLowConfidence,
  parseReading,
  parseSection,
  withinTolerance,
  withLineTotals,
  type ExtractedField,
  type ExtractedValue,
  type Reading,
  type Section,
} from '../src/domain/extraction';
import { LIMITS } from '../src/domain/documents';
import { MAX_DAYS, MAX_MONEY } from '../src/domain/extraction-schema';
import type { FieldType, SectionKind, SectionSchema } from '../src/domain/extraction-schema';
import { coherentSettlement, f, page, proposal } from './support/fields';

const withProposal = (fields: Record<string, unknown>) => ({
  pages: [page(1, 'settlement_proposal')],
  settlement_proposal: fields,
});

const SUPPLY = 'ES0000111122223333BB';

// A String object is no string for typeof, yet coerces like one in a regex or a template.
const boxed = (text: string): ExtractedValue => Object(text) as ExtractedValue;

const schemaOf = (type: FieldType): SectionSchema => ({
  description: 'x',
  source: 'payslip',
  fields: { x: { type, description: 'x' } },
  lists: {},
});

const DATE: FieldType = { type: 'date' };
const MONTH: FieldType = { type: 'month' };
const TEXT: FieldType = { type: 'text', maxLength: 3 };
const PATTERNED: FieldType = { type: 'text', maxLength: 9, pattern: '^[A-Z]+$' };
const DECIMAL: FieldType = { type: 'decimal', min: 0, max: 10 };
const WHOLE_DECIMAL: FieldType = { type: 'decimal', min: 0, max: 10, decimals: 0 };
const INTEGER: FieldType = { type: 'integer', min: 2, max: 5 };

describe('the values a field accepts', () => {
  it.each<[string, FieldType, unknown, boolean]>([
    ['the first year', DATE, '1950-01-01', true],
    ['a year before it', DATE, '1949-12-31', false],
    ['the last year', DATE, '2100-12-31', true],
    ['a year after it', DATE, '2101-01-01', false],
    ['the first month', DATE, '2026-01-05', true],
    ['month zero', DATE, '2026-00-10', false],
    ['the last month', DATE, '2026-12-31', true],
    ['month thirteen', DATE, '2026-13-01', false],
    ['day zero', DATE, '2026-01-00', false],
    ['the last day of a leap February', DATE, '2024-02-29', true],
    ['a day past a short February', DATE, '2023-02-29', false],
    ['a date followed by text', DATE, '2026-01-05x', false],
    ['a date preceded by text', DATE, 'x2026-01-05', false],
    ['a date with another format', DATE, '20260105', false],
    ['a date that is not a string', DATE, boxed('2026-01-05'), false],
    ['a month', MONTH, '2026-01', true],
    ['the last month of a year', MONTH, '2026-12', true],
    ['month zero of a year', MONTH, '2026-00', false],
    ['month thirteen of a year', MONTH, '2026-13', false],
    ['a month before the first year', MONTH, '1949-12', false],
    ['a month followed by text', MONTH, '2026-01x', false],
    ['a month preceded by text', MONTH, 'x2026-01', false],
    ['a full date as a month', MONTH, '2026-01-05', false],
    ['a month that is not a string', MONTH, boxed('2026-01'), false],
    ['a text as long as the maximum', TEXT, 'abc', true],
    ['a text one longer', TEXT, 'abcd', false],
    ['an empty text', TEXT, '', false],
    ['a text that is not a string', TEXT, boxed('abc'), false],
    ['a text that fits its pattern', PATTERNED, 'ABC', true],
    ['a text that does not', PATTERNED, 'abc', false],
    ['zero euros', { type: 'money' }, 0, true],
    ['the most money', { type: 'money' }, MAX_MONEY, true],
    ['a cent over it', { type: 'money' }, MAX_MONEY + 0.01, false],
    ['a negative amount', { type: 'money' }, -0.01, false],
    ['an amount with a third decimal', { type: 'money' }, 1.005, false],
    ['an amount with two decimals', { type: 'money' }, 1.01, true],
    ['an amount as text', { type: 'money' }, '5', false],
    ['an amount that is not a number', { type: 'money' }, Number.NaN, false],
    ['an infinite amount', { type: 'money' }, Number.POSITIVE_INFINITY, false],
    ['no days', { type: 'days' }, 0, true],
    ['the most days', { type: 'days' }, MAX_DAYS, true],
    ['one day too many', { type: 'days' }, MAX_DAYS + 1, false],
    ['a negative number of days', { type: 'days' }, -1, false],
    ['half a day', { type: 'days' }, 0.5, false],
    ['days as text', { type: 'days' }, '5', false],
    ['the least integer', INTEGER, 2, true],
    ['the most integer', INTEGER, 5, true],
    ['an integer below it', INTEGER, 1, false],
    ['an integer above it', INTEGER, 6, false],
    ['a fraction between', INTEGER, 3.5, false],
    ['an integer as text', INTEGER, '3', false],
    ['the least decimal', DECIMAL, 0, true],
    ['the most decimal', DECIMAL, 10, true],
    ['a decimal below it', DECIMAL, -0.01, false],
    ['a decimal above it', DECIMAL, 10.01, false],
    ['a decimal with two decimals', DECIMAL, 1.23, true],
    ['a decimal with three decimals', DECIMAL, 1.234, false],
    ['a decimal as text', DECIMAL, '5', false],
    ['a decimal that is not a number', DECIMAL, Number.NaN, false],
    ['a decimal with none allowed', WHOLE_DECIMAL, 3, true],
    ['a decimal a millionth over a whole', WHOLE_DECIMAL, 1e-6, false],
    ['a decimal under a millionth over a whole', WHOLE_DECIMAL, 9e-7, true],
    ['no percent', { type: 'percent' }, 0, true],
    ['the whole percent', { type: 'percent' }, 100, true],
    ['a percent over it', { type: 'percent' }, 100.01, false],
    ['a negative percent', { type: 'percent' }, -0.01, false],
    ['a percent with two decimals', { type: 'percent' }, 12.34, true],
    ['a percent with three decimals', { type: 'percent' }, 0.875, false],
    ['a percent as text', { type: 'percent' }, '5', false],
    ['a percent that is not a number', { type: 'percent' }, Number.NaN, false],
    ['an infinite percent', { type: 'percent' }, Number.POSITIVE_INFINITY, false],
    ['no rate', { type: 'rate' }, 0, true],
    ['the whole rate', { type: 'rate' }, 100, true],
    ['a rate over it', { type: 'rate' }, 100.01, false],
    ['a negative rate', { type: 'rate' }, -0.001, false],
    ['a rate with three decimals', { type: 'rate' }, 0.875, true],
    ['a rate with four decimals', { type: 'rate' }, 0.8751, false],
    ['a rate as text', { type: 'rate' }, '5', false],
    ['a rate that is not a number', { type: 'rate' }, Number.NaN, false],
    ['an infinite rate', { type: 'rate' }, Number.POSITIVE_INFINITY, false],
    ['a flag', { type: 'boolean' }, false, true],
    ['a flag as text', { type: 'boolean' }, 'true', false],
    ['a flag as a number', { type: 'boolean' }, 1, false],
    ['one of the values', { type: 'enum', values: ['a', 'b'] }, 'b', true],
    ['none of the values', { type: 'enum', values: ['a', 'b'] }, 'c', false],
    ['a value that is not text', { type: 'enum', values: ['1'] }, 1, false],
    ['a supply code', { type: 'fingerprint' }, SUPPLY, true],
    ['text that is no supply code', { type: 'fingerprint' }, 'no consta', false],
    ['a supply code that is not a string', { type: 'fingerprint' }, boxed(SUPPLY), false],
  ])('%s', (_, type, value, accepted) => {
    const { section, dropped } = parseSection(schemaOf(type), { x: f(value) });
    expect(Object.keys(section.fields)).toEqual(accepted ? ['x'] : []);
    expect(dropped).toBe(accepted ? 0 : 1);
  });

  it('keeps a supply code only as its fingerprint, and any other text as written', () => {
    const supply = parseSection(schemaOf({ type: 'fingerprint' }), {
      x: f('es 0000 1111 2222 3333 bb'),
    });
    const code = supply.section.fields['x']?.value;
    expect(code).toMatch(/^[0-9a-f]{16}$/);
    const text = parseSection(schemaOf({ type: 'text', maxLength: 30 }), { x: f(SUPPLY) });
    expect(text.section.fields['x']?.value).toBe(SUPPLY);
  });
});

describe('a list kept to its latest rows', () => {
  const schema: SectionSchema = {
    description: 'x',
    source: 'work_history',
    fields: {},
    lists: {
      rows: {
        description: 'x',
        maxItems: 2,
        keepLatestBy: 'd',
        required: ['d'],
        item: {
          d: { type: { type: 'date' }, description: 'x' },
          n: { type: { type: 'integer', min: 0, max: 9 }, description: 'x' },
        },
      },
    },
  };
  const row = (d: unknown, n: number) => ({ d, n, confidence: 'high' });

  it('keeps the latest by date, the earlier of equal ones, and puts rows with none last', () => {
    const raw = [
      row('2025-01-01', 0),
      'not a row',
      row('2026-01-01', 1),
      row(5, 2),
      row('2025-01-01', 3),
      row('2025-01-01', 4),
    ];
    const { section, dropped } = parseSection(schema, { rows: raw });
    expect(section.lists['rows']?.map((r) => r.values['n'])).toEqual([0, 1]);
    expect(dropped).toBe(4);
  });

  it('keeps the rows in the order sent', () => {
    const raw = [row('2024-01-01', 0), row('2026-01-01', 1), row('2025-06-01', 2)];
    const { section } = parseSection(schema, { rows: raw });
    expect(section.lists['rows']?.map((r) => r.values['n'])).toEqual([1, 2]);
  });

  it('counts a list that is not a list as dropped, and leaves it out', () => {
    const { section, dropped } = parseSection(schema, { rows: 'not a list' });
    expect(section.lists).toEqual({});
    expect(dropped).toBe(1);
  });
});

describe('parseReading', () => {
  it('keeps valid pages and fields with their confidence', () => {
    const r = parseReading(coherentSettlement(), 1);
    expect(r.pages).toStrictEqual([page(1, 'settlement_proposal')]);
    expect(r.sections.settlement_proposal?.fields['holiday_pay']).toEqual(f(640.5));
    expect(r.dropped).toBe(0);
    expect(r.unclassified).toBe(0);
  });

  it.each([
    ['an impossible date', 'endDate', f('2026-02-30')],
    ['a date with another format', 'endDate', f('15/09/2026')],
    ['a negative amount', 'severance', f(-10)],
    ['an amount with fractions of a cent', 'severance', f(10.005)],
    ['an amount as text', 'severance', f('1.234,56')],
    ['an amount over the maximum', 'severance', f(1_000_000.01)],
    ['a cause outside the engine', 'cause', f('dismissal')],
    ['a cause only a person can give', 'cause', f('unknown')],
    ['days that are not whole', 'holidayDaysTaken', f(2.5)],
    ['more days than a year has', 'annualHolidayDays', f(400)],
    ['an unknown confidence', 'severance', f(100, 'certain' as 'high')],
    ['a bare value', 'severance', 100],
    ['a field with an extra key', 'severance', { value: 100, confidence: 'high', note: 'x' }],
  ])('drops %s and counts it', (_, name, raw) => {
    const r = parseReading(withProposal({ [name]: raw }), 1);
    expect(r.sections.settlement_proposal?.fields[name]).toBeUndefined();
    expect(r.dropped).toBe(1);
  });

  it('keeps a collective dismissal as its own cause', () => {
    const r = parseReading(
      {
        pages: [page(1, 'dismissal_letter')],
        dismissal_letter: { cause: f('collective_dismissal') },
      },
      1,
    );
    expect(r.sections.dismissal_letter?.fields['cause']).toEqual(f('collective_dismissal'));
    expect(r.dropped).toBe(0);
  });

  it('ignores keys outside the schema without counting them as fields', () => {
    const r = parseReading(
      { ...withProposal({ note: f('anything'), employeeName: f('Persona Ficticia') }), extra: 1 },
      1,
    );
    expect(r.sections.settlement_proposal?.fields).toEqual({});
    expect(Object.keys(r.sections)).toEqual(['settlement_proposal']);
  });

  it('only accepts a section’s own fields', () => {
    const r = parseReading(
      {
        pages: [page(1, 'company_certificate')],
        company_certificate: { severance: f(10), endDate: f('2026-09-15') },
      },
      1,
    );
    expect(r.sections.company_certificate?.fields).toEqual({ endDate: f('2026-09-15') });
  });

  it.each([
    ['a page beyond the attached ones', page(3, 'payslip')],
    ['an unknown kind', page(1, 'contract')],
    ['a page number that is not whole', { ...page(1, 'payslip'), page: 1.5 }],
    ['a document number out of range', page(1, 'payslip', LIMITS.maxImages + 1)],
    ['a month that is not one', page(1, 'payslip', 1, 'high', '2026-13')],
    ['a page with an extra key', { ...page(1, 'payslip'), note: 'x' }],
    [
      'a page without its readability',
      { page: 1, kind: 'payslip', document: 1, confidence: 'high' },
    ],
    ['an unknown readability', { ...page(1, 'payslip'), readability: f('illegible') }],
    ['a readability without a confidence', { ...page(1, 'payslip'), readability: { value: 'ok' } }],
    [
      'a readability with an extra key',
      { ...page(1, 'payslip'), readability: { ...f('ok'), language: 'ca' } },
    ],
  ])('drops %s and leaves the page unclassified', (_, raw) => {
    const r = parseReading({ pages: [raw] }, 2);
    expect(r.pages).toEqual([]);
    expect(r.dropped).toBe(1);
    expect(r.unclassified).toBe(2);
  });

  it('transcribes nothing from a page set aside, whatever the model copied from it', () => {
    const r = parseReading(
      {
        pages: [
          page(1, 'settlement_proposal', 1, 'high', undefined, 'blurry'),
          page(2, 'dismissal_letter'),
        ],
        settlement_proposal: proposal(),
        dismissal_letter: { endDate: f('2026-09-15') },
      },
      2,
    );
    expect(Object.keys(r.sections)).toEqual(['dismissal_letter']);
    expect(r.pages[0]?.readability).toEqual(f('blurry'));
    expect(r.dropped).toBe(1);
  });

  it('keeps the first reading of a page given twice and drops the second', () => {
    const r = parseReading({ pages: [page(1, 'payslip'), page(1, 'other')] }, 1);
    expect(r.pages.map((p) => p.kind)).toEqual(['payslip']);
    expect(r.dropped).toBe(1);
  });

  it('orders pages and keeps a payslip’s month', () => {
    const r = parseReading(
      { pages: [page(2, 'other'), page(1, 'payslip', 1, 'medium', '2026-08')] },
      2,
    );
    expect(r.pages).toEqual([page(1, 'payslip', 1, 'medium', '2026-08'), page(2, 'other')]);
  });

  it('keeps valid rows, drops invalid ones and anything past the maximum', () => {
    const rows = [
      { startDate: '2020-01-01', endDate: '2020-06-30', confidence: 'high' },
      { startDate: '2021-01-01', confidence: 'medium' },
      { startDate: '2021-02-01', endDate: null, confidence: 'high' },
      { endDate: '2021-06-30', confidence: 'high' },
      { startDate: '2021-13-01', confidence: 'high' },
      { startDate: '2022-01-01' },
      { startDate: '2022-01-01', confidence: 'high', employer: 'Empresa Inventada' },
      'not a row',
      ...Array.from({ length: 59 }, () => ({ startDate: '2023-01-01', confidence: 'high' })),
    ];
    const r = parseReading(
      { pages: [page(1, 'work_history')], work_history: { contracts: rows } },
      1,
    );
    const contracts = r.sections.work_history?.lists['contracts'];
    expect(contracts).toHaveLength(3 + 52);
    expect(contracts?.[1]).toEqual({ values: { startDate: '2021-01-01' }, confidence: 'medium' });
    expect(contracts?.[2]).toEqual({ values: { startDate: '2021-02-01' }, confidence: 'high' });
    expect(r.dropped).toBe(5 + 7);
  });

  it('counts a section that is not an object as dropped', () => {
    expect(parseReading({ pages: [], dismissal_letter: 'text' }, 0).dropped).toBe(1);
  });

  it('counts pages that are not a list as dropped, and none when there are no pages', () => {
    expect(parseReading({}, 2).dropped).toBe(0);
    expect(parseReading({ pages: 'x' }, 2).dropped).toBe(1);
  });

  it('counts a list that is not a list as dropped, and leaves it out', () => {
    const r = parseReading(
      { pages: [page(1, 'work_history')], work_history: { contracts: 'x' } },
      1,
    );
    expect(r.sections.work_history?.lists).toEqual({});
    expect(r.dropped).toBe(1);
  });

  it('returns nothing from something that is not an object', () => {
    for (const input of [null, 'text', [1, 2], 42]) {
      const r = parseReading(input, 3);
      expect(r.pages).toEqual([]);
      expect(r.sections).toEqual({});
      expect(r.unclassified).toBe(3);
    }
  });
});

describe('the monthly payslip', () => {
  it('keeps the period, the proration and every line with its concept and category', () => {
    const r = parseReading(
      {
        pages: [page(1, 'payslip', 1, 'high', '2026-06')],
        monthly_payslip: {
          periodStart: f('2026-06-01'),
          periodEnd: f('2026-06-30'),
          totalAccrued: f(3500),
          extraPayProrated: f(false),
          lines: [
            { concept: 'SALARIO BASE', amount: 2000, category: 'salary', confidence: 'high' },
            { concept: 'PAGA EXTRA', amount: 1500, category: 'extra_pay', confidence: 'high' },
          ],
        },
      },
      1,
    );
    expect(r.dropped).toBe(0);
    expect(r.sections.monthly_payslip?.fields).toMatchObject({ extraPayProrated: f(false) });
    expect(r.sections.monthly_payslip?.lists['lines']?.[1]).toEqual({
      values: { concept: 'PAGA EXTRA', amount: 1500, category: 'extra_pay' },
      confidence: 'high',
    });
  });

  it('keeps a negative line, which offsets another, and adds it up', () => {
    // A real liquidation payslip: 1.450 € gross with meal vouchers paid and taken back.
    const line = (concept: string, amount: number, category: string) => ({
      concept,
      amount,
      category,
      confidence: 'high',
    });
    const r = parseReading(
      {
        pages: [page(1, 'payslip', 1, 'high', '2024-09')],
        final_payslip: {
          totalAccrued: f(1450),
          lines: [
            line('Salario convenio', 1449.99, 'salary'),
            line('Ticket restaurant: importe total', 217.06, 'salary'),
            line('Ticket restaurant: aportación del empleado', -217.06, 'salary'),
          ],
        },
      },
      1,
    );
    expect(r.dropped).toBe(0);
    expect(failedChecks(r)).toEqual([]);
    expect(withLineTotals(r).sections.final_payslip?.fields['pending_salary']).toEqual(f(1449.99));
  });

  it('gives a sum the lowest confidence of its lines, and keeps a sum of zero', () => {
    const line = (amount: number, confidence: string) => ({
      concept: 'X',
      amount,
      category: 'salary',
      confidence,
    });
    const r = parseReading(
      {
        pages: [page(1, 'payslip')],
        final_payslip: { lines: [line(100, 'high'), line(-150, 'low'), line(50, 'medium')] },
      },
      1,
    );
    expect(withLineTotals(r).sections.final_payslip?.fields['pending_salary']).toEqual(f(0, 'low'));
  });

  it('leaves the item out when its negative lines outweigh the rest', () => {
    const r = parseReading(
      {
        pages: [page(1, 'payslip')],
        final_payslip: {
          lines: [
            { concept: 'Descuento', amount: -10, category: 'holiday_pay', confidence: 'high' },
          ],
        },
      },
      1,
    );
    expect(withLineTotals(r).sections.final_payslip?.fields['holiday_pay']).toBeUndefined();
  });

  it.each([
    ['no category', { concept: 'X', amount: 1, confidence: 'high' }],
    ['an unknown category', { concept: 'X', amount: 1, category: 'bonus', confidence: 'high' }],
    ['an empty concept', { concept: '', amount: 1, category: 'salary', confidence: 'high' }],
    [
      'a concept longer than any line',
      { concept: 'X'.repeat(81), amount: 1, category: 'salary', confidence: 'high' },
    ],
  ])('drops a line with %s', (_, raw) => {
    const r = parseReading({ pages: [page(1, 'payslip')], final_payslip: { lines: [raw] } }, 1);
    expect(r.sections.final_payslip?.lists['lines']).toEqual([]);
    expect(r.dropped).toBe(1);
  });
});

describe('failedChecks', () => {
  it('passes a settlement whose items add up to the total', () => {
    expect(failedChecks(parseReading(coherentSettlement(), 1))).toEqual([]);
  });

  it('flags items that do not add up, within a one-euro tolerance', () => {
    const near = withProposal({ ...proposal(), totalGross: f(2871.5) });
    const off = withProposal({ ...proposal(), totalGross: f(2900) });
    expect(failedChecks(parseReading(near, 1))).toEqual([]);
    expect(failedChecks(parseReading(off, 1))).toEqual(['items_do_not_sum']);
  });

  it('checks the items only against a gross total, never a net one', () => {
    // A net total has deductions off and may hold tax-exempt severance: no sum to check.
    const netOnly = withProposal({ ...proposal(), totalGross: undefined, totalNet: f(7000) });
    delete (netOnly.settlement_proposal as Record<string, unknown>)['totalGross'];
    expect(failedChecks(parseReading(netOnly, 1))).toEqual([]);
    const grossOff = withProposal({ ...proposal(), totalGross: f(9000), totalNet: f(2500) });
    expect(failedChecks(parseReading(grossOff, 1))).toEqual(['items_do_not_sum']);
  });

  it('counts other gross lines and accepts the notice deduction on either side of the total', () => {
    const withOthers = withProposal({
      ...proposal(),
      otherAccruals: [{ amount: 100, confidence: 'high' }],
      totalGross: f(2970.5),
    });
    const deducted = withProposal({
      ...proposal(),
      notice_deduction: f(300),
      totalGross: f(2570.5),
    });
    expect(failedChecks(parseReading(withOthers, 1))).toEqual([]);
    expect(failedChecks(parseReading(deducted, 1))).toEqual([]);
  });

  it('checks that a payslip’s lines add up to its total', () => {
    const final = (totalAccrued: number) =>
      parseReading(
        {
          pages: [page(1, 'payslip')],
          final_payslip: {
            totalAccrued: f(totalAccrued),
            lines: [
              { concept: 'SALARIO', amount: 1000, category: 'salary', confidence: 'high' },
              { concept: 'INDEMNIZACION', amount: 500, category: 'severance', confidence: 'high' },
            ],
          },
        },
        1,
      );
    expect(failedChecks(final(1500.5))).toEqual([]);
    expect(failedChecks(final(2000))).toEqual(['items_do_not_sum']);
  });

  it('flags an end date before the start date', () => {
    const r = parseReading(withProposal({ ...proposal(), endDate: f('2021-01-01') }), 1);
    expect(failedChecks(r)).toEqual(['end_before_start']);
  });

  it('checks payslip periods, totals and proration', () => {
    const r = parseReading(
      {
        pages: [page(1, 'payslip')],
        monthly_payslip: {
          periodStart: f('2026-08-31'),
          periodEnd: f('2026-08-01'),
          startDate: f('2026-09-01'),
          totalAccrued: f(100),
          extraPayProratedAmount: f(150),
          lines: [{ concept: 'SALARIO', amount: 90, category: 'salary', confidence: 'high' }],
        },
      },
      1,
    );
    expect(failedChecks(r)).toEqual([
      'period_end_before_start',
      'start_after_period_end',
      'items_do_not_sum',
      'proration_exceeds_total',
    ]);
  });

  it('flags a work-history row that ends before it starts', () => {
    const r = parseReading(
      {
        pages: [page(1, 'work_history')],
        work_history: {
          contracts: [{ startDate: '2020-06-01', endDate: '2020-01-01', confidence: 'high' }],
        },
      },
      1,
    );
    expect(failedChecks(r)).toEqual(['contract_end_before_start']);
  });
});

const field = (value: ExtractedValue): ExtractedField => ({ value, confidence: 'high' });
const sectionOf = (
  fields: Record<string, ExtractedValue>,
  rows: readonly Record<string, ExtractedValue>[] = [],
): Section => ({
  fields: Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, field(v)])),
  lists: { lines: rows.map((values) => ({ values, confidence: 'high' as const })) },
});
const readingOf = (sections: Partial<Record<SectionKind, Section>>): Reading => ({
  pages: [],
  sections,
  dropped: 0,
  unclassified: 0,
});

describe('failedChecks on readings of any shape', () => {
  it.each<[string, Record<string, ExtractedValue>, readonly string[]]>([
    ['an end after the start', { startDate: '2020-01-01', endDate: '2020-06-01' }, []],
    ['an end on the start', { startDate: '2020-01-01', endDate: '2020-01-01' }, []],
    [
      'an end before the start',
      { startDate: '2020-06-01', endDate: '2020-01-01' },
      ['end_before_start'],
    ],
    ['an end with no start', { endDate: '-1' }, []],
    ['a start with no end', { startDate: '5' }, []],
    ['an end that is not a date', { startDate: '5', endDate: 3 }, []],
    ['a start that is not a date', { startDate: 5, endDate: '3' }, []],
  ])('compares the dates of a certificate: %s', (_, fields, failed) => {
    expect(failedChecks(readingOf({ company_certificate: sectionOf(fields) }))).toEqual(failed);
  });

  it.each<[string, Record<string, ExtractedValue>, readonly string[]]>([
    [
      'a proration over the total',
      { totalAccrued: 100, extraPayProratedAmount: 150 },
      ['proration_exceeds_total'],
    ],
    ['a proration equal to the total', { totalAccrued: 100, extraPayProratedAmount: 100 }, []],
    ['a total with no proration', { totalAccrued: -5 }, []],
    ['a proration with no total', { extraPayProratedAmount: 150 }, []],
  ])('checks the proration of a payslip: %s', (_, fields, failed) => {
    expect(failedChecks(readingOf({ monthly_payslip: sectionOf(fields) }))).toEqual(failed);
  });

  it('adds up only the lines that carry a number', () => {
    const payslip = sectionOf({ totalAccrued: 1000 }, [{ amount: 1000 }, { amount: '500' }]);
    expect(failedChecks(readingOf({ monthly_payslip: payslip }))).toEqual([]);
  });

  it('has no sum to check in a settlement with a total and no items', () => {
    const settlement = sectionOf({ totalGross: 1000 });
    expect(failedChecks(readingOf({ settlement_proposal: settlement }))).toEqual([]);
  });

  it.each<[string, Record<string, ExtractedValue>[], readonly string[]]>([
    ['rows in order', [{ startDate: '2020-01-01', endDate: '2020-06-01' }], []],
    ['a row ending the day it starts', [{ startDate: '2020-01-01', endDate: '2020-01-01' }], []],
    [
      'a row ending before it starts',
      [{ startDate: '2020-06-01', endDate: '2020-01-01' }],
      ['contract_end_before_start'],
    ],
    ['a row with no end', [{ startDate: '2020-06-01' }], []],
    ['a row with no start', [{ endDate: '-1' }], []],
    ['an end that is not a date', [{ startDate: '5', endDate: 3 }], []],
    ['a start that is not a date', [{ startDate: 5, endDate: '3' }], []],
  ])('checks the rows of a work history: %s', (_, rows, failed) => {
    const section: Section = {
      fields: {},
      lists: { contracts: rows.map((values) => ({ values, confidence: 'high' as const })) },
    };
    expect(failedChecks(readingOf({ work_history: section }))).toEqual(failed);
  });
});

describe('withinTolerance', () => {
  it.each([
    [10, 11, true],
    [11, 10, true],
    [10, 11.01, false],
    [10, 10, true],
  ])('compares %f and %f to the euro: %s', (a, b, within) => {
    expect(withinTolerance(a, b)).toBe(within);
  });
});

describe('hasLowConfidence', () => {
  it('finds one low page among others, and one low row among others', () => {
    const pages = [page(1, 'other', 1, 'low'), page(2, 'other')];
    expect(hasLowConfidence(parseReading({ pages }, 2))).toBe(true);
    const rows = parseReading(
      {
        pages: [page(1, 'work_history')],
        work_history: {
          contracts: [
            { startDate: '2020-06-01', confidence: 'low' },
            { startDate: '2021-06-01', confidence: 'high' },
          ],
        },
      },
      1,
    );
    expect(hasLowConfidence(rows)).toBe(true);
  });

  it('looks at pages, fields and rows', () => {
    expect(hasLowConfidence(parseReading(coherentSettlement(), 1))).toBe(false);
    expect(hasLowConfidence(parseReading(coherentSettlement('low'), 1))).toBe(true);
    expect(hasLowConfidence(parseReading({ pages: [page(1, 'other', 1, 'low')] }, 1))).toBe(true);
    const unsureWhy = { ...page(1, 'other'), readability: f('dark', 'low') };
    expect(hasLowConfidence(parseReading({ pages: [unsureWhy] }, 1))).toBe(true);
    const lowRow = parseReading(
      {
        pages: [page(1, 'work_history')],
        work_history: { contracts: [{ startDate: '2020-06-01', confidence: 'low' }] },
      },
      1,
    );
    expect(hasLowConfidence(lowRow)).toBe(true);
  });
});
