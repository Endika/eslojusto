import type { CivilDate } from '../date';
import {
  activeRules as lawActiveRules,
  ruleSource as lawRuleSource,
  type ActiveRule as LawActiveRule,
  type Rule as LawRule,
  type RuleBase,
  type RuleOutput,
} from '../law/rules';
import type { LawSource, NormSource } from '../law/sources';
import type { CreditNormId, CreditSourceId, NormStatus, NormTable, SourceTable } from './norms';

// The rules of the 2011 law that RDL 44/2026 replaces, each by the one named after it.
type ReplacedRuleId =
  | 'consumer'
  | 'exclusions'
  | 'tae_missing'
  | 'tae_inexact'
  | 'contract_mentions'
  | 'cash_option'
  | 'linked_credit'
  | 'withdrawal'
  | 'early_repayment_cap'
  | 'early_repayment_none'
  | 'early_repayment_losses'
  | 'early_repayment_interest_cap'
  | 'unused_premium';

export type StatuteRuleId =
  | ReplacedRuleId
  | `${ReplacedRuleId}_rdl44`
  | 'tae_formula'
  | 'tae_assumptions'
  | 'revolving_info'
  | 'usury_law'
  | 'period_count'
  | 'repayment_under_500'
  | 'withdrawal_cap_12m'
  | 'opening_fee_reduction'
  | 'dealer_discount_cap'
  | 'tae_caps'
  | 'cost_limit'
  | 'cost_limit_breach'
  | 'card_rate_cap'
  | 'missing_mentions'
  | 'revolving_warnings'
  | 'card_adaptation'
  | 'late_interest';

// Rules that rest on a court's criterion rather than on a norm.
type CriterionRuleId = 'usury_indicator_revolving' | 'usury_indicator_loan';

type CreditRuleId = StatuteRuleId | CriterionRuleId;

type StatuteRule = LawRule<StatuteRuleId, CreditNormId> & RuleBase<CreditSourceId>;

// A criterion reaches contracts of any date; its source carries the day it was decided.
interface CriterionRule extends RuleBase<CreditSourceId> {
  readonly id: CriterionRuleId;
  readonly norm: null;
  readonly source: CreditSourceId;
  readonly output: 'indicator';
}

const LCC = 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-10970';
const LCC_SINCE = '2011-09-25';
const LCC_UNTIL = '2027-01-24';
const CC = 'https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const LCC_ANNEX_2013 = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2013-1338';
const LRU = 'https://www.boe.es/buscar/act.php?id=BOE-A-1908-5579';
const OEHA = 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-17015';
const RDL44 = 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-24702';
const RDL44_SINCE = '2027-01-25';
const RDL44_CAPS_SINCE = '2027-02-25';

const rule = (
  id: StatuteRuleId,
  norm: CreditNormId,
  article: string,
  url: string,
  from: string,
  output: RuleOutput,
): StatuteRule => ({
  id,
  norm,
  article,
  url,
  from,
  until: null,
  supersededBy: null,
  output,
  sources: [],
});

const lcc = (id: StatuteRuleId, article: string, output: RuleOutput): StatuteRule =>
  rule(
    id,
    'lcc',
    `Ley de contratos de crédito al consumo, art. ${article}`,
    `${LCC}#a${article.split(/[.\s]/)[0]}`,
    LCC_SINCE,
    output,
  );

// A rule of the 2011 law for contracts concluded before RDL 44/2026.
const replaced = (id: ReplacedRuleId, article: string, output: RuleOutput): StatuteRule => ({
  ...lcc(id, article, output),
  until: LCC_UNTIL,
  supersededBy: `${id}_rdl44`,
});

const rdl44 = (
  id: StatuteRuleId,
  article: string,
  anchor: string,
  from: string,
  output: RuleOutput,
): StatuteRule =>
  rule(
    id,
    'rdl44_2026',
    `Real Decreto-ley 44/2026, ${article}`,
    `${RDL44}#${anchor}`,
    from,
    output,
  );

