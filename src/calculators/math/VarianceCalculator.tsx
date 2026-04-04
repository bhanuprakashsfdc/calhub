import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function VarianceCalculator() {
  const [input, setInput] = useState<string>('10, 12, 23, 23, 16, 23, 21, 16');
  const [isSample, setIsSample] = useState<boolean>(true);

  const result = useMemo(() => {
    const numbers = input.split(/[,\s]+/).filter(s => s !== '').map(Number).filter(n => !isNaN(n));
    if (numbers.length < 2) return null;

    const n = numbers.length;
    const mean = numbers.reduce((a, b) => a + b, 0) / n;
    const squaredDiffs = numbers.map(num => Math.pow(num - mean, 2));
    const sumSquaredDiffs = squaredDiffs.reduce((a, b) => a + b, 0);
    
    const sampleVariance = sumSquaredDiffs / (n - 1);
    const populationVariance = sumSquaredDiffs / n;
    const variance = isSample ? sampleVariance : populationVariance;
    const stdDev = Math.sqrt(variance);
    const sampleStdDev = Math.sqrt(sampleVariance);
    const populationStdDev = Math.sqrt(populationVariance);

    // Sorted data
    const sorted = [...numbers].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const range = max - min;

    // Quartiles
    const q1 = sorted[Math.floor(n * 0.25)];
    const median = n % 2 === 0 ? (sorted[n/2 - 1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)];
    const q3 = sorted[Math.floor(n * 0.75)];
    const iqr = q3 - q1;

    return {
      numbers, n, mean, sampleVariance, populationVariance, variance,
      stdDev, sampleStdDev, populationStdDev,
      min, max, range, median, q1, q3, iqr, sorted
    };
  }, [input, isSample]);

  return (
    <CalculatorLayout
      title="Variance Calculator"
      description="Calculate variance, standard deviation, and other statistical measures"
      icon="📊"
      results={result ? [
        { label: isSample ? 'Sample Variance' : 'Population Variance', value: result.variance.toFixed(4), primary: true },
        { label: 'Standard Deviation', value: result.stdDev.toFixed(4) },
        { label: 'Mean', value: result.mean.toFixed(4) },
        { label: 'Count', value: result.n.toString() },
      ] : []}
    >
      <div className="mb-4">
        <label className="label">Data Values (comma or space separated)</label>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="input-field" placeholder="10, 12, 23, 23, 16, 23, 21, 16" />
      </div>

      <div className="mb-4">
        <label className="label">Variance Type</label>
        <select value={isSample ? 'sample' : 'population'} onChange={(e) => setIsSample(e.target.value === 'sample')} className="input-field">
          <option value="sample">Sample Variance (n-1)</option>
          <option value="population">Population Variance (n)</option>
        </select>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Statistical Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Count (n)</div><div className="text-xl font-bold">{result.n}</div></div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Mean</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.mean.toFixed(4)}</div></div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Variance</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.variance.toFixed(4)}</div></div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Std Dev</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.stdDev.toFixed(4)}</div></div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Detailed Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Min</div><div className="text-xl font-bold">{result.min}</div></div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Q1 (25%)</div><div className="text-xl font-bold">{result.q1}</div></div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Median</div><div className="text-xl font-bold">{result.median}</div></div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Q3 (75%)</div><div className="text-xl font-bold">{result.q3}</div></div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Max</div><div className="text-xl font-bold">{result.max}</div></div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Range</div><div className="text-xl font-bold">{result.range}</div></div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">IQR</div><div className="text-xl font-bold">{result.iqr}</div></div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Sample Var</div><div className="text-xl font-bold">{result.sampleVariance.toFixed(4)}</div></div>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Understanding Variance</h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Variance</strong> measures how spread out the data is from the mean. <strong>Sample variance</strong> (dividing by n-1) is used when your data is a sample of a larger population. <strong>Population variance</strong> (dividing by n) is used when you have data for the entire population.
            </p>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}