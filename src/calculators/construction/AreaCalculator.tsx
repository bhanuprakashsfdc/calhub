import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

type Shape = 'rectangle' | 'circle' | 'triangle' | 'square';

export default function AreaCalculator() {
  const [shape, setShape] = useState<Shape>('rectangle');
  const [length, setLength] = useState<number>(10);
  const [width, setWidth] = useState<number>(5);
  const [radius, setRadius] = useState<number>(5);
  const [base, setBase] = useState<number>(10);
  const [height, setHeight] = useState<number>(5);

  const result = useMemo(() => {
    let area: number;
    let perimeter: number;

    switch (shape) {
      case 'rectangle':
        area = length * width;
        perimeter = 2 * (length + width);
        break;
      case 'circle':
        area = Math.PI * radius * radius;
        perimeter = 2 * Math.PI * radius;
        break;
      case 'triangle':
        area = 0.5 * base * height;
        perimeter = base + height + Math.sqrt(base * base + height * height);
        break;
      case 'square':
        area = length * length;
        perimeter = 4 * length;
        break;
    }

    return { area, perimeter };
  }, [shape, length, width, radius, base, height]);

  return (
    <CalculatorLayout
      title="Area Calculator"
      description="Calculate area of various 2D shapes"
      icon="⬜"
      results={[
        { label: 'Area', value: `${result.area.toFixed(2)} sq units`, primary: true },
        { label: 'Perimeter', value: `${result.perimeter.toFixed(2)} units` },
      ]}
    >
      <div className="mb-6">
        <label className="label">Shape</label>
        <div className="flex flex-wrap gap-2">
          {(['rectangle', 'circle', 'triangle', 'square'] as Shape[]).map((s) => (
            <button key={s} onClick={() => setShape(s)} className={`px-4 py-2 rounded-lg ${shape === s ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {shape === 'rectangle' && (
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Length</label><input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input-field" /></div>
          <div><label className="label">Width</label><input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input-field" /></div>
        </div>
      )}
      {shape === 'circle' && (
        <div><label className="label">Radius</label><input type="number" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="input-field" /></div>
      )}
      {shape === 'triangle' && (
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Base</label><input type="number" value={base} onChange={(e) => setBase(Number(e.target.value))} className="input-field" /></div>
          <div><label className="label">Height</label><input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input-field" /></div>
        </div>
      )}
      {shape === 'square' && (
        <div><label className="label">Side</label><input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input-field" /></div>
      )}
    </CalculatorLayout>
  );
}