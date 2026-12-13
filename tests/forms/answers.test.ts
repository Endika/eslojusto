// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { readAnswers, type AnswerOptions } from '../../src/forms/answers';
import { formAnswers } from '../../src/forms/form-answers';

type Field = 'a' | 'b';
type Code = 'bad_number' | 'other';

// A source that asks every question it has an entry for; `unasked` lists the ones it does not.
function readerOf(
  texts: Partial<Record<Field, string>>,
  options?: AnswerOptions,
  unasked: readonly Field[] = [],
) {
  return readAnswers<Field, Code>(
    {
      text: (f) => texts[f] ?? null,
      asked: (f) => !unasked.includes(f),
    },
    options,
  );
}

const YES_NO = ['yes', 'no'] as const;

describe('text and asked', () => {
  it('hand on what the source says', () => {
    const r = readerOf({ a: ' x ' }, undefined, ['b']);
    expect(r.text('a')).toBe(' x ');
    expect(r.text('b')).toBeNull();
    expect(r.asked('a')).toBe(true);
    expect(r.asked('b')).toBe(false);
  });

  it('fail records an error with its question', () => {
    const r = readerOf({});
    r.fail('a', 'other');
    r.fail('b', 'missing_value');
    expect(r.errors).toEqual([
      { field: 'a', code: 'other' },
      { field: 'b', code: 'missing_value' },
    ]);
  });
});

describe('choice', () => {
  it.each([
    ['an option', 'yes', 'yes', []],
    ['another option', 'no', 'no', []],
    ['something else', 'maybe', null, ['missing_choice']],
    ['an option with spaces around', ' yes', null, ['missing_choice']],
    ['empty', '', null, ['missing_choice']],
    ['nothing', undefined, null, ['missing_choice']],
  ] as const)('reads %s', (_, typed, value, codes) => {
    const r = readerOf(typed === undefined ? {} : { a: typed });
    expect(r.choice('a', YES_NO)).toBe(value);
    expect(r.errors).toEqual(codes.map((code) => ({ field: 'a', code })));
  });

  it('reads a question that is not asked unless told to skip it', () => {
    const r = readerOf({ a: 'yes' }, undefined, ['a']);
    expect(r.choice('a', YES_NO)).toBe('yes');
  });

  it('skips a question that is not asked, with no error', () => {
    const r = readerOf({ a: 'yes' }, { onlyAsked: true }, ['a']);
    expect(r.choice('a', YES_NO)).toBeNull();
    expect(r.errors).toEqual([]);
  });

  it('reads a question that is asked when told to skip those that are not', () => {
    const r = readerOf({ a: 'no' }, { onlyAsked: true });
    expect(r.choice('a', YES_NO)).toBe('no');
    expect(r.errors).toEqual([]);
  });
});

describe('answer', () => {
  it.each([
    ['yes', true, []],
    ['no', false, []],
    ['unknown', null, []],
    ['', undefined, ['missing_choice']],
    ['maybe', undefined, ['missing_choice']],
    [' yes', undefined, ['missing_choice']],
    [undefined, undefined, ['missing_choice']],
  ] as const)('reads %j', (typed, value, codes) => {
    const r = readerOf(typed === undefined ? {} : { a: typed });
    expect(r.answer('a')).toBe(value);
    expect(r.errors).toEqual(codes.map((code) => ({ field: 'a', code })));
  });

  it('reads a question that is not asked unless told to skip it', () => {
    expect(readerOf({ a: 'yes' }, undefined, ['a']).answer('a')).toBe(true);
    expect(readerOf({}, undefined, ['a']).answer('a')).toBeUndefined();
  });

  it('skips a question that is not asked as unanswered, with no error', () => {
    const r = readerOf({ a: 'yes' }, { onlyAsked: true }, ['a']);
    expect(r.answer('a')).toBeUndefined();
    expect(r.errors).toEqual([]);
  });
});

