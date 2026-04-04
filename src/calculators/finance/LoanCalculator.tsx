import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(25000);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [loanTerm, setLoanTerm] = useState<number>(5);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    const totalPayment = monthlyPayment * numPayments;
    const totalInterest = totalPayment - principal;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      loanAmount: principal
    });
  }, [loanAmount, interestRate, loanTerm]);

  return (
    <CalculatorLayout
      title="Loan Calculator"
      description="Calculate total loan cost and payment schedule"
      icon="💳"
      results={result ? [
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Loan Amount', value: `$${result.loanAmount.toFixed(2)}` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'Total Payment', value: `$${result.totalPayment.toFixed(2)}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Loan Amount ($)</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="input-field"
            placeholder="25000"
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
            <option value={1}>1 Year</option>
            <option value={2}>2 Years</option>
            <option value={3}>3 Years</option>
            <option value={4}>4 Years</option>
            <option value={5}>5 Years</option>
            <option value={7}>7 Years</option>
            <option value={10}>10 Years</option>
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}