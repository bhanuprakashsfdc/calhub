import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function AreaCalculator() {
  const [shape, setShape] = useState<string>('rectangle');
  const [length, setLength] = useState<number>(5);
  const [width, setWidth] = useState<number>(4);
  const [radius, setRadius] = useState<number>(3);
  const [base, setBase] = useState<number>(6);
  const [height, setHeight] = useState<number>(4);
  const [sideA, setSideA] = useState<number>(3);
  const [sideB, setSideB] = useState<number>(4);
  const [sideC, setSideC] = useState<number>(5);

  const result = useMemo(() => {
    let area = 0;
    let formula = '';
    let perimeter = 0;

    switch (shape) {
      case 'rectangle':
        area = length * width;
        perimeter = 2 * (length + width);
        formula = 'A = l × w';
        break;
      case 'square':
        area = Math.pow(length, 2);
        perimeter = 4 * length;
        formula = 'A = s²';
        break;
      case 'circle':
        area = Math.PI * Math.pow(radius, 2);
        perimeter = 2 * Math.PI * radius;
        formula = 'A = π × r²';
        break;
      case 'triangle':
        area = 0.5 * base * height;
        formula = 'A = ½ × b × h';
        break;
      case 'triangle_heron':
        const s = (sideA + sideB + sideC) / 2;
        area = Math.sqrt(s * (s - sideA) * (s - sideB) * (s - sideC));
        perimeter = sideA + sideB + sideC;
        formula = 'A = √[s(s-a)(s-b)(s-c)]';
        break;
      case 'trapezoid':
        area = 0.5 * (length + width) * height;
        formula = 'A = ½ × (a + b) × h';
        break;
      case 'parallelogram':
        area = base * height;
        formula = 'A = b × h';
        break;
      default:
        area = 0;
    }

    return { area, formula, perimeter };
  }, [shape, length, width, radius, base, height, sideA, sideB, sideC]);

  return (
    <CalculatorLayout
      title="Area Calculator"
      description="Calculate area for various 2D shapes"
      icon="📐"
      results={[
        { label: 'Area', value: `${result.area.toFixed(2)} sq units`, primary: true },
        ...(result.perimeter > 0 ? [{ label: 'Perimeter', value: `${result.perimeter.toFixed(2)} units` }] : []),
      ]}
    >
      <div className="mb-6">
        <label className="label">Shape</label>
        <div className="flex flex-wrap gap-2">
          {['rectangle', 'square', 'circle', 'triangle', 'triangle_heron', 'trapezoid', 'parallelogram'].map((s) => (
            <button
              key={s}
              onClick={() => setShape(s)}
              className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                shape === s ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {shape === 'rectangle' && (
          <>
            <div><label className="label">Length</label><input type="number" value={length} onChange={(e) => setLength(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
            <div><label className="label">Width</label><input type="number" value={width} onChange={(e) => setWidth(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
          </>
        )}
        {shape === 'square' && (
          <div><label className="label">Side Length</label><input type="number" value={length} onChange={(e) => setLength(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
        )}
        {shape === 'circle' && (
          <div><label className="label">Radius</label><input type="number" value={radius} onChange={(e) => setRadius(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
        )}
        {shape === 'triangle' && (
          <>
            <div><label className="label">Base</label><input type="number" value={base} onChange={(e) => setBase(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
            <div><label className="label">Height</label><input type="number" value={height} onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
          </>
        )}
        {shape === 'triangle_heron' && (
          <>
            <div><label className="label">Side A</label><input type="number" value={sideA} onChange={(e) => setSideA(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
            <div><label className="label">Side B</label><input type="number" value={sideB} onChange={(e) => setSideB(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
            <div><label className="label">Side C</label><input type="number" value={sideC} onChange={(e) => setSideC(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
          </>
        )}
        {shape === 'trapezoid' && (
          <>
            <div><label className="label">Base A</label><input type="number" value={length} onChange={(e) => setLength(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
            <div><label className="label">Base B</label><input type="number" value={width} onChange={(e) => setWidth(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
            <div><label className="label">Height</label><input type="number" value={height} onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
          </>
        )}
        {shape === 'parallelogram' && (
          <>
            <div><label className="label">Base</label><input type="number" value={base} onChange={(e) => setBase(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
            <div><label className="label">Height</label><input type="number" value={height} onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))} className="input-field" min="0" step="0.1" /></div>
          </>
        )}
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Formula
        </h3>
        <div className="text-center py-2">
          <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">{result.formula}</div>
          <div className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-2">
            Area = {result.area.toFixed(2)} sq units
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}