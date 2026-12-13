import type { FindingStatus as InsuranceFindingStatus } from '../../engine/insurance/types';
import {
  INSURANCE_FIELDS,
  type OutOfScopeReason as InsuranceOutOfScopeReason,
  type Step as InsuranceStep,
} from '../../insurance/ports';
import { PASS_MODES } from '../../documents/ports';
import {
  ANSWERS,
  ATTEMPT_BUCKETS,
  REVIEW_SECONDS,
  type CoversAll,
  type Rule,
  oneOf,
} from './rules';

// The insurance review's sheets; «contratacion» is already another review's.
export const INSURANCE_SECTIONS = [
  'poliza',
  'cobertura',
  'vencimiento',
  'condiciones',
  'renovacion',
  'primas',
  'cambios',
] as const satisfies readonly InsuranceStep[];

// The insurance questions by name; never what was answered.
export const INSURANCE_TRACKABLE_FIELDS = INSURANCE_FIELDS;

const INSURANCE_OUT_OF_SCOPE_REASONS = [
  'life',
  'health',
  'funeral',
  'other_line',
  'before_2016',
] as const satisfies readonly InsuranceOutOfScopeReason[];
const _allInsuranceReasons: CoversAll<
  InsuranceOutOfScopeReason,
  (typeof INSURANCE_OUT_OF_SCOPE_REASONS)[number]
> = true;
void _allInsuranceReasons;

const INSURANCE_STATUSES = [
  'open',
  'ended',
  'not_started',
  'not_applicable',
  'review_it',
  'not_entered',
  'on_time',
  'late',
  'next_only',
  'up',
  'same',
  'down',
] as const satisfies readonly InsuranceFindingStatus[];
const _allInsuranceStatuses: CoversAll<
  InsuranceFindingStatus,
  (typeof INSURANCE_STATUSES)[number]
> = true;
void _allInsuranceStatuses;

export const insuranceCatalogue = () => {
  const INSURANCE_RESULT = oneOf([...INSURANCE_STATUSES, 'none']);
  return {
    // Why a policy stopped at the insurance review's door.
    insurance_out_of_scope: { reason: oneOf(INSURANCE_OUT_OF_SCOPE_REASONS) },
    insurance_review_completed: {
      line: oneOf(['home', 'car']),
      distance: oneOf(ANSWERS),
      // Each date or fact by its status, or none.
      renewal: INSURANCE_RESULT,
      notice: INSURANCE_RESULT,
      premium: INSURANCE_RESULT,
      withdrawal: INSURANCE_RESULT,
      pass: oneOf(PASS_MODES),
      attempt: oneOf(ATTEMPT_BUCKETS),
      seconds: oneOf(REVIEW_SECONDS),
    },
  } as const satisfies Record<string, Record<string, Rule>>;
};
