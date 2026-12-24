import { compareDates, max, daysBetween, type CivilDate } from '../date';
import { withdrawalEnd, withdrawalLimit } from '../law/withdrawal';
import { creditPhrase, type CreditPhrase } from './calculation';
import { creditFinding, dayOf, single, type CreditItem } from './finding';
import type { NormTable } from './norms';
import { citing, contractLaw, type StatuteRuleId } from './rules';
import type { CreditInput } from './types';

// Item 4: the last day to withdraw (arts. 28 LCC and 44 RDL 44/2026), from the contract or, if
// later, from the day its terms and information arrive. Sending the notice in a durable medium that
// day is enough (arts. 28.2.a and 44.1.a). While the terms have not arrived the period has not started.
export function checkWithdrawal(
  input: CreditInput,
  today: CivilDate,
  norms: NormTable,
): CreditItem {
  const cite = citing(input.agreedOn, norms);
  const decree = contractLaw(input.agreedOn, norms) === 'rdl44_2026';
  const effects: CreditPhrase[] = [
    creditPhrase('withdrawal.effects'),
    // Art. 44.3: a card finances no single purchase.
    ...(decree && input.product !== 'revolving'
      ? [creditPhrase('withdrawal.linked_purchase')]
      : []),
  ];
  const limit = decree ? withdrawalLimit(input.agreedOn) : null;
  const rules: readonly StatuteRuleId[] = ['withdrawal', 'period_count'];
  const cappedRules: readonly StatuteRuleId[] = [...rules, 'withdrawal_cap_12m'];
  const received = input.infoReceivedOn;
  // Terms that arrived once the limit had passed open no period of their own.
  const arrivedLate = limit !== null && received !== null && compareDates(received, limit) > 0;
  if (input.infoReceived === false || arrivedLate) {
    const waiting = creditPhrase('withdrawal.not_started');
    if (limit === null)
      return single(creditFinding('withdrawal', 'not_started', [waiting, ...effects], rules, cite));
    // Whether the person was told of the right is not asked, so a limit gone by closes nothing.
    const passed = compareDates(today, limit) > 0;
    return single(
      creditFinding(
        'withdrawal',
        passed ? 'review_it' : 'not_started',
        passed
          ? [creditPhrase('withdrawal.outer_limit_passed', { day: dayOf(limit) }), ...effects]
          : [waiting, creditPhrase('withdrawal.outer_limit', { day: dayOf(limit) }), ...effects],
        cappedRules,
        cite,
      ),
    );
  }
  const start = received === null ? input.agreedOn : max(input.agreedOn, received);
  const lastDay = withdrawalEnd(start);
  const open = compareDates(today, lastDay) <= 0;
  const calculation: CreditPhrase[] = [
    creditPhrase(
      compareDates(start, input.agreedOn) === 0 ? 'withdrawal.start' : 'withdrawal.start_on_terms',
      { day: dayOf(start) },
    ),
    open
      ? creditPhrase('withdrawal.days_left', {
          days: { days: daysBetween(today, lastDay) },
          day: dayOf(lastDay),
        })
      : creditPhrase('withdrawal.ended', { day: dayOf(lastDay) }),
    // «No lo sé» on the terms: counted from the contract, the earlier end.
    ...(input.infoReceived === null && received === null
      ? [creditPhrase('withdrawal.receipt_unknown')]
      : []),
    creditPhrase('withdrawal.send_by'),
    ...effects,
  ];
  return single(
    creditFinding('withdrawal', open ? 'open' : 'ended', calculation, rules, cite, {
      deadline: { lastDay, today },
    }),
  );
}
