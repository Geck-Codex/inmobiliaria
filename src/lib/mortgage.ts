export interface MortgageInput {
  price: number;
  downPaymentPct: number; // 0-100
  years: number;
  annualRatePct: number; // ej. 10.5
}

export interface MortgageResult {
  loanAmount: number;
  downPayment: number;
  monthlyPayment: number;
  totalPaid: number;
  totalInterest: number;
  numPayments: number;
}

/**
 * Calcula la mensualidad de un crédito hipotecario con amortización francesa.
 * M = P * (r(1+r)^n) / ((1+r)^n - 1)
 */
export function calcMortgage({
  price,
  downPaymentPct,
  years,
  annualRatePct,
}: MortgageInput): MortgageResult {
  const downPayment = Math.round((price * downPaymentPct) / 100);
  const loanAmount = Math.max(price - downPayment, 0);
  const n = Math.round(years * 12);
  const r = annualRatePct / 100 / 12;

  let monthlyPayment: number;
  if (loanAmount === 0 || n === 0) {
    monthlyPayment = 0;
  } else if (r === 0) {
    monthlyPayment = loanAmount / n;
  } else {
    const pow = Math.pow(1 + r, n);
    monthlyPayment = (loanAmount * (r * pow)) / (pow - 1);
  }

  const totalPaid = monthlyPayment * n + downPayment;
  const totalInterest = monthlyPayment * n - loanAmount;

  return {
    loanAmount,
    downPayment,
    monthlyPayment: Math.round(monthlyPayment),
    totalPaid: Math.round(totalPaid),
    totalInterest: Math.round(Math.max(totalInterest, 0)),
    numPayments: n,
  };
}
