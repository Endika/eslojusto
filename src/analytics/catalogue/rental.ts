import type { DoubtReason } from '../../engine/rental/outcome';
import type { RentUpdateUnchecked } from '../../engine/rental/rent-update';
import type { OutOfScopeReason } from '../../engine/rental/scope';
import type {
  ItemStatus,
  LandlordType,
  RentalInput,
  UpdateClause,
} from '../../engine/rental/types';
import {
  RENTAL_FIELDS,
  type RentalField,
  type RentalItemKind,
  type Step as RentalStep,
} from '../../rental/ports';
import { PASS_MODES } from '../../documents/ports';
import {
  ATTEMPT_BUCKETS,
  DIFFERENCE_BUCKETS,
  REVIEW_SECONDS,
  type CoversAll,
  type Rule,
  oneOf,
} from './rules';

// One per sheet of each review's form, conditional ones included, plus the result. They are the
// steps' URL fragments, so they keep their Spanish names; `$pathname` tells the pages apart.
// «fechas» is already the final pay's.
export const RENTAL_SECTIONS = [
  'contrato',
  'casero',
  'gran-tenedor',
  'vivienda',
  'entrada',
  'garantias',
  'pagos',
  'renta',
  'actualizacion',
  'subidas',
  'salida',
  'fianza',
  'gastos',
] as const satisfies readonly RentalStep[];

// The rental questions by name; never what was answered.
export const RENTAL_TRACKABLE_FIELDS = RENTAL_FIELDS;

const _allRentalInputs: CoversAll<keyof RentalInput, RentalField> = true;
void _allRentalInputs;

// What a rental result card is about. A card is a kind of item, never its concept as written.
export const RENTAL_ITEMS = [
  'fee',
  'guarantees',
  'guarantee',
  'advance',
  'rent_update',
  'charge',
  'deposit_return',
  'deposit_interest',
] as const satisfies readonly RentalItemKind[];
const _allRentalItems: CoversAll<RentalItemKind, (typeof RENTAL_ITEMS)[number]> = true;
void _allRentalItems;

const OUT_OF_SCOPE_REASONS = [
  'before_2019',
  'seasonal',
  'room',
  'other_use',
  'protected',
  'old_rent',
] as const satisfies readonly OutOfScopeReason[];
const _allReasons: CoversAll<OutOfScopeReason, (typeof OUT_OF_SCOPE_REASONS)[number]> = true;
void _allReasons;

// From the status that weighs most on a family of items to the one that weighs least.
export const ITEM_STATUSES = [
  'paid_over',
  'owed',
  'over_cap',
  'review_it',
  'not_checkable',
  'not_yet_due',
  'within_limit',
  'not_applicable_to_date',
  'not_entered',
] as const satisfies readonly ItemStatus[];
const _allStatuses: CoversAll<ItemStatus, (typeof ITEM_STATUSES)[number]> = true;
void _allStatuses;

export const DOUBT_REASONS = [
  'pending_validation',
  'repealed_window',
  'large_landlord_unknown',
  'index_month_doubtful',
  'agreement_unknown',
  'agreement_verbal',
  'notice_form_doubtful',
  'notice_missing_paid',
  'interest_day_count',
  'extraordinary_cap_reach',
] as const satisfies readonly DoubtReason[];
const _allDoubts: CoversAll<DoubtReason, (typeof DOUBT_REASONS)[number]> = true;
void _allDoubts;

export const RENT_UNCHECKED = [
  'agreed_in_writing',
  'other_clause_within_cap',
  'index_not_loaded',
  'index_publication_unknown',
  'index_none_published',
  'flash_not_loaded',
  'too_many_readings',
] as const satisfies readonly RentUpdateUnchecked[];
const _allUnchecked: CoversAll<RentUpdateUnchecked, (typeof RENT_UNCHECKED)[number]> = true;
void _allUnchecked;

const UPDATE_CLAUSES = [
  'none',
  'ipc',
  'irav',
  'igc',
  'fixed_percent',
  'unspecified_index',
  'other',
] as const satisfies readonly UpdateClause[];
const _allClauses: CoversAll<UpdateClause, (typeof UPDATE_CLAUSES)[number]> = true;
void _allClauses;

const LANDLORDS = ['person', 'company'] as const satisfies readonly LandlordType[];
// By the norms that changed who pays the agency: RDL 7/2019, Ley 12/2023 and RDL 29/2026.
const SIGNED_PERIODS = ['2019-2023', '2023-2026', '2026+'] as const;
const UPDATE_COUNTS = ['0', '1', '2', '3+'] as const;

const ITEM_RESULT = { values: [...ITEM_STATUSES, 'none'] } as const;

export const RENTAL_CATALOGUE = {
  // Why a lease stopped at the rental review's door.
  rental_out_of_scope: { reason: oneOf(OUT_OF_SCOPE_REASONS) },
  rental_review_completed: {
    signed_period: oneOf(SIGNED_PERIODS),
    landlord: oneOf(LANDLORDS),
    large_landlord: oneOf(['yes', 'no', 'unknown']),
    clause: oneOf(UPDATE_CLAUSES),
    updates: oneOf(UPDATE_COUNTS),
    // Each family of items by the status that weighs most among its cards, or none.
    fees: ITEM_RESULT,
    guarantees: ITEM_RESULT,
    rent_update: ITEM_RESULT,
    // Why a rise could not be checked, each once: index_not_loaded means our tables were behind.
    rent_unchecked: { list: RENT_UNCHECKED },
    charges: ITEM_RESULT,
    deposit_return: ITEM_RESULT,
    // The doubts that move some result, each once.
    depends: { list: DOUBT_REASONS },
    difference: oneOf(DIFFERENCE_BUCKETS),
    offered: { boolean: true },
    detail: oneOf(['locked', 'unlocked']),
    pass: oneOf(PASS_MODES),
    attempt: oneOf(ATTEMPT_BUCKETS),
    seconds: oneOf(REVIEW_SECONDS),
  },
} as const satisfies Record<string, Record<string, Rule>>;
