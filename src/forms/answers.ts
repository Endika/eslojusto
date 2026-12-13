import { parseAmount } from '../calculator/number';
import { pick, triState } from '../calculator/review-form';
import { dateOf } from '../documents/read';
import type { CivilDate } from '../engine/date';

export type CoreCode = 'missing_choice' | 'missing_value' | 'invalid_date';

export interface FieldError<Field extends string, Code extends string> {
  readonly field: Field;
  readonly code: Code;
}

// Where the answers come from: the text a question holds (null when it holds none) and whether
// the question is asked at all.
export interface AnswerSource<Field extends string> {
  text(field: Field): string | null;
  asked(field: Field): boolean;
}

export interface AnswerOptions {
  // A question that is not asked reads as unanswered, with no error, instead of being read.
  readonly onlyAsked?: boolean;
}

// The readers of a form section, each failing answer kept with its question. `Code` is the
// section's own set of error codes; the readers add the three of `CoreCode`.
export function readAnswers<Field extends string, Code extends string>(
  source: AnswerSource<Field>,
  { onlyAsked = false }: AnswerOptions = {},
) {
  const errors: FieldError<Field, Code | CoreCode>[] = [];
  const fail = (field: Field, code: Code | CoreCode) => errors.push({ field, code });
  const { text, asked } = source;
  const skipped = (field: Field) => onlyAsked && !asked(field);

  // A radio answer among `options`, or null while unanswered.
  const choice = <T extends string>(field: Field, options: readonly T[]): T | null => {
    if (skipped(field)) return null;
    const v = pick(text(field), options);
    if (v === null) fail(field, 'missing_choice');
    return v;
  };

  // «Sí», «No» and «No lo sé» (null). Undefined while unanswered, which is also an error.
  const answer = (field: Field): boolean | null | undefined => {
    if (skipped(field)) return undefined;
    const v = triState(text(field));
    if (v === undefined) fail(field, 'missing_choice');
    return v;
  };

  // A figure with a decimal comma; null when left empty, an error if it is required. `invalid`
  // words what is typed but is no number. With `commaIsDecimal`, a comma followed by three digits
  // is a decimal one too, as in a price or a power.
  const number = (
    field: Field,
    required: boolean,
    invalid: Code,
    commaIsDecimal = false,
  ): number | null => {
    if (skipped(field)) return null;
    const n = parseAmount(text(field) ?? '', commaIsDecimal);
    if (n === null) {
      if (required) fail(field, 'missing_value');
      return null;
    }
    if (Number.isNaN(n)) {
      fail(field, invalid);
      return null;
    }
    return n;
  };

  const date = (field: Field, required: boolean): CivilDate | null => {
    if (skipped(field)) return null;
    const t = (text(field) ?? '').trim();
    if (t === '') {
      if (required) fail(field, 'missing_value');
      return null;
    }
    const d = dateOf(t);
    if (d === null) fail(field, 'invalid_date');
    return d;
  };

  return { errors, fail, text, asked, choice, answer, number, date };
}
