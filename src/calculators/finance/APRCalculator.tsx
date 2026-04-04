import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function APRCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(200000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [closingCosts, setClosingCosts] = useState<number>(5000);

  const result = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;
    const financedClosingCosts = principal + closingCosts;

    if (monthlyRate === 0) {
      return { monthlyPayment: principal / totalPayments, apr: 0, totalInterest: 0 };
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalInterest = (monthlyPayment * totalPayments) - principal;

    // Calculate APR using the financed closing costs
    const adjustedMonthlyRate = financedClosingCosts * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const apr = ((adjustedMonthlyRate * totalPayments - financedClosingCosts) / financedClosingCosts / loanTerm) * 100;

    return { monthlyPayment, apr: Math.max(0, apr), totalInterest };
  }, [loanAmount, interestRate, loanTerm, closingCosts]);

  return (
    <CalculatorLayout
      title="APR Calculator"
      description="Calculate Annual Percentage Rate including closing costs"
      icon="🏦"
      results={[
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'APR', value: `${result.apr.toFixed(2)}%`, primary: true },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Loan Amount ($)</label><input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="200000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" /></div>
        <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
        <div><label className="label">Closing Costs ($)</label><input type="number" value={closingCosts} onChange={(e) => setClosingCosts(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5000" min="0" /></div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">APR vs Interest Rate</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-100/50 dark:bg-blue-900/30 rounded-lg">
            <div className="text-sm text-blue-600 dark:text-blue-400">Interest Rate</div>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{interestRate}%</div>
          </div>
          <div className="text-center p-4 bg-green-100/50 dark:bg-green-900/30 rounded-lg">
            <div className="text-sm text-green-600 dark:text-green-400">APR</div>
            <div className="text-2xl font-bold text-green-700 dark:text-green-300">{result.apr.toFixed(2)}%</div>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}