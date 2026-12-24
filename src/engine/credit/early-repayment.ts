import { addMonthsClamped, compareDates, daysBetween } from '../date';
import { assessAcross } from '../law/readings';
import { round2 } from '../money';
import { creditPhrase, type CreditPhrase } from './calculation';
import { creditFinding, dayOf, single, type CreditFinding, type CreditItem } from './finding';
import type { NormTable } from './norms';
import { citing, ruleApplies, type StatuteRuleId } from './rules';
import type { CreditInput, EarlyRepayment } from './types';

// Arts. 30.2 LCC and 46.2 RDL 44/2026: 1 % of the amount repaid when more than a year is left to the
// agreed end, 0,5 % otherwise; the year runs date to date (Código Civil, art. 5.1).
const OVER_A_YEAR = 0.01;
const UP_TO_A_YEAR = 0.005;
const A_YEAR = 12;
const PERCENT = 100;
// Art. 46.4.c RDL 44/2026: a credit repaid in full for less than this owes no compensation.
const FREE_REPAYMENT = 500;
// Sixth additional provision of RDL 44/2026: the opening fee that pays for granting the credit.
const FEE_KEPT = 150;

type RepaymentBase = 'principal_and_interest' | 'principal_only';

// Whether more than a year is left from the repayment to the agreed end. Exactly a year, date to
// date, is not more than a year.
export const overAYearLeft = (repayment: Pick<EarlyRepayment, 'on' | 'agreedEndOn'>): boolean =>
  compareDates(repayment.agreedEndOn, addMonthsClamped(repayment.on, A_YEAR)) > 0;

// One reading of the cap on the compensation, on one base. Which amount art. 30.2 calls «el
// importe del crédito reembolsado anticipadamente» is not settled: the capital alone, or with the
// interest settled that day. Both are worked out; the total counts the lower result.
function capReading(
  input: CreditInput,
  repayment: EarlyRepayment,
  base: RepaymentBase,
  norms: NormTable,
): CreditFinding {
  const charged = repayment.compensationCharged;
  const finding = (
    status: CreditFinding['status'],
    calculation: readonly CreditPhrase[],
    rules: readonly StatuteRuleId[],
    amount: number | null = null,
  ) =>
    creditFinding('early_repayment', status, calculation, rules, citing(input.agreedOn, norms), {
      amount,
    });

  // 30.3 LCC; 46.2 and 46.4.a RDL 44/2026: nothing may be charged for a repayment an insurance pays
  // or made in a period without a fixed rate.
  const noBasis = repayment.paidByInsurance
    ? 'early_repayment.paid_by_insurance'
    : input.rateType === 'variable'
      ? 'early_repayment.variable_rate'
      : null;
  if (noBasis !== null) {
    if (charged === 0)
      return finding(
        'nothing_charged',
        [creditPhrase(noBasis), creditPhrase('early_repayment.nothing_charged')],
        ['early_repayment_none'],
      );
    return finding(
      'charged_without_basis',
      [
        creditPhrase(noBasis),
        creditPhrase('early_repayment.charged_without_basis', { charged: { euros: charged } }),
      ],
      ['early_repayment_none'],
      round2(charged),
    );
  }

  const longTerm = overAYearLeft(repayment);
  const rate = longTerm ? OVER_A_YEAR : UP_TO_A_YEAR;
  const principalOnly = base === 'principal_only';
  const amount = principalOnly
    ? repayment.principalRepaid
    : repayment.principalRepaid + (repayment.interestSettled ?? 0);
  const general = round2(amount * rate);
  const remaining = repayment.remainingInterest;
  // 30.5 LCC and 46.5 RDL 44/2026: never more than the interest the schedule had left to pay.
  const interestBinds = remaining !== null && remaining < general;
  const cap = interestBinds ? round2(remaining) : general;
  const rules: StatuteRuleId[] = ['early_repayment_cap', 'period_count'];
  if (interestBinds) rules.push('early_repayment_interest_cap');
  // Whether the credit was repaid in full is not asked, so the rule is told and never counted.
  const mayBeFree =
    charged > 0 &&
    amount < FREE_REPAYMENT &&
    ruleApplies('repayment_under_500', input.agreedOn, norms);
  if (mayBeFree) rules.push('repayment_under_500');
  const free = mayBeFree ? [creditPhrase('early_repayment.under_500')] : [];
  const workings: CreditPhrase[] = [
    creditPhrase(longTerm ? 'early_repayment.over_a_year' : 'early_repayment.up_to_a_year', {
      end: dayOf(repayment.agreedEndOn),
      on: dayOf(repayment.on),
    }),
    creditPhrase(
      principalOnly ? 'early_repayment.base_principal' : 'early_repayment.base_with_interest',
      {
        base: { euros: round2(amount) },
        rate: { percent: rate * PERCENT },
        cap: { euros: general },
      },
    ),
    ...(interestBinds
      ? [creditPhrase('early_repayment.interest_cap', { cap: { euros: cap } })]
      : []),
  ];
  if (charged > cap)
    return finding(
      'above_general_cap',
      [
        ...workings,
        creditPhrase('early_repayment.above_general_cap', {
          charged: { euros: charged },
          over: { euros: round2(charged - cap) },
        }),
        creditPhrase('early_repayment.losses'),
        ...free,
      ],
      [...rules, 'early_repayment_losses'],
      round2(charged - cap),
    );
  return finding(
    'within_cap',
    [
      ...workings,
      creditPhrase('early_repayment.within_cap', { charged: { euros: charged } }),
      ...free,
    ],
    rules,
  );
}

