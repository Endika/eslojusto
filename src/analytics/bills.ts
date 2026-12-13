import type { Basket } from '../engine/bills/basket';
import { findingsOf, type BillItem, type BillsItemId } from '../engine/bills/finding';
import type { Detail } from '../calculator/ports';
import type { PassMode } from '../documents/ports';
import type {
  CompletedElectricityReview,
  ElectricityEvents,
  Step as ElectricityStep,
  YearEvents,
} from '../bills/electricity/ports';
import type {
  CompletedTelecomReview,
  TelecomEvents,
  Step as TelecomStep,
} from '../bills/telecom/ports';
import type {
  CompletedRenewalReview,
  RenewalEvents,
  RenewalMethod,
  Step as RenewalStep,
} from '../bills/renewal/ports';
import {
  attemptBucket,
  basketSizeBucket,
  differenceBucket,
  reviewSecondsBucket,
  type Props,
  type Track,
} from './events';
import { BILLS_STATUSES, type BillsTrackedItemId } from './catalogue/bills';
import { sectionAnalytics } from './section';
import { soleStatus } from './status';

type TelecomCompleted = Props<'telecom_review_completed'>;
type PointResult = TelecomCompleted['commitment'];

// A line neither matching, shown for information, left out by its own answers nor waiting on
// something the review cannot see.
const QUIET = new Set<string>([
  'matches',
  'within_limit',
  'not_applicable',
  'information',
  'not_on_bill',
  'not_checkable',
  'pending_official_data',
]);

// The kinds of line where some reading does not match, each once.
const findingIds = (items: readonly BillItem[]): BillsTrackedItemId[] => [
  ...new Set(
    items
      .flatMap(findingsOf)
      .flatMap((f) => (QUIET.has(f.status) ? [] : [f.id]))
      .filter((id): id is BillsTrackedItemId => id !== 'social_bonus'),
  ),
];

export function electricityBillProps(
  { review, input }: CompletedElectricityReview,
  pass: PassMode,
): Props<'electricity_bill_reviewed'> {
  const findings = review.items.flatMap(findingsOf);
  return {
    market: input.market,
    retailer: input.retailer,
    findings: findingIds(review.items),
    undercharged: review.totals.under > 0,
    conditional: findings.some((f) => f.pendingOn.length > 0 || f.dependsOn.length > 0),
    recurring: review.recurring,
    pass,
  };
}

const carries = (item: BillItem, ids: readonly BillsItemId[]): boolean =>
  // Stryker disable next-line MethodExpression: the readings of one item all carry its id, so `some` and `every` agree
  findingsOf(item).some((f) => ids.includes(f.id));

// The status that weighs most among the lines of some kinds; one whose readings disagree counts as
// `readings`; none when the review did not reach them.
function pointStatus(items: readonly BillItem[], ids: readonly BillsItemId[]): PointResult {
  const statuses = items
    .filter((item) => carries(item, ids))
    .map((item) => soleStatus(new Set(findingsOf(item).map((f) => f.status))));
  return BILLS_STATUSES.find((s) => statuses.includes(s)) ?? 'none';
}

export const telecomReviewProps = (
  { review }: CompletedTelecomReview,
  pass: PassMode,
): TelecomCompleted => ({
  commitment: pointStatus(review.items, ['commitment_length', 'commitment_penalty']),
  change_exit: pointStatus(review.items, ['change_exit']),
  after_exit: pointStatus(review.items, ['charge_after_exit']),
  pass,
});

export const basketProps = (data: {
  basket: Basket;
  attempt: number;
  seconds: number;
  detail: Detail;
  pass: PassMode;
}): Props<'basket_completed'> => ({
  size: basketSizeBucket(data.basket.bills.length),
  difference: differenceBucket(data.basket.totals.counted),
  offered: data.basket.offerPass,
  detail: data.detail,
  pass: data.pass,
  attempt: attemptBucket(data.attempt),
  seconds: reviewSecondsBucket(data.seconds),
});

// Only a household with the social bonus is asked its category, its amount and its consumption,
// so none of that is measured: a view or an error there alone would tell it has the bonus.
const BONUS_ONLY_STEP = 'bono-social-consumo';
const BONUS_ONLY_FIELDS: ReadonlySet<string> = new Set([
  'bonusCategory',
  'bonusAmount',
  'bonusKwhSoFar',
  'bonusDiscountedKwh',
]);

