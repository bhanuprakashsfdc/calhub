import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PercentageChangeCalculator() {
  const [oldValue, setOldValue] = useState<number>(100);
  const [newValue, setNewValue] = useState<number>(125);

  const result = useMemo(() => {
    if (oldValue === 0) return { change: 0, percentChange: 0, increase: true, error: true };
    const change = newValue - oldValue;
    const percentChange = (change / Math.abs(oldValue)) * 100;
    const increase = change >= 0;
    return { change, percentChange, increase, error: false };
  }, [oldValue, newValue]);

  return (
    <CalculatorLayout
      title="Percentage Change Calculator"
      description="Calculate percentage increase or decrease between two values"
      icon="📈"
      results={[
        { label: 'Change', value: `${result.change >= 0 ? '+' : ''}${result.change.toFixed(2)}`, primary: true },
        { label: 'Percentage Change', value: `${result.change >= 0 ? '+' : ''}${result.percentChange.toFixed(2)}%`, primary: true },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Old Value</label><input type="number" value={oldValue} onChange={(e) => setOldValue(Number(e.target.value))} className="input-field" placeholder="100" /></div>
        <div><label className="label">New Value</label><input type="number" value={newValue} onChange={(e) => setNewValue(Number(e.target.value))} className="input-field" placeholder="125" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Analysis</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Old Value</div><div className="text-2xl font-bold">{oldValue}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">New Value</div><div className="text-2xl font-bold">{newValue}</div></div>
        </div>
        <div className="mt-4 text-center">
          <div className={`text-4xl font-bold ${result.increase ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {result.increase ? '↑' : '↓'} {Math.abs(result.percentChange).toFixed(2)}%
          </div>
          <div className="text-sm text-gray-500 mt-1">{result.increase ? 'Increase' : 'Decrease'}</div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">Formula</h3>
        <div className="text-center py-2">
          <div className="text-xl font-mono text-blue-700 dark:text-blue-300">
            % Change = ((New - Old) / |Old|) × 100
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}