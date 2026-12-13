import { benefitState } from '../engine/benefit-state';
import type { BenefitEstimate } from '../engine/unemployment';
import type { EmployerFigures, Review } from '../engine/review';
import type { FinalPayInput } from '../engine/types';
import type { Detail, RevealArm } from '../calculator/ports';
import { FAQ_TOPICS } from '../content/faq-topics';
import { RENTAL_FAQ_TOPICS } from '../content/rental-faq-topics';
import type { Step as RentalStep } from '../rental/ports';
import { EMPLOYMENT_FAQ_TOPICS } from '../content/employment-faq-topics';
import { HOUSEHOLD_FAQ_TOPICS } from '../content/household-faq-topics';
import type { Step as HouseholdStep } from '../household/ports';
import type { Step as EmploymentStep } from '../employment/ports';
import { CREDIT_FAQ_TOPICS } from '../content/credit-faq-topics';
import type { Step as CreditStep } from '../credit/ports';
import { INSURANCE_FAQ_TOPICS } from '../content/insurance-faq-topics';
import type { Step as InsuranceStep } from '../insurance/ports';
import { MORTGAGE_FAQ_TOPICS } from '../content/mortgage-faq-topics';
import type { Step as MortgageStep } from '../mortgage/ports';
import { BILLS_FAQ_TOPICS } from '../content/bills-faq-topics';
import type { Step as ElectricityStep } from '../bills/electricity/ports';
import type { Step as TelecomStep } from '../bills/telecom/ports';
import { DOCUMENTS_BUILD } from '../documents/config';
import type { PassMode } from '../documents/ports';
import { BILLS_SECTIONS, BILLS_TRACKABLE_FIELDS, billsCatalogue } from './catalogue/bills';
import { CREDIT_SECTIONS, CREDIT_TRACKABLE_FIELDS, creditCatalogue } from './catalogue/credit';
import {
  basketCatalogue,
  basketSizeBucket,
  DOCUMENT_CATALOGUE,
  fieldsBucket,
} from './catalogue/documents';
import {
  EMPLOYMENT_CATALOGUE,
  EMPLOYMENT_ITEMS,
  EMPLOYMENT_SECTIONS,
  EMPLOYMENT_TRACKABLE_FIELDS,
} from './catalogue/employment';
import {
  FINAL_PAY_CATALOGUE,
  figureField,
  INPUT_FIELDS,
  ITEM_IDS,
  otherContractsBucket,
  TRACKABLE_FIELDS,
  type Outcome,
  type TrackableField,
} from './catalogue/final-pay';
import {
  HOUSEHOLD_CATALOGUE,
  HOUSEHOLD_ITEMS,
  HOUSEHOLD_SECTIONS,
  HOUSEHOLD_TRACKABLE_FIELDS,
} from './catalogue/household';
import {
  INSURANCE_SECTIONS,
  INSURANCE_TRACKABLE_FIELDS,
  insuranceCatalogue,
} from './catalogue/insurance';
import {
  MORTGAGE_SECTIONS,
  MORTGAGE_TRACKABLE_FIELDS,
  mortgageCatalogue,
} from './catalogue/mortgage';
import {
  RENTAL_CATALOGUE,
  RENTAL_ITEMS,
  RENTAL_SECTIONS,
  RENTAL_TRACKABLE_FIELDS,
} from './catalogue/rental';
import {
  SECTION_SECONDS,
  attemptBucket,
  differenceBucket,
  reviewSecondsBucket,
  sectionSecondsBucket,
  type CoversAll,
  type Rule,
  oneOf,
} from './catalogue/rules';

export {
  BILLS_TRACKABLE_FIELDS,
  CREDIT_TRACKABLE_FIELDS,
  EMPLOYMENT_ITEMS,
  EMPLOYMENT_TRACKABLE_FIELDS,
  HOUSEHOLD_ITEMS,
  HOUSEHOLD_TRACKABLE_FIELDS,
  INSURANCE_TRACKABLE_FIELDS,
  MORTGAGE_TRACKABLE_FIELDS,
  RENTAL_ITEMS,
  RENTAL_TRACKABLE_FIELDS,
  TRACKABLE_FIELDS,
  attemptBucket,
  basketSizeBucket,
  differenceBucket,
  fieldsBucket,
  reviewSecondsBucket,
  sectionSecondsBucket,
};

// Every property is a code from a closed list, a small count or a bucket: nothing a person
// types can fit in one. `isValidEvent` enforces it at runtime before anything is sent.

