import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function StairCalculator() {
  const [totalRise, setTotalRise] = useState<number>(108);
  const [maxRise, setMaxRise] = useState<number>(7.5);
  const [minRun, setMinRun] = useState<number>(10);

  const result = useMemo(() => {
    const numSteps = Math.ceil(totalRise / maxRise);
    const actualRise = totalRise / numSteps;
    const totalRun = numSteps * minRun;
    const diagonal = Math.sqrt(totalRise * totalRise + totalRun * totalRun);
    const angle = Math.atan(totalRise / totalRun) * (180 / Math.PI);
    
    return { numSteps, actualRise, totalRun, diagonal, angle };
  }, [totalRise, maxRise, minRun]);

  return (
    <CalculatorLayout
      title="Stair Calculator"
      description="Calculate stair dimensions and materials"
      icon="🪜"
      results={[
        { label: 'Number of Steps', value: `${result.numSteps}`, primary: true },
        { label: 'Rise per Step', value: `${result.actualRise.toFixed(2)} in` },
        { label: 'Total Run', value: `${result.totalRun} in` },
        { label: 'Diagonal', value: `${result.diagonal.toFixed(2)} in` },
        { label: 'Angle', value: `${result.angle.toFixed(1)}°` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Total Rise (in)</label><input type="number" value={totalRise} onChange={(e) => setTotalRise(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Max Rise (in)</label><input type="number" value={maxRise} onChange={(e) => setMaxRise(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Min Run (in)</label><input type="number" value={minRun} onChange={(e) => setMinRun(Number(e.target.value))} className="input-field" /></div>
      </div>
    </CalculatorLayout>
  );
}