import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function AverageCalculator() {
  const [input, setInput] = useState<string>('');
  const [numbers, setNumbers] = useState<number[]>([]);
  const [error, setError] = useState<string>('');

  const parseInput = () => {
    const values = input
      .split(/[,\s\n]+/)
      .filter((v) => v.trim() !== '')
      .map((v) => parseFloat(v));

    if (values.some((v) => isNaN(v))) {
      setError('Please enter valid numbers separated by commas or spaces');
      return;
    }

    if (values.length === 0) {
      setError('Please enter at least one number');
      return;
    }

    setError('');
    setNumbers(values);
  };

  const stats = useMemo(() => {
    if (numbers.length === 0) return null;

    const sorted = [...numbers].sort((a, b) => a - b);
    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / numbers.length;

    // Median
    let median: number;
    const mid = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 0) {
      median = (sorted[mid - 1] + sorted[mid]) / 2;
    } else {
      median = sorted[mid];
    }

    // Mode
    const frequency: Record<number, number> = {};
    numbers.forEach((n) => {
      frequency[n] = (frequency[n] || 0) + 1;
    });
    const maxFreq = Math.max(...Object.values(frequency));
    const modes = Object.keys(frequency)
      .filter((k) => frequency[parseFloat(k)] === maxFreq)
      .map((k) => parseFloat(k));

    // Range
    const range = sorted[sorted.length - 1] - sorted[0];

    // Geometric mean
    const product = numbers.reduce((a, b) => a * b, 1);
    const geometricMean = Math.pow(product, 1 / numbers.length);

    // Harmonic mean
    const reciprocalSum = numbers.reduce((a, b) => a + 1 / b, 0);
    const harmonicMean = numbers.length / reciprocalSum;

    // Standard deviation (population)
    const variance = numbers.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / numbers.length;
    const stdDev = Math.sqrt(variance);

    return {
      count: numbers.length,
      sum,
      mean,
      median,
      modes: modes.length === numbers.length ? [] : modes, // No mode if all values appear once
      range,
      min: sorted[0],
      max: sorted[sorted.length - 1],
      geometricMean,
      harmonicMean,
      stdDev,
      variance,
    };
  }, [numbers]);

  return (
    <CalculatorLayout
      title="Average Calculator"
      description="Calculate mean, median, mode, range, and other statistics"
      icon="📈"
      results={stats ? [
        { label: 'Mean (Average)', value: stats.mean.toFixed(4), primary: true },
        { label: 'Median', value: stats.median.toFixed(4) },
        { label: 'Mode', value: stats.modes.length > 0 ? stats.modes.join(', ') : 'No mode' },
        { label: 'Range', value: stats.range.toFixed(4) },
        { label: 'Count', value: stats.count.toString() },
        { label: 'Sum', value: stats.sum.toFixed(4) },
        { label: 'Min', value: stats.min.toFixed(4) },
        { label: 'Max', value: stats.max.toFixed(4) },
        { label: 'Standard Deviation', value: stats.stdDev.toFixed(4) },
        { label: 'Variance', value: stats.variance.toFixed(4) },
        { label: 'Geometric Mean', value: stats.geometricMean.toFixed(4) },
        { label: 'Harmonic Mean', value: stats.harmonicMean.toFixed(4) },
      ] : []}
    >
      <div className="mb-4">
        <label className="label">Enter Numbers</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter numbers separated by commas or spaces&#10;Example: 10, 20, 30, 40, 50&#10;or: 10 20 30 40 50"
          className="input-field h-32 font-mono"
        />
        <p className="text-xs text-gray-500 mt-1">
          Separate numbers with commas, spaces, or new lines
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={parseInput}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Calculate Statistics
        </button>
        <button
          onClick={() => {
            setInput('');
            setNumbers([]);
            setError('');
          }}
          className="px-6 py-3 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
        >
          Clear
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {numbers.length > 0 && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Input Data
          </h3>
          <div className="flex flex-wrap gap-2">
            {numbers.map((num, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-sm font-mono"
              >
                {num}
              </span>
            ))}
          </div>
        </div>
      )}

      {stats && (
        <>
          {/* Central Tendency */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Measures of Central Tendency
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Mean (Average)</div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {stats.mean.toFixed(4)}
                </div>
                <p className="text-xs text-gray-500 mt-1">Sum of all values ÷ count</p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Median</div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {stats.median.toFixed(4)}
                </div>
                <p className="text-xs text-gray-500 mt-1">Middle value when sorted</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Mode</div>
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {stats.modes.length > 0 ? stats.modes.join(', ') : 'None'}
                </div>
                <p className="text-xs text-gray-500 mt-1">Most frequent value(s)</p>
              </div>
            </div>
          </div>

          {/* Dispersion */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Measures of Dispersion
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Range</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {stats.range.toFixed(4)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Variance</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {stats.variance.toFixed(4)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Std Deviation</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {stats.stdDev.toFixed(4)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Count</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {stats.count}
                </div>
              </div>
            </div>
          </div>

          {/* Other Means */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Other Means
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Geometric Mean</div>
                <div className="text-xl font-bold text-amber-600 dark:text-amber-400">
                  {stats.geometricMean.toFixed(4)}
                </div>
                <p className="text-xs text-gray-500 mt-1">nth root of product</p>
              </div>
              <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Harmonic Mean</div>
                <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
                  {stats.harmonicMean.toFixed(4)}
                </div>
                <p className="text-xs text-gray-500 mt-1">n ÷ sum of reciprocals</p>
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}