export const SECTIONS = [
  'causa',
  'temporal',
  'fechas',
  'situacion',
  'prorrateo',
  'salario',
  'erte',
  'pagas',
  'vacaciones',
  'preaviso',
  'hijos',
  'otros',
  'pago',
  'finiquito',
  'resultado',
  ...RENTAL_SECTIONS,
  ...EMPLOYMENT_SECTIONS,
  ...HOUSEHOLD_SECTIONS,
  ...CREDIT_SECTIONS,
  ...INSURANCE_SECTIONS,
  ...MORTGAGE_SECTIONS,
  ...BILLS_SECTIONS,
] as const;
export type Section = (typeof SECTIONS)[number];

const _allRentalSteps: CoversAll<RentalStep, Section> = true;
void _allRentalSteps;
const _allEmploymentSteps: CoversAll<EmploymentStep, Section> = true;
void _allEmploymentSteps;
const _allHouseholdSteps: CoversAll<HouseholdStep, Section> = true;
void _allHouseholdSteps;
const _allCreditSteps: CoversAll<CreditStep, Section> = true;
void _allCreditSteps;
const _allInsuranceSteps: CoversAll<InsuranceStep, Section> = true;
void _allInsuranceSteps;
const _allMortgageSteps: CoversAll<MortgageStep, Section> = true;
void _allMortgageSteps;
const _allElectricitySteps: CoversAll<ElectricityStep, Section> = true;
void _allElectricitySteps;
const _allTelecomSteps: CoversAll<TelecomStep, Section> = true;
void _allTelecomSteps;

// Which check a rejected answer failed, by the code its form shows the message for; never the
// answer. A code naming its field («missing_children») is sent as «missing_value»: the field goes
// beside it.
export const VALIDATION_CODES = [
  'missing_value',
  'missing_choice',
  'invalid_date',
  'invalid_amount',
  'invalid_number',
  'invalid_rate',
  'invalid_count',
  'invalid_month',
  'invalid_time',
  'invalid_start_date',
  'invalid_end_date',
  'end_before_start',
  'end_too_far_ahead',
  'salary_out_of_range',
  'extra_pay_count_out_of_range',
  'extra_pay_amount_out_of_range',
  'annual_holidays_out_of_range',
  'holidays_taken_out_of_range',
  'annual_working_holidays_out_of_range',
  'working_holidays_taken_out_of_range',
  'work_week_out_of_range',
  'notice_out_of_range',
  'other_contract_invalid_start_date',
  'other_contract_invalid_end_date',
  'other_contract_end_before_start',
  'other_contract_ends_after_this_one',
  'signed_in_future',
  'start_too_early',
  'amount_out_of_range',
  'months_out_of_range',
  'percent_out_of_range',
  'percent_missing',
  'unknown_region',
  'not_an_anniversary',
  'effective_outside_year',
  'update_in_future',
  'update_repeated',
  'charged_before_start',
  'notice_date_missing',
  'notice_in_future',
  'year_out_of_range',
  'keys_before_start',
  'keys_in_future',
  'return_before_keys',
  'return_in_future',
  'in_future',
  'too_far_ahead',
  'not_after_start',
  'before_start',
  'after_end',
  'too_late_after_start',
  'before_table',
  'before_deed',
  'before_agreed',
  'before_concluded',
  'after_expiry',
  'outside_term',
  'notice_before_start',
  'days_range',
  'kwh_range',
  'price_range',
  'power_range',
  'amount_range',
  'count_range',
  'hours_range',
  'percent_range',
  'payments_range',
  'rate_range',
  'year_range',
  'postcode',
  'not_agency',
  'regime_mismatch',
  'empty_slot',
  'above_principal',
  'in_schedule',
] as const;
export type ValidationCode = (typeof VALIDATION_CODES)[number];

export const validationCode = (code: string): string =>
  code.startsWith('missing_') && code !== 'missing_choice' ? 'missing_value' : code;

export const HELP_TOPICS = [
  ...FAQ_TOPICS,
  ...RENTAL_FAQ_TOPICS,
  ...EMPLOYMENT_FAQ_TOPICS,
  ...HOUSEHOLD_FAQ_TOPICS,
  ...CREDIT_FAQ_TOPICS,
  ...INSURANCE_FAQ_TOPICS,
  ...MORTGAGE_FAQ_TOPICS,
  ...BILLS_FAQ_TOPICS,
].map(([, anchor]) => anchor);

export const ERROR_TYPES = [
  'Error',
  'TypeError',
  'ReferenceError',
  'RangeError',
  'SyntaxError',
  'URIError',
  'EvalError',
  'AggregateError',
  'AbortError',
  'InvalidStateError',
  'NotFoundError',
  'NotAllowedError',
  'NotSupportedError',
  'NetworkError',
  'QuotaExceededError',
  'SecurityError',
  'other',
] as const;

const section = oneOf(SECTIONS);

