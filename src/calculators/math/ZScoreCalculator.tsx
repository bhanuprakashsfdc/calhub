import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  zScore: number;
  percentile: number;
  description: string;
}

export default function ZScoreCalculator() {
  const [value, setValue] = useState(85);
  const [mean, setMean] = useState(75);
  const [stdDev, setStdDev] = useState(10);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (stdDev > 0) {
      const zScore = (value - mean) / stdDev;
      // Approximate percentile using standard normal distribution
      const percentile = (1 + erf(zScore / Math.sqrt(2))) / 2 * 100;
      
      let description = '';
      if (zScore < -2) description = 'Very Low (bottom 2.5%)';
      else if (zScore < -1) description = 'Low (below average)';
      else if (zScore < 1) description = 'Average';
      else if (zScore < 2) description = 'High (above average)';
      else description = 'Very High (top 2.5%)';
      
      setResult({ zScore, percentile, description });
    }
  }, [value, mean, stdDev]);

  return (
    <CalculatorLayout
      title="Z-Score Calculator"
      description="Calculate the z-score and percentile for a data point in a normal distribution."
      icon="📈"
      results={result ? [
        { label: 'Z-Score', value: result.zScore.toFixed(3), primary: true },
        { label: 'Percentile', value: `${result.percentile.toFixed(1)}%` },
        { label: 'Description', value: result.description },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Data Point (X)</label>
          <input type="number" className="input-field" value={value} onChange={(e) => setValue(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Mean (μ)</label>
          <input type="number" className="input-field" value={mean} onChange={(e) => setMean(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Standard Deviation (σ)</label>
          <input type="number" className="input-field" value={stdDev} onChange={(e) => setStdDev(Number(e.target.value))} min="0.01" step="0.01" />
        </div>
      </div>
    </CalculatorLayout>
  );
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