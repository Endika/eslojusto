import { describe, expect, it } from 'vitest';
import { parseDate } from '../../../src/engine/date';
import { INSURANCE_NORMS } from '../../../src/engine/insurance/data/norms';
import { distanceWithdrawal } from '../../../src/engine/insurance/withdrawal';
import { policy } from './input';

const online = (change: Parameters<typeof policy>[0] = {}) =>
  policy({ distance: true, concludedOn: parseDate('2026-10-01'), ...change });

const summary = (today: string, change: Parameters<typeof policy>[0] = {}) =>
  distanceWithdrawal(online(change), parseDate(today), INSURANCE_NORMS).map((f) => ({
    id: f.id,
    status: f.status,
    lastDay: f.lastDay,
    daysLeft: f.daysLeft,
  }));

const phrases = (today: string, change: Parameters<typeof policy>[0] = {}) =>
  distanceWithdrawal(online(change), parseDate(today), INSURANCE_NORMS).map((f) => ({
    calculation: f.calculation,
    sources: f.sources.map((s) => s.id),
  }));

describe('withdrawal from a policy contracted at a distance (art. 10 Ley 22/2007)', () => {
  it('fourteen calendar days from the conclusion, the first day left out', () => {
    expect(summary('2026-10-09')).toEqual([
      { id: 'distance_withdrawal', status: 'open', lastDay: '2026-10-15', daysLeft: 6 },
    ]);
    expect(phrases('2026-10-09')[0]).toEqual({
      calculation: [
        { key: 'withdrawal.start', vars: { day: { date: '2026-10-01' } } },
        {
          key: 'withdrawal.days_left',
          vars: { days: { days: 6 }, day: { date: '2026-10-15' } },
        },
        { key: 'withdrawal.receipt_unknown' },
      ],
      sources: ['distance_withdrawal'],
    });
  });

  it('counts from the receipt of the contract terms when they came later', () => {
    const received = { policyReceivedOn: parseDate('2026-10-05') };
    expect(summary('2026-10-09', received)).toEqual([
      { id: 'distance_withdrawal', status: 'open', lastDay: '2026-10-19', daysLeft: 10 },
    ]);
    expect(phrases('2026-10-09', received)[0]?.calculation[0]).toEqual({
      key: 'withdrawal.start_on_terms',
      vars: { day: { date: '2026-10-05' } },
    });
    expect(phrases('2026-10-09', received)[0]?.calculation.map((p) => p.key)).not.toContain(
      'withdrawal.receipt_unknown',
    );
  });

  it('a receipt on the day of the conclusion counts from the conclusion', () => {
    const [f] = distanceWithdrawal(
      online({ policyReceivedOn: parseDate('2026-10-01') }),
      parseDate('2026-10-09'),
      INSURANCE_NORMS,
    );
    expect(f?.calculation[0]?.key).toBe('withdrawal.start');
  });

  it('ends after the last day', () => {
    expect(summary('2026-10-16')).toEqual([
      { id: 'distance_withdrawal', status: 'ended', lastDay: '2026-10-15', daysLeft: null },
    ]);
    expect(phrases('2026-10-16')[0]?.calculation[1]).toEqual({
      key: 'withdrawal.ended',
      vars: { day: { date: '2026-10-15' } },
    });
  });

  it('crosses a leap day', () => {
    expect(summary('2028-02-20', { concludedOn: parseDate('2028-02-20') })[0]?.lastDay).toBe(
      '2028-03-05',
    );
  });

  it('has not started while the contract terms have not arrived', () => {
    expect(summary('2026-10-09', { policyReceived: false })).toEqual([
      { id: 'distance_withdrawal', status: 'not_started', lastDay: null, daysLeft: null },
    ]);
  });

  it('without a day of receipt it counts from the conclusion and says so', () => {
    const [f] = distanceWithdrawal(online(), parseDate('2026-10-09'), INSURANCE_NORMS);
    expect(f?.calculation.map((p) => p.key)).toContain('withdrawal.receipt_unknown');
  });

  it.each<[string, Parameters<typeof policy>[0], string]>([
    ['the terms have not arrived', { policyReceived: false }, 'withdrawal.not_started'],
    ['it was contracted in person', { distance: false }, 'withdrawal.not_distance'],
    ['the channel is not known', { distance: null }, 'withdrawal.channel_unknown'],
    ['the day of the conclusion is missing', { concludedOn: null }, 'item.not_entered'],
    ['it predates the law', { concludedOn: parseDate('2007-07-11') }, 'withdrawal.before_law'],
  ])('says so when %s, citing the withdrawal rule', (_, change, key) => {
    expect(phrases('2026-10-09', change)).toEqual([
      { calculation: [{ key }], sources: ['distance_withdrawal'] },
    ]);
  });

  it('a motor policy says why each part is as it is', () => {
    expect(phrases('2026-10-09', { line: 'car', carCover: 'with_voluntary' })).toEqual([
      {
        calculation: [{ key: 'withdrawal.compulsory_excluded' }],
        sources: ['distance_withdrawal_excluded'],
      },
      {
        calculation: [{ key: 'withdrawal.voluntary_unverified' }],
        sources: ['distance_withdrawal', 'distance_withdrawal_excluded'],
      },
    ]);
  });

  it('does not apply to a policy contracted in person', () => {
    expect(summary('2026-10-09', { distance: false })[0]?.status).toBe('not_applicable');
  });

  it('leaves it to review when the channel is not known', () => {
    expect(summary('2026-10-09', { distance: null })).toEqual([
      { id: 'distance_withdrawal', status: 'review_it', lastDay: null, daysLeft: null },
    ]);
  });

  it('asks for the day of the conclusion', () => {
    expect(summary('2026-10-09', { concludedOn: null })[0]?.status).toBe('not_entered');
  });

  it('does not apply before the distance selling law', () => {
    expect(summary('2026-10-09', { concludedOn: parseDate('2007-07-11') })[0]?.status).toBe(
      'not_applicable',
    );
  });

  describe('a home policy a mortgage may require', () => {
    it.each([[true], [null]])('mortgage required: %s, left to review with no date', (required) => {
      const [f, ...rest] = distanceWithdrawal(
        online({ mortgageRequired: required }),
        parseDate('2026-10-09'),
        INSURANCE_NORMS,
      );
      expect(rest).toEqual([]);
      expect([f?.id, f?.status, f?.lastDay, f?.daysLeft]).toEqual([
        'distance_withdrawal',
        'review_it',
        null,
        null,
      ]);
      expect(f?.calculation.map((p) => p.key)).toEqual(['withdrawal.mortgage_duty']);
      expect(f?.sources.map((s) => s.id)).toEqual([
        'distance_withdrawal',
        'distance_withdrawal_excluded',
      ]);
    });

    it('with no mortgage behind it, fourteen days', () => {
      expect(summary('2026-10-09', { mortgageRequired: false })[0]?.status).toBe('open');
    });
  });

  describe('a motor policy contracted online', () => {
    it('the compulsory cover is excluded and the voluntary covers are left to review', () => {
      expect(summary('2026-10-09', { line: 'car', carCover: 'with_voluntary' })).toEqual([
        {
          id: 'distance_withdrawal_compulsory',
          status: 'not_applicable',
          lastDay: null,
          daysLeft: null,
        },
        {
          id: 'distance_withdrawal_voluntary',
          status: 'review_it',
          lastDay: null,
          daysLeft: null,
        },
      ]);
    });

    it('with the compulsory cover alone there is no withdrawal', () => {
      const findings = distanceWithdrawal(
        online({ line: 'car', carCover: 'compulsory_only' }),
        parseDate('2026-10-09'),
        INSURANCE_NORMS,
      );
      expect(findings.map((f) => f.status)).toEqual(['not_applicable']);
      expect(findings[0]?.sources.map((s) => s.id)).toEqual(['distance_withdrawal_excluded']);
    });

    it('«No lo sé» on the covers keeps the voluntary ones to review', () => {
      expect(summary('2026-10-09', { line: 'car', carCover: null }).map((f) => f.status)).toEqual([
        'not_applicable',
        'review_it',
      ]);
    });
  });
});

