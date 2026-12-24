import { compareDates, max, type CivilDate } from '../date';
import { withdrawalEnd, withdrawalLimit } from '../law/withdrawal';
import { insurancePhrase, type InsurancePhrase } from './calculation';
import { day, deadlineState, finding } from './deadline';
import type { NormTable } from './norms';
import { governing, ruleApplies, type InsuranceRuleId } from './rules';
import type { Finding, InsuranceInput } from './types';

// The withdrawal and its exclusion, in the law the policy answers to.
interface Rules {
  readonly withdrawal: InsuranceRuleId;
  readonly excluded: InsuranceRuleId;
}

// Where the period of a policy stands while its terms have not arrived, or arrived after the period
// had ended for lack of them. Whether the person was told of the right is not asked, so a limit
// gone by closes nothing.
function withoutTerms(limit: CivilDate | null, today: CivilDate, norms: NormTable, rules: Rules) {
  const waiting = insurancePhrase('withdrawal.not_started');
  if (limit === null)
    return finding('distance_withdrawal', 'not_started', [waiting], [rules.withdrawal], norms);
  const cited = [rules.withdrawal, 'distance_withdrawal_limit'] as const;
  const on = { day: day(limit) };
  return compareDates(today, limit) > 0
    ? finding(
        'distance_withdrawal',
        'review_it',
        [insurancePhrase('withdrawal.limit_passed', on)],
        cited,
        norms,
      )
    : finding(
        'distance_withdrawal',
        'not_started',
        [waiting, insurancePhrase('withdrawal.limit', on)],
        cited,
        norms,
      );
}

// The withdrawal period of a home policy, or of a motor policy's voluntary covers, concluded at a
// distance. It runs from the conclusion or, if later, from the day the contract terms and their
// information arrive (arts. 10.1 Ley 22/2007 and 108 ter.1 TRLGDCU), which the policy brings.
function withdrawalWindow(
  input: InsuranceInput,
  concludedOn: CivilDate,
  today: CivilDate,
  norms: NormTable,
  rules: Rules,
): Finding {
  const received = input.policyReceivedOn;
  const limit = ruleApplies('distance_withdrawal_limit', concludedOn, norms)
    ? withdrawalLimit(concludedOn)
    : null;
  const arrivedLate = limit !== null && received !== null && compareDates(received, limit) > 0;
  if (input.policyReceived === false || arrivedLate)
    return withoutTerms(limit, today, norms, rules);
  // The later of the conclusion and the receipt of the terms; without a day of receipt, the
  // conclusion, which gives the earlier end.
  const start = received === null ? concludedOn : max(concludedOn, received);
  const lastDay = withdrawalEnd(start);
  const state = deadlineState(lastDay, today, {
    open: 'withdrawal.days_left',
    ended: 'withdrawal.ended',
  });
  const startPhrase: InsurancePhrase =
    compareDates(start, concludedOn) === 0
      ? insurancePhrase('withdrawal.start', { day: day(start) })
      : insurancePhrase('withdrawal.start_on_terms', { day: day(start) });
  return finding(
    'distance_withdrawal',
    state.status,
    [
      startPhrase,
      ...state.calculation,
      ...(received === null ? [insurancePhrase('withdrawal.receipt_unknown')] : []),
    ],
    [rules.withdrawal],
    norms,
    { lastDay, today },
  );
}

// Withdrawal from a policy contracted online or by phone. The compulsory motor liability cover is
// excluded by law; whether the voluntary covers of the same policy can be withdrawn from on their
// own has not been settled from a primary source, so they are left to review, with no date.
export function distanceWithdrawal(
  input: InsuranceInput,
  today: CivilDate,
  norms: NormTable,
): readonly Finding[] {
  const id = 'distance_withdrawal';
  // A policy with no day of conclusion is read under the law of today.
  const law = input.concludedOn ?? today;
  const rules: Rules = {
    withdrawal: governing('distance_withdrawal', law, norms),
    excluded: governing('distance_withdrawal_excluded', law, norms),
  };
  if (input.distance === false)
    return [
      finding(
        id,
        'not_applicable',
        [insurancePhrase('withdrawal.not_distance')],
        [rules.withdrawal],
        norms,
      ),
    ];
  if (input.distance === null)
    return [
      finding(
        id,
        'review_it',
        [insurancePhrase('withdrawal.channel_unknown')],
        [rules.withdrawal],
        norms,
      ),
    ];
  const concludedOn = input.concludedOn;
  if (concludedOn === null)
    return [
      finding(id, 'not_entered', [insurancePhrase('item.not_entered')], [rules.withdrawal], norms),
    ];
  if (!ruleApplies(rules.withdrawal, concludedOn, norms))
    return [
      finding(
        id,
        'not_applicable',
        [insurancePhrase('withdrawal.before_law')],
        [rules.withdrawal],
        norms,
      ),
    ];
  // A mortgage requires insuring the home against damage (art. 8 Ley 2/1981), so the policy meets a
  // duty to insure and may be excluded (arts. 10.2.b.4.º Ley 22/2007 and 108 ter.2.b.4.º TRLGDCU);
  // whether the whole policy or only that cover is not settled, so it is left to review, with no
  // date.
  if (input.line === 'home' && input.mortgageRequired !== false)
    return [
      finding(
        id,
        'review_it',
        [insurancePhrase('withdrawal.mortgage_duty')],
        [rules.withdrawal, rules.excluded],
        norms,
      ),
    ];
  if (input.line !== 'car') return [withdrawalWindow(input, concludedOn, today, norms, rules)];

  const compulsory = finding(
    'distance_withdrawal_compulsory',
    'not_applicable',
    [insurancePhrase('withdrawal.compulsory_excluded')],
    [rules.excluded],
    norms,
  );
  if (input.carCover === 'compulsory_only') return [compulsory];
  return [
    compulsory,
    finding(
      'distance_withdrawal_voluntary',
      'review_it',
      [insurancePhrase('withdrawal.voluntary_unverified')],
      [rules.withdrawal, rules.excluded],
      norms,
    ),
  ];
}
