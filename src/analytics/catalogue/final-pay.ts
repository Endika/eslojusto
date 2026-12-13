import { BENEFIT_STATES } from '../../engine/benefit-state';
import type { Cause, FinalPayInput, HolidayUnit, ItemId, FixedTermType } from '../../engine/types';
import type { RevealArm } from '../../calculator/ports';
import { PASS_MODES } from '../../documents/ports';
import {
  ATTEMPT_BUCKETS,
  DIFFERENCE_BUCKETS,
  REVIEW_SECONDS,
  type CoversAll,
  type Rule,
  count,
  oneOf,
} from './rules';

export const ITEM_IDS = [
  'pending_salary',
  'holiday_pay',
  'extra_pay',
  'severance',
  'employer_notice',
  'notice_deduction',
] as const satisfies readonly ItemId[];

export const INPUT_FIELDS = [
  'cause',
  'fixedTermType',
  'startDate',
  'endDate',
  'monthlySalary',
  'extraPayProrated',
  'extraPayCount',
  'extraPayAmount',
  'extraPayAccrual',
  'holidayUnit',
  'workDaysPerWeek',
  'annualHolidayDays',
  'holidayDaysTaken',
  'noticeDaysReceived',
  'agreementNoticeDays',
  'noticeDaysGiven',
  'erte',
  'preErteMonthlySalary',
  'paid',
] as const satisfies readonly (keyof FinalPayInput)[];

const _allFieldsListed: CoversAll<keyof FinalPayInput, (typeof INPUT_FIELDS)[number]> = true;
const _allItemsListed: CoversAll<ItemId, (typeof ITEM_IDS)[number]> = true;
void _allFieldsListed;
void _allItemsListed;

// The benefit answers, by name only: an error on one of them names the field, never the answer.
// They are left out of `snapshot`, so `changed_fields` never lists them either.
const BENEFIT_FIELDS = ['children', 'otherContracts', 'benefitDrawnSince'] as const;
// The situations of a possibly null dismissal (pregnancy, leave, sick leave…) are not listed at
// all: neither their answers nor their names ever leave the page.

export const figureField = (id: ItemId) => `figure_${id}` as const;
export const TRACKABLE_FIELDS = [
  ...INPUT_FIELDS,
  ...ITEM_IDS.map(figureField),
  ...BENEFIT_FIELDS,
] as const;
export type TrackableField = (typeof TRACKABLE_FIELDS)[number];

const CAUSES = [
  'resignation',
  'fixed_term_end',
  'objective_dismissal',
  'collective_dismissal',
  'unfair_dismissal',
  'disciplinary_dismissal',
  'unknown',
] as const satisfies readonly Cause[];
const FIXED_TERM_TYPES = [
  'production_circumstances',
  'replacement',
  'training',
  'not_applicable',
] as const satisfies readonly (FixedTermType | 'not_applicable')[];
const HOLIDAY_UNITS = ['working', 'calendar'] as const satisfies readonly HolidayUnit[];
const EXTRA_PAY = ['prorated', 'annual', 'semiannual', 'unknown', 'no_extra_pay'] as const;
const OUTCOMES = ['shortfall', 'all_match', 'only_not_checkable', 'no_figures'] as const;
const OTHER_CONTRACT_BUCKETS = ['0', '1', '2', '3+'] as const;
export type Outcome = (typeof OUTCOMES)[number];

const REVEAL_ARMS = ['staged', 'instant', 'reduced'] as const satisfies readonly RevealArm[];

export const otherContractsBucket = (n: number) =>
  n <= 0 ? '0' : n === 1 ? '1' : n === 2 ? '2' : '3+';

export const FINAL_PAY_CATALOGUE = {
  review_completed: {
    cause: oneOf(CAUSES),
    fixed_term_type: oneOf(FIXED_TERM_TYPES),
    extra_pay: oneOf(EXTRA_PAY),
    holiday_unit: oneOf(HOLIDAY_UNITS),
    // Days worked a week, asked only with working days.
    work_week: oneOf(['5', '6', 'other', 'not_applicable']),
    figures_entered: count,
    below_minimum: count,
    matching: count,
    above_minimum: count,
    not_checkable: count,
    deduction_too_high: { boolean: true },
    difference: oneOf(DIFFERENCE_BUCKETS),
    result: oneOf(OUTCOMES),
    attempt: oneOf(ATTEMPT_BUCKETS),
    changed_fields: { list: TRACKABLE_FIELDS },
    seconds: oneOf(REVIEW_SECONDS),
    benefit: oneOf(BENEFIT_STATES),
    other_contracts: oneOf(OTHER_CONTRACT_BUCKETS),
    // Whether the result showed what an unfair dismissal would pay, never the figure.
    unfair_reference: oneOf(['shown', 'none']),
    // Whether the result showed only its summary or the detail a pass unlocks.
    detail: oneOf(['locked', 'unlocked']),
    // How the pass showed under the result: already held, offered with something to claim,
    // offered quietly or not at all.
    pass: oneOf(PASS_MODES),
    // The half of page views this one fell in: the checks shown going by first, or the result at
    // once; «reduced» with reduced motion, outside the comparison.
    reveal: oneOf(REVEAL_ARMS),
  },
} as const satisfies Record<string, Record<string, Rule>>;