// A primary language subtag (ISO 639), or 'unknown'.
const LANGUAGE_RULE = { pattern: /^(?:[a-z]{2,3}|unknown)$/ } as const;
// A script's file name, line and column; a name made only of digits or symbols is refused.
export const SCRIPT_SOURCE = /^[\w.-]*[a-z][\w.-]*\.(?:m?js|html):\d{1,6}:\d{1,6}$/i;
const SEMVER = /^\d{1,4}\.\d{1,4}\.\d{1,4}$/;
// An error message reduced to its template: no quoted values, no digits, no address of any kind.
const MESSAGE_RULE = { pattern: /^(?!.*(?:@|:\/\/|www\.)).{0,160}$/s } as const;
const STEP_RULE = { pattern: /^[a-z0-9-]{0,30}$/ } as const;

const BASE_CATALOGUE = {
  browser_language: { lang: LANGUAGE_RULE },
  page_translated: { lang: LANGUAGE_RULE },
  section_viewed: { section },
  section_completed: { section, seconds: oneOf(SECTION_SECONDS) },
  went_back: { from: section, to: section },
  validation_error: {
    section,
    field: oneOf([
      ...TRACKABLE_FIELDS,
      ...RENTAL_TRACKABLE_FIELDS,
      ...EMPLOYMENT_TRACKABLE_FIELDS,
      ...HOUSEHOLD_TRACKABLE_FIELDS,
      ...CREDIT_TRACKABLE_FIELDS,
      ...INSURANCE_TRACKABLE_FIELDS,
      ...MORTGAGE_TRACKABLE_FIELDS,
      ...BILLS_TRACKABLE_FIELDS,
    ]),
    code: oneOf(VALIDATION_CODES),
  },
  help_opened: { topic: oneOf(HELP_TOPICS) },
  ...FINAL_PAY_CATALOGUE,
  detail_opened: {
    item: oneOf([...ITEM_IDS, ...RENTAL_ITEMS, ...EMPLOYMENT_ITEMS, ...HOUSEHOLD_ITEMS]),
  },
  ...RENTAL_CATALOGUE,
  ...EMPLOYMENT_CATALOGUE,
  ...HOUSEHOLD_CATALOGUE,
  started_over: {},
  js_error: {
    kind: oneOf(ERROR_TYPES),
    frames: { frames: SCRIPT_SOURCE, max: 5 },
    version: { pattern: SEMVER },
    message: MESSAGE_RULE,
    step: STEP_RULE,
  },
} as const satisfies Record<string, Record<string, Rule>>;

// The document events exist only in a build with the documents API; elsewhere they are dropped
// from the bundle (the variables are read inline so the bundler can fold them) and refused like
// any unknown event.
const DOCUMENTS_ON =
  !!(
    import.meta.env.PUBLIC_API_EXTRACT_URL &&
    import.meta.env.PUBLIC_API_CHECKOUT_URL &&
    import.meta.env.PUBLIC_API_PASS_URL &&
    import.meta.env.PUBLIC_TURNSTILE_SITE_KEY
  ) && DOCUMENTS_BUILD;

export const CATALOGUE = {
  ...BASE_CATALOGUE,
  ...(DOCUMENTS_ON ? DOCUMENT_CATALOGUE : {}),
  ...creditCatalogue(),
  ...insuranceCatalogue(),
  ...mortgageCatalogue(),
  ...billsCatalogue(),
  ...(DOCUMENTS_ON ? basketCatalogue() : {}),
} as typeof BASE_CATALOGUE &
  typeof DOCUMENT_CATALOGUE &
  ReturnType<typeof creditCatalogue> &
  ReturnType<typeof insuranceCatalogue> &
  ReturnType<typeof mortgageCatalogue> &
  ReturnType<typeof billsCatalogue> &
  ReturnType<typeof basketCatalogue>;

export type EventName = keyof typeof CATALOGUE;

type RuleValue<R> = R extends { values: readonly (infer V)[] }
  ? V
  : R extends { pattern: RegExp }
    ? string
    : R extends { intRange: unknown }
      ? number
      : R extends { boolean: true }
        ? boolean
        : R extends { nullableBoolean: true }
          ? boolean | null
          : R extends { list: readonly (infer V)[] }
            ? readonly V[]
            : R extends { frames: RegExp }
              ? readonly string[]
              : never;

export type Props<E extends EventName> = {
  -readonly [K in keyof (typeof CATALOGUE)[E]]: RuleValue<(typeof CATALOGUE)[E][K]>;
};

export type Track = <E extends EventName>(event: E, props: Props<E>) => void;

