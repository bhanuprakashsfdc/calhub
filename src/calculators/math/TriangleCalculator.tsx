import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function TriangleCalculator() {
  const [sideA, setSideA] = useState<number>(3);
  const [sideB, setSideB] = useState<number>(4);
  const [sideC, setSideC] = useState<number>(5);

  const result = useMemo(() => {
    const s = (sideA + sideB + sideC) / 2; // semi-perimeter
    
    // Check if valid triangle
    if (sideA + sideB <= sideC || sideA + sideC <= sideB || sideB + sideC <= sideA) {
      return null;
    }

    const area = Math.sqrt(s * (s - sideA) * (s - sideB) * (s - sideC));
    const perimeter = sideA + sideB + sideC;
    
    // Calculate angles using law of cosines
    const angleA = Math.acos((sideB**2 + sideC**2 - sideA**2) / (2 * sideB * sideC)) * 180 / Math.PI;
    const angleB = Math.acos((sideA**2 + sideC**2 - sideB**2) / (2 * sideA * sideC)) * 180 / Math.PI;
    const angleC = Math.acos((sideA**2 + sideB**2 - sideC**2) / (2 * sideA * sideB)) * 180 / Math.PI;

    // Check triangle type
    let type = 'Scalene';
    if (sideA === sideB && sideB === sideC) type = 'Equilateral';
    else if (sideA === sideB || sideB === sideC || sideA === sideC) type = 'Isosceles';

    // Check angle type
    let angleType = 'Acute';
    if (Math.abs(angleC - 90) < 0.01 || Math.abs(angleB - 90) < 0.01 || Math.abs(angleA - 90) < 0.01) angleType = 'Right';
    else if (angleA > 90 || angleB > 90 || angleC > 90) angleType = 'Obtuse';

    // Height calculations
    const heightA = (2 * area) / sideA;
    const heightB = (2 * area) / sideB;
    const heightC = (2 * area) / sideC;

    return {
      area,
      perimeter,
      angles: { A: angleA, B: angleB, C: angleC },
      heights: { A: heightA, B: heightB, C: heightC },
      type,
      angleType,
      semiPerimeter: s,
    };
  }, [sideA, sideB, sideC]);

  return (
    <CalculatorLayout
      title="Triangle Calculator"
      description="Calculate triangle properties including area, perimeter, and angles"
      icon="📐"
      results={result ? [
        { label: 'Area', value: `${result.area.toFixed(2)} sq units`, primary: true },
        { label: 'Perimeter', value: `${result.perimeter.toFixed(2)} units` },
        { label: 'Type', value: result.type },
        { label: 'Angle Type', value: result.angleType },
      ] : [{ label: 'Error', value: 'Invalid triangle sides', primary: true }]}
    >
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="label">Side A</label>
          <input
            type="number"
            value={sideA}
            onChange={(e) => setSideA(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="3"
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Side B</label>
          <input
            type="number"
            value={sideB}
            onChange={(e) => setSideB(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="4"
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Side C</label>
          <input
            type="number"
            value={sideC}
            onChange={(e) => setSideC(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="5"
            min="0"
            step="0.1"
          />
        </div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Triangle Properties
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Area</div>
                <div className="text-xl font-bold text-green-600 dark:text-green-400">{result.area.toFixed(2)}</div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Perimeter</div>
                <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.perimeter.toFixed(2)}</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Semi-perimeter</div>
                <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.semiPerimeter.toFixed(2)}</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Type</div>
                <div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.type}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Angles
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500">Angle A</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.angles.A.toFixed(2)}°</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500">Angle B</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.angles.B.toFixed(2)}°</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500">Angle C</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.angles.C.toFixed(2)}°</div>
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Heights (Altitudes)
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500">Height to A</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.heights.A.toFixed(2)}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500">Height to B</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.heights.B.toFixed(2)}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500">Height to C</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.heights.C.toFixed(2)}</div>
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}