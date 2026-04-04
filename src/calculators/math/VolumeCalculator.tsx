import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function VolumeCalculator() {
  const [shape, setShape] = useState<string>('sphere');
  const [radius, setRadius] = useState<number>(5);
  const [length, setLength] = useState<number>(5);
  const [width, setWidth] = useState<number>(4);
  const [height, setHeight] = useState<number>(3);

  const result = useMemo(() => {
    let volume = 0;
    let formula = '';

    switch (shape) {
      case 'sphere':
        volume = (4/3) * Math.PI * Math.pow(radius, 3);
        formula = 'V = 4/3 × π × r³';
        break;
      case 'cube':
        volume = Math.pow(length, 3);
        formula = 'V = s³';
        break;
      case 'cuboid':
        volume = length * width * height;
        formula = 'V = l × w × h';
        break;
      case 'cylinder':
        volume = Math.PI * Math.pow(radius, 2) * height;
        formula = 'V = π × r² × h';
        break;
      case 'cone':
        volume = (1/3) * Math.PI * Math.pow(radius, 2) * height;
        formula = 'V = 1/3 × π × r² × h';
        break;
      case 'pyramid':
        volume = (1/3) * length * width * height;
        formula = 'V = 1/3 × l × w × h';
        break;
      default:
        volume = 0;
    }

    return { volume, formula };
  }, [shape, radius, length, width, height]);

  return (
    <CalculatorLayout
      title="Volume Calculator"
      description="Calculate volume for various 3D shapes"
      icon="📦"
      results={[
        { label: 'Volume', value: `${result.volume.toFixed(2)} cubic units`, primary: true },
      ]}
    >
      <div className="mb-6">
        <label className="label">Shape</label>
        <div className="flex flex-wrap gap-2">
          {['sphere', 'cube', 'cuboid', 'cylinder', 'cone', 'pyramid'].map((s) => (
            <button
              key={s}
              onClick={() => setShape(s)}
              className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                shape === s ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['sphere', 'cylinder', 'cone'].includes(shape) && (
          <>
            <div>
              <label className="label">Radius</label>
              <input
                type="number"
                value={radius}
                onChange={(e) => setRadius(Math.max(0, Number(e.target.value)))}
                className="input-field"
                placeholder="5"
                min="0"
                step="0.1"
              />
            </div>
            {shape !== 'sphere' && (
              <div>
                <label className="label">Height</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))}
                  className="input-field"
                  placeholder="3"
                  min="0"
                  step="0.1"
                />
              </div>
            )}
          </>
        )}
        {shape === 'cube' && (
          <div>
            <label className="label">Side Length</label>
            <input
              type="number"
              value={length}
              onChange={(e) => setLength(Math.max(0, Number(e.target.value)))}
              className="input-field"
              placeholder="5"
              min="0"
              step="0.1"
            />
          </div>
        )}
        {shape === 'cuboid' && (
          <>
            <div>
              <label className="label">Length</label>
              <input
                type="number"
                value={length}
                onChange={(e) => setLength(Math.max(0, Number(e.target.value)))}
                className="input-field"
                placeholder="5"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="label">Width</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(Math.max(0, Number(e.target.value)))}
                className="input-field"
                placeholder="4"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="label">Height</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))}
                className="input-field"
                placeholder="3"
                min="0"
                step="0.1"
              />
            </div>
          </>
        )}
        {shape === 'pyramid' && (
          <>
            <div>
              <label className="label">Base Length</label>
              <input
                type="number"
                value={length}
                onChange={(e) => setLength(Math.max(0, Number(e.target.value)))}
                className="input-field"
                placeholder="5"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="label">Base Width</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(Math.max(0, Number(e.target.value)))}
                className="input-field"
                placeholder="4"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="label">Height</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))}
                className="input-field"
                placeholder="3"
                min="0"
                step="0.1"
              />
            </div>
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
            Volume = {result.volume.toFixed(2)} cubic units
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}