describe('number', () => {
  it.each([
    ['1.234,5', true, false, 1234.5, []],
    ['  12 € ', true, false, 12, []],
    ['0', true, false, 0, []],
    ['', true, false, null, ['missing_value']],
    ['   ', true, false, null, ['missing_value']],
    ['', false, false, null, []],
    ['abc', true, false, null, ['bad_number']],
    ['abc', false, false, null, ['bad_number']],
    ['1,234', true, false, null, ['bad_number']],
    ['1,234', true, true, 1.234, []],
    ['1,234', false, true, 1.234, []],
  ] as const)(
    'reads %j (required %s, comma decimal %s)',
    (typed, required, comma, value, codes) => {
      const r = readerOf({ a: typed });
      expect(r.number('a', required, 'bad_number', comma)).toBe(value);
      expect(r.errors).toEqual(codes.map((code) => ({ field: 'a', code })));
    },
  );

  it('treats a missing text as empty', () => {
    const r = readerOf({});
    expect(r.number('a', true, 'bad_number')).toBeNull();
    expect(r.errors).toEqual([{ field: 'a', code: 'missing_value' }]);
  });

  it('words an invalid number with the code it is given', () => {
    const r = readerOf({ a: 'x' });
    r.number('a', true, 'other');
    expect(r.errors).toEqual([{ field: 'a', code: 'other' }]);
  });

  it('skips a question that is not asked, with no error even if required', () => {
    const skipped = readerOf({ a: 'x' }, { onlyAsked: true }, ['a']);
    expect(skipped.number('a', true, 'bad_number')).toBeNull();
    expect(skipped.errors).toEqual([]);
    expect(readerOf({ a: '5' }, undefined, ['a']).number('a', true, 'bad_number')).toBe(5);
  });
});

describe('date', () => {
  it.each([
    ['2026-03-04', true, { y: 2026, m: 3, d: 4 }, []],
    [' 2026-03-04 ', true, { y: 2026, m: 3, d: 4 }, []],
    ['', true, null, ['missing_value']],
    ['  ', true, null, ['missing_value']],
    ['', false, null, []],
    ['2026-02-31', true, null, ['invalid_date']],
    ['2026-02-31', false, null, ['invalid_date']],
    ['04/03/2026', false, null, ['invalid_date']],
  ] as const)('reads %j (required %s)', (typed, required, value, codes) => {
    const r = readerOf({ a: typed });
    expect(r.date('a', required)).toEqual(value);
    expect(r.errors).toEqual(codes.map((code) => ({ field: 'a', code })));
  });

  it('treats a missing text as empty', () => {
    const r = readerOf({});
    expect(r.date('a', true)).toBeNull();
    expect(r.errors).toEqual([{ field: 'a', code: 'missing_value' }]);
  });

  it('skips a question that is not asked, with no error even if required', () => {
    const skipped = readerOf({ a: 'x' }, { onlyAsked: true }, ['a']);
    expect(skipped.date('a', true)).toBeNull();
    expect(skipped.errors).toEqual([]);
    expect(readerOf({ a: '2026-03-04' }, undefined, ['a']).date('a', true)).toEqual({
      y: 2026,
      m: 3,
      d: 4,
    });
  });
});

describe('a form as source', () => {
  function formOf(controls: readonly { name: string; value: string; disabled?: boolean }[]) {
    const form = document.createElement('form');
    for (const { name, value, disabled = false } of controls) {
      const input = document.createElement('input');
      input.name = name;
      input.value = value;
      input.disabled = disabled;
      form.append(input);
    }
    return form;
  }

  it('reads what is typed as it is, and null for a question it does not have', () => {
    const r = formAnswers<Field, Code>(formOf([{ name: 'a', value: '  hi  ' }]));
    expect(r.text('a')).toBe('  hi  ');
    expect(r.text('b')).toBeNull();
  });

  it('trims what is typed, when told to', () => {
    const r = formAnswers<Field, Code>(formOf([{ name: 'a', value: '  hi  ' }]), { trim: true });
    expect(r.text('a')).toBe('hi');
    expect(r.text('b')).toBeNull();
  });

  it('asks the controls that are enabled', () => {
    const r = formAnswers<Field, Code>(
      formOf([
        { name: 'a', value: '' },
        { name: 'b', value: '', disabled: true },
      ]),
    );
    expect(r.asked('a')).toBe(true);
    expect(r.asked('b')).toBe(false);
  });

  it('never reads a disabled control, since FormData leaves it out', () => {
    const r = formAnswers<Field, Code>(formOf([{ name: 'a', value: 'yes', disabled: true }]));
    expect(r.text('a')).toBeNull();
  });

  it('passes the option to skip questions that are not asked', () => {
    const form = formOf([{ name: 'a', value: 'yes', disabled: true }]);
    expect(formAnswers<Field, Code>(form, { onlyAsked: true }).answer('a')).toBeUndefined();
    const r = formAnswers<Field, Code>(form);
    expect(r.answer('a')).toBeUndefined();
    expect(r.errors).toEqual([{ field: 'a', code: 'missing_choice' }]);
  });
});
