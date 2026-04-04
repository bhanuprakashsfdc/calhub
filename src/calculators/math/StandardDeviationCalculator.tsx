import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function StandardDeviationCalculator() {
  const [input, setInput] = useState<string>('10, 12, 23, 23, 16, 23, 21, 16');

  const result = useMemo(() => {
    const numbers = input.split(/[,\s]+/).map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
    
    if (numbers.length === 0) return null;
    
    const n = numbers.length;
    const mean = numbers.reduce((a, b) => a + b, 0) / n;
    const squaredDiffs = numbers.map(num => Math.pow(num - mean, 2));
    const sumSquaredDiffs = squaredDiffs.reduce((a, b) => a + b, 0);
    
    // Population standard deviation
    const populationVariance = sumSquaredDiffs / n;
    const populationStdDev = Math.sqrt(populationVariance);
    
    // Sample standard deviation
    const sampleVariance = n > 1 ? sumSquaredDiffs / (n - 1) : 0;
    const sampleStdDev = Math.sqrt(sampleVariance);
    
    // Sort numbers for median
    const sorted = [...numbers].sort((a, b) => a - b);
    const median = n % 2 === 0 ? (sorted[n/2 - 1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)];
    
    // Mode
    const frequency: Record<string, number> = {};
    numbers.forEach(num => { frequency[num] = (frequency[num] || 0) + 1; });
    const maxFreq = Math.max(...Object.values(frequency));
    const modes = Object.keys(frequency).filter(key => frequency[key] === maxFreq).map(Number);
    
    // Range
    const range = Math.max(...numbers) - Math.min(...numbers);
    
    return {
      count: n,
      sum: numbers.reduce((a, b) => a + b, 0),
      mean,
      median,
      modes,
      range,
      min: Math.min(...numbers),
      max: Math.max(...numbers),
      populationVariance,
      populationStdDev,
      sampleVariance,
      sampleStdDev
    };
  }, [input]);

  return (
    <CalculatorLayout
      title="Standard Deviation Calculator"
      description="Calculate standard deviation, variance, mean, median, and more"
      icon="📊"
      results={result ? [
        { label: 'Count', value: result.count.toString(), primary: true },
        { label: 'Mean', value: result.mean.toFixed(4) },
        { label: 'Sample Std Dev', value: result.sampleStdDev.toFixed(4) },
        { label: 'Population Std Dev', value: result.populationStdDev.toFixed(4) },
      ] : []}
    >
      <div>
        <label className="label">Enter Numbers (comma or space separated)</label>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="input-field" placeholder="10, 12, 23, 23, 16, 23, 21, 16" />
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Descriptive Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Count</div><div className="text-xl font-bold">{result.count}</div></div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Sum</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.sum.toFixed(2)}</div></div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Mean</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.mean.toFixed(4)}</div></div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Median</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.median.toFixed(4)}</div></div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Mode</div><div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.modes.join(', ')}</div></div>
              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Range</div><div className="text-xl font-bold text-red-600 dark:text-red-400">{result.range.toFixed(2)}</div></div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Min</div><div className="text-xl font-bold text-yellow-600 dark:text-yellow-400">{result.min}</div></div>
              <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Max</div><div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">{result.max}</div></div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Variance & Standard Deviation</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Population</h4>
                <div className="flex justify-between"><span className="text-gray-500">Variance (σ²)</span><span className="font-bold">{result.populationVariance.toFixed(4)}</span></div>
                <div className="flex justify-between mt-1"><span className="text-gray-500">Std Dev (σ)</span><span className="font-bold text-blue-600">{result.populationStdDev.toFixed(4)}</span></div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-700 dark:text-blue-300 mb-2">Sample</h4>
                <div className="flex justify-between"><span className="text-gray-500">Variance (s²)</span><span className="font-bold">{result.sampleVariance.toFixed(4)}</span></div>
                <div className="flex justify-between mt-1"><span className="text-gray-500">Std Dev (s)</span><span className="font-bold text-blue-600">{result.sampleStdDev.toFixed(4)}</span></div>
              </div>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Understanding Standard Deviation</h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Standard deviation measures how spread out numbers are from the mean. A low standard deviation means values are close to the average, while a high standard deviation means values are more spread out. Use <strong>population</strong> standard deviation when you have data for the entire population, and <strong>sample</strong> standard deviation when you have a sample from a larger population.
            </p>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}