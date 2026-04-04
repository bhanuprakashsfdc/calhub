import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  zScore: number;
  pValue: number;
  significance: string;
}

export default function PValueCalculator() {
  const [zScore, setZScore] = useState(1.96);
  const [testType, setTestType] = useState<'two-tailed' | 'left-tailed' | 'right-tailed'>('two-tailed');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    // Approximate p-value using standard normal distribution
    const p = normalCDF(Math.abs(zScore));
    let pValue: number;
    
    switch (testType) {
      case 'two-tailed':
        pValue = 2 * (1 - p);
        break;
      case 'left-tailed':
        pValue = zScore < 0 ? 1 - p : p;
        break;
      case 'right-tailed':
        pValue = zScore > 0 ? 1 - p : p;
        break;
    }
    
    let significance = '';
    if (pValue < 0.001) significance = 'Highly Significant (p < 0.001)';
    else if (pValue < 0.01) significance = 'Very Significant (p < 0.01)';
    else if (pValue < 0.05) significance = 'Significant (p < 0.05)';
    else significance = 'Not Significant (p ≥ 0.05)';
    
    setResult({ zScore, pValue, significance });
  }, [zScore, testType]);

  return (
    <CalculatorLayout
      title="P-Value Calculator"
      description="Calculate the p-value from a z-score for hypothesis testing."
      icon="📊"
      results={result ? [
        { label: 'P-Value', value: result.pValue.toFixed(4), primary: true },
        { label: 'Z-Score', value: result.zScore.toFixed(2) },
        { label: 'Significance', value: result.significance },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Z-Score</label>
          <input
            type="number"
            className="input-field"
            value={zScore}
            onChange={(e) => setZScore(Number(e.target.value))}
            step="0.01"
          />
        </div>
        <div>
          <label className="label">Test Type</label>
          <select
            className="input-field"
            value={testType}
            onChange={(e) => setTestType(e.target.value as typeof testType)}
          >
            <option value="two-tailed">Two-tailed</option>
            <option value="left-tailed">Left-tailed</option>
            <option value="right-tailed">Right-tailed</option>
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}

function normalCDF(x: number): number {
  return 0.5 * (1 + erf(x / Math.sqrt(2)));
}

function erf(x: number): number {
  const a1 =  0.254829592;
  const a2 = -0.284496736;
  const a3 =  1.421413741;
  const a4 = -1.453152027;
  const a5 =  1.061405429;
  const p  =  0.3275911;
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}