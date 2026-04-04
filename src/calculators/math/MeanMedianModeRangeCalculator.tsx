import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  mean: number;
  median: number;
  mode: number[];
  range: number;
  count: number;
  sum: number;
}

export default function MeanMedianModeRangeCalculator() {
  const [input, setInput] = useState('1, 2, 3, 4, 5, 5, 6, 7, 8, 9');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const numbers = input
      .split(/[,\s]+/)
      .filter(s => s !== '')
      .map(s => parseFloat(s))
      .filter(n => !isNaN(n));

    if (numbers.length === 0) {
      setResult(null);
      return;
    }

    const sorted = [...numbers].sort((a, b) => a - b);
    const count = numbers.length;
    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / count;
    
    // Median
    let median: number;
    if (count % 2 === 0) {
      median = (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
    } else {
      median = sorted[Math.floor(count / 2)];
    }
    
    // Mode
    const frequency: Record<number, number> = {};
    numbers.forEach(n => {
      frequency[n] = (frequency[n] || 0) + 1;
    });
    const maxFreq = Math.max(...Object.values(frequency));
    const mode = Object.keys(frequency)
      .map(Number)
      .filter(n => frequency[n] === maxFreq);
    
    // Range
    const range = sorted[sorted.length - 1] - sorted[0];

    setResult({
      mean,
      median,
      mode,
      range,
      count,
      sum
    });
  }, [input]);

  return (
    <CalculatorLayout
      title="Mean, Median, Mode, Range Calculator"
      description="Calculate statistical measures including mean, median, mode, and range for any set of numbers."
      icon="📊"
      results={result ? [
        { label: 'Mean (Average)', value: result.mean.toFixed(2), primary: true },
        { label: 'Median', value: result.median },
        { label: 'Mode', value: result.mode.join(', ') },
        { label: 'Range', value: result.range },
        { label: 'Count', value: result.count },
        { label: 'Sum', value: result.sum },
      ] : []}
    >
      <div>
        <label className="label">Enter Numbers (comma or space separated)</label>
        <input
          type="text"
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g., 1, 2, 3, 4, 5"
        />
        <p className="text-xs text-gray-500 mt-1">
          Enter numbers separated by commas or spaces
        </p>
      </div>
    </CalculatorLayout>
  );
}