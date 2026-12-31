import type { PowerEnergyPrices, Table } from '../tables';
import { BILLS_NORMS } from './norms';

// Charges of the electricity system for consumer segment 1 (2.0TD): €/kW and year for power,
// €/kWh for energy.
export const CHARGES: Table<PowerEnergyPrices> = [
  {
    from: '2026-01-01',
    until: '2026-12-31',
    value: {
      power: { p1: 4.379461, p2: 0.281653 },
      energy: { p1: 0.064292, p2: 0.012858, p3: 0.003215 },
    },
    norm: 'order_ted1524_2025',
    url: BILLS_NORMS.order_ted1524_2025.url,
  },
  {
    from: '2027-01-01',
    until: '2027-12-31',
    value: {
      power: { p1: 4.194775, p2: 0.269775 },
      energy: { p1: 0.061581, p2: 0.012316, p3: 0.003079 },
    },
    norm: 'order_ted1395_2026',
    url: BILLS_NORMS.order_ted1395_2026.url,
  },
];