// Item 3: the compensation charged for an early repayment against the caps of its law. Without
// one (the person repaid nothing early, or a card, which the form does not ask) there is no item.
export function checkEarlyRepayment(input: CreditInput, norms: NormTable): CreditItem | null {
  const repayment = input.earlyRepayment;
  if (repayment === null) return null;
  const bases: readonly RepaymentBase[] =
    (repayment.interestSettled ?? 0) > 0
      ? ['principal_and_interest', 'principal_only']
      : ['principal_only'];
  return assessAcross('repayment_base', bases, (base) => capReading(input, repayment, base, norms));
}

// A discount given for financing a car and taken back on repaying early. Under the LCC it is the
// dealer's, not the lender's compensation; art. 46.7 RDL 44/2026 counts both against the same cap.
// The form does not ask how much it was, so it is left to review, with no figure.
export function checkDealerDiscount(input: CreditInput, norms: NormTable): CreditItem | null {
  if (input.earlyRepayment?.discountLost !== true) return null;
  const shared = ruleApplies('dealer_discount_cap', input.agreedOn, norms);
  return single(
    creditFinding(
      'dealer_discount',
      'review_it',
      [creditPhrase(shared ? 'dealer_discount.shared_cap' : 'dealer_discount.review_it')],
      shared
        ? ['dealer_discount_cap', 'early_repayment_cap']
        : ['contract_mentions', 'early_repayment_cap'],
      citing(input.agreedOn, norms),
    ),
  );
}

// The straight-line part of an amount for the term left on the day the credit was repaid early;
// null for a term of no days.
function partLeft(amount: number, input: CreditInput, repayment: EarlyRepayment): number | null {
  const term = daysBetween(input.drawnOn, repayment.agreedEndOn);
  const left = daysBetween(repayment.on, repayment.agreedEndOn);
  return term <= 0 ? null : round2((amount * left) / term);
}

// Arts. 30.6 LCC and 46.6 RDL 44/2026: the part of a linked insurance premium not yet used, as a
// straight-line share of the term left. Only a guide, labelled as such: the policy sets the method.
// Never in a total.
export function unusedPremiumGuide(input: CreditInput): number | null {
  const repayment = input.earlyRepayment;
  const insurance = input.insurance;
  if (repayment === null || insurance === null || !insurance.single) return null;
  return partLeft(insurance.premium, input, repayment);
}

interface OpeningFeeGuide {
  // The part of the fee over what the lender keeps, and what a full repayment takes off it.
  readonly over: number;
  readonly reduction: number;
}

// Sixth additional provision of RDL 44/2026: the opening fee over 150 € falls in proportion to the
// term. Only a guide for a credit repaid in full, which is not asked. Never in a total.
export function openingFeeGuide(input: CreditInput, norms: NormTable): OpeningFeeGuide | null {
  const repayment = input.earlyRepayment;
  if (repayment === null || !ruleApplies('opening_fee_reduction', input.agreedOn, norms))
    return null;
  const fee = input.charges
    .filter((c) => c.kind === 'opening')
    .reduce((sum, c) => sum + c.amount, 0);
  if (fee <= FEE_KEPT) return null;
  const over = round2(fee - FEE_KEPT);
  const reduction = partLeft(over, input, repayment);
  return reduction === null ? null : { over, reduction };
}
