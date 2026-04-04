import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MeanMedianModeRangeCalculator() {
  const [numbers, setNumbers] = useState('10, 20, 30, 40, 50, 50');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [numbers]);

  const calculate = () => {
    const nums = numbers.split(',').map((n) => parseFloat(n.trim())).filter((n) => !isNaN(n));
    if (nums.length === 0) {
      setResult({ error: 'Please enter valid numbers' });
      return;
    }

    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / nums.length;
    const sorted = [...nums].sort((a, b) => a - b);
    const median = nums.length % 2 === 0
      ? (sorted[nums.length / 2 - 1] + sorted[nums.length / 2]) / 2
      : sorted[Math.floor(nums.length / 2)];
    const range = Math.max(...nums) - Math.min(...nums);

    // Calculate mode
    const frequency: Record<number, number> = {};
    nums.forEach((n) => { frequency[n] = (frequency[n] || 0) + 1; });
    const maxFreq = Math.max(...Object.values(frequency));
    const modes = Object.keys(frequency).filter(k => frequency[parseInt(k)] === maxFreq).map(Number);

    setResult({
      mean,
      median,
      mode: modes.length === nums.length ? 'No mode' : modes.join(', '),
      range,
      min: Math.min(...nums),
      max: Math.max(...nums),
      count: nums.length,
      sum,
    });
  };

  return (
    <CalculatorLayout
      title="Mean, Median, Mode, Range Calculator"
      description="Calculate mean, median, mode, and range of a data set"
      icon="📊"
      results={result && !result.error ? [
        { label: 'Mean', value: result.mean.toFixed(2), primary: true },
        { label: 'Median', value: result.median.toFixed(2) },
        { label: 'Mode', value: result.mode },
        { label: 'Range', value: result.range.toString() },
        { label: 'Minimum', value: result.min.toString() },
        { label: 'Maximum', value: result.max.toString() },
        { label: 'Count', value: result.count.toString() },
        { label: 'Sum', value: result.sum.toString() },
      ] : result?.error ? [{ label: 'Error', value: result.error }] : []}
    >
      <div>
        <label className="label">Numbers (comma separated)</label>
        <input
          type="text"
          className="input-field"
          value={numbers}
          onChange={(e) => setNumbers(e.target.value)}
          placeholder="1, 2, 3, 4, 5"
        />
      </div>
    </CalculatorLayout>
  );
}