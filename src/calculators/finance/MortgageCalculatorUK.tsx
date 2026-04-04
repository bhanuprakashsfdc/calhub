import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
}

export default function MortgageCalculatorUKCalculator() {
  const [loanAmount, setLoanAmount] = useState(200000);
  const [interestRate, setInterestRate] = useState(5);
  const [loanTerm, setLoanTerm] = useState(25);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (loanAmount > 0 && interestRate > 0 && loanTerm > 0) {
      const monthlyRate = interestRate / 100 / 12;
      const numberOfPayments = loanTerm * 12;
      
      const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                             (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
      const totalPayment = monthlyPayment * numberOfPayments;
      const totalInterest = totalPayment - loanAmount;
      
      setResult({
        monthlyPayment,
        totalPayment,
        totalInterest
      });
    }
  }, [loanAmount, interestRate, loanTerm]);

  return (
    <CalculatorLayout
      title="Mortgage Calculator (UK)"
      description="Calculate your UK mortgage payments with this calculator. Includes interest and total cost breakdown."
      icon="🏠"
      results={result ? [
        { label: 'Monthly Payment', value: `£${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Total Payment', value: `£${result.totalPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
        { label: 'Total Interest', value: `£${result.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Loan Amount (£)</label>
          <input
            type="number"
            className="input-field"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            min="0"
          />
        </div>
        <div>
          <label className="label">Interest Rate (% per year)</label>
          <input
            type="number"
            className="input-field"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            min="0"
            max="30"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Loan Term (years)</label>
          <input
            type="number"
            className="input-field"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            min="1"
            max="40"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}