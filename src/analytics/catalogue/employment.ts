import { type FindingStatus, type Modality } from '../../engine/employment/types';
import {
  EMPLOYMENT_FIELDS,
  type EmploymentItemKind,
  type OutOfScopeReason as EmploymentOutOfScopeReason,
  type Step as EmploymentStep,
} from '../../employment/ports';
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

// The contract review's sheets; «fechas», «causa», «salario» and «vacaciones» are already the final
// pay's, and «escrito» and «noche» the household review's.
export const EMPLOYMENT_SECTIONS = [
  'relacion',
  'contratacion',
  'modalidad',
  'prorrogas',
  'sustitucion',
  'discontinuo',
  'formacion',
  'formacion-datos',
  'historial',
  'periodo',
  'horas',
  'pagas-extra',
  'desglose',
  'convenio',
  'convenio-cifras',
  'nominas',
  'jornada',
  'horas-extra',
  'horas-extra-pacto',
  'parcial',
  'parcial-horas',
  'complementarias',
  'prueba',
  'prueba-duracion',
  'prueba-antes',
  'vacaciones-pago',
  'convenio-condiciones',
  'clausulas',
  'oferta',
  'oferta-salario',
  'oferta-contrato',
  'informacion',
  'informacion-puesto',
  'informacion-salario',
  'informacion-duracion',
  'informacion-igualdad',
  'informacion-otros',
] as const satisfies readonly EmploymentStep[];

// The contract questions by name; never what was answered. Whether the worker has a disability is
// left out: like the null dismissal's situations, not even its name leaves the page.
export const EMPLOYMENT_TRACKABLE_FIELDS = EMPLOYMENT_FIELDS.filter((f) => f !== 'disability');

// What a contract result card is about: a checked point by its kind, never its words.
export const EMPLOYMENT_ITEMS = [
  'minimum_wage',
  'modality',
  'chaining',
  'trial_period',
  'working_time',
  'part_time',
  'holidays_pay',
  'clauses',
  'information',
  'offer',
  'reference',
] as const satisfies readonly EmploymentItemKind[];
const _allEmploymentItems: CoversAll<EmploymentItemKind, (typeof EMPLOYMENT_ITEMS)[number]> = true;
void _allEmploymentItems;

const EMPLOYMENT_OUT_OF_SCOPE_REASONS = [
  'special_relationship',
  'public_servant',
  'temp_agency',
  'relief',
  'minor',
] as const satisfies readonly EmploymentOutOfScopeReason[];
const _allEmploymentReasons: CoversAll<
  EmploymentOutOfScopeReason,
  (typeof EMPLOYMENT_OUT_OF_SCOPE_REASONS)[number]
> = true;
void _allEmploymentReasons;

const MODALITIES = [
  'permanent',
  'discontinuous',
  'production',
  'production_occasional',
  'replacement',
  'replacement_selection',
  'training_alternance',
  'training_practice',
  'work_or_service',
  'eventual',
  'interim',
  'unknown',
] as const satisfies readonly Modality[];
const _allModalities: CoversAll<Modality, (typeof MODALITIES)[number]> = true;
void _allModalities;

// From the status that weighs most on a family of points to the one that weighs least; a point
// whose verdict changes with a «No lo sé» counts as `readings`, after the concrete findings.
export const POINT_STATUSES = [
  'below_minimum',
  'over_legal_limit',
  'clause_void',
  'becomes_permanent',
  'missing_requirement',
  'readings',
  'depends_on_agreement',
  'review_it',
  'not_reviewed_in_this_version',
  'not_published',
  'within_limit',
  'not_applicable_to_date',
  'not_entered',
] as const satisfies readonly (FindingStatus | 'readings')[];
const _allPointStatuses: CoversAll<FindingStatus, (typeof POINT_STATUSES)[number]> = true;
void _allPointStatuses;

// By the 2021 reform's start (30-03-2022) and the years of the minimum wage decrees after it.
const START_PERIODS = ['before_reform', '2022-2023', '2024-2025', '2026+'] as const;
const PAYSLIP_COUNTS = ['0', '1-3', '4+'] as const;
const YEAR_COUNTS = ['0', '1', '2', '3+'] as const;

// What the agreement's code says of its scope (RD 713/2010, anexo 3); «none» when no code was read.
export const AGREEMENT_AUTHORITIES = ['none', 'state', 'regional', 'province', 'unknown'] as const;
export const AGREEMENT_LEVELS = ['none', 'sector', 'company', 'unknown'] as const;

const POINT_RESULT = { values: [...POINT_STATUSES, 'none'] } as const;

export const EMPLOYMENT_CATALOGUE = {
  // Why a contract stopped at the contract review's door.
  employment_out_of_scope: { reason: oneOf(EMPLOYMENT_OUT_OF_SCOPE_REASONS) },
  employment_review_completed: {
    start_period: oneOf(START_PERIODS),
    modality: oneOf(MODALITIES),
    part_time: { boolean: true },
    written: oneOf(ANSWERS),
    technical: oneOf(ANSWERS),
    small_company: oneOf(ANSWERS),
    // Each family of points by the status that weighs most among them, or none.
    smi: POINT_RESULT,
    modality_check: POINT_RESULT,
    chaining: POINT_RESULT,
    trial: POINT_RESULT,
    working_time: POINT_RESULT,
    part_time_check: POINT_RESULT,
    holidays: POINT_RESULT,
    extra_pays: POINT_RESULT,
    clauses: POINT_RESULT,
    information: POINT_RESULT,
    // Years below the minimum wage in every reading, and whether a year's decree is not out yet.
    smi_years_below: oneOf(YEAR_COUNTS),
    smi_not_published: { boolean: true },
    payslips: oneOf(PAYSLIP_COUNTS),
    history: { boolean: true },
    offer: { boolean: true },
    // Whether the contract names its collective agreement; never which one.
    agreement_named: { boolean: true },
    // The scope a read agreement code gives; never the code or the name.
    agreement_authority: oneOf(AGREEMENT_AUTHORITIES),
    agreement_level: oneOf(AGREEMENT_LEVELS),
    difference: oneOf(DIFFERENCE_BUCKETS),
    offered: { boolean: true },
    detail: oneOf(['locked', 'unlocked']),
    pass: oneOf(PASS_MODES),
    attempt: oneOf(ATTEMPT_BUCKETS),
    seconds: oneOf(REVIEW_SECONDS),
  },
} as const satisfies Record<string, Record<string, Rule>>;
