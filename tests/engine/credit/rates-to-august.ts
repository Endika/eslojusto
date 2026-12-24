import { BE1904 } from '../../../src/engine/credit/data/be1904';
import type { DataSeries } from '../../../src/engine/credit/rates';

const LAST_MONTH = '2026-08';

const toAugust = (series: DataSeries): DataSeries => ({
  ...series,
  coveredUntil: LAST_MONTH,
  values: series.values.filter((v) => v.month <= LAST_MONTH),
});

// Table 19.4 with August 2026 as its last month, so the checks of a month not yet published do not
// move each time the Bank of Spain brings out another.
export const RATES_TO_AUGUST: typeof BE1904 = {
  'BE_19_4.7': toAugust(BE1904['BE_19_4.7']),
  'BE_19_4.8': toAugust(BE1904['BE_19_4.8']),
  'BE_19_4.9': toAugust(BE1904['BE_19_4.9']),
  'BE_19_4.10': toAugust(BE1904['BE_19_4.10']),
  'BE_19_4.11': toAugust(BE1904['BE_19_4.11']),
};
