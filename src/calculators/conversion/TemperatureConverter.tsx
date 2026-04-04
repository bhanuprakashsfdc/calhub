import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function TemperatureConverter() {
  const [value, setValue] = useState<number>(0);
  const [fromUnit, setFromUnit] = useState<string>('celsius');
  const [toUnit, setToUnit] = useState<string>('fahrenheit');

  const result = useMemo(() => {
    return convertTemperature(value, fromUnit, toUnit);
  }, [value, fromUnit, toUnit]);

  const allConversions = useMemo(() => {
    return [
      { unit: 'celsius', value: convertTemperature(value, fromUnit, 'celsius') },
      { unit: 'fahrenheit', value: convertTemperature(value, fromUnit, 'fahrenheit') },
      { unit: 'kelvin', value: convertTemperature(value, fromUnit, 'kelvin') },
    ];
  }, [value, fromUnit]);

  return (
    <CalculatorLayout
      title="Temperature Converter"
      description="Convert between Celsius, Fahrenheit, and Kelvin"
      icon="🌡️"
      results={[
        { label: 'Result', value: `${result.toFixed(2)}°${toUnit.charAt(0).toUpperCase()}`, primary: true },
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
            placeholder="0"
          />
        </div>
        <div>
          <label className="label">From</label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="input-field"
          >
            <option value="celsius">Celsius (°C)</option>
            <option value="fahrenheit">Fahrenheit (°F)</option>
            <option value="kelvin">Kelvin (K)</option>
          </select>
        </div>
        <div>
          <label className="label">To</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="input-field"
          >
            <option value="celsius">Celsius (°C)</option>
            <option value="fahrenheit">Fahrenheit (°F)</option>
            <option value="kelvin">Kelvin (K)</option>
          </select>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          All Temperature Scales
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {allConversions.map((item) => (
            <div key={item.unit} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-xs text-gray-500 capitalize">{item.unit}</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {item.value.toFixed(2)}°{item.unit.charAt(0).toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Temperature Formulas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-800 dark:text-blue-200">
          <div>
            <div className="font-medium">Celsius to Fahrenheit</div>
            <div className="font-mono mt-1">°F = °C × 9/5 + 32</div>
          </div>
          <div>
            <div className="font-medium">Celsius to Kelvin</div>
            <div className="font-mono mt-1">K = °C + 273.15</div>
          </div>
          <div>
            <div className="font-medium">Fahrenheit to Celsius</div>
            <div className="font-mono mt-1">°C = (°F - 32) × 5/9</div>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}

function convertTemperature(value: number, from: string, to: string): number {
  let celsius: number;
  
  if (from === 'celsius') celsius = value;
  else if (from === 'fahrenheit') celsius = (value - 32) * 5/9;
  else if (from === 'kelvin') celsius = value - 273.15;
  else return 0;
  
  if (to === 'celsius') return celsius;
  if (to === 'fahrenheit') return celsius * 9/5 + 32;
  if (to === 'kelvin') return celsius + 273.15;
  return 0;
}