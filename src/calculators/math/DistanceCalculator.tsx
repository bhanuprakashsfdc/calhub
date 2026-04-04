import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function DistanceCalculator() {
  const [x1, setX1] = useState<number>(1);
  const [y1, setY1] = useState<number>(2);
  const [x2, setX2] = useState<number>(4);
  const [y2, setY2] = useState<number>(6);

  const result = useMemo(() => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const midpoint = {
      x: (x1 + x2) / 2,
      y: (y1 + y2) / 2,
    };
    const slope = dx !== 0 ? dy / dx : Infinity;

    return {
      distance,
      dx,
      dy,
      midpoint,
      slope,
    };
  }, [x1, y1, x2, y2]);

  return (
    <CalculatorLayout
      title="Distance Calculator"
      description="Calculate distance between two points on a coordinate plane"
      icon="📍"
      results={[
        { label: 'Distance', value: `${result.distance.toFixed(4)} units`, primary: true },
        { label: 'Midpoint', value: `(${result.midpoint.x}, ${result.midpoint.y})` },
        { label: 'Slope', value: result.slope === Infinity ? 'Undefined (Vertical)' : result.slope.toFixed(4) },
      ]}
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

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Results
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Distance</div>
            <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.distance.toFixed(4)}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">ΔX (run)</div>
            <div className="text-xl font-bold text-green-600 dark:text-green-400">{result.dx}</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">ΔY (rise)</div>
            <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.dy}</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Slope</div>
            <div className="text-xl font-bold text-orange-600 dark:text-orange-400">
              {result.slope === Infinity ? '∞' : result.slope.toFixed(4)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Midpoint
        </h3>
        <div className="text-center py-4">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            ({result.midpoint.x}, {result.midpoint.y})
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Formulas
        </h3>
        <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Distance:</span>
            <span className="font-mono">d = √[(x₂-x₁)² + (y₂-y₁)²]</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Midpoint:</span>
            <span className="font-mono">M = ((x₁+x₂)/2, (y₁+y₂)/2)</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Slope:</span>
            <span className="font-mono">m = (y₂-y₁)/(x₂-x₁)</span>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}