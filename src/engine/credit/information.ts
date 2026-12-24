import { creditPhrase, type CreditCalculation, type CreditPhraseKey } from './calculation';
import type { CivilDate } from '../date';
import { round2 } from '../money';
import { costCap } from './cost-cap';
import { openingFeeGuide, unusedPremiumGuide } from './early-repayment';
import { cardPayoff } from './indicator';
import type { NormStatus, NormTable } from './norms';
import { citing, contractLaw, ruleApplies, type Cite, type StatuteRuleId } from './rules';
import { nominalRateOf } from './tae';
import type { NormSource } from '../law/sources';
import { MENTION_LETTERS, type CreditInput, type MentionLetter } from './types';

// Blocks shown beside the review with their source and no verdict. Their figures never reach a
// total.
export type InformationBlockId =
  | 'cost_cap'
  | 'contract_mentions'
  | 'linked_insurance'
  | 'unused_premium'
  | 'opening_fee'
  | 'cash_price'
  | 'linked_credit'
  | 'revolving_info'
  | 'card_payoff'
  | 'card_adaptation'
  | 'late_interest'
  | 'law_change';

export interface MentionCheck {
  readonly letter: MentionLetter;
  // Null when the person did not say.
  readonly present: boolean | null;
}

export interface InformationBlock {
  readonly id: InformationBlockId;
  readonly calculation: CreditCalculation;
  readonly sources: readonly NormSource<NormStatus>[];
  // The mentions the law asks for, for the contract mentions block only.
  readonly mentions: readonly MentionCheck[] | null;
}

const block = (
  id: InformationBlockId,
  keys: readonly (CreditPhraseKey | CreditCalculation[number])[],
  rules: readonly StatuteRuleId[],
  cite: Cite,
  mentions: readonly MentionCheck[] | null = null,
): InformationBlock => ({
  id,
  calculation: keys.map((k) => (typeof k === 'string' ? creditPhrase(k) : k)),
  sources: rules.map(cite),
  mentions,
});

// Arts. 16.2 LCC and 31.2 RDL 44/2026 list what the contract must state; arts. 21 and 74, what
// follows when it does not.
function contractMentions(input: CreditInput, norms: NormTable, cite: Cite): InformationBlock {
  const decree = contractLaw(input.agreedOn, norms) === 'rdl44_2026';
  const warnings = decree && input.product === 'revolving';
  const mentions = MENTION_LETTERS.map((letter) => ({
    letter,
    present: input.mentions[letter] ?? null,
  }));
  const missing = mentions.some((m) => m.present === false);
  return block(
    'contract_mentions',
    [
      'information.contract_mentions',
      ...(missing ? (['information.contract_mentions.missing'] as const) : []),
      ...(warnings ? (['information.contract_mentions.revolving'] as const) : []),
      decree
        ? 'information.contract_mentions.consequences_rdl44'
        : 'information.contract_mentions.consequences',
    ],
    [
      'contract_mentions',
      ...(warnings ? (['revolving_warnings'] as const) : []),
      'tae_missing',
      decree ? 'missing_mentions' : 'tae_inexact',
    ],
    cite,
    mentions,
  );
}

function linkedInsurance(input: CreditInput, cite: Cite): readonly InformationBlock[] {
  if (input.insurance === null) return [];
  const blocks = [
    block(
      'linked_insurance',
      [
        'information.linked_insurance.apr',
        'information.linked_insurance.withdrawal',
        'information.linked_insurance.unused_premium',
      ],
      ['tae_formula', 'withdrawal', 'unused_premium'],
      cite,
    ),
  ];
  const guide = unusedPremiumGuide(input);
  if (guide !== null)
    blocks.push(
      block(
        'unused_premium',
        [creditPhrase('information.unused_premium.guide', { euros: { euros: guide } })],
        ['unused_premium'],
        cite,
      ),
    );
  return blocks;
}

function openingFee(input: CreditInput, norms: NormTable, cite: Cite): readonly InformationBlock[] {
  const guide = openingFeeGuide(input, norms);
  if (guide === null) return [];
  return [
    block(
      'opening_fee',
      [
        creditPhrase('information.opening_fee.guide', {
          over: { euros: guide.over },
          euros: { euros: guide.reduction },
        }),
      ],
      ['opening_fee_reduction'],
      cite,
    ),
  ];
}

// What the contract owes a person who finances a car: the cash price of the goods and the
// option, at all times, of not taking the credit and paying as agreed with the seller.
const cashPrice = (cite: Cite): InformationBlock =>
  block(
    'cash_price',
    ['information.cash_price', 'information.cash_option'],
    ['contract_mentions', 'cash_option'],
    cite,
  );

