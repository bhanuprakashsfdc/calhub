import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PythagoreanCalculator() {
  const [sideA, setSideA] = useState<number>(3);
  const [sideB, setSideB] = useState<number>(4);

  const result = useMemo(() => {
    const hypotenuse = Math.sqrt(sideA * sideA + sideB * sideB);
    const perimeter = sideA + sideB + hypotenuse;
    const area = 0.5 * sideA * sideB;
    const angleA = Math.atan(sideA / sideB) * 180 / Math.PI;
    const angleB = 90 - angleA;
    return { hypotenuse, perimeter, area, angleA, angleB };
  }, [sideA, sideB]);

  return (
    <CalculatorLayout
      title="Pythagorean Theorem Calculator"
      description="Calculate the hypotenuse and properties of a right triangle"
      icon="📐"
      results={[
        { label: 'Hypotenuse (c)', value: `${result.hypotenuse.toFixed(2)}`, primary: true },
        { label: 'Area', value: `${result.area.toFixed(2)} sq units` },
        { label: 'Perimeter', value: `${result.perimeter.toFixed(2)} units` },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Side A (leg)</label><input type="number" value={sideA} onChange={(e) => setSideA(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="3" min="0" step="0.1" /></div>
        <div><label className="label">Side B (leg)</label><input type="number" value={sideB} onChange={(e) => setSideB(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="4" min="0" step="0.1" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Right Triangle Properties</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Hypotenuse (c)</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.hypotenuse.toFixed(2)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Area</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.area.toFixed(2)}</div></div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Perimeter</div><div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.perimeter.toFixed(2)}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Angle A</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.angleA.toFixed(1)}°</div></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">Pythagorean Theorem</h3>
        <div className="text-center py-2">
          <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">a² + b² = c²</div>
          <div className="text-sm text-blue-600 dark:text-blue-400 mt-2">{sideA}² + {sideB}² = {result.hypotenuse.toFixed(2)}²</div>
        </div>
      </div>
    </CalculatorLayout>
  );
}