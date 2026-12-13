import { readAnswers, type AnswerOptions } from './answers';

export interface FormAnswerOptions extends AnswerOptions {
  // Reads what is typed without the spaces around it.
  readonly trim?: boolean;
}

// The answers of a form as the engine takes them. FormData leaves out disabled controls, so a
// question that does not apply never reaches the engine.
export function formAnswers<Field extends string, Code extends string>(
  form: HTMLFormElement,
  { trim = false, ...options }: FormAnswerOptions = {},
) {
  const data = new FormData(form);
  return readAnswers<Field, Code>(
    {
      text: (field) => {
        const v = data.get(field);
        if (typeof v !== 'string') return null;
        return trim ? v.trim() : v;
      },
      asked: (field) => form.querySelector(`[name="${field}"]:not(:disabled)`) !== null,
    },
    options,
  );
}
