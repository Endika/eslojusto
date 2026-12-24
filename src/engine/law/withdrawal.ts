import { addDays, addMonthsClamped, type CivilDate } from '../date';

// Fourteen calendar days, the first one left out and holidays counted (Código Civil, art. 5.1): the
// period of a consumer credit and of a financial service contracted at a distance.
const WITHDRAWAL_DAYS = 14;
const LIMIT_MONTHS = 12;

export const withdrawalEnd = (start: CivilDate): CivilDate => addDays(start, WITHDRAWAL_DAYS);

// Without the contract terms the period ends 12 months and 14 days after the contract, unless the
// person was not told of the right (arts. 44.2 RDL 44/2026 and 108 ter.1 TRLGDCU).
export const withdrawalLimit = (contractOn: CivilDate): CivilDate =>
  withdrawalEnd(addMonthsClamped(contractOn, LIMIT_MONTHS));