export const STATUTE_RULES: Readonly<Record<StatuteRuleId, StatuteRule>> = {
  // 2: the consumer is a natural person acting outside a trade or profession.
  consumer: replaced('consumer', '2', 'info'),
  // 3: credits secured by a mortgage, under 200 € and leases without an obligation to buy are
  // left out.
  exclusions: replaced('exclusions', '3', 'info'),
  // 32 and annex I: the APR equation and its assumptions, in force for every contract until the
  // decree that develops RDL 44/2026 (its transitional provision 11.g and h).
  tae_formula: lcc('tae_formula', '32 y anexo I', 'indicator'),
  // 21.2: a contract that does not state the APR.
  tae_missing: replaced('tae_missing', '21.2', 'info'),
  // 21.4: an APR stated lower than the real one; its consequences are modulated.
  tae_inexact: replaced('tae_inexact', '21.4', 'info'),
  // 16.2: what the contract must state.
  contract_mentions: replaced('contract_mentions', '16.2', 'info'),
  // 26.3: whoever finances a purchase may always choose not to take the credit and pay as agreed
  // with the seller.
  cash_option: replaced('cash_option', '26.3', 'info'),
  // 29: a credit that only finances a specific purchase and forms a commercial unit with it.
  linked_credit: replaced('linked_credit', '29', 'info'),
  // 28: fourteen calendar days to withdraw, from the contract or the later receipt of its terms.
  withdrawal: replaced('withdrawal', '28', 'date'),
  // 30.2: compensation up to 1 % of the amount repaid with over a year left, 0,5 % otherwise.
  early_repayment_cap: replaced('early_repayment_cap', '30.2', 'amount'),
  // 30.3: no compensation for a variable rate period or a repayment paid by an insurance.
  early_repayment_none: replaced('early_repayment_none', '30.3', 'amount'),
  // 30.4: more only if the lender proves a higher loss.
  early_repayment_losses: replaced('early_repayment_losses', '30.4', 'info'),
  // 30.5: never more than the interest left to pay.
  early_repayment_interest_cap: replaced('early_repayment_interest_cap', '30.5', 'amount'),
  // 30.6: the unused premium of a linked insurance.
  unused_premium: replaced('unused_premium', '30.6', 'info'),
  // Annex I, part II: the extra assumptions of the APR as rewritten from 09-02-2013.
  tae_assumptions: rule(
    'tae_assumptions',
    'lcc_annex_2013',
    'Ley de contratos de crédito al consumo, anexo I, parte II',
    LCC_ANNEX_2013,
    '2013-02-09',
    'indicator',
  ),
  // 33 quinquies and 33 sexies: the statement a revolving card owes at least every quarter, and
  // the breakdown and repayment table on request within 5 working days.
  // Orden ETD/699/2020 added both from 27-01-2021.
  revolving_info: {
    ...rule(
      'revolving_info',
      'oeha',
      'Orden de transparencia bancaria, arts. 33 quinquies y 33 sexies',
      `${OEHA}#a3-17`,
      '2021-01-27',
      'info',
    ),
    wordingSince: '2021-01-27',
  },
  // 1: a loan at an interest notably higher than the normal one and manifestly disproportionate is
  // void. The average-rate criteria read it; the law itself fixes no threshold.
  usury_law: rule(
    'usury_law',
    'lru',
    'Ley de 23 de julio de 1908, art. 1',
    `${LRU}#a1`,
    '1908-08-13',
    'info',
  ),
  // Código Civil 5.1: days run from the day after; months run date to date.
  period_count: rule('period_count', 'cc', 'art. 5.1', `${CC}#art5`, LCC_SINCE, 'date'),
  // 2.c: a natural person acting outside a trade or profession, or a non-profit body that does.
  consumer_rdl44: rdl44('consumer_rdl44', 'art. 2.c', 'a2', RDL44_SINCE, 'info'),
  // 4: over 100.000 € is left out, save to renovate a home without a security on it; under 200 €
  // no longer is.
  exclusions_rdl44: rdl44('exclusions_rdl44', 'art. 4', 'a4', RDL44_SINCE, 'info'),
  // 74.2: a contract that does not state the APR.
  tae_missing_rdl44: rdl44('tae_missing_rdl44', 'art. 74.2', 'a7-6', RDL44_SINCE, 'info'),
  // 31.2.g: the contract states the APR. No article names what follows when it is lower than the
  // real one.
  tae_inexact_rdl44: rdl44('tae_inexact_rdl44', 'art. 31.2.g', 'a3-3', RDL44_SINCE, 'info'),
  contract_mentions_rdl44: rdl44(
    'contract_mentions_rdl44',
    'art. 31.2',
    'a3-3',
    RDL44_SINCE,
    'info',
  ),
  cash_option_rdl44: rdl44('cash_option_rdl44', 'art. 43.4', 'a4-5', RDL44_SINCE, 'info'),
  // 39, for the linked credit 2.g defines.
  linked_credit_rdl44: rdl44('linked_credit_rdl44', 'art. 39', 'a3-11', RDL44_SINCE, 'info'),
  withdrawal_rdl44: rdl44('withdrawal_rdl44', 'art. 44', 'a4-6', RDL44_SINCE, 'date'),
  early_repayment_cap_rdl44: rdl44(
    'early_repayment_cap_rdl44',
    'art. 46.2',
    'a4-8',
    RDL44_SINCE,
    'amount',
  ),
  // 46.2 allows a compensation only in a period with a fixed rate; 46.4.a, none when an insurance
  // pays.
  early_repayment_none_rdl44: rdl44(
    'early_repayment_none_rdl44',
    'art. 46.2 y 46.4',
    'a4-8',
    RDL44_SINCE,
    'amount',
  ),
  early_repayment_losses_rdl44: rdl44(
    'early_repayment_losses_rdl44',
    'art. 46.3',
    'a4-8',
    RDL44_SINCE,
    'info',
  ),
  early_repayment_interest_cap_rdl44: rdl44(
    'early_repayment_interest_cap_rdl44',
    'art. 46.5',
    'a4-8',
    RDL44_SINCE,
    'amount',
  ),
  unused_premium_rdl44: rdl44('unused_premium_rdl44', 'art. 46.6', 'a4-8', RDL44_SINCE, 'info'),
  // 46.4.c: no compensation when the credit is repaid in full early for under 500 €.
  repayment_under_500: rdl44('repayment_under_500', 'art. 46.4.c', 'a4-8', RDL44_SINCE, 'info'),
  // 44.2: withdrawal ends 12 months and 14 days on when the terms never arrived, unless the
  // consumer was not told of the right itself.
  withdrawal_cap_12m: rdl44('withdrawal_cap_12m', 'art. 44.2', 'a4-6', RDL44_SINCE, 'date'),
  // 74.3: any other data the contract leaves out may lower the interest, by half at most.
  missing_mentions: rdl44('missing_mentions', 'art. 74.3', 'a7-6', RDL44_SINCE, 'info'),
  // 31.3: what the contract of a revolving credit has to warn of.
  revolving_warnings: rdl44('revolving_warnings', 'art. 31.3', 'a3-3', RDL44_SINCE, 'info'),
  // Second transitional provision, 2, 4 and 5: the open-ended or extendable contracts concluded before
  // the decree adapt to it within three months.
  card_adaptation: rdl44(
    'card_adaptation',
    'disposición transitoria segunda',
    'dt-2',
    RDL44_SINCE,
    'info',
  ),
  // 58: the default charges and interest of any contract, those from before the decree included (first
  // transitional provision, 1).
  late_interest: rdl44('late_interest', 'art. 58', 'a5-10', RDL44_SINCE, 'info'),
  // What the dealer takes back for a lost discount and the lender's compensation share one cap.
  dealer_discount_cap: rdl44('dealer_discount_cap', 'art. 46.7', 'a4-8', RDL44_SINCE, 'info'),
  // Sixth additional provision: an early repayment lowers the opening fee over 150 € in proportion
  // to the term.
  opening_fee_reduction: rdl44(
    'opening_fee_reduction',
    'disposición adicional sexta',
    'da-6',
    RDL44_SINCE,
    'info',
  ),
  // Third transitional provision: an APR of 22 % at most until the decree that develops arts. 70 to
  // 72 is in force.
  tae_caps: rdl44('tae_caps', 'disposición transitoria tercera', 'dt-3', RDL44_CAPS_SINCE, 'info'),
  // 70.1: what a credit costs, accessory services included, stays under a maximum APR.
  cost_limit: rdl44('cost_limit', 'art. 70.1', 'a7-2', RDL44_CAPS_SINCE, 'info'),
  cost_limit_breach: rdl44('cost_limit_breach', 'art. 75', 'a7-7', RDL44_CAPS_SINCE, 'info'),
  // Second transitional provision, 3: a nominal rate of 22 % at most on the open-ended or extendable
  // contracts concluded before the decree.
  card_rate_cap: rdl44(
    'card_rate_cap',
    'disposición transitoria segunda',
    'dt-2',
    RDL44_CAPS_SINCE,
    'info',
  ),
};

