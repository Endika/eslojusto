import { describe, expect, it } from 'vitest';
import { parseDate } from '../../../src/engine/date';
import { CREDIT_NORMS, NORM_REVIEW } from '../../../src/engine/credit/data/norms';
import { CREDIT_SOURCES } from '../../../src/engine/credit/data/sources';
import type { CreditNormId, Norm, NormTable } from '../../../src/engine/credit/norms';
import {
  activeRules,
  citing,
  contractLaw,
  CRITERION_RULES,
  criterionSource,
  RULES,
  STATUTE_RULES,
} from '../../../src/engine/credit/rules';
import { amountRuleBreaches } from '../../../src/engine/law/verification';

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const LCC = 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-10970';

const withNorm = (id: CreditNormId, change: Partial<Norm>): NormTable => ({
  ...CREDIT_NORMS,
  [id]: { ...CREDIT_NORMS[id], ...change },
});

const active = (day: string, norms: NormTable = CREDIT_NORMS) =>
  activeRules(parseDate(day), norms).map(({ rule }) => rule.id);

describe('credit norm table', () => {
  it.each(Object.entries(CREDIT_NORMS))('%s is dated and links to its official text', (id, n) => {
    expect(n.id).toBe(id);
    expect(n.url).toMatch(/^https:\/\/www\.boe\.es\//);
    expect(n.inForceSince).toMatch(ISO);
    expect(n.inForceUntil).toBeNull();
    const reviewed = NORM_REVIEW[id as CreditNormId];
    if (reviewed !== null) expect(reviewed).toMatch(ISO);
  });

  it('the consumer credit law applies from 25-09-2011', () => {
    expect(CREDIT_NORMS.lcc).toMatchObject({ inForceSince: '2011-09-25', status: 'in_force' });
    const lccRules = (day: string) => active(day).filter((id) => STATUTE_RULES[id].norm === 'lcc');
    expect(lccRules('2011-09-24')).toEqual([]);
    expect(lccRules('2011-09-25')).toContain('withdrawal');
  });

  it.each([
    ['lru', 'BOE-A-1908-5579', '1908-08-13'],
    ['oeha', 'BOE-A-2011-17015', '2012-04-29'],
    ['lcc_annex_2013', 'BOE-A-2013-1338', '2013-02-09'],
  ] as const)('%s is %s, in force from %s', (id, boe, since) => {
    expect(CREDIT_NORMS[id]).toMatchObject({ status: 'in_force', inForceSince: since });
    expect(CREDIT_NORMS[id].url).toMatch(new RegExp(`id=${boe}$`));
  });

  it('the usury law reaches contracts of any date; the revolving chapter, from 27-01-2021', () => {
    expect(active('1990-01-01')).toEqual(['usury_law']);
    expect(active('2021-01-26')).not.toContain('revolving_info');
    expect(active('2021-01-27')).toContain('revolving_info');
    expect(active('2013-02-08')).not.toContain('tae_assumptions');
    expect(active('2013-02-09')).toContain('tae_assumptions');
  });

  it('RDL 44/2026 is in force from 25-01-2027, two months after its publication', () => {
    expect(CREDIT_NORMS.rdl44_2026).toMatchObject({
      status: 'in_force',
      inForceSince: '2027-01-25',
    });
  });

  it('every norm backs a rule', () => {
    const cited = new Set(Object.values(STATUTE_RULES).map((r) => r.norm));
    expect(Object.keys(CREDIT_NORMS).filter((id) => !cited.has(id as CreditNormId))).toEqual([]);
  });
});

describe('credit rule table', () => {
  it.each(Object.entries(STATUTE_RULES))('%s rests on its norm from the day it starts', (id, r) => {
    expect(r.id).toBe(id);
    const norm = CREDIT_NORMS[r.norm];
    expect(r.from >= norm.inForceSince).toBe(true);
    expect(r.url.startsWith(norm.url)).toBe(true);
    expect([r.until, r.supersededBy]).toEqual(
      `${id}_rdl44` in STATUTE_RULES ? ['2027-01-24', `${id}_rdl44`] : [null, null],
    );
  });

  it('each rule of the consumer credit law links to its article in the consolidated BOE text', () => {
    const anchors = Object.fromEntries(
      Object.values(STATUTE_RULES)
        .filter((r) => r.norm === 'lcc')
        .map((r) => [r.id, r.url.replace(LCC, '')]),
    );
    expect(anchors).toEqual({
      cash_option: '#a26',
      linked_credit: '#a29',
      consumer: '#a2',
      exclusions: '#a3',
      tae_formula: '#a32',
      tae_missing: '#a21',
      tae_inexact: '#a21',
      contract_mentions: '#a16',
      withdrawal: '#a28',
      early_repayment_cap: '#a30',
      early_repayment_none: '#a30',
      early_repayment_losses: '#a30',
      early_repayment_interest_cap: '#a30',
      unused_premium: '#a30',
    });
  });

  it('each rule that replaces one of the 2011 law links to its own article', () => {
    const replacing = Object.values(STATUTE_RULES).filter((r) => r.id.endsWith('_rdl44'));
    expect(
      Object.fromEntries(
        replacing.map((r) => [
          r.id.replace('_rdl44', ''),
          [r.article.replace('Real Decreto-ley 44/2026, ', ''), r.url.split('#')[1]],
        ]),
      ),
    ).toEqual({
      consumer: ['art. 2.c', 'a2'],
      exclusions: ['art. 4', 'a4'],
      tae_missing: ['art. 74.2', 'a7-6'],
      tae_inexact: ['art. 31.2.g', 'a3-3'],
      contract_mentions: ['art. 31.2', 'a3-3'],
      cash_option: ['art. 43.4', 'a4-5'],
      linked_credit: ['art. 39', 'a3-11'],
      withdrawal: ['art. 44', 'a4-6'],
      early_repayment_cap: ['art. 46.2', 'a4-8'],
      early_repayment_none: ['art. 46.2 y 46.4', 'a4-8'],
      early_repayment_losses: ['art. 46.3', 'a4-8'],
      early_repayment_interest_cap: ['art. 46.5', 'a4-8'],
      unused_premium: ['art. 46.6', 'a4-8'],
    });
    for (const r of replacing)
      expect(r.output).toBe(STATUTE_RULES[r.id.replace('_rdl44', '') as typeof r.id].output);
  });

  it('only the early repayment caps yield euros', () => {
    expect(
      Object.values(RULES)
        .filter((r) => r.output === 'amount')
        .map((r) => r.id),
    ).toEqual([
      'early_repayment_cap',
      'early_repayment_none',
      'early_repayment_interest_cap',
      'early_repayment_cap_rdl44',
      'early_repayment_none_rdl44',
      'early_repayment_interest_cap_rdl44',
    ]);
  });

  it('a rule source carries the article, the norm and its status', () => {
    const cite = (day: string) => citing(parseDate(day), CREDIT_NORMS);
    expect(cite('2027-01-24')('early_repayment_cap')).toMatchObject({
      id: 'early_repayment_cap',
      citation:
        'Ley de contratos de crédito al consumo, art. 30.2 (Ley 16/2011, de 24 de junio, de contratos de crédito al consumo)',
      url: `${LCC}#a30`,
      inForceSince: '2011-09-25',
      inForceUntil: '2027-01-24',
      status: 'in_force',
    });
    expect(cite('2027-01-25')('early_repayment_cap')).toMatchObject({
      id: 'early_repayment_cap_rdl44',
      inForceSince: '2027-01-25',
      inForceUntil: null,
    });
    expect(cite('2027-01-25')('tae_formula').id).toBe('tae_formula');
  });

  it('a contract answers to one law, and to the 2011 one while the decree is not in force', () => {
    const law = (day: string, norms = CREDIT_NORMS) => contractLaw(parseDate(day), norms);
    expect(law('2027-01-24')).toBe('lcc');
    expect(law('2027-01-25')).toBe('rdl44_2026');
    expect(law('2027-01-25', withNorm('rdl44_2026', { status: 'draft' }))).toBe('lcc');
    for (const day of ['2027-01-24', '2027-01-25']) {
      const ids = active(day);
      for (const id of ids) expect(ids).not.toContain(`${id}_rdl44`);
    }
  });
});

describe('average-rate criteria', () => {
  it.each(Object.entries(CRITERION_RULES))('%s rests on case law and the BdE series', (id, r) => {
    expect(r.id).toBe(id);
    expect(r.norm).toBeNull();
    expect(r.output).toBe('indicator');
    expect(CREDIT_SOURCES[r.source].basis).toBe('case_law');
    expect(r.sources).toEqual([r.source, 'bde_be1904']);
  });

  it('both criteria are read in their text', () => {
    expect(criterionSource('usury_indicator_revolving', CREDIT_SOURCES)).toMatchObject({
      number: '258/2023',
      decidedOn: '2023-02-15',
      verified: true,
      ecli: 'ECLI:ES:TS:2023:442',
    });
    expect(criterionSource('usury_indicator_loan', CREDIT_SOURCES)).toMatchObject({
      number: '366/2026',
      decidedOn: '2026-03-09',
      verified: true,
      ecli: 'ECLI:ES:TS:2026:1013',
    });
  });

  it.each(Object.entries(CREDIT_SOURCES))('%s says where and when it was read', (id, s) => {
    expect(s.id).toBe(id);
    expect(s.url).toMatch(/^https:\/\//);
    expect(s.lastVerified).toMatch(ISO);
    expect(s.inForceSince).toMatch(ISO);
  });
});

describe('the regime follows the day of the contract', () => {
  const NEW_RULES = ['repayment_under_500', 'withdrawal_cap_12m', 'tae_caps'];
  const newOn = (day: string) => active(day).filter((id) => NEW_RULES.includes(id));

  it('RDL 44/2026 reaches only contracts from 25-01-2027, and its caps those from 25-02-2027', () => {
    expect(newOn('2027-01-24')).toEqual([]);
    expect(newOn('2027-01-25')).toEqual(['repayment_under_500', 'withdrawal_cap_12m']);
    expect(newOn('2027-02-24')).toEqual(['repayment_under_500', 'withdrawal_cap_12m']);
    expect(newOn('2027-02-25')).toEqual(NEW_RULES);
  });

  it('an amount can never rest on a draft', () => {
    const drafted = withNorm('lcc', { status: 'draft' });
    expect(amountRuleBreaches(RULES, CREDIT_SOURCES, drafted)).toContainEqual({
      rule: 'early_repayment_cap',
      reason: 'draft_norm',
      norm: 'lcc',
    });
  });
});
