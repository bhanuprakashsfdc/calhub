import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function BoatLoanCalculator() {
  const [boatPrice, setBoatPrice] = useState<number>(50000);
  const [downPayment, setDownPayment] = useState<number>(10000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(15);

  const result = useMemo(() => {
    const loanAmount = boatPrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      const monthlyPayment = loanAmount / totalPayments;
      return { monthlyPayment, totalPayment: loanAmount, totalInterest: 0, loanAmount };
    }

    const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalPayment = monthlyPayment * totalPayments;
    const totalInterest = totalPayment - loanAmount;

    return { monthlyPayment, totalPayment, totalInterest, loanAmount };
  }, [boatPrice, downPayment, interestRate, loanTerm]);

  return (
    <CalculatorLayout
      title="Boat Loan Calculator"
      description="Calculate monthly payments for boat financing"
      icon="⛵"
      results={[
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Loan Amount', value: `$${result.loanAmount.toLocaleString()}` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Boat Price ($)</label><input type="number" value={boatPrice} onChange={(e) => setBoatPrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="50000" min="0" /></div>
        <div><label className="label">Down Payment ($)</label><input type="number" value={downPayment} onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="10000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" /></div>
        <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="15" min="1" max="30" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Loan Summary</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Boat Price</div><div className="text-xl font-bold">${boatPrice.toLocaleString()}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Down Payment</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${downPayment.toLocaleString()}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Loan Amount</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.loanAmount.toLocaleString()}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Interest</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.totalInterest.toFixed(0)}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}