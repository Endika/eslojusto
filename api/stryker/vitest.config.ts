import { defineConfig } from 'vitest/config';
import base from '../vitest.config';

// Stryker-only: instrumented code is much slower, and synthesizing the stack mutates nothing.
export default defineConfig({
  ...base,
  test: {
    ...base.test,
    exclude: [...(base.test?.exclude ?? []), 'test/infra.test.ts'],
    testTimeout: 300_000,
  },
});
