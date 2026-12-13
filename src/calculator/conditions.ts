import type { CivilDate } from '../engine/date';
import { reviewFinalPay } from '../engine/review';
import { required } from '../sheets/dom';
import { ITEM_IDS, asksAboutBenefit, figureField, provisionalInput } from './form';
import { minimumHolidays } from '../engine/settlement';
import type { HolidayUnit } from '../engine/types';
import { parseAmount } from '../sheets/number';
import type { Step } from './steps';

const DISMISSALS: readonly string[] = [
  'objective_dismissal',
  'collective_dismissal',
  'unfair_dismissal',
  'disciplinary_dismissal',
];

// An unfair or disciplinary dismissal has no notice to check.
const NOTICE_CAUSES: readonly string[] = [
  'objective_dismissal',
  'collective_dismissal',
  'fixed_term_end',
  'resignation',
];

// Conditional sheets: the fixed-term type only for a fixed-term contract, the situations that may
// make a dismissal null after one (or a cause not known), the ERTE only after a dismissal, extra
// pay only when it is not already spread over the monthly payslip, the notice only for a cause
// that has one, and the benefit questions only when the cause can give a right to the benefit.
export function applies(form: HTMLFormElement, step: Step): boolean {
  const data = new FormData(form);
  const cause = String(data.get('cause') ?? '');
  if (step === 'temporal') return cause === 'fixed_term_end';
  if (step === 'situacion') return DISMISSALS.includes(cause) || cause === 'unknown';
  if (step === 'erte') return DISMISSALS.includes(cause);
  if (step === 'pagas') return data.get('extraPayProrated') === 'no';
  if (step === 'preaviso') return NOTICE_CAUSES.includes(cause);
  if (step === 'hijos' || step === 'otros')
    return asksAboutBenefit(data.get('cause') as string | null);
  return true;
}

function setActive(container: HTMLElement, active: boolean) {
  container.hidden = !active;
  for (const control of container.querySelectorAll<HTMLInputElement>('input'))
    control.disabled = !active;
}

export function applyConditions(form: HTMLFormElement) {
  const data = new FormData(form);
  const cause = String(data.get('cause') ?? '');
  for (const el of form.querySelectorAll<HTMLElement>('[data-if-cause]'))
    setActive(el, (el.dataset['ifCause'] ?? '').split(' ').includes(cause));
  // Read again: these answers exist only while their groups are active.
  const after = new FormData(form);
  const erte = String(after.get('erte') ?? '');
  for (const el of form.querySelectorAll<HTMLElement>('[data-if-erte]'))
    setActive(el, (el.dataset['ifErte'] ?? '').split(' ').includes(erte));
  const situations = String(after.get('situations') ?? '');
  for (const el of form.querySelectorAll<HTMLElement>('[data-if-situations]'))
    setActive(el, el.dataset['ifSituations'] === situations);
  const otherContractsChoice = String(data.get('otherContracts') ?? '');
  for (const el of form.querySelectorAll<HTMLElement>('[data-if-other-contracts]'))
    setActive(el, el.dataset['ifOtherContracts'] === otherContractsChoice);
  const prorating = String(data.get('extraPayProrated') ?? '');
  for (const el of form.querySelectorAll<HTMLElement>('[data-if-prorated]'))
    setActive(el, el.dataset['ifProrated'] === prorating);
  // The salary hint depends on the prorating answer, which the sheet before it asks.
  for (const el of form.querySelectorAll<HTMLElement>('[data-hint-yes]')) {
    const hint = el.querySelector('.hint');
    const text = el.dataset[prorating === 'yes' ? 'hintYes' : 'hintNo'];
    if (hint && text) hint.textContent = text;
  }
  const holidayUnit = String(data.get('holidayUnit') ?? '');
  for (const el of form.querySelectorAll<HTMLElement>('[data-if-holiday-unit]'))
    setActive(el, el.dataset['ifHolidayUnit'] === holidayUnit);
  // Read again: the week's answer exists only while its group is active.
  const workWeek = String(new FormData(form).get('workDaysPerWeek') ?? '');
  for (const el of form.querySelectorAll<HTMLElement>('[data-if-work-week]'))
    setActive(el, el.dataset['ifWorkWeek'] === workWeek);
  const unit = holidayUnit === 'calendar' ? 'hintCalendar' : 'hintWorking';
  for (const el of form.querySelectorAll<HTMLElement>('[data-hint-working]')) {
    const hint = el.querySelector('.hint');
    const text = el.dataset[unit];
    if (hint && text) hint.textContent = text;
  }
  for (const checkbox of form.querySelectorAll<HTMLInputElement>('[data-unknown-for]')) {
    const input = form.querySelector<HTMLInputElement>(
      `[name="${checkbox.dataset['unknownFor']}"]`,
    );
    if (input) {
      input.disabled = checkbox.checked;
      if (checkbox.checked) input.value = '';
    }
  }
}

// Asks for the employer's figure only for the items this case produces.
export function prepareFigures(form: HTMLFormElement, today: CivilDate) {
  const r = reviewFinalPay(provisionalInput(form), {}, today);
  const ids = new Set(r.ok ? r.review.items.map((p) => p.item.id) : []);
  for (const id of ITEM_IDS) {
    const box = required(form.querySelector<HTMLElement>(`[data-figure="${id}"]`), id);
    const input = required(form.querySelector<HTMLInputElement>(`[name="${figureField(id)}"]`), id);
    box.hidden = !ids.has(id);
    input.disabled = !ids.has(id);
  }
}

// The yearly days follow the unit and the week while they still hold the default last put there,
// so a figure the person typed is never rewritten.
export function followHolidayDefault(form: HTMLFormElement) {
  const annual = form.querySelector<HTMLInputElement>('[name="annualHolidayDays"]');
  if (!annual) return;
  const data = new FormData(form);
  const unit: HolidayUnit = data.get('holidayUnit') === 'calendar' ? 'calendar' : 'working';
  const week = data.get('workDaysPerWeek');
  const days =
    week === 'other' ? parseAmount(String(data.get('workDaysPerWeekOther') ?? '')) : Number(week);
  const valid = typeof days === 'number' && Number.isInteger(days) && days >= 1 && days <= 7;
  if (unit === 'working' && week !== null && !valid) return;
  const wanted = String(minimumHolidays(unit, unit === 'working' && valid ? days : undefined));
  const last = annual.dataset['autoDefault'] ?? annual.defaultValue;
  if (annual.value.trim() === last) annual.value = wanted;
  if (annual.value === wanted) annual.dataset['autoDefault'] = wanted;
}
