import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function StatisticsCalculator() {
  const [input, setInput] = useState<string>('12, 15, 18, 22, 25, 30, 35');

  const result = useMemo(() => {
    const numbers = input.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
    if (numbers.length === 0) return null;

    const n = numbers.length;
    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const sorted = [...numbers].sort((a, b) => a - b);
    const median = n % 2 === 0 ? (sorted[n/2 - 1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)];
    const variance = numbers.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);
    const min = sorted[0];
    const max = sorted[n - 1];
    const range = max - min;

    // Mode
    const frequency: Record<number, number> = {};
    numbers.forEach(num => { frequency[num] = (frequency[num] || 0) + 1; });
    const maxFreq = Math.max(...Object.values(frequency));
    const mode = Object.keys(frequency).filter(k => frequency[parseInt(k)] === maxFreq).map(Number);

    return { n, sum, mean, median, mode, variance, stdDev, min, max, range, sorted };
  }, [input]);

  return (
    <CalculatorLayout
      title="Statistics Calculator"
      description="Calculate mean, median, mode, standard deviation, and more"
      icon="📊"
      results={result ? [
        { label: 'Mean', value: result.mean.toFixed(2), primary: true },
        { label: 'Median', value: result.median.toFixed(2) },
        { label: 'Std Dev', value: result.stdDev.toFixed(2) },
        { label: 'Range', value: result.range.toFixed(2) },
      ] : [{ label: 'Error', value: 'Please enter numbers separated by commas', primary: true }]}
    >
      <div className="mb-4">
        <label className="label">Numbers (comma-separated)</label>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="input-field" placeholder="12, 15, 18, 22, 25, 30, 35" />
      </div>

      {result && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Statistical Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Count (n)</div><div className="text-xl font-bold">{result.n}</div></div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Sum</div><div className="text-xl font-bold">{result.sum.toFixed(2)}</div></div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Mean</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.mean.toFixed(2)}</div></div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Median</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.median.toFixed(2)}</div></div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Mode</div><div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.mode.join(', ')}</div></div>
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Variance</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.variance.toFixed(2)}</div></div>
            <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Std Dev</div><div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">{result.stdDev.toFixed(2)}</div></div>
            <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Range</div><div className="text-xl font-bold text-pink-600 dark:text-pink-400">{result.range.toFixed(2)}</div></div>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}