import { describe, expect, it } from 'vitest';
import { recalcTotals } from './useEstimates';

describe('public estimate displayed and consent totals', () => {
  const items = [
    { description: 'Floor refinishing', quantity: 200, unit_price: 5, amount: 1000 },
    { description: 'Repairs', quantity: 2, unit_price: 100, amount: 200 },
  ];
  it('recalculates the total from the scope instead of a saved summary', () => {
    expect(recalcTotals(items)).toEqual({ subtotal: 1200, total: 1200 });
  });
  it('deducts the discount and adds the tax to the same total used by legal consent', () => {
    expect(recalcTotals(items, 100, 77)).toEqual({ subtotal: 1200, total: 1177 });
  });
  it('preserves the existing non-negative total rule', () => {
    expect(recalcTotals(items, 1500, 0)).toEqual({ subtotal: 1200, total: 0 });
  });
});
