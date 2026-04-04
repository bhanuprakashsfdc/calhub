import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  lcm: number;
  gcd: number;
  numbers: number[];
}

export default function LCMCalculator() {
  const [input, setInput] = useState('12, 18, 24');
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
    const lcm = numbers.reduce((a, b) => (a * b) / gcd(a, b));
    const overallGcd = numbers.reduce((a, b) => gcd(a, b));

    setResult({ lcm, gcd: overallGcd, numbers });
  }, [input]);

  return (
    <CalculatorLayout
      title="LCM Calculator (Least Common Multiple)"
      description="Find the least common multiple (LCM) of two or more numbers."
      icon="🔢"
      results={result ? [
        { label: 'LCM', value: result.lcm, primary: true },
        { label: 'GCD (GCF)', value: result.gcd },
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
          placeholder="e.g., 12, 18, 24"
        />
      </div>
    </CalculatorLayout>
  );
}