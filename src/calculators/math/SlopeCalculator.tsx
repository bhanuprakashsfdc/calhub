import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function SlopeCalculator() {
  const [x1, setX1] = useState<number>(1);
  const [y1, setY1] = useState<number>(2);
  const [x2, setX2] = useState<number>(4);
  const [y2, setY2] = useState<number>(8);

  const result = useMemo(() => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    
    if (dx === 0) {
      return { slope: Infinity, angle: 90, distance: Math.abs(dy), equation: `x = ${x1}`, type: 'Vertical' };
    }
    
    const slope = dy / dx;
    const angle = Math.atan(slope) * 180 / Math.PI;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const yIntercept = y1 - slope * x1;
    
    let type = 'Positive';
    if (slope === 0) type = 'Horizontal';
    else if (slope < 0) type = 'Negative';
    
    return {
      slope,
      angle,
      distance,
      equation: `y = ${slope.toFixed(2)}x + ${yIntercept.toFixed(2)}`,
      type,
      dx,
      dy,
    };
  }, [x1, y1, x2, y2]);

  return (
    <CalculatorLayout
      title="Slope Calculator"
      description="Calculate slope, angle, distance, and line equation from two points"
      icon="📈"
      results={result ? [
        { label: 'Slope (m)', value: result.slope === Infinity ? 'Undefined (Vertical)' : result.slope.toFixed(4), primary: true },
        { label: 'Angle', value: `${result.angle.toFixed(2)}°` },
        { label: 'Distance', value: `${result.distance.toFixed(2)} units` },
        { label: 'Type', value: result.type },
        { label: 'Equation', value: result.equation },
      ] : []}
    >
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Point 1</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">X₁</label><input type="number" value={x1} onChange={(e) => setX1(Number(e.target.value))} className="input-field" /></div>
          <div><label className="label">Y₁</label><input type="number" value={y1} onChange={(e) => setY1(Number(e.target.value))} className="input-field" /></div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Point 2</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">X₂</label><input type="number" value={x2} onChange={(e) => setX2(Number(e.target.value))} className="input-field" /></div>
          <div><label className="label">Y₂</label><input type="number" value={y2} onChange={(e) => setY2(Number(e.target.value))} className="input-field" /></div>
        </div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Line Properties
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Slope (m)</div>
                <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                  {result.slope === Infinity ? '∞' : result.slope.toFixed(4)}
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Angle</div>
                <div className="text-xl font-bold text-green-600 dark:text-green-400">{result.angle.toFixed(2)}°</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Distance</div>
                <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.distance.toFixed(2)}</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Type</div>
                <div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.type}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
              Line Equation
            </h3>
            <div className="text-center py-2">
              <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">{result.equation}</div>
              <div className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                Slope-Intercept Form: y = mx + b
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Calculation Details
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="text-gray-500">Δx (run)</div>
                <div className="text-lg font-bold">{result.dx}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="text-gray-500">Δy (rise)</div>
                <div className="text-lg font-bold">{result.dy}</div>
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}