import { addMonthsClamped, compareDates, max, type CivilDate } from '../date';
import { round2 } from '../money';
import { creditPhrase, type CreditCalculation, type CreditPhrase } from './calculation';
import type { NormTable } from './norms';
import { contractLaw, ruleApplies, STATUTE_RULES, type StatuteRuleId } from './rules';
import { aprFlows, type AprFlows, type BalloonReading } from './tae';
import { BALLOON_READINGS, oneDecimal, solve } from './tae-check';
import type { CreditInput } from './types';

// The most a credit may cost until the decree that develops arts. 70 to 72 RDL 44/2026: third
// transitional provision for its APR, second for the nominal rate of an earlier card.
const CAP = 22;
// Art. 75.1: over the cap, the credit is owed with an interest of half of it.
const BREACH_RATE = CAP / 2;
// Third transitional provision, 1: a purchase of up to this, repaid monthly in under a year, may
// cost the greater of the capped APR and a share of the credit.
const SMALL_PURCHASE = 1_500;
const SMALL_PURCHASE_MONTHS = 12;
const SMALL_PURCHASE_SHARE = 0.07;

export interface CostCap {
  readonly calculation: CreditCalculation;
  readonly rules: readonly StatuteRuleId[];
}

const since = { since: { date: STATUTE_RULES.tae_caps.from } };

// Art. 70.1 counts the accessory services, required or not, so the insurance is always in.
const flowsOf = (input: CreditInput, balloon: BalloonReading): AprFlows | null =>
  aprFlows(input, { insurance: true, balloon, leaveOut: null });

// The APRs the contract's figures give, one for each day an undated balloon may fall on; the one it
// states when they give none.
function aprsOf(input: CreditInput): readonly number[] {
  const worked = BALLOON_READINGS.flatMap((balloon) => {
    const apr = solve(flowsOf(input, balloon));
    return apr === null ? [] : [apr];
  });
  if (worked.length > 0) return worked;
  return input.declaredApr === null ? [] : [input.declaredApr];
}

// Whether it paid for a purchase is not asked, so what the exception allows is told beside what
// the credit costs.
function smallPurchase(input: CreditInput): readonly CreditPhrase[] {
  // Stryker disable next-line StringLiteral: balloonDue reads any reading but balloon_with_last as a month after
  const flows = flowsOf(input, 'balloon_month_after');
  if (flows === null || input.principal > SMALL_PURCHASE) return [];
  const end = flows.flows.map((f) => f.on).reduce(max);
  if (compareDates(end, addMonthsClamped(input.drawnOn, SMALL_PURCHASE_MONTHS)) >= 0) return [];
  return [
    creditPhrase('information.cost_cap.small_purchase', {
      allowance: { euros: round2(input.principal * SMALL_PURCHASE_SHARE) },
      cost: { euros: round2(flows.totalPayable - flows.received) },
    }),
  ];
}

function contractCap(input: CreditInput): CostCap {
  const limit = creditPhrase('information.cost_cap.limit', { ...since, cap: { percent: CAP } });
  const aprs = aprsOf(input);
  if (aprs.length === 0) return { calculation: [limit], rules: ['cost_limit', 'tae_caps'] };
  const lowest = Math.min(...aprs);
  const highest = Math.max(...aprs);
  const apr = { percent: round2(highest) };
  if (oneDecimal(highest) <= CAP)
    return {
      calculation: [limit, creditPhrase('information.cost_cap.within', { apr })],
      rules: ['cost_limit', 'tae_caps'],
    };
  return {
    calculation: [
      limit,
      oneDecimal(lowest) > CAP
        ? creditPhrase('information.cost_cap.above', { apr: { percent: round2(lowest) } })
        : creditPhrase('information.cost_cap.depends', {
            lowest: { percent: round2(lowest) },
            highest: apr,
          }),
      ...smallPurchase(input),
      creditPhrase('information.cost_cap.breach', { rate: { percent: BREACH_RATE } }),
      creditPhrase('information.cost_cap.high_cost'),
    ],
    rules: ['cost_limit', 'tae_caps', 'cost_limit_breach'],
  };
}

// A card concluded before the decree: its nominal rate is capped from the first settlement period
// after the caps start, unless the lender cancels the card.
function cardCap(input: CreditInput): CostCap {
  const rate = input.card?.nominalRate ?? input.nominalRate;
  return {
    calculation: [
      creditPhrase('information.cost_cap.card', {
        ...since,
        cap: { percent: CAP },
        rate: { percent: rate },
      }),
      ...(rate > CAP ? [creditPhrase('information.cost_cap.card_above')] : []),
    ],
    rules: ['card_rate_cap'],
  };
}

// The cap on what a credit costs: on its APR when concluded from the day the caps start, and on its
// nominal rate for a card from before the decree once they have. Never in a total: what a breach
// gives back depends on what the lender corrects first (art. 75.4).
export function costCap(input: CreditInput, today: CivilDate, norms: NormTable): CostCap | null {
  if (ruleApplies('tae_caps', input.agreedOn, norms)) return contractCap(input);
  const earlierCard = input.product === 'revolving' && contractLaw(input.agreedOn, norms) === 'lcc';
  return earlierCard && ruleApplies('tae_caps', today, norms) ? cardCap(input) : null;
}
