import type { FieldError as CoreFieldError } from '../forms/answers';
import { formAnswers } from '../forms/form-answers';
import type { FieldErrorCode } from './result';

export type FieldError<Field extends string> = CoreFieldError<Field, FieldErrorCode>;

// The answers of a bills form: what is typed is read trimmed, and every question is read whether
// or not the form asks it.
export function answers<Field extends string>(form: HTMLFormElement) {
  const a = formAnswers<Field, FieldErrorCode>(form, { trim: true });
  const figure = (field: Field, required: boolean, commaIsDecimal = false): number | null =>
    a.number(field, required, 'invalid_number', commaIsDecimal);
  const text = (field: Field): string => a.text(field) ?? '';
  return { ...a, text, figure };
}