function matchesRule(rule: Rule, v: unknown): boolean {
  if ('values' in rule) return (rule.values as readonly unknown[]).includes(v);
  if ('pattern' in rule) return typeof v === 'string' && rule.pattern.test(v);
  if ('intRange' in rule)
    return (
      Number.isInteger(v) && (v as number) >= rule.intRange[0] && (v as number) <= rule.intRange[1]
    );
  if ('boolean' in rule) return typeof v === 'boolean';
  if ('nullableBoolean' in rule) return v === null || typeof v === 'boolean';
  if ('frames' in rule)
    return (
      Array.isArray(v) &&
      v.length <= rule.max &&
      v.every((x) => typeof x === 'string' && rule.frames.test(x))
    );
  return (
    Array.isArray(v) &&
    new Set(v).size === v.length &&
    v.every((x) => (rule.list as readonly unknown[]).includes(x))
  );
}

export function isValidEvent(name: string, props: unknown): boolean {
  if (!Object.hasOwn(CATALOGUE, name)) return false;
  if (typeof props !== 'object' || props === null || Array.isArray(props)) return false;
  const rules: Record<string, Rule> = CATALOGUE[name as EventName];
  const keys = Object.keys(props);
  return (
    keys.length === Object.keys(rules).length &&
    keys.every(
      (k) =>
        Object.hasOwn(rules, k) &&
        matchesRule(rules[k] as Rule, (props as Record<string, unknown>)[k]),
    )
  );
}

export function outcomeOf(r: Review): Outcome {
  const statuses = r.items.map((p) => p.status);
  if (statuses.some((e) => e === 'below_minimum' || e === 'deduction_too_high')) return 'shortfall';
  if (r.items.every((p) => p.employerFigure === null)) return 'no_figures';
  return statuses.some(
    (e) => e === 'matches' || e === 'above_minimum' || e === 'deduction_within_max',
  )
    ? 'all_match'
    : 'only_not_checkable';
}

// What the visitor answered, field by field, kept in this page only to tell which names changed.
export type Snapshot = Readonly<Partial<Record<TrackableField, string>>>;

export function snapshot(e: FinalPayInput, figures: EmployerFigures): Snapshot {
  const answers: Partial<Record<TrackableField, string>> = {};
  for (const field of INPUT_FIELDS)
    if (e[field] !== undefined) answers[field] = JSON.stringify(e[field]);
  for (const id of ITEM_IDS)
    if (figures[id] !== undefined) answers[figureField(id)] = String(figures[id]);
  return answers;
}

export const changedFields = (before: Snapshot | null, now: Snapshot): TrackableField[] =>
  before === null ? [] : TRACKABLE_FIELDS.filter((c) => before[c] !== now[c]);

export function reviewProps(data: {
  review: Review;
  input: FinalPayInput;
  attempt: number;
  changedFields: readonly TrackableField[];
  seconds: number;
  benefit: BenefitEstimate;
  otherContracts: number;
  detail: Detail;
  pass: PassMode;
  reveal: RevealArm;
}): Props<'review_completed'> {
  const { review, input: e } = data;
  const countOf = (status: string) => review.items.filter((p) => p.status === status).length;
  const shortfall = review.items
    .filter((p) => p.status === 'below_minimum')
    .reduce((sum, p) => sum + (p.difference ?? 0), 0);
  return {
    cause: e.cause,
    fixed_term_type:
      e.cause === 'fixed_term_end' ? (e.fixedTermType ?? 'not_applicable') : 'not_applicable',
    extra_pay: e.extraPayProrated
      ? 'prorated'
      : e.extraPayCount === 0
        ? 'no_extra_pay'
        : e.extraPayAccrual,
    holiday_unit: e.holidayUnit,
    work_week:
      e.holidayUnit === 'calendar'
        ? 'not_applicable'
        : e.workDaysPerWeek === undefined || e.workDaysPerWeek === 5
          ? '5'
          : e.workDaysPerWeek === 6
            ? '6'
            : 'other',
    figures_entered: review.items.filter((p) => p.employerFigure !== null).length,
    below_minimum: countOf('below_minimum'),
    matching: countOf('matches'),
    above_minimum: countOf('above_minimum'),
    not_checkable: countOf('not_checkable'),
    deduction_too_high: countOf('deduction_too_high') > 0,
    difference: differenceBucket(shortfall),
    result: outcomeOf(review),
    attempt: attemptBucket(data.attempt),
    changed_fields: [...data.changedFields],
    seconds: reviewSecondsBucket(data.seconds),
    benefit: benefitState(data.benefit),
    other_contracts: otherContractsBucket(data.otherContracts),
    unfair_reference: review.unfairReference === null ? 'none' : 'shown',
    detail: data.detail,
    pass: data.pass,
    reveal: data.reveal,
  };
}