const criterion = (id: CriterionRuleId, source: CreditSourceId): CriterionRule => ({
  id,
  norm: null,
  source,
  output: 'indicator',
  sources: [source, 'bde_be1904'],
});

export const CRITERION_RULES: Readonly<Record<CriterionRuleId, CriterionRule>> = {
  // The APR of a revolving card against the BdE average of its month (STS 258/2023).
  usury_indicator_revolving: criterion('usury_indicator_revolving', 'sts258_2023'),
  // The APR of a loan against the BdE average of its month and term (STS 366/2026).
  usury_indicator_loan: criterion('usury_indicator_loan', 'sts366_2026'),
};

export const RULES: Readonly<Record<CreditRuleId, StatuteRule | CriterionRule>> = {
  ...STATUTE_RULES,
  ...CRITERION_RULES,
};

export const criterionSource = (id: CriterionRuleId, sources: SourceTable): LawSource =>
  sources[CRITERION_RULES[id].source];

type ActiveRule = LawActiveRule<StatuteRuleId, CreditNormId, NormStatus>;

// The statute rules that govern a contract concluded on `date`.
export function activeRules(date: CivilDate, norms: NormTable): readonly ActiveRule[] {
  return lawActiveRules(STATUTE_RULES, date, norms);
}

export const ruleApplies = (id: StatuteRuleId, date: CivilDate, norms: NormTable): boolean =>
  activeRules(date, norms).some(({ rule: r }) => r.id === id);

// The rule that governs a contract concluded on `date`: the one named, or the one that replaced it.
const governing = (id: StatuteRuleId, date: CivilDate, norms: NormTable): StatuteRuleId => {
  const next = STATUTE_RULES[id].supersededBy;
  return activeRules(date, norms).find(({ rule: r }) => r.id === next)?.rule.id ?? id;
};

// The norm and article a contract's finding rests on.
export type Cite = (id: StatuteRuleId) => NormSource<NormStatus>;

export const citing =
  (date: CivilDate, norms: NormTable): Cite =>
  (id) =>
    lawRuleSource(STATUTE_RULES, governing(id, date, norms), norms);

// The consumer credit law a contract concluded on `date` answers to.
export type ContractLaw = 'lcc' | 'rdl44_2026';

export const contractLaw = (date: CivilDate, norms: NormTable): ContractLaw =>
  ruleApplies('consumer_rdl44', date, norms) ? 'rdl44_2026' : 'lcc';
