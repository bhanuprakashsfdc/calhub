import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

const units = {
  meter: 1,
  kilometer: 0.001,
  centimeter: 100,
  millimeter: 1000,
  micrometer: 1000000,
  nanometer: 1e9,
  mile: 0.000621371,
  yard: 1.09361,
  foot: 3.28084,
  inch: 39.3701,
  nautical_mile: 0.000539957,
};

export default function LengthConverter() {
  const [value, setValue] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>('meter');
  const [toUnit, setToUnit] = useState<string>('foot');

  const result = useMemo(() => {
    const baseValue = value / units[fromUnit as keyof typeof units];
    return baseValue * units[toUnit as keyof typeof units];
  }, [value, fromUnit, toUnit]);

  const converted = parseFloat(result.toFixed(6));

  return (
    <CalculatorLayout
      title="Length Converter"
      description="Convert between different length units"
      icon="📐"
      results={[
        { label: 'Result', value: `${converted} ${toUnit}`, primary: true },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Value</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="input-field"
            placeholder="1"
          />
        </div>
        <div>
          <label className="label">From</label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="input-field"
          >
            {Object.keys(units).map((unit) => (
              <option key={unit} value={unit}>
                {unit.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">To</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="input-field"
          >
            {Object.keys(units).map((unit) => (
              <option key={unit} value={unit}>
                {unit.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          All Length Conversions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Object.keys(units).map((unit) => {
            const baseValue = value / units[fromUnit as keyof typeof units];
            const converted = baseValue * units[unit as keyof typeof units];
            return (
              <div key={unit} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="text-xs text-gray-500 capitalize">{unit.replace('_', ' ')}</div>
                <div className="text-lg font-bold text-gray-900 dark:text-white">
                  {parseFloat(converted.toFixed(6))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </CalculatorLayout>
  );
}