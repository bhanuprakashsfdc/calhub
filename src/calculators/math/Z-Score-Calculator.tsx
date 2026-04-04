import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ZScoreCalculator() {
  const [value, setValue] = useState(85);
  const [mean, setMean] = useState(75);
  const [stdDev, setStdDev] = useState(10);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [value, mean, stdDev]);

  const calculate = () => {
    const zScore = (value - mean) / stdDev;

    // Approximate percentile using standard normal distribution
    const x = zScore / Math.sqrt(2);
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429;
    const erf = 1 - (a1*t + a2*t*t + a3*t*t*t + a4*t*t*t*t + a5*t*t*t*t*t) * Math.exp(-x*x);
    const percentile = (0.5 * (1 + erf)) * 100;

    let position = 'Average';
    if (zScore > 2) position = 'Very High (>97.7th percentile)';
    else if (zScore > 1) position = 'Above Average (>84th percentile)';
    else if (zScore > -1) position = 'Average (16th-84th percentile)';
    else if (zScore > -2) position = 'Below Average (<16th percentile)';
    else position = 'Very Low (<2.3rd percentile)';

    setResult({
      zScore,
      percentile,
      position,
      stdDevs: Math.abs(zScore).toFixed(2),
      direction: zScore >= 0 ? 'above' : 'below',
    });
  };

  return (
    <CalculatorLayout
      title="Z-Score Calculator"
      description="Calculate z-score and percentile for a data point"
      icon="📈"
      results={result ? [
        { label: 'Z-Score', value: result.zScore.toFixed(2), primary: true },
        { label: 'Percentile', value: `${result.percentile.toFixed(1)}%` },
        { label: 'Position', value: result.position },
        { label: 'Standard Deviations from Mean', value: `${result.stdDevs} ${result.direction}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Data Point</label>
          <input type="number" className="input-field" value={value} onChange={(e) => setValue(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Mean</label>
          <input type="number" className="input-field" value={mean} onChange={(e) => setMean(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Standard Deviation</label>
          <input type="number" className="input-field" value={stdDev} onChange={(e) => setStdDev(Number(e.target.value))} min="0.1" />
        </div>
      </div>
    </CalculatorLayout>
  );
}