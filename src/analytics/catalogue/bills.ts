import type { BillsItemId, BillsStatus } from '../../engine/bills/finding';
import type { Exit, Notice } from '../../engine/bills/renewal-types';
import {
  ELECTRICITY_FIELDS,
  type ElectricityOutOfScope,
  type Step as ElectricityStep,
} from '../../bills/electricity/ports';
import {
  TELECOM_FIELDS,
  type TelecomOutOfScope,
  type Step as TelecomStep,
} from '../../bills/telecom/ports';
import {
  RENEWAL_FIELDS,
  type RenewalMethod,
  type Step as RenewalStep,
} from '../../bills/renewal/ports';
import { PASS_MODES } from '../../documents/ports';
import { type CoversAll, type Rule, oneOf } from './rules';

// The bills reviews' sheets that no other review has; «fechas», «resultado» and «titular» are
// already other reviews'. «penalizacion» appears in both of them, listed once.
export const BILLS_SECTIONS = [
  'suministro',
  'autoconsumo',
  'potencia-contratada',
  'lecturas',
  'mercado',
  'potencia',
  'potencia-punta',
  'potencia-valle',
  'potencia-maxima',
  'energia',
  'energia-punta',
  'energia-llano',
  'energia-valle',
  'peajes',
  'financiacion',
  'bono-social',
  'bono-social-consumo',
  'contador',
  'contador-tipo',
  'servicios',
  'servicio-1',
  'servicio-2',
  'exceso',
  'penalizacion',
  'penalizacion-contrato',
  'ajustes',
  'impuesto-electrico',
  'iva',
  'total',
  'permanencia',
  'baja',
  'aviso',
  'cambio',
  'terminal',
  'cobros',
  'despues',
  'consumo',
  'potencia-actual',
  'potencia-nueva',
  'energia-actual',
  'energia-nueva',
  'carta',
  'envio',
] as const satisfies readonly (ElectricityStep | TelecomStep | RenewalStep)[];

// The bills questions by name; never what was answered, and never the social bonus's category,
// amount or consumption, asked only of a household that has it.
const BONUS_ONLY_FIELDS: readonly string[] = [
  'bonusCategory',
  'bonusAmount',
  'bonusKwhSoFar',
  'bonusDiscountedKwh',
];
export const BILLS_TRACKABLE_FIELDS = [
  ...ELECTRICITY_FIELDS,
  ...TELECOM_FIELDS,
  ...RENEWAL_FIELDS,
].filter((f) => !BONUS_ONLY_FIELDS.includes(f));

const RENEWAL_METHODS = ['upload', 'manual'] as const satisfies readonly RenewalMethod[];
const NOTICE_KINDS = [
  'meets',
  'short',
  'not_checked_before',
  'not_separate',
  'separate_unknown',
] as const satisfies readonly Notice['kind'][];
const EXIT_KINDS = [
  'free',
  'no_change',
  'not_checked_before',
] as const satisfies readonly Exit['kind'][];
const _allNoticeKinds: CoversAll<Notice['kind'], (typeof NOTICE_KINDS)[number]> = true;
const _allExitKinds: CoversAll<Exit['kind'], (typeof EXIT_KINDS)[number]> = true;
void _allNoticeKinds;
void _allExitKinds;

const BILLS_OUT_OF_SCOPE_REASONS = [
  'canary_ceuta_melilla',
  'over_15kw',
  'not_2_0td',
  'issued_before_2026_06_12',
  'self_consumption_surplus',
  'exit_before_2022',
] as const satisfies readonly (ElectricityOutOfScope | TelecomOutOfScope)[];
const _allBillsReasons: CoversAll<
  ElectricityOutOfScope | TelecomOutOfScope,
  (typeof BILLS_OUT_OF_SCOPE_REASONS)[number]
> = true;
void _allBillsReasons;

// What a bills result line is about, by its kind; never its concept as written.
const BILLS_ITEM_IDS = [
  'days',
  'power',
  'energy',
  'total',
  'tolls_and_charges_power',
  'tolls_and_charges_energy',
  'pvpc_eligibility',
  'pvpc_power_p1',
  'pvpc_power_p2',
  'social_bonus_funding',
  'meter',
  'social_bonus',
  'electricity_tax',
  'vat',
  'excess_power',
  'service',
  'exit_penalty',
  'power_used',
  'commitment_length',
  'commitment_penalty',
  'change_exit',
  'charge_after_exit',
] as const satisfies readonly BillsItemId[];
const _allBillsItems: CoversAll<BillsItemId, (typeof BILLS_ITEM_IDS)[number]> = true;
void _allBillsItems;
export type BillsTrackedItemId = Exclude<BillsItemId, 'social_bonus'>;
const BILLS_TRACKED_ITEM_IDS = BILLS_ITEM_IDS.filter(
  (id): id is BillsTrackedItemId => id !== 'social_bonus',
);

// From the status of a bills line that weighs most to the one that weighs least; a line whose
// readings disagree counts as `readings`, after the concrete findings.
export const BILLS_STATUSES = [
  'paid_over',
  'charged_after_exit',
  'above_legal_maximum',
  'not_allowed',
  'not_allowed_in_pvpc',
  'tariff_not_allowed',
  'above_regulated_price',
  'wrong_rate_for_date',
  'different_base',
  'discount_lower',
  'differs_from_official',
  'does_not_add_up',
  'readings',
  'review_it',
  'pending_official_data',
  'not_checkable',
  'not_on_bill',
  'within_limit',
  'matches',
  'not_applicable',
  'information',
] as const satisfies readonly (BillsStatus | 'readings')[];
const _allBillsStatuses: CoversAll<BillsStatus, (typeof BILLS_STATUSES)[number]> = true;
void _allBillsStatuses;

export const billsCatalogue = () => {
  const BILLS_RESULT = oneOf([...BILLS_STATUSES, 'none']);
  return {
    // Why a bill or an exit stopped at a bills review's door; `$pathname` tells the two apart.
    bills_out_of_scope: { reason: oneOf(BILLS_OUT_OF_SCOPE_REASONS) },
    electricity_bill_reviewed: {
      market: oneOf(['pvpc', 'free']),
      retailer: oneOf(['reference', 'other', 'unknown']),
      // The kinds of line that do not match, each once; never their concept or their figure. The
      // social bonus is left out: that its line is there would tell that the household has it.
      findings: { list: BILLS_TRACKED_ITEM_IDS },
      // Whether some line charges less than it should, whether a result waits on a norm not yet
      // settled, and whether a difference comes back in every bill.
      undercharged: { boolean: true },
      conditional: { boolean: true },
      recurring: { boolean: true },
      pass: oneOf(PASS_MODES),
    },
    telecom_review_completed: {
      // Each point by the status that weighs most among its lines, or none.
      commitment: BILLS_RESULT,
      change_exit: BILLS_RESULT,
      after_exit: BILLS_RESULT,
      pass: oneOf(PASS_MODES),
    },
    renewal_review_completed: {
      method: oneOf(RENEWAL_METHODS),
      // Whether the letter's declared cost is more than 1 € off the recalculation, and whether
      // tolls and charges change between the letter and the renewal (null: not known).
      mismatch: { boolean: true },
      regulated_change: { nullableBoolean: true },
      vs_pvpc: oneOf(['above', 'below', 'none']),
      notice: oneOf(NOTICE_KINDS),
      exit: oneOf(EXIT_KINDS),
    },
  } as const satisfies Record<string, Record<string, Rule>>;
};