describe('withdrawal from a policy contracted at a distance from 25-01-2027 (art. 108 ter TRLGDCU)', () => {
  const DAY = parseDate('2027-01-25');
  const DAY_BEFORE = parseDate('2027-01-24');
  const LIMIT = { day: { date: '2028-02-08' } };
  const RULES = ['distance_withdrawal_rdl44', 'distance_withdrawal_limit'];

  it('fourteen days as before, resting on the consumer law', () => {
    const [f] = distanceWithdrawal(online({ concludedOn: DAY }), DAY, INSURANCE_NORMS);
    expect(f).toMatchObject({ status: 'open', lastDay: '2027-02-08', daysLeft: 14 });
    expect(f?.sources).toMatchObject([
      {
        id: 'distance_withdrawal_rdl44',
        citation: expect.stringMatching(
          /Consumidores y Usuarios, art\. 108 ter\.1 \(Real Decreto-ley/,
        ),
      },
    ]);
  });

  it.each([
    [
      '2028-02-08',
      'not_started',
      [{ key: 'withdrawal.not_started' }, { key: 'withdrawal.limit', vars: LIMIT }],
    ],
    ['2028-02-09', 'review_it', [{ key: 'withdrawal.limit_passed', vars: LIMIT }]],
  ])('without the terms, on %s it is %s', (today, status, calculation) => {
    const change = { concludedOn: DAY, policyReceived: false };
    expect(summary(today, change)).toMatchObject([
      { id: 'distance_withdrawal', status, lastDay: null },
    ]);
    expect(phrases(today, change)).toEqual([{ calculation, sources: RULES }]);
  });

  it.each([
    [DAY, '2028-02-08', 'open', '2028-02-22'],
    [DAY, '2028-02-09', 'review_it', null],
    [DAY_BEFORE, '2028-02-09', 'open', '2028-02-23'],
  ])('a policy of %o whose terms arrived on %s', (concludedOn, received, status, lastDay) => {
    const change = { concludedOn, policyReceivedOn: parseDate(received) };
    expect(summary('2028-02-10', change)).toMatchObject([{ status, lastDay }]);
  });

  it('has no limit for a policy of the day before', () => {
    const change = { concludedOn: DAY_BEFORE, policyReceived: false };
    expect(phrases('2030-01-01', change)).toEqual([
      { calculation: [{ key: 'withdrawal.not_started' }], sources: ['distance_withdrawal'] },
    ]);
  });

  it('cites the exclusion of the law of the policy', () => {
    const cited = (concludedOn: typeof DAY) =>
      phrases('2027-06-01', { concludedOn, line: 'car', carCover: 'compulsory_only' })[0]?.sources;
    expect(cited(DAY)).toEqual(['distance_withdrawal_excluded_rdl44']);
    expect(cited(DAY_BEFORE)).toEqual(['distance_withdrawal_excluded']);
  });

  it('reads a policy with no day of conclusion under the law of today', () => {
    const cited = (today: string) => phrases(today, { concludedOn: null })[0]?.sources;
    expect(cited('2027-01-24')).toEqual(['distance_withdrawal']);
    expect(cited('2027-01-25')).toEqual(['distance_withdrawal_rdl44']);
  });
});
