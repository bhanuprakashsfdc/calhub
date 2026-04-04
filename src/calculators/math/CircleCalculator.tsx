import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CircleCalculator() {
  const [radius, setRadius] = useState<number>(5);

  const result = useMemo(() => {
    const diameter = 2 * radius;
    const circumference = 2 * Math.PI * radius;
    const area = Math.PI * Math.pow(radius, 2);
    const arcLength = (60 / 360) * circumference; // 60 degree arc
    const sectorArea = (60 / 360) * area; // 60 degree sector

    return {
      diameter,
      circumference,
      area,
      arcLength,
      sectorArea,
    };
  }, [radius]);

  return (
    <CalculatorLayout
      title="Circle Calculator"
      description="Calculate circle properties: area, circumference, diameter"
      icon="⭕"
      results={[
        { label: 'Diameter', value: `${result.diameter.toFixed(2)} units`, primary: false },
        { label: 'Circumference', value: `${result.circumference.toFixed(2)} units`, primary: true },
        { label: 'Area', value: `${result.area.toFixed(2)} sq units`, primary: true },
      ]}
    >
      <div className="mb-4">
        <label className="label">Radius (r)</label>
        <input
          type="number"
          value={radius}
          onChange={(e) => setRadius(Math.max(0, Number(e.target.value)))}
          className="input-field w-32"
          placeholder="5"
          min="0"
          step="0.1"
        />
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Circle Properties
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Diameter (d)</div>
            <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.diameter.toFixed(2)}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Circumference (C)</div>
            <div className="text-xl font-bold text-green-600 dark:text-green-400">{result.circumference.toFixed(2)}</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Area (A)</div>
            <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.area.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Arc & Sector (60°)
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Arc Length</div>
            <div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.arcLength.toFixed(2)}</div>
          </div>
          <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Sector Area</div>
            <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">{result.sectorArea.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Circle Formulas
        </h3>
        <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Diameter:</span>
            <span className="font-mono">d = 2r</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Circumference:</span>
            <span className="font-mono">C = 2πr</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Area:</span>
            <span className="font-mono">A = πr²</span>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}