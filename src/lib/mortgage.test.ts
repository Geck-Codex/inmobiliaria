import { describe, expect, it } from 'vitest';
import { calcMortgage } from './mortgage';

describe('calcMortgage', () => {
  it('calcula la mensualidad con amortización francesa', () => {
    // 1,000,000 a 12% anual (1% mensual) a 10 años (120 pagos)
    const r = calcMortgage({
      price: 1_000_000,
      downPaymentPct: 0,
      years: 10,
      annualRatePct: 12,
    });
    expect(r.loanAmount).toBe(1_000_000);
    // valor conocido ≈ 14,347.09
    expect(r.monthlyPayment).toBe(14_347);
  });

  it('descuenta el enganche del monto a financiar', () => {
    const r = calcMortgage({
      price: 2_000_000,
      downPaymentPct: 20,
      years: 20,
      annualRatePct: 10,
    });
    expect(r.downPayment).toBe(400_000);
    expect(r.loanAmount).toBe(1_600_000);
  });

  it('reparte en partes iguales cuando la tasa es 0', () => {
    const r = calcMortgage({
      price: 1_200_000,
      downPaymentPct: 0,
      years: 10,
      annualRatePct: 0,
    });
    expect(r.monthlyPayment).toBe(10_000); // 1.2M / 120
    expect(r.totalInterest).toBe(0);
  });

  it('no genera pago si el enganche cubre todo', () => {
    const r = calcMortgage({
      price: 500_000,
      downPaymentPct: 100,
      years: 15,
      annualRatePct: 9,
    });
    expect(r.loanAmount).toBe(0);
    expect(r.monthlyPayment).toBe(0);
  });
});
