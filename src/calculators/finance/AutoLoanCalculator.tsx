import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function AutoLoanCalculator() {
  const [carPrice, setCarPrice] = useState<number>(35000);
  const [downPayment, setDownPayment] = useState<number>(7000);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [loanTerm, setLoanTerm] = useState<number>(5);
  const [tradeInValue, setTradeInValue] = useState<number>(0);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const principal = carPrice - downPayment - tradeInValue;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    const totalPayment = monthlyPayment * numPayments;
    const totalInterest = totalPayment - principal;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      loanAmount: principal,
      downPaymentPercent: ((downPayment + tradeInValue) / carPrice) * 100
    });
  }, [carPrice, downPayment, interestRate, loanTerm, tradeInValue]);

  return (
    <CalculatorLayout
      title="Auto Loan Calculator"
      description="Calculate car loan payments and total interest"
      icon="🚗"
      results={result ? [
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Loan Amount', value: `$${result.loanAmount.toFixed(2)}` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'Total Payment', value: `$${result.totalPayment.toFixed(2)}` },
        { label: 'Down Payment', value: `${result.downPaymentPercent.toFixed(1)}%` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Car Price ($)</label>
          <input
            type="number"
            value={carPrice}
            onChange={(e) => setCarPrice(Number(e.target.value))}
            className="input-field"
            placeholder="35000"
          />
        </div>
        <div>
          <label className="label">Down Payment ($)</label>
          <input
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="input-field"
            placeholder="7000"
          />
        </div>
        <div>
          <label className="label">Trade-In Value ($)</label>
          <input
            type="number"
            value={tradeInValue}
            onChange={(e) => setTradeInValue(Number(e.target.value))}
            className="input-field"
            placeholder="0"
          />
        </div>
        <div>
          <label className="label">Interest Rate (%)</label>
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="input-field"
            placeholder="5.5"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Loan Term (Years)</label>
          <select
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="input-field"
          >
            <option value={2}>2 Years</option>
            <option value={3}>3 Years</option>
            <option value={4}>4 Years</option>
            <option value={5}>5 Years</option>
            <option value={6}>6 Years</option>
            <option value={7}>7 Years</option>
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}