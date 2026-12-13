import { describe, expect, it } from 'vitest';
import { createHmacSigner } from '../src/adapters/hmac-signer';
import {
  checkAllowance,
  FREE_READS_PER_DAY,
  PASS_READS,
  passClaims,
  passExpiry,
  passSessionProblem,
  readsLeft,
} from '../src/domain/allowance';
import { CREATED, paidSession } from './support/fakes';

const signer = createHmacSigner('test-key-that-is-long-enough-for-hmac-sha256');
const now = Date.UTC(2026, 9, 7, 23, 30);
const exp = Date.UTC(2026, 9, 14, 10) / 1000;

const next = (check: ReturnType<typeof checkAllowance>) => {
  if (!check.ok || check.type !== 'free') throw new Error('not a free read');
  return signer.verify(check.next());
};

describe('free reads', () => {
  it('start at zero without a token and count up to the daily limit', () => {
    let token: string | null = null;
    for (let used = 1; used <= FREE_READS_PER_DAY; used += 1) {
      const check = checkAllowance({ type: 'free', token }, signer, now);
      if (!check.ok || check.type !== 'free') throw new Error('not a free read');
      token = check.next();
      expect(signer.verify(token)).toEqual({ typ: 'quota', day: '2026-10-07', used });
    }
    expect(checkAllowance({ type: 'free', token }, signer, now)).toEqual({
      ok: false,
      code: 'daily_limit_reached',
    });
  });

  it('reset on a new UTC day', () => {
    const spent = signer.sign({ typ: 'quota', day: '2026-10-07', used: FREE_READS_PER_DAY });
    const tomorrow = now + 60 * 60 * 1000;
    expect(next(checkAllowance({ type: 'free', token: spent }, signer, tomorrow))).toEqual({
      typ: 'quota',
      day: '2026-10-08',
      used: 1,
    });
  });

  it('refuse a forged or foreign token', () => {
    const forged = signer.sign({ typ: 'quota', day: '2026-10-07', used: 0 }).replace(/.$/, 'A');
    const pass = signer.sign(passClaims('cs_test_a', exp));
    for (const token of [forged, pass, 'garbage'])
      expect(checkAllowance({ type: 'free', token }, signer, now)).toEqual({
        ok: false,
        code: 'invalid_request',
      });
  });

  it.each([
    ['another type', { typ: 'pass', day: '2026-10-07', used: 0 }],
    ['no day', { typ: 'quota', used: 0 }],
    ['a day that is no string', { typ: 'quota', day: 20261007, used: 0 }],
    ['no count', { typ: 'quota', day: '2026-10-07' }],
    ['a negative count', { typ: 'quota', day: '2026-10-07', used: -1 }],
    ['a fractional count', { typ: 'quota', day: '2026-10-07', used: 0.5 }],
    ['a count that is no number', { typ: 'quota', day: '2026-10-07', used: '0' }],
  ])('refuse a signed quota token with %s', (_, claims) => {
    const token = signer.sign(claims);
    expect(checkAllowance({ type: 'free', token }, signer, now)).toEqual({
      ok: false,
      code: 'invalid_request',
    });
  });

  it.each([null, [], 'quota', 7, true])('refuse a signed payload that is %j', (payload) => {
    const odd = { sign: signer.sign, verify: () => payload };
    expect(checkAllowance({ type: 'free', token: 't' }, odd, now)).toEqual({
      ok: false,
      code: 'invalid_request',
    });
    expect(checkAllowance({ type: 'pass', token: 't' }, odd, now)).toEqual({
      ok: false,
      code: 'pass_invalid',
    });
  });
});

describe('passes', () => {
  it('carry only their session and expiry; the count lives in Stripe', () => {
    const token = signer.sign(passClaims('cs_test_a', exp));
    expect(checkAllowance({ type: 'pass', token }, signer, now)).toEqual({
      ok: true,
      type: 'pass',
      sessionId: 'cs_test_a',
    });
  });

  it('expire', () => {
    const token = signer.sign(passClaims('cs_test_a', exp));
    expect(checkAllowance({ type: 'pass', token }, signer, exp * 1000)).toEqual({
      ok: false,
      code: 'pass_expired',
    });
  });

  it('refuse a quota token, a tampered pass or another key’s pass', () => {
    const quota = signer.sign({ typ: 'quota', day: '2026-10-07', used: 0 });
    const genuine = signer.sign(passClaims('cs_test_a', exp));
    const [v, payload, sig] = genuine.split('.');
    const richer = Buffer.from(
      JSON.stringify(passClaims('cs_test_a', exp + 86_400 * 365)),
    ).toString('base64url');
    const other = createHmacSigner('another-key-that-is-long-enough-for-hmac').sign(
      passClaims('cs_test_a', exp),
    );
    for (const token of [quota, `${v}.${richer}.${sig}`, `${v}.${payload}.${sig}x`, other])
      expect(checkAllowance({ type: 'pass', token }, signer, now)).toEqual({
        ok: false,
        code: 'pass_invalid',
      });
  });

  it.each([
    ['another type', { typ: 'quota', sid: 'cs_test_a', exp }],
    ['no session', { typ: 'pass', exp }],
    ['a session that is no string', { typ: 'pass', sid: 5, exp }],
    ['no expiry', { typ: 'pass', sid: 'cs_test_a' }],
    ['a negative expiry', { typ: 'pass', sid: 'cs_test_a', exp: -1 }],
    ['a fractional expiry', { typ: 'pass', sid: 'cs_test_a', exp: 1.5 }],
    ['an expiry that is no number', { typ: 'pass', sid: 'cs_test_a', exp: String(exp) }],
  ])('refuse a signed pass with %s', (_, claims) => {
    const token = signer.sign(claims);
    expect(checkAllowance({ type: 'pass', token }, signer, now)).toEqual({
      ok: false,
      code: 'pass_invalid',
    });
  });

  it('last seven days from the payment', () => {
    expect(passExpiry(1_000)).toBe(1_000 + 7 * 86_400);
  });
});

describe('pass sessions', () => {
  const nowMs = (CREATED + 3600) * 1000;

  it('are fine when paid, complete and recent', () => {
    expect(passSessionProblem(paidSession(), nowMs)).toBeNull();
    expect(
      passSessionProblem(paidSession({ paymentStatus: 'no_payment_required' }), nowMs),
    ).toBeNull();
  });

  it.each([
    ['refunded or disputed', { revoked: true }, 'pass_revoked'],
    ['still open', { status: 'open' }, 'payment_not_complete'],
    ['unpaid', { paymentStatus: 'unpaid' }, 'payment_not_complete'],
    ['a subscription', { mode: 'subscription' }, 'payment_not_complete'],
    ['over a week old', { created: CREATED - 8 * 86_400 }, 'pass_expired'],
  ] as const)('are refused when %s', (_, change, code) => {
    expect(passSessionProblem(paidSession(change), nowMs)).toBe(code);
  });

  it('expire the second their week is up, not after it', () => {
    const session = paidSession();
    const end = passExpiry(session.created) * 1000;
    expect(passSessionProblem(session, end - 1)).toBeNull();
    expect(passSessionProblem(session, end)).toBe('pass_expired');
  });

  it('count the reads left', () => {
    expect(readsLeft(paidSession({ readsUsed: 4 }))).toBe(PASS_READS - 4);
    expect(readsLeft(paidSession({ readsUsed: 99 }))).toBe(0);
  });
});
