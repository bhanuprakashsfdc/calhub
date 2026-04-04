import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PersonalLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(25000);
  const [interestRate, setInterestRate] = useState<number>(12.0);
  const [loanTerm, setLoanTerm] = useState<number>(3);
  const [originationFee, setOriginationFee] = useState<number>(2);

  const result = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;
    const feeAmount = principal * (originationFee / 100);
    const amountReceived = principal - feeAmount;

    if (monthlyRate === 0) {
      const monthlyPayment = principal / totalPayments;
      return { monthlyPayment, totalPayment: principal, totalInterest: 0, apr: interestRate, feeAmount, amountReceived };
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalPayment = monthlyPayment * totalPayments;
    const totalInterest = totalPayment - principal;
    
    // Calculate APR including origination fee
    const apr = ((totalPayment + feeAmount - principal) / principal / loanTerm) * 100;

    return { monthlyPayment, totalPayment, totalInterest, apr, feeAmount, amountReceived };
  }, [loanAmount, interestRate, loanTerm, originationFee]);

  return (
    <CalculatorLayout
      title="Personal Loan Calculator"
      description="Calculate monthly payments for personal loans with fees"
      icon="💵"
      results={[
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'APR (with fees)', value: `${result.apr.toFixed(2)}%` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Loan Amount ($)</label><input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="25000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="12.0" min="0" step="0.1" /></div>
        <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="3" min="1" max="10" /></div>
        <div><label className="label">Origination Fee (%)</label><input type="number" value={originationFee} onChange={(e) => setOriginationFee(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="2" min="0" step="0.5" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Loan Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Loan Amount</div><div className="text-xl font-bold">${loanAmount.toLocaleString()}</div></div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Origination Fee</div><div className="text-xl font-bold text-red-600 dark:text-red-400">${result.feeAmount.toFixed(2)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Amount Received</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.amountReceived.toFixed(2)}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Total Interest</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.totalInterest.toFixed(2)}</div></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">Important Information</h3>
        <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
          <p><strong>APR:</strong> The Annual Percentage Rate including the origination fee is <strong>{result.apr.toFixed(2)}%</strong>.</p>
          <p><strong>Total Cost:</strong> You will pay a total of <strong>${result.totalPayment.toFixed(2)}</strong> over {loanTerm} years.</p>
          <p><strong>Net Amount:</strong> After the origination fee, you'll receive <strong>${result.amountReceived.toFixed(2)}</strong>.</p>
        </div>
      </div>
    </CalculatorLayout>
  );
}