// The electricity review's events as catalogue events: steps, field names, codes and buckets
// only; never a supply code or its fingerprint, an amount, a date, a retailer or a concept as
// written. `detail` tells whether a pass shows the report, `pass` how the pass shows under a bill
// once it joins the year. The pass, not the measurement, hears when a review is cleared.
export function electricityAnalytics(
  track: Track,
  now: () => number,
  detail: () => Detail,
  pass: (r: CompletedElectricityReview) => PassMode,
): Omit<ElectricityEvents, 'reviewCleared'> & YearEvents {
  const { events } = sectionAnalytics<ElectricityStep>(track, now);
  let start: number | null = null;
  let years = 0;
  // The year is completed by the bill just reviewed, so it shows the pass that bill did.
  let shown: PassMode = 'none';
  return {
    ...events,
    stepShown(step) {
      start ??= now();
      if (step !== BONUS_ONLY_STEP) events.stepShown(step);
    },
    stepCompleted(step) {
      if (step !== BONUS_ONLY_STEP) events.stepCompleted(step);
    },
    wentBack(from, to) {
      if (from !== BONUS_ONLY_STEP && to !== BONUS_ONLY_STEP) events.wentBack(from, to);
    },
    fieldRejected(step, field, code) {
      if (step !== BONUS_ONLY_STEP && !BONUS_ONLY_FIELDS.has(field))
        events.fieldRejected(step, field, code);
    },
    outOfScope(reason) {
      track('bills_out_of_scope', { reason });
    },
    reviewCompleted(r) {
      shown = pass(r);
      track('electricity_bill_reviewed', electricityBillProps(r, shown));
    },
    basketCompleted(basket) {
      years += 1;
      const seconds = start === null ? 0 : (now() - start) / 1000;
      track(
        'basket_completed',
        basketProps({ basket, attempt: years, seconds, detail: detail(), pass: shown }),
      );
    },
  };
}

// Likewise for the telecom review: never a date, an amount or an operator.
export function telecomAnalytics(
  track: Track,
  now: () => number,
  pass: (r: CompletedTelecomReview) => PassMode,
): Omit<TelecomEvents, 'reviewCleared'> {
  const { events } = sectionAnalytics<TelecomStep>(track, now);
  return {
    ...events,
    outOfScope(reason) {
      track('bills_out_of_scope', { reason });
    },
    reviewCompleted(r) {
      track('telecom_review_completed', telecomReviewProps(r, pass(r)));
    },
  };
}

type RenewalCompleted = Props<'renewal_review_completed'>;

// Which side of the PVPC the letter's new prices fall on; none when there is nothing to compare.
function versusPvpc({ pvpc }: CompletedRenewalReview['review']): RenewalCompleted['vs_pvpc'] {
  // Stryker disable next-line ConditionalExpression: a comparison that is not ok has no difference, and an undefined one is neither above nor below
  if (pvpc.kind !== 'ok') return 'none';
  return pvpc.difference > 0 ? 'above' : pvpc.difference < 0 ? 'below' : 'none';
}

export const renewalReviewProps = (
  { review }: CompletedRenewalReview,
  method: RenewalMethod,
): RenewalCompleted => ({
  method,
  mismatch: review.core.recalc.kind === 'ok' && review.core.recalc.mismatch !== null,
  regulated_change: review.core.split.kind === 'ok' ? review.core.split.regulatedChange : null,
  vs_pvpc: versusPvpc(review),
  notice: review.core.notice.kind,
  exit: review.core.exit.kind,
});

// Likewise for the renewal review: never a date, a price or an amount. `method` says whether the
// answers came from reading the letter or from the person.
export function renewalAnalytics(
  track: Track,
  now: () => number,
  method: () => RenewalMethod,
): Omit<RenewalEvents, 'reviewCleared'> {
  const { events } = sectionAnalytics<RenewalStep>(track, now);
  return {
    ...events,
    reviewCompleted(r) {
      track('renewal_review_completed', renewalReviewProps(r, method()));
    },
  };
}
