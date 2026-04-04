import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function GreatestCommonFactorCalculator() {
  const [numbers, setNumbers] = useState('24, 36, 48');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [numbers]);

  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

  const calculate = () => {
    const nums = numbers.split(',').map((n) => parseInt(n.trim())).filter((n) => !isNaN(n) && n > 0);
    if (nums.length < 2) {
      setResult({ error: 'Please enter at least 2 positive numbers' });
      return;
    }

    let resultValue = nums[0];
    let steps = `${nums[0]}`;
    for (let i = 1; i < nums.length; i++) {
      const prev = resultValue;
      resultValue = gcd(resultValue, nums[i]);
      steps += ` → GCD(${prev}, ${nums[i]}) = ${resultValue}`;
    }

    setResult({ gcf: resultValue, numbers: nums.join(', '), steps });
  };

  return (
    <CalculatorLayout
      title="Greatest Common Factor Calculator"
      description="Find the GCF (GCD) of two or more numbers"
      icon="🔢"
      results={result && !result.error ? [
        { label: 'GCF/GCD', value: result.gcf.toString(), primary: true },
        { label: 'Input Numbers', value: result.numbers },
        { label: 'Calculation Steps', value: result.steps },
      ] : result?.error ? [{ label: 'Error', value: result.error }] : []}
    >
      <div>
        <label className="label">Numbers (comma separated)</label>
        <input
          type="text"
          className="input-field"
          value={numbers}
          onChange={(e) => setNumbers(e.target.value)}
          placeholder="24, 36, 48"
        />
      </div>
    </CalculatorLayout>
  );
}