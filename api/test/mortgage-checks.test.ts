import { describe, expect, it } from 'vitest';
import { parseReading } from '../src/domain/extraction';
import { mortgageFailedChecks, mortgageIncomplete } from '../src/domain/mortgage-checks';
import { mortgageMerge } from '../src/domain/mortgage-merge';
import { f, page } from './support/fields';

// Made-up invoices and deeds, with figures that add up unless a test says otherwise.

const row = (values: Record<string, unknown>) => ({ ...values, confidence: 'high' });
const EXPENSES = row({ label: 'expenses_clause', text: 'Gastos a cargo de la parte prestataria.' });

const checks = (input: Record<string, unknown>) =>
  mortgageFailedChecks(
    parseReading(input, (input['pages'] as readonly unknown[]).length, 'mortgage'),
  );

const notary = (values: Record<string, unknown>) => ({
  pages: [page(1, 'notary_invoice')],
  notary_invoice: { notaryInvoices: [row(values)] },
});

describe('mortgage coherence checks', () => {
  it('finds nothing wrong with invoices that add up', () => {
    expect(
      checks(notary({ concept: 'loan', base: 500, vat: 105, supplied: 10.5, total: 615.5 })),
    ).toEqual([]);
  });

  it('flags an invoice whose base, VAT and outlays are more than 5 cents from its total', () => {
    expect(checks(notary({ concept: 'loan', base: 500, vat: 105, total: 615.5 }))).toEqual([
      'invoice_parts_do_not_sum',
    ]);
    expect(checks(notary({ concept: 'loan', base: 500, vat: 105, total: 605.04 }))).toEqual([]);
  });

  it.each([
    ['notary_invoice', 'notaryInvoices'],
    ['registry_invoice', 'registryInvoices'],
    ['valuation_invoice', 'valuationInvoices'],
  ])('allows exactly 5 cents on a %s and flags 6', (kind, list) => {
    const invoice = (total: number) => ({
      pages: [page(1, kind)],
      [kind]: { [list]: [row({ base: 500, vat: 105, total })] },
    });
    expect(checks(invoice(605))).toEqual([]);
    expect(checks(invoice(605.05))).toEqual([]);
    expect(checks(invoice(604.95))).toEqual([]);
    expect(checks(invoice(605.06))).toEqual(['invoice_parts_do_not_sum']);
    expect(checks(invoice(604.94))).toEqual(['invoice_parts_do_not_sum']);
  });

  it('checks no invoice sum without its base', () => {
    expect(checks(notary({ concept: 'loan', vat: 21, total: 100 }))).toEqual([]);
  });

  it('adds up an agency invoice with the outlays of its deed or without them', () => {
    const agency = (invoices: readonly Record<string, unknown>[]) => ({
      pages: [page(1, 'agency_invoice_mortgage')],
      agency_invoice_mortgage: {
        agencyInvoices: invoices.map(row),
        agencySupplied: [row({ concept: 'registry', deed: 'loan', amount: 300 })],
      },
    });
    expect(checks(agency([{ concept: 'loan', base: 200, vat: 42, total: 542 }]))).toEqual([]);
    expect(checks(agency([{ concept: 'loan', base: 200, vat: 42, total: 242 }]))).toEqual([]);
    expect(checks(agency([{ concept: 'loan', base: 200, vat: 42, total: 442 }]))).toEqual([
      'invoice_parts_do_not_sum',
    ]);
    expect(
      checks(
        agency([
          { concept: 'loan', base: 200, vat: 42, total: 242 },
          { concept: 'purchase', base: 150, vat: 31.5, total: 481.5 },
        ]),
      ),
    ).toEqual(['invoice_parts_do_not_sum']);
  });

  describe('an agency outlay with no deed named', () => {
    const agency = (invoices: readonly Record<string, unknown>[]) => ({
      pages: [page(1, 'agency_invoice_mortgage')],
      agency_invoice_mortgage: {
        agencyInvoices: invoices.map(row),
        agencySupplied: [row({ concept: 'registry', amount: 300 })],
      },
    });

    it('belongs to the only invoice', () => {
      expect(checks(agency([{ concept: 'loan', base: 200, vat: 42, total: 542 }]))).toEqual([]);
    });

    it('belongs to none of several invoices', () => {
      expect(
        checks(
          agency([
            { concept: 'loan', base: 200, vat: 42, total: 242 },
            { concept: 'purchase', base: 150, vat: 31.5, total: 481.5 },
          ]),
        ),
      ).toEqual(['invoice_parts_do_not_sum']);
    });
  });

  it('flags a registry invoice that bills the purchase and the loan as one', () => {
    expect(
      checks({
        pages: [page(1, 'registry_invoice')],
        registry_invoice: { registryInvoices: [row({ mixed: true, total: 400 })] },
      }),
    ).toEqual(['invoice_mixes_purchase_and_loan']);
  });

  it('flags a notary or registry invoice that bills the purchase and the loan as one', () => {
    expect(checks(notary({ concept: 'loan', mixed: true, total: 1200 }))).toEqual([
      'invoice_mixes_purchase_and_loan',
    ]);
  });

  it('flags a loan outlay inside an agency invoice that repeats a tax return or a registry invoice', () => {
    const pack = (supplied: number, deed = 'loan', total = 1800) => ({
      pages: [page(1, 'agency_invoice_mortgage'), page(2, 'ajd_form'), page(3, 'registry_invoice')],
      agency_invoice_mortgage: {
        agencyInvoices: [row({ concept: 'loan', base: 250, vat: 52.5, total })],
        agencySupplied: [row({ concept: 'ajd', deed, amount: supplied })],
      },
      ajd_form: { ajdForms: [row({ concept: 'loan', amountPaid: 1500 })] },
      registry_invoice: { registryInvoices: [row({ concept: 'mortgage', total: 410.2 })] },
    });
    expect(checks(pack(1500.04, 'loan', 1802.54))).toEqual(['duplicate_supplied_amount']);
    expect(checks(pack(1499, 'loan', 1801.5))).toEqual([]);
    expect(checks(pack(1500, 'purchase', 1802.5))).toEqual(['invoice_parts_do_not_sum']);
    // On a statement of funds apart, the invoice's total holds no outlay to count twice.
    expect(checks(pack(1500, 'loan', 302.5))).toEqual([]);
  });

  describe('a repeated outlay of the agency', () => {
    // The paid figure, the outlay and what its invoice has room for, each set apart.
    const repeat = (paid: number, amount: number, total: number, concept = 'ajd') => ({
      pages: [page(1, 'agency_invoice_mortgage'), page(2, 'ajd_form')],
      agency_invoice_mortgage: {
        agencyInvoices: [row({ concept: 'loan', base: 250, vat: 52.5, total })],
        agencySupplied: [row({ concept, deed: 'loan', amount })],
      },
      ajd_form: { ajdForms: [row({ concept: 'loan', amountPaid: paid })] },
    });

    it('matches the paid figure to within 5 cents', () => {
      expect(checks(repeat(1500, 1500.05, 1802.55))).toEqual(['duplicate_supplied_amount']);
      expect(checks(repeat(1500, 1499.95, 1802.45))).toEqual(['duplicate_supplied_amount']);
      expect(checks(repeat(1500, 1500.06, 1802.56))).toEqual([]);
    });

    it('fits the room its invoice leaves beyond base and VAT, to within 5 cents', () => {
      // Room is 1500: a total of 1802.5, less a base of 250 and VAT of 52.5.
      expect(checks(repeat(1500.05, 1500.05, 1802.5))).toEqual(['duplicate_supplied_amount']);
      expect(checks(repeat(1500.06, 1500.06, 1802.5))).toEqual(['invoice_parts_do_not_sum']);
    });

    it('is only an outlay for a tax or a registry fee', () => {
      expect(checks(repeat(1500, 1500, 1802.5, 'notary'))).toEqual([]);
    });

    it('can be the loan’s registry fee', () => {
      expect(
        checks({
          pages: [page(1, 'agency_invoice_mortgage'), page(2, 'registry_invoice')],
          agency_invoice_mortgage: {
            agencyInvoices: [row({ concept: 'loan', base: 250, vat: 52.5, total: 712.7 })],
            agencySupplied: [row({ concept: 'registry', amount: 410.2 })],
          },
          registry_invoice: { registryInvoices: [row({ concept: 'mortgage', total: 410.2 })] },
        }),
      ).toEqual(['duplicate_supplied_amount']);
    });

    it('is not a repeat of a return with no amount, even for nothing', () => {
      expect(
        checks({
          pages: [page(1, 'agency_invoice_mortgage'), page(2, 'ajd_form')],
          agency_invoice_mortgage: {
            agencyInvoices: [row({ concept: 'loan', base: 250, vat: 52.5, total: 302.5 })],
            agencySupplied: [row({ concept: 'ajd', deed: 'loan', amount: 0 })],
          },
          ajd_form: { ajdForms: [row({ concept: 'loan' })] },
        }),
      ).toEqual([]);
    });

    describe('with two invoices, one for each deed', () => {
      const twoInvoices = (
        supplied: Record<string, unknown>,
        loanTotal: number,
        other: number,
      ) => ({
        pages: [page(1, 'agency_invoice_mortgage'), page(2, 'ajd_form')],
        agency_invoice_mortgage: {
          agencyInvoices: [
            row({ concept: 'loan', base: 250, vat: 52.5, total: loanTotal }),
            row({ concept: 'purchase', base: 250, vat: 52.5, total: other }),
          ],
          agencySupplied: [row({ concept: 'ajd', ...supplied })],
        },
        ajd_form: { ajdForms: [row({ concept: 'loan', amountPaid: 1500 })] },
      });

      it('is held by the invoice of its own deed, whatever the other one holds', () => {
        expect(checks(twoInvoices({ deed: 'loan', amount: 1500 }, 1802.5, 302.5))).toEqual([
          'duplicate_supplied_amount',
        ]);
      });

      it('is not held by the invoice of the other deed', () => {
        expect(checks(twoInvoices({ deed: 'loan', amount: 1500 }, 302.5, 1802.5))).toEqual([
          'invoice_parts_do_not_sum',
        ]);
      });

      it('is not a repeat when it is for the purchase', () => {
        expect(checks(twoInvoices({ deed: 'purchase', amount: 1500 }, 302.5, 1802.5))).toEqual([]);
      });

      it('is held by an invoice when it names no deed', () => {
        expect(checks(twoInvoices({ amount: 1500 }, 1802.5, 302.5))).toEqual([
          'invoice_parts_do_not_sum',
          'duplicate_supplied_amount',
        ]);
      });
    });
  });

  // An agency that handled the purchase and the loan as two files: an invoice for each and a
  // statement of funds listing what it paid for each deed.
  it('finds nothing wrong with an agency’s two invoices and its statement of funds', () => {
    expect(
      checks({
        pages: [
          page(1, 'agency_invoice_mortgage', 1),
          page(2, 'agency_invoice_mortgage', 2),
          page(3, 'agency_invoice_mortgage', 3),
          page(4, 'ajd_form', 4),
          page(5, 'ajd_form', 5),
          page(6, 'registry_invoice', 6),
        ],
        agency_invoice_mortgage: {
          agencyInvoices: [
            row({ concept: 'loan', base: 310, vat: 65.1, total: 375.1 }),
            row({ concept: 'purchase', base: 180, vat: 37.8, total: 217.8 }),
          ],
          agencySupplied: [
            row({ concept: 'ajd', deed: 'loan', amount: 1640 }),
            row({ concept: 'ajd', deed: 'purchase', amount: 410 }),
            row({ concept: 'notary', deed: 'purchase', amount: 702.4 }),
            row({ concept: 'notary', deed: 'loan', amount: 815.3 }),
            row({ concept: 'registry', deed: 'purchase', amount: 150.2 }),
            row({ concept: 'registry', deed: 'loan', amount: 176.9 }),
          ],
        },
        ajd_form: {
          ajdForms: [
            row({ concept: 'purchase', amountPaid: 410 }),
            row({ concept: 'loan', amountPaid: 1640 }),
          ],
        },
        registry_invoice: { registryInvoices: [row({ concept: 'mortgage', total: 176.9 })] },
      }),
    ).toEqual([]);
  });

  it('flags a return that taxes the purchase rather than the loan', () => {
    expect(
      checks({
        pages: [page(1, 'ajd_form')],
        ajd_form: { ajdForms: [row({ concept: 'purchase', amountPaid: 9800 })] },
      }),
    ).toEqual(['ajd_purchase_not_loan']);
  });

  it('flags a legible deed without its expenses clause as a missing page', () => {
    const deed = (
      clauses: readonly unknown[],
      readability: 'ok' | 'blurry' = 'ok',
      fields: Record<string, unknown> = { deedOn: f('2014-05-06') },
    ) => ({
      pages: [page(1, 'mortgage_deed', 1, 'high', undefined, readability)],
      mortgage_deed: { ...fields, clauses },
    });
    expect(checks(deed([]))).toEqual(['missing_key_page']);
    expect(checks(deed([EXPENSES]))).toEqual([]);
    expect(checks(deed([], 'blurry'))).toEqual([]);
    expect(checks(deed([], 'ok', { deedOn: f('2019-06-15') }))).toEqual(['missing_key_page']);
    expect(checks(deed([], 'ok', { principal: f(120000) }))).toEqual(['missing_key_page']);
  });

  it('finds the legible deed among the other pages', () => {
    expect(
      checks({
        pages: [page(1, 'notary_invoice'), page(2, 'mortgage_deed')],
        mortgage_deed: { deedOn: f('2014-05-06'), clauses: [] },
      }),
    ).toEqual(['missing_key_page']);
  });

  it('asks for no expenses clause from a deed of 16-06-2019 or later, whose costs the law shares out', () => {
    const deed = (deedOn: string) => ({
      pages: [page(1, 'mortgage_deed')],
      mortgage_deed: { deedOn: f(deedOn), clauses: [] },
    });
    expect(checks(deed('2019-06-16'))).toEqual([]);
    expect(checks(deed('2021-03-04'))).toEqual([]);
  });
});

