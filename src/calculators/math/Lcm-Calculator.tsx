import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function LeastCommonMultipleCalculator() {
  const [numbers, setNumbers] = useState('12, 18, 24');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [numbers]);

  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const lcm = (a: number, b: number): number => Math.abs(a * b) / gcd(a, b);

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
      resultValue = lcm(resultValue, nums[i]);
      steps += ` → LCM(${prev}, ${nums[i]}) = ${resultValue}`;
    }

    setResult({ lcm: resultValue, numbers: nums.join(', '), steps });
  };

  return (
    <CalculatorLayout
      title="Least Common Multiple Calculator"
      description="Find the LCM of two or more numbers"
      icon="🔢"
      results={result && !result.error ? [
        { label: 'LCM', value: result.lcm.toString(), primary: true },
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
          placeholder="12, 18, 24"
        />
      </div>
    </CalculatorLayout>
  );
}