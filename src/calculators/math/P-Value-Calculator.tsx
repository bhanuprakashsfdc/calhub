import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PValueCalculator() {
  const [scoreType, setScoreType] = useState('z');
  const [score, setScore] = useState(1.96);
  const [testType, setTestType] = useState('two-tailed');
  const [sampleSize, setSampleSize] = useState(30);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [scoreType, score, testType, sampleSize]);

  const calculate = () => {
    // Approximate p-value using standard normal distribution
    const x = Math.abs(score) / Math.sqrt(2);
    const t = 1 / (1 + 0.3275911 * x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429;
    const erf = 1 - (a1*t + a2*t*t + a3*t*t*t + a4*t*t*t*t + a5*t*t*t*t*t) * Math.exp(-x*x);
    const oneTailP = 0.5 * (1 - erf);

    let pValue = oneTailP;
    if (testType === 'two-tailed') {
      pValue = oneTailP * 2;
    } else if (testType === 'left-tailed') {
      pValue = score < 0 ? oneTailP : 1 - oneTailP;
    } else {
      pValue = score > 0 ? oneTailP : 1 - oneTailP;
    }

    let significance = 'Not Significant';
    if (pValue < 0.001) significance = '*** Highly Significant (p < 0.001)';
    else if (pValue < 0.01) significance = '** Very Significant (p < 0.01)';
    else if (pValue < 0.05) significance = '* Significant (p < 0.05)';
    else significance = 'Not Significant (p ≥ 0.05)';

    setResult({
      pValue,
      significance,
      significant05: pValue < 0.05 ? 'Yes' : 'No',
      significant01: pValue < 0.01 ? 'Yes' : 'No',
    });
  };

  return (
    <CalculatorLayout
      title="P-Value Calculator"
      description="Calculate p-value from z-score or t-score"
      icon="📊"
      results={result ? [
        { label: 'P-Value', value: result.pValue.toFixed(4), primary: true },
        { label: 'Significance', value: result.significance },
        { label: 'Significant at α=0.05?', value: result.significant05 },
        { label: 'Significant at α=0.01?', value: result.significant01 },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Score Type</label>
          <select className="input-field" value={scoreType} onChange={(e) => setScoreType(e.target.value)}>
            <option value="z">Z-Score</option>
            <option value="t">T-Score</option>
          </select>
        </div>
        <div>
          <label className="label">Score Value</label>
          <input type="number" className="input-field" value={score} onChange={(e) => setScore(Number(e.target.value))} step="0.01" />
        </div>
        <div>
          <label className="label">Test Type</label>
          <select className="input-field" value={testType} onChange={(e) => setTestType(e.target.value)}>
            <option value="two-tailed">Two-Tailed</option>
            <option value="left-tailed">Left-Tailed</option>
            <option value="right-tailed">Right-Tailed</option>
          </select>
        </div>
        <div>
          <label className="label">Sample Size (for t-test)</label>
          <input type="number" className="input-field" value={sampleSize} onChange={(e) => setSampleSize(Number(e.target.value))} min="2" />
        </div>
      </div>
    </CalculatorLayout>
  );
}