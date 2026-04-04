import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function DownPaymentCalculator() {
  const [homePrice, setHomePrice] = useState<number>(300000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);

  const result = useMemo(() => {
    const downPayment = homePrice * (downPaymentPercent / 100);
    const loanAmount = homePrice - downPayment;
    
    // Calculate monthly PMI if down payment < 20%
    const pmiRate = downPaymentPercent < 20 ? 0.5 : 0;
    const monthlyPMI = pmiRate > 0 ? (homePrice * pmiRate) / 12 : 0;
    
    return { downPayment, loanAmount, monthlyPMI, pmiRequired: downPaymentPercent < 20 };
  }, [homePrice, downPaymentPercent]);

  return (
    <CalculatorLayout
      title="Down Payment Calculator"
      description="Calculate down payment and loan amount for home purchase"
      icon="🏠"
      results={[
        { label: 'Down Payment', value: `$${result.downPayment.toLocaleString()}`, primary: true },
        { label: 'Loan Amount', value: `$${result.loanAmount.toLocaleString()}` },
        { label: 'Monthly PMI', value: result.pmiRequired ? `$${result.monthlyPMI.toFixed(2)}` : 'Not Required' },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Home Price ($)</label><input type="number" value={homePrice} onChange={(e) => setHomePrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="300000" min="0" /></div>
        <div><label className="label">Down Payment (%)</label><input type="number" value={downPaymentPercent} onChange={(e) => setDownPaymentPercent(Math.max(0, Math.min(100, Number(e.target.value))))} className="input-field" placeholder="20" min="0" max="100" /></div>
      </div>

      <div className="mt-4">
        <label className="label">Quick Select:</label>
        <div className="flex gap-2 flex-wrap">
          {[3, 3.5, 5, 10, 15, 20, 25].map((pct) => (
            <button key={pct} onClick={() => setDownPaymentPercent(pct)} className={`px-3 py-1 rounded-lg transition-colors ${downPaymentPercent === pct ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              {pct}%
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Breakdown</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Home Price</div><div className="text-2xl font-bold">${homePrice.toLocaleString()}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Down Payment ({downPaymentPercent}%)</div><div className="text-2xl font-bold text-blue-600 dark:text-blue-400">${result.downPayment.toLocaleString()}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Loan Amount</div><div className="text-2xl font-bold text-green-600 dark:text-green-400">${result.loanAmount.toLocaleString()}</div></div>
          <div className={`rounded-lg p-4 text-center ${result.pmiRequired ? 'bg-red-50 dark:bg-red-900/20' : 'bg-green-50 dark:bg-green-900/20'}`}>
            <div className="text-sm text-gray-500 mb-1">PMI Required</div>
            <div className={`text-2xl font-bold ${result.pmiRequired ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>{result.pmiRequired ? 'Yes' : 'No'}</div>
          </div>
        </div>
      </div>

      {result.pmiRequired && (
        <div className="mt-6 card bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
          <h3 className="text-sm font-semibold text-yellow-900 dark:text-yellow-100 mb-2">⚠️ PMI Information</h3>
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            Since your down payment is less than 20%, you'll need to pay Private Mortgage Insurance (PMI) of approximately <strong>${result.monthlyPMI.toFixed(2)}/month</strong> until you reach 20% equity.
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}