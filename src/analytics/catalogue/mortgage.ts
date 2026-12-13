import type { ExpenseStatus } from '../../engine/mortgage/expenses';
import type { FeeStatus } from '../../engine/mortgage/fees';
import { FLAG_LABELS } from '../../engine/mortgage/flags';
import {
  MORTGAGE_FIELDS,
  type OutOfScopeReason as MortgageOutOfScopeReason,
  type Step as MortgageStep,
} from '../../mortgage/ports';
import { PASS_MODES } from '../../documents/ports';
import {
  ANSWERS,
  ATTEMPT_BUCKETS,
  DIFFERENCE_BUCKETS,
  REVIEW_SECONDS,
  type CoversAll,
  type Rule,
  oneOf,
} from './rules';

// The mortgage review's sheets that no other review has; «pago» is already the final pay's.
export const MORTGAGE_SECTIONS = [
  'hipoteca',
  'titular',
  'escritura',
  'tipo',
  'clausula-gastos',
  'suelo',
  'indice',
  'demora',
  'otras',
  'comision',
  'facturas',
  'notaria',
  'registro',
  'gestoria',
  'tasacion',
  'impuesto',
  'acuerdo',
  'operacion',
] as const satisfies readonly MortgageStep[];

// The mortgage questions by name; never what was answered.
export const MORTGAGE_TRACKABLE_FIELDS = MORTGAGE_FIELDS;

const MORTGAGE_OUT_OF_SCOPE_REASONS = [
  'company',
  'business_purpose',
  'developer_subrogation',
  'multicurrency',
  'reverse',
  'not_mortgage',
] as const satisfies readonly MortgageOutOfScopeReason[];
const _allMortgageReasons: CoversAll<
  MortgageOutOfScopeReason,
  (typeof MORTGAGE_OUT_OF_SCOPE_REASONS)[number]
> = true;
void _allMortgageReasons;

// From the status of a set-up cost that weighs most to the one that weighs least.
export const MORTGAGE_EXPENSE_STATUSES = [
  'lender_bears',
  'not_chargeable',
  'split_explained',
  'review_it',
  'borrower_bears',
  'paid_by_bank',
  'not_applicable_to_date',
  'not_applicable',
  'not_entered',
  'no_invoice',
] as const satisfies readonly ExpenseStatus[];
const _allExpenseStatuses: CoversAll<ExpenseStatus, (typeof MORTGAGE_EXPENSE_STATUSES)[number]> =
  true;
void _allExpenseStatuses;

// Likewise for a fee; one whose readings of a «No lo sé» disagree counts as `readings`.
export const MORTGAGE_FEE_STATUSES = [
  'above_cap',
  'readings',
  'review_it',
  'not_checkable',
  'within_cap',
] as const satisfies readonly (FeeStatus | 'readings')[];
const _allFeeStatuses: CoversAll<FeeStatus, (typeof MORTGAGE_FEE_STATUSES)[number]> = true;
void _allFeeStatuses;

// By the days that change what the review reads in a deed.
const DEED_PERIODS = ['before_2007', '2007_2013', '2013_2018', '2018_2019', '2019_plus'] as const;

export const mortgageCatalogue = () => {
  const EXPENSES_RESULT = oneOf([...MORTGAGE_EXPENSE_STATUSES, 'none']);
  return {
    // Why a loan stopped at the mortgage review's door.
    mortgage_out_of_scope: { reason: oneOf(MORTGAGE_OUT_OF_SCOPE_REASONS) },
    mortgage_review_completed: {
      deed_period: oneOf(DEED_PERIODS),
      consumer: oneOf(ANSWERS),
      // The set-up costs on each basis by the status that weighs most, or none.
      expenses_statute: EXPENSES_RESULT,
      expenses_case_law: EXPENSES_RESULT,
      invoices: oneOf(['0', '1-2', '3+']),
      fees: oneOf([...MORTGAGE_FEE_STATUSES, 'none']),
      // The clauses found in the deed, each once; never what they say.
      flags: { list: FLAG_LABELS },
      difference: oneOf(DIFFERENCE_BUCKETS),
      offered: { boolean: true },
      detail: oneOf(['locked', 'unlocked']),
      pass: oneOf(PASS_MODES),
      attempt: oneOf(ATTEMPT_BUCKETS),
      seconds: oneOf(REVIEW_SECONDS),
    },
  } as const satisfies Record<string, Record<string, Rule>>;
};
