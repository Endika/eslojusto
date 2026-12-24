import type { FindingStatus as CreditFindingStatus } from '../../engine/credit/finding';
import type { IndicatorStatus } from '../../engine/credit/indicator';
import type { CreditProduct } from '../../engine/credit/types';
import {
  CREDIT_FIELDS,
  type OutOfScopeReason as CreditOutOfScopeReason,
  type Step as CreditStep,
} from '../../credit/ports';
import { PASS_MODES } from '../../documents/ports';
import { ATTEMPT_BUCKETS, REVIEW_SECONDS, type CoversAll, type Rule, oneOf } from './rules';

// The consumer credit review's sheets; «contrato» and «desistimiento» are already other reviews'.
export const CREDIT_SECTIONS = [
  'producto',
  'uso',
  'importe',
  'interes',
  'tae',
  'cuotas',
  'cuota-final',
  'apertura',
  'otros-gastos',
  'seguro',
  'seguro-pago',
  'tarjeta',
  'comparar',
  'amortizacion',
  'compensacion',
  'fin-pactado',
  'detalles',
] as const satisfies readonly CreditStep[];

// The credit questions by name; never what was answered.
export const CREDIT_TRACKABLE_FIELDS = CREDIT_FIELDS;

const CREDIT_PRODUCTS = [
  'personal_loan',
  'car_loan',
  'revolving',
] as const satisfies readonly CreditProduct[];
const _allCreditProducts: CoversAll<CreditProduct, (typeof CREDIT_PRODUCTS)[number]> = true;
void _allCreditProducts;

const CREDIT_OUT_OF_SCOPE_REASONS = [
  'mortgage',
  'lease_without_purchase',
  'business',
  'under_200',
  'over_100k',
  'before_lcc',
] as const satisfies readonly CreditOutOfScopeReason[];
const _allCreditReasons: CoversAll<
  CreditOutOfScopeReason,
  (typeof CREDIT_OUT_OF_SCOPE_REASONS)[number]
> = true;
void _allCreditReasons;

// A credit point by its status; one whose readings of a «No lo sé» disagree counts as `readings`.
const CREDIT_STATUSES = [
  'matches',
  'contract_lower',
  'contract_higher',
  'contract_missing',
  'unsolvable',
  'above_general_cap',
  'within_cap',
  'charged_without_basis',
  'nothing_charged',
  'open',
  'ended',
  'not_started',
  'review_it',
  'not_entered',
  'readings',
] as const satisfies readonly (CreditFindingStatus | 'readings')[];
const _allCreditStatuses: CoversAll<CreditFindingStatus, (typeof CREDIT_STATUSES)[number]> = true;
void _allCreditStatuses;

const INDICATOR_STATUSES = [
  'above',
  'edge',
  'below',
  'distance_only',
  'not_published',
  'no_data',
  'not_entered',
] as const satisfies readonly IndicatorStatus[];
const _allIndicatorStatuses: CoversAll<IndicatorStatus, (typeof INDICATOR_STATUSES)[number]> = true;
void _allIndicatorStatuses;

// By the year the contract was concluded: the 2011 law applies from 25-09-2011; a revolving card
// from before it gets only the indicator.
const CREDIT_PERIODS = ['before_2011', '2011-2015', '2016-2020', '2021+'] as const;

export const creditCatalogue = () => {
  const CREDIT_RESULT = oneOf([...CREDIT_STATUSES, 'none']);
  return {
    // Why a credit stopped at the credit review's door.
    credit_out_of_scope: { reason: oneOf(CREDIT_OUT_OF_SCOPE_REASONS) },
    credit_review_completed: {
      product: oneOf(CREDIT_PRODUCTS),
      period: oneOf(CREDIT_PERIODS),
      // Each point by its status, or none when the review did not reach it.
      apr: CREDIT_RESULT,
      early_repayment: CREDIT_RESULT,
      dealer_discount: CREDIT_RESULT,
      withdrawal: CREDIT_RESULT,
      indicator: oneOf([...INDICATOR_STATUSES, 'none']),
      // Which APR the indicator compared: the one worked out from the figures or the stated one.
      compared_apr: oneOf(['recalculated', 'declared', 'none']),
      offered: { boolean: true },
      detail: oneOf(['locked', 'unlocked']),
      pass: oneOf(PASS_MODES),
      attempt: oneOf(ATTEMPT_BUCKETS),
      seconds: oneOf(REVIEW_SECONDS),
    },
  } as const satisfies Record<string, Record<string, Rule>>;
};
