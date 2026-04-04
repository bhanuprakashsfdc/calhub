import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function InterestRateCalculator() {
  const [principal, setPrincipal] = useState<number>(10000);
  const [finalAmount, setFinalAmount] = useState<number>(12000);
  const [timePeriod, setTimePeriod] = useState<number>(2);

  const result = useMemo(() => {
    if (principal <= 0 || timePeriod <= 0) return null;
    
    // Simple interest rate: (Final - Principal) / (Principal * Time) * 100
    const simpleRate = ((finalAmount - principal) / (principal * timePeriod)) * 100;
    
    // Compound interest rate (annual): (Final/Principal)^(1/Time) - 1
    const compoundRate = (Math.pow(finalAmount / principal, 1 / timePeriod) - 1) * 100;
    
    const totalInterest = finalAmount - principal;
    
    return { simpleRate, compoundRate, totalInterest };
  }, [principal, finalAmount, timePeriod]);

  return (
    <CalculatorLayout
      title="Interest Rate Calculator"
      description="Calculate the interest rate of a loan or investment"
      icon="📊"
      results={result ? [
        { label: 'Simple Interest Rate', value: `${result.simpleRate.toFixed(2)}%`, primary: true },
        { label: 'Compound Interest Rate', value: `${result.compoundRate.toFixed(2)}%` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Principal Amount ($)</label><input type="number" value={principal} onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="10000" min="0" /></div>
        <div><label className="label">Final Amount ($)</label><input type="number" value={finalAmount} onChange={(e) => setFinalAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="12000" min="0" /></div>
        <div><label className="label">Time Period (Years)</label><input type="number" value={timePeriod} onChange={(e) => setTimePeriod(Math.max(0.1, Number(e.target.value)))} className="input-field" placeholder="2" min="0.1" step="0.5" /></div>
      </div>

      {result && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Interest Rate Analysis</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Principal</div><div className="text-xl font-bold">${principal.toLocaleString()}</div></div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Interest</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.totalInterest.toFixed(2)}</div></div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Final Amount</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${finalAmount.toLocaleString()}</div></div>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}