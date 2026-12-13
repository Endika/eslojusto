import {
  DOWNLOADS,
  ERROR_CODES,
  FILES_BUCKETS,
  LETTER_KINDS,
  LETTER_PREFILLED,
  PAGE_KINDS,
  PASS_MODES,
  PASS_OFFERED,
  PASS_VERIFY_RESULTS,
  PASS_VIA,
  QUALITY_PROBLEMS,
  SKIP_REASONS,
} from '../../documents/ports';
import { ATTEMPT_BUCKETS, DIFFERENCE_BUCKETS, REVIEW_SECONDS, type Rule, oneOf } from './rules';

const FIELD_BUCKETS = ['0', '1-3', '4-8', '9+'] as const;
export const fieldsBucket = (n: number) =>
  n <= 0 ? '0' : n <= 3 ? '1-3' : n <= 8 ? '4-8' : ('9+' as const);

// How many bills a year of them counts.
const BASKET_SIZES = ['1', '2-3', '4-6', '7-12', '13+'] as const;
export const basketSizeBucket = (n: number): (typeof BASKET_SIZES)[number] =>
  n <= 1 ? '1' : n <= 3 ? '2-3' : n <= 6 ? '4-6' : n <= 12 ? '7-12' : '13+';

// «Tu año» exists only where documents are read: how many bills it counts and what it adds up to,
// in buckets.
export const basketCatalogue = () =>
  ({
    basket_completed: {
      size: oneOf(BASKET_SIZES),
      difference: oneOf(DIFFERENCE_BUCKETS),
      offered: { boolean: true },
      detail: oneOf(['locked', 'unlocked']),
      pass: oneOf(PASS_MODES),
      attempt: oneOf(ATTEMPT_BUCKETS),
      seconds: oneOf(REVIEW_SECONDS),
    },
  }) as const satisfies Record<string, Record<string, Rule>>;

// Reading documents and the pass: never a value read from a document, only the kinds found, how
// many fields they filled and how sure the reading was.
export const DOCUMENT_CATALOGUE = {
  start_chosen: { path: oneOf(['upload', 'manual']) },
  upload_started: {
    files_bucket: oneOf(FILES_BUCKETS),
    // PDFs picked; their pages leave as images.
    pdfs: { intRange: [0, 25] },
  },
  extraction_completed: {
    // The kinds of document recognised in the pack, each once.
    doc_types: { list: PAGE_KINDS },
    fields_bucket: oneOf(FIELD_BUCKETS),
    low_confidence: { boolean: true },
    failed_checks: { boolean: true },
    conflicts: { boolean: true },
    escalated: oneOf(['yes', 'no', 'unknown']),
    // Why pages were set aside, each reason once; never which page.
    skipped_reasons: { list: SKIP_REASONS },
  },
  extraction_failed: { code: oneOf(ERROR_CODES) },
  // A read that found nothing to fill the form with.
  nothing_read: {
    reasons: { list: SKIP_REASONS },
    files_bucket: oneOf(FILES_BUCKETS),
    pdfs: { intRange: [0, 25] },
  },
  // Measured in the browser before sending: a photo looked dark, blurry or small.
  quality_warned: { kind: oneOf(QUALITY_PROBLEMS) },
  quality_overridden: {},
  checkout_started: { offer: oneOf(PASS_OFFERED) },
  pass_issued: { via: oneOf(PASS_VIA) },
  pass_failed: { code: oneOf(ERROR_CODES) },
  pass_verified: { result: oneOf(PASS_VERIFY_RESULTS) },
  // For the letter, whether none, some or all of its optional fields were filled; never their
  // values. The report has none.
  report_downloaded: {
    document: oneOf(DOWNLOADS),
    letter_prefilled: oneOf([...LETTER_PREFILLED, 'not_applicable']),
    // Whether the letter listed what falls short or only acknowledged receipt.
    letter_kind: oneOf([...LETTER_KINDS, 'not_applicable']),
  },
} as const satisfies Record<string, Record<string, Rule>>;
