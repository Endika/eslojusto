// Fails the typecheck when the engine gains an input field or an item the catalogue lacks.
export type CoversAll<All, Listed> = Exclude<All, Listed> extends never ? true : never;

export type Rule =
  | { readonly values: readonly string[] }
  | { readonly pattern: RegExp }
  | { readonly intRange: readonly [number, number] }
  | { readonly boolean: true }
  | { readonly nullableBoolean: true }
  | { readonly list: readonly string[] }
  | { readonly frames: RegExp; readonly max: number };

export const oneOf = <const T extends readonly string[]>(values: T) => ({ values });

export const count = { intRange: [0, 6] } as const;

export const ANSWERS = ['yes', 'no', 'unknown'] as const;

export const SECTION_SECONDS = ['<10', '10-30', '30-60', '60-180', '>180'] as const;
export const REVIEW_SECONDS = ['<60', '60-180', '180-600', '>600'] as const;

export const DIFFERENCE_BUCKETS = ['0', '<100', '100-500', '500-2000', '>2000'] as const;

export const ATTEMPT_BUCKETS = ['1', '2', '3+'] as const;

// The first bucket holds what is below the first limit; each next one, up to its limit inclusive.
function bucket<T extends string>(x: number, limits: readonly number[], labels: readonly T[]): T {
  const i = x < (limits[0] ?? 0) ? 0 : limits.findIndex((l, j) => j > 0 && x <= l);
  return labels[i < 0 ? labels.length - 1 : i] as T;
}

export const sectionSecondsBucket = (s: number) => bucket(s, [10, 30, 60, 180], SECTION_SECONDS);
export const reviewSecondsBucket = (s: number) => bucket(s, [60, 180, 600], REVIEW_SECONDS);
export const differenceBucket = (euros: number) =>
  euros <= 0 ? '0' : bucket(euros, [100, 500, 2000], DIFFERENCE_BUCKETS.slice(1));

export const attemptBucket = (n: number) => (n <= 1 ? '1' : n === 2 ? '2' : '3+');
