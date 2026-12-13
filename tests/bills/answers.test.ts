// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { answers } from '../../src/bills/answers';

function formOf(values: Record<string, string>): HTMLFormElement {
  const form = document.createElement('form');
  for (const [name, value] of Object.entries(values)) {
    const input = document.createElement('input');
    input.name = name;
    input.value = value;
    form.append(input);
  }
  return form;
}

describe('the answers of a bills form', () => {
  it('trims what is typed', () => {
    expect(answers(formOf({ a: '  hola  ' })).text('a')).toBe('hola');
  });

  it('reads a question the form lacks as empty', () => {
    expect(answers(formOf({})).text('a')).toBe('');
  });

  it('keeps a date that does not exist as invalid', () => {
    const a = answers(formOf({ d: '2026-02-31' }));
    expect(a.date('d', false)).toBeNull();
    expect(a.errors).toEqual([{ field: 'd', code: 'invalid_date' }]);
  });
});