// A personal loan may pay for one purchase: the form does not ask, so the rules are given as «si».
const linkedCredit = (cite: Cite): InformationBlock =>
  block(
    'linked_credit',
    ['information.linked_credit', 'information.cash_option'],
    ['linked_credit', 'contract_mentions', 'cash_option'],
    cite,
  );

// The statement and the breakdown a revolving card owes under the transparency order. Which
// lenders and which earlier contracts the order reaches has not been read, so it is told as what
// the order provides, not as what a given lender owes.
const revolvingInfo = (cite: Cite): InformationBlock =>
  block('revolving_info', ['information.revolving_info'], ['revolving_info'], cite);

// How long the card's balance takes to clear with the payment entered and no new purchases.
function payoffBlock(input: CreditInput, cite: Cite): readonly InformationBlock[] {
  const card = input.card;
  if (card === null || card.balance === 0) return [];
  const payoff = cardPayoff(card.balance, card.nominalRate, card.minimumPayment);
  const vars = { balance: { euros: card.balance }, payment: { euros: card.minimumPayment } };
  return [
    block(
      'card_payoff',
      [
        payoff.kind === 'never'
          ? creditPhrase('information.card_payoff.never', {
              ...vars,
              interest: { euros: payoff.monthlyInterest },
            })
          : creditPhrase('information.card_payoff.months', {
              ...vars,
              months: { integer: payoff.months },
              interest: { euros: payoff.interest },
            }),
      ],
      [],
      cite,
    ),
  ];
}

// Art. 58.5 RDL 44/2026: interest on what is overdue, at the credit's rate plus three points at most.
const LATE_POINTS = 3;

// From the day the decree is in force, for contracts of any date.
function lateInterest(
  input: CreditInput,
  today: CivilDate,
  norms: NormTable,
  cite: Cite,
): readonly InformationBlock[] {
  if (!ruleApplies('late_interest', today, norms)) return [];
  const rate = nominalRateOf(input);
  return [
    block(
      'late_interest',
      [
        creditPhrase('information.late_interest.rate', {
          rate: { percent: rate },
          max: { percent: round2(rate + LATE_POINTS) },
        }),
        'information.late_interest.charges',
      ],
      ['late_interest'],
      cite,
    ),
  ];
}

// A card from before the decree, once it is in force. Whether it has an end date is not asked.
const cardAdaptation = (
  input: CreditInput,
  today: CivilDate,
  norms: NormTable,
  cite: Cite,
): readonly InformationBlock[] =>
  input.product === 'revolving' &&
  contractLaw(input.agreedOn, norms) === 'lcc' &&
  ruleApplies('card_adaptation', today, norms)
    ? [block('card_adaptation', ['information.card_adaptation'], ['card_adaptation'], cite)]
    : [];

// RDL 44/2026 replaces the consumer credit law for contracts concluded from 25-01-2027. A notice
// only.
const lawChange = (cite: Cite): InformationBlock =>
  block(
    'law_change',
    ['information.law_change'],
    ['repayment_under_500', 'withdrawal_cap_12m', 'tae_caps'],
    cite,
  );

function costCapBlock(
  input: CreditInput,
  today: CivilDate,
  norms: NormTable,
  cite: Cite,
): readonly InformationBlock[] {
  const cap = costCap(input, today, norms);
  return cap === null ? [] : [block('cost_cap', cap.calculation, cap.rules, cite)];
}

export function informationBlocks(
  input: CreditInput,
  today: CivilDate,
  norms: NormTable,
): readonly InformationBlock[] {
  const cite = citing(input.agreedOn, norms);
  const revolving = input.product === 'revolving';
  return [
    ...costCapBlock(input, today, norms, cite),
    contractMentions(input, norms, cite),
    ...linkedInsurance(input, cite),
    ...openingFee(input, norms, cite),
    ...(input.product === 'car_loan' ? [cashPrice(cite)] : []),
    ...(input.product === 'personal_loan' ? [linkedCredit(cite)] : []),
    ...(revolving ? [revolvingInfo(cite), ...payoffBlock(input, cite)] : []),
    ...cardAdaptation(input, today, norms, cite),
    ...lateInterest(input, today, norms, cite),
    ...(contractLaw(input.agreedOn, norms) === 'lcc' ? [lawChange(cite)] : []),
  ];
}

// A revolving card concluded before the consumer credit law gets the indicator, its statement
// arithmetic and what the 2027 decree applies to earlier contracts.
export function indicatorOnlyBlocks(
  input: CreditInput,
  today: CivilDate,
  norms: NormTable,
): readonly InformationBlock[] {
  const cite = citing(input.agreedOn, norms);
  return [
    ...costCapBlock(input, today, norms, cite),
    ...payoffBlock(input, cite),
    ...cardAdaptation(input, today, norms, cite),
    ...lateInterest(input, today, norms, cite),
  ];
}
