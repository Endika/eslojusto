import type { FindingStatus as HouseholdFindingStatus } from '../../engine/household/types';
import {
  HOUSEHOLD_FIELDS,
  type HouseholdEnding,
  type HouseholdItemKind,
  type OutOfScopeReason as HouseholdOutOfScopeReason,
  type Step as HouseholdStep,
} from '../../household/ports';
import {
  ANSWERS,
  ATTEMPT_BUCKETS,
  DIFFERENCE_BUCKETS,
  REVIEW_SECONDS,
  type CoversAll,
  type Rule,
  oneOf,
} from './rules';

// The household review's sheets; «fechas», «pagas», «jornada», «vacaciones» and «preaviso» are
// already other reviews'.
export const HOUSEHOLD_SECTIONS = [
  'trabajo',
  'sueldo',
  'pagas-cuando',
  'descansos',
  'desistimiento',
  'escrito',
  'indemnizacion',
  'noche',
] as const satisfies readonly HouseholdStep[];

// The household questions by name; never what was answered.
export const HOUSEHOLD_TRACKABLE_FIELDS = HOUSEHOLD_FIELDS;

// What a household result card is about: a checked point by its kind, never its words.
export const HOUSEHOLD_ITEMS = [
  'minimum_wage',
  'working_time',
  'holidays',
  'termination',
  'severance',
  'notice',
  'unemployment',
] as const satisfies readonly HouseholdItemKind[];
const _allHouseholdItems: CoversAll<HouseholdItemKind, (typeof HOUSEHOLD_ITEMS)[number]> = true;
void _allHouseholdItems;

const HOUSEHOLD_OUT_OF_SCOPE_REASONS = [
  'before_reform',
] as const satisfies readonly HouseholdOutOfScopeReason[];
const _allHouseholdReasons: CoversAll<
  HouseholdOutOfScopeReason,
  (typeof HOUSEHOLD_OUT_OF_SCOPE_REASONS)[number]
> = true;
void _allHouseholdReasons;

// From the status that weighs most on a household point to the one that weighs least; a point
// whose verdict changes with a «No lo sé» counts as `readings`, after the concrete findings.
export const HOUSEHOLD_STATUSES = [
  'below_minimum',
  'over_legal_limit',
  'dismissal_regime_presumed',
  'missing_requirement',
  'readings',
  'warning',
  'review_it',
  'not_published',
  'not_reviewed_in_this_version',
  'within_limit',
  'information',
  'not_entered',
] as const satisfies readonly (HouseholdFindingStatus | 'readings')[];
const _allHouseholdStatuses: CoversAll<
  HouseholdFindingStatus,
  (typeof HOUSEHOLD_STATUSES)[number]
> = true;
void _allHouseholdStatuses;

const HOUSEHOLD_WORKS = ['hourly_external', 'monthly', 'live_in'] as const;
const HOUSEHOLD_ENDINGS = [
  'working',
  'desistimiento',
  'et_cause',
  'unknown',
] as const satisfies readonly HouseholdEnding[];
// By the years of the minimum wage decrees: the reform came in September 2022.
const HOUSEHOLD_PERIODS = ['2022-2023', '2024-2025', '2026+'] as const;
const HOUSEHOLD_EXTRA_PAYS = ['not_applicable', 'none', 'prorated', 'apart'] as const;

const HOUSEHOLD_RESULT = { values: [...HOUSEHOLD_STATUSES, 'none'] } as const;

export const HOUSEHOLD_CATALOGUE = {
  // Why a relationship stopped at the household review's door.
  household_out_of_scope: { reason: oneOf(HOUSEHOLD_OUT_OF_SCOPE_REASONS) },
  household_review_completed: {
    work: oneOf(HOUSEHOLD_WORKS),
    pay_period: oneOf(HOUSEHOLD_PERIODS),
    ending: oneOf(HOUSEHOLD_ENDINGS),
    extra_pays: oneOf(HOUSEHOLD_EXTRA_PAYS),
    in_kind: { boolean: true },
    // Each family of points by the status that weighs most among them, or none.
    pay: HOUSEHOLD_RESULT,
    working_time: HOUSEHOLD_RESULT,
    holidays: HOUSEHOLD_RESULT,
    termination: HOUSEHOLD_RESULT,
    severance: HOUSEHOLD_RESULT,
    notice: HOUSEHOLD_RESULT,
    written: oneOf(ANSWERS),
    severance_available: oneOf(ANSWERS),
    difference: oneOf(DIFFERENCE_BUCKETS),
    attempt: oneOf(ATTEMPT_BUCKETS),
    seconds: oneOf(REVIEW_SECONDS),
  },
} as const satisfies Record<string, Record<string, Rule>>;
