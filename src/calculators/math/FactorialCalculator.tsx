import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function FactorialCalculator() {
  const [number, setNumber] = useState<number>(5);

  const result = useMemo(() => {
    if (number < 0) return { factorial: null, error: 'Factorial is not defined for negative numbers' };
    if (number > 170) return { factorial: Infinity, error: 'Number too large for JavaScript' };
    
    let factorial = 1;
    for (let i = 2; i <= number; i++) {
      factorial *= i;
    }
    
    const digits = factorial.toString().length;
    return { factorial, digits, error: null };
  }, [number]);

  return (
    <CalculatorLayout
      title="Factorial Calculator"
      description="Calculate factorial of any non-negative integer"
      icon="❗"
      results={result.factorial !== null ? [
        { label: `${number}!`, value: result.factorial.toLocaleString(), primary: true },
        { label: 'Digits', value: (result.digits || 1).toString() },
      ] : [{ label: 'Error', value: result.error || '', primary: true }]}
    >
      <div className="mb-4">
        <label className="label">Number (n)</label>
        <input type="number" value={number} onChange={(e) => setNumber(Math.floor(Number(e.target.value)))} className="input-field w-32" placeholder="5" min="0" max="170" />
      </div>

      {result.factorial !== null && result.factorial !== Infinity && number <= 20 && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Calculation Steps</h3>
          <div className="text-center">
            <div className="text-lg text-gray-600 dark:text-gray-400">
              {number}! = {Array.from({ length: number }, (_, i) => number - i).join(' × ')}
            </div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              = {result.factorial.toLocaleString()}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">About Factorials</h3>
        <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
          <p>The factorial of n (denoted as n!) is the product of all positive integers from 1 to n.</p>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Formula:</span>
            <span className="font-mono">n! = n × (n-1) × ... × 2 × 1</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Special case:</span>
            <span className="font-mono">0! = 1</span>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}