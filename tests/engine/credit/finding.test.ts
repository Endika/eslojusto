import { describe, expect, it } from 'vitest';
import { CREDIT_NORMS } from '../../../src/engine/credit/data/norms';
import { parseDate } from '../../../src/engine/date';
import { creditFinding } from '../../../src/engine/credit/finding';
import { citing } from '../../../src/engine/credit/rules';

const cite = citing(parseDate('2026-10-01'), CREDIT_NORMS);

describe('creditFinding', () => {
  it('has no days left for an open status without a deadline', () => {
    expect(creditFinding('withdrawal', 'open', [], [], cite)).toMatchObject({
      lastDay: null,
      daysLeft: null,
    });
  });
});
