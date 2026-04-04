import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ROICalculator() {
  const [invested, setInvested] = useState<number>(10000);
  const [returned, setReturned] = useState<number>(12000);

  const result = useMemo(() => {
    const gain = returned - invested;
    const roi = invested > 0 ? (gain / invested) * 100 : 0;
    return { gain, roi };
  }, [invested, returned]);

  return (
    <CalculatorLayout
      title="ROI Calculator"
      description="Calculate Return on Investment (ROI) percentage"
      icon="📊"
      results={[
        { label: 'Net Gain/Loss', value: `$${result.gain.toFixed(2)}`, primary: true },
        { label: 'ROI', value: `${result.roi.toFixed(2)}%`, primary: true },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Amount Invested ($)</label><input type="number" value={invested} onChange={(e) => setInvested(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="10000" min="0" /></div>
        <div><label className="label">Amount Returned ($)</label><input type="number" value={returned} onChange={(e) => setReturned(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="12000" min="0" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">ROI Analysis</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Initial Investment</div><div className="text-2xl font-bold">${invested.toLocaleString()}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Final Value</div><div className="text-2xl font-bold">${returned.toLocaleString()}</div></div>
        </div>
        <div className="mt-4 text-center">
          <div className={`text-4xl font-bold ${result.roi >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {result.roi >= 0 ? '+' : ''}{result.roi.toFixed(2)}%
          </div>
          <div className="text-sm text-gray-500 mt-1">{result.roi >= 0 ? 'Profit' : 'Loss'}</div>
        </div>
      </div>
    </CalculatorLayout>
  );
}