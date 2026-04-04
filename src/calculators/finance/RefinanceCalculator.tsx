import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RefinanceCalculator() {
  const [currentLoan, setCurrentLoan] = useState<number>(200000);
  const [currentRate, setCurrentRate] = useState<number>(7.0);
  const [currentTerm, setCurrentTerm] = useState<number>(30);
  const [newRate, setNewRate] = useState<number>(5.5);
  const [newTerm, setNewTerm] = useState<number>(30);
  const [closingCosts, setClosingCosts] = useState<number>(4000);

  const result = useMemo(() => {
    // Current loan monthly payment
    const currentMonthlyRate = currentRate / 100 / 12;
    const currentTotalPayments = currentTerm * 12;
    const currentPayment = currentMonthlyRate > 0 ? 
      currentLoan * (currentMonthlyRate * Math.pow(1 + currentMonthlyRate, currentTotalPayments)) / (Math.pow(1 + currentMonthlyRate, currentTotalPayments) - 1) : 
      currentLoan / currentTotalPayments;
    const currentTotalCost = currentPayment * currentTotalPayments;

    // New loan monthly payment
    const newMonthlyRate = newRate / 100 / 12;
    const newTotalPayments = newTerm * 12;
    const newPayment = newMonthlyRate > 0 ? 
      currentLoan * (newMonthlyRate * Math.pow(1 + newMonthlyRate, newTotalPayments)) / (Math.pow(1 + newMonthlyRate, newTotalPayments) - 1) : 
      currentLoan / newTotalPayments;
    const newTotalCost = newPayment * newTotalPayments + closingCosts;

    const monthlySavings = currentPayment - newPayment;
    const totalSavings = currentTotalCost - newTotalCost;
    const breakEvenMonths = closingCosts > 0 && monthlySavings > 0 ? Math.ceil(closingCosts / monthlySavings) : 0;

    return { currentPayment, newPayment, monthlySavings, totalSavings, breakEvenMonths, currentTotalCost, newTotalCost };
  }, [currentLoan, currentRate, currentTerm, newRate, newTerm, closingCosts]);

  return (
    <CalculatorLayout
      title="Refinance Calculator"
      description="Calculate potential savings from refinancing your mortgage"
      icon="🔄"
      results={[
        { label: 'Monthly Savings', value: `$${result.monthlySavings.toFixed(2)}`, primary: true },
        { label: 'Total Savings', value: `$${result.totalSavings.toFixed(2)}` },
        { label: 'Break-Even', value: result.breakEvenMonths > 0 ? `${result.breakEvenMonths} months` : 'N/A' },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Current Loan</h3>
        <div className="grid grid-cols-3 gap-4">
          <div><label className="label">Loan Balance ($)</label><input type="number" value={currentLoan} onChange={(e) => setCurrentLoan(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="200000" min="0" /></div>
          <div><label className="label">Interest Rate (%)</label><input type="number" value={currentRate} onChange={(e) => setCurrentRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="7.0" min="0" step="0.1" /></div>
          <div><label className="label">Remaining Term (Years)</label><input type="number" value={currentTerm} onChange={(e) => setCurrentTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">New Loan</h3>
        <div className="grid grid-cols-3 gap-4">
          <div><label className="label">New Rate (%)</label><input type="number" value={newRate} onChange={(e) => setNewRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5.5" min="0" step="0.1" /></div>
          <div><label className="label">New Term (Years)</label><input type="number" value={newTerm} onChange={(e) => setNewTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
          <div><label className="label">Closing Costs ($)</label><input type="number" value={closingCosts} onChange={(e) => setClosingCosts(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="4000" min="0" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Comparison</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-500 mb-1">Current Payment</div>
            <div className="text-2xl font-bold">${result.currentPayment.toFixed(0)}</div>
            <div className="text-xs text-gray-400 mt-1">Total: ${result.currentTotalCost.toLocaleString()}</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-500 mb-1">New Payment</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">${result.newPayment.toFixed(0)}</div>
            <div className="text-xs text-gray-400 mt-1">Total: ${result.newTotalCost.toLocaleString()}</div>
          </div>
        </div>
        
        {result.totalSavings > 0 ? (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">You could save ${result.totalSavings.toFixed(0)}!</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Break-even in {result.breakEvenMonths} months</div>
          </div>
        ) : (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">Refinancing may not save money</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">You could lose ${Math.abs(result.totalSavings).toFixed(0)}</div>
          </div>
        )}
      </div>
    </CalculatorLayout>
  );
}