import { describe, expect, it } from 'vitest';
import { parseReading } from '../src/domain/extraction';
import { rentalFailedChecks, rentalIncomplete } from '../src/domain/rental-checks';
import { rentalMerge } from '../src/domain/rental-merge';
import { f, page } from './support/fields';

const PAGES = [
  page(1, 'lease'),
  page(2, 'rent_update_notice'),
  page(3, 'rent_receipt'),
  page(4, 'agency_invoice'),
  page(5, 'deposit_return'),
];
const checks = (input: Record<string, unknown>) =>
  rentalFailedChecks(parseReading({ pages: PAGES, ...input }, PAGES.length, 'rental'));
const row = (values: Record<string, unknown>) => ({ ...values, confidence: 'high' });

describe('rentalFailedChecks', () => {
  it('passes a coherent pack', () => {
    expect(
      checks({
        lease: { signedOn: f('2024-05-20'), startDate: f('2024-06-01') },
        rent_update_notice: {
          notices: [row({ previousRent: 919.8, percent: 2, newRent: 938.2 })],
        },
        rent_receipt: {
          receipts: [row({ month: '2026-01', total: 969.8, rent: 919.8, community: 50 })],
        },
        agency_invoice: {
          invoices: [row({ conceptKind: 'solvency_check', base: 250, vat: 52.5, total: 302.5 })],
        },
        deposit_return: {
          keysReturnedOn: f('2026-07-31'),
          returns: [row({ on: '2026-07-31', amount: 650 })],
        },
      }),
    ).toEqual([]);
  });

  it.each([
    [
      'return_before_keys',
      {
        deposit_return: {
          keysReturnedOn: f('2026-07-31'),
          returns: [row({ on: '2026-07-30', amount: 650 })],
        },
      },
    ],
    [
      'receipt_parts_do_not_sum',
      {
        rent_receipt: {
          receipts: [row({ month: '2026-01', total: 971, rent: 919.8, community: 50 })],
        },
      },
    ],
    [
      'invoice_total_mismatch',
      {
        agency_invoice: {
          invoices: [row({ conceptKind: 'agency_fee', base: 250, vat: 52.5, total: 302.56 })],
        },
      },
    ],
    [
      'notice_rent_mismatch',
      { rent_update_notice: { notices: [row({ previousRent: 900, percent: 2.2, newRent: 921 })] } },
    ],
    [
      'start_long_before_signing',
      { lease: { signedOn: f('2024-07-03'), startDate: f('2024-06-01') } },
    ],
  ])('flags %s', (check, input) => {
    expect(checks(input)).toEqual([check]);
  });

  it('allows a cent of rounding on an invoice and a euro on a receipt or a notice', () => {
    expect(
      checks({
        rent_receipt: {
          receipts: [row({ month: '2026-01', total: 970.8, rent: 919.8, community: 50 })],
        },
        agency_invoice: {
          invoices: [row({ conceptKind: 'agency_fee', base: 250, vat: 52.5, total: 302.55 })],
        },
        rent_update_notice: { notices: [row({ previousRent: 900, percent: 2.2, newRent: 920.8 })] },
        lease: { signedOn: f('2024-07-02'), startDate: f('2024-06-01') },
      }),
    ).toEqual([]);
  });

  it('flags a return before the keys even when others come after', () => {
    expect(
      checks({
        deposit_return: {
          keysReturnedOn: f('2026-07-31'),
          returns: [
            row({ on: '2026-07-30', amount: 100 }),
            row({ on: '2026-07-31', amount: 100 }),
            row({ amount: 100 }),
          ],
        },
      }),
    ).toEqual(['return_before_keys']);
  });

  it.each([
    ['a receipt with parts and no total', { receipts: [row({ month: '2026-01', rent: 900 })] }],
    ['a receipt with a total and no parts', { receipts: [row({ month: '2026-01', total: 900 })] }],
  ])('checks nothing on %s', (_, receipts) => {
    expect(checks({ rent_receipt: receipts })).toEqual([]);
  });

  it.each([
    ['base', { vat: 52.5, total: 302.5 }],
    ['VAT', { base: 250, total: 302.5 }],
    ['total', { base: 250, vat: 52.5 }],
  ])('checks no invoice without its %s', (_, figures) => {
    expect(
      checks({
        agency_invoice: { invoices: [row({ conceptKind: 'agency_fee', ...figures })] },
      }),
    ).toEqual([]);
  });

  it.each([
    ['previous rent', { percent: 2, newRent: 950 }],
    ['percent', { previousRent: 900, newRent: 950 }],
    ['new rent', { previousRent: 900, percent: 2 }],
  ])('checks no notice without its %s', (_, figures) => {
    expect(checks({ rent_update_notice: { notices: [row(figures)] } })).toEqual([]);
  });

  it('checks nothing it lacks a figure for', () => {
    expect(
      checks({
        rent_receipt: { receipts: [row({ month: '2026-01', total: 970 })] },
        agency_invoice: { invoices: [row({ conceptKind: 'agency_fee', total: 300 })] },
        rent_update_notice: { notices: [row({ previousRent: 900, newRent: 950 })] },
        deposit_return: { returns: [row({ on: '2020-01-01', amount: 1 })] },
      }),
    ).toEqual([]);
  });
});

describe('rentalIncomplete', () => {
  const incomplete = (lease: Record<string, unknown>) => {
    const reading = parseReading({ pages: [page(1, 'lease')], lease }, 1, 'rental');
    return rentalIncomplete(reading, rentalMerge(reading));
  };

  it('looks again at a legible lease with neither its rent nor its date', () => {
    expect(incomplete({ deposit: f(900) })).toBe(true);
    expect(incomplete({ initialRent: f(900) })).toBe(false);
    expect(incomplete({ signedOn: f('2024-05-20') })).toBe(false);
  });

  it('finds the legible lease among the other pages', () => {
    const pages = [page(1, 'rent_receipt'), page(2, 'lease')];
    const reading = parseReading({ pages, lease: { deposit: f(900) } }, 2, 'rental');
    expect(rentalIncomplete(reading, rentalMerge(reading))).toBe(true);
  });

  it('does not look again at a pack with no lease', () => {
    const reading = parseReading({ pages: [page(1, 'rent_receipt')] }, 1, 'rental');
    expect(rentalIncomplete(reading, rentalMerge(reading))).toBe(false);
  });

  it('does not look again at a lease set aside', () => {
    const reading = parseReading(
      { pages: [page(1, 'lease', 1, 'high', undefined, 'blurry')] },
      1,
      'rental',
    );
    expect(rentalIncomplete(reading, rentalMerge(reading))).toBe(false);
  });
});
