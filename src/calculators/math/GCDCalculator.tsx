import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  gcd: number;
  numbers: number[];
}

export default function GCDCalculator() {
  const [input, setInput] = useState('24, 36, 48');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const numbers = input
      .split(/[,\s]+/)
      .filter(s => s !== '')
      .map(s => parseInt(s))
      .filter(n => !isNaN(n) && n > 0);

    if (numbers.length < 2) {
      setResult(null);
      return;
    }

    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    const overallGcd = numbers.reduce((a, b) => gcd(a, b));

    setResult({ gcd: overallGcd, numbers });
  }, [input]);

  return (
    <CalculatorLayout
      title="GCD Calculator (Greatest Common Factor)"
      description="Find the greatest common divisor (GCD/GCF) of two or more numbers."
      icon="🔢"
      results={result ? [
        { label: 'GCD (GCF)', value: result.gcd, primary: true },
        { label: 'Numbers', value: result.numbers.join(', ') },
      ] : []}
    >
      <div>
        <label className="label">Enter Numbers (comma separated, min 2)</label>
        <input
          type="text"
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g., 24, 36, 48"
        />
      </div>
    </CalculatorLayout>
  );
}