describe('an incomplete mortgage read', () => {
  const incomplete = (deed: Record<string, unknown>) => {
    const input = { pages: [page(1, 'mortgage_deed')], mortgage_deed: deed };
    const reading = parseReading(input, 1, 'mortgage');
    return mortgageIncomplete(reading, mortgageMerge(reading, input));
  };

  const incompleteWith = (pages: readonly Record<string, unknown>[]) => {
    const input = { pages, mortgage_deed: { lenderName: f('Banco Imaginario, S.A.') } };
    const reading = parseReading(input, pages.length, 'mortgage');
    return mortgageIncomplete(reading, mortgageMerge(reading, input));
  };

  it('finds the legible deed among the other pages', () => {
    expect(incompleteWith([page(1, 'notary_invoice'), page(2, 'mortgage_deed')])).toBe(true);
  });

  it('is not a pack with no deed, or only a deed set aside', () => {
    expect(incompleteWith([page(1, 'notary_invoice')])).toBe(false);
    expect(incompleteWith([page(1, 'mortgage_deed', 1, 'high', undefined, 'blurry')])).toBe(false);
  });

  it('is a legible deed with neither its date nor its capital', () => {
    expect(incomplete({ lenderName: f('Banco Imaginario, S.A.') })).toBe(true);
    expect(incomplete({ deedOn: f('2014-05-06') })).toBe(false);
    expect(incomplete({ principal: f(120000) })).toBe(false);
  });
});
