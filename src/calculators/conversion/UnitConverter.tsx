import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

const conversionRates: Record<string, Record<string, number>> = {
  length: {
    meter: 1,
    kilometer: 0.001,
    centimeter: 100,
    millimeter: 1000,
    mile: 0.000621371,
    yard: 1.09361,
    foot: 3.28084,
    inch: 39.3701,
  },
  weight: {
    kilogram: 1,
    gram: 1000,
    milligram: 1000000,
    pound: 2.20462,
    ounce: 35.274,
    ton: 0.001,
  },
  temperature: {
    celsius: 1,
    fahrenheit: 1,
    kelvin: 1,
  },
  volume: {
    liter: 1,
    milliliter: 1000,
    gallon: 0.264172,
    quart: 1.05669,
    pint: 2.11338,
    cup: 4.22675,
    'fluid ounce': 33.814,
  },
  area: {
    'square meter': 1,
    'square kilometer': 0.000001,
    'square foot': 10.7639,
    'square yard': 1.19599,
    acre: 0.000247105,
    hectare: 0.0001,
  },
  speed: {
    'm/s': 1,
    'km/h': 3.6,
    'mph': 2.23694,
    knot: 1.94384,
    'ft/s': 3.28084,
  },
  time: {
    second: 1,
    minute: 1/60,
    hour: 1/3600,
    day: 1/86400,
    week: 1/604800,
    month: 1/2592000,
    year: 1/31536000,
  },
  data: {
    byte: 1,
    kilobyte: 0.001,
    megabyte: 0.000001,
    gigabyte: 1e-9,
    terabyte: 1e-12,
    bit: 8,
    kilobit: 0.008,
    megabit: 0.000008,
    gigabit: 8e-9,
  },
};

export default function UnitConverter() {
  const [category, setCategory] = useState<string>('length');
  const [value, setValue] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>('meter');
  const [toUnit, setToUnit] = useState<string>('foot');

  const result = useMemo(() => {
    if (category === 'temperature') {
      return convertTemperature(value, fromUnit, toUnit);
    }
    
    const rates = conversionRates[category];
    if (!rates) return null;
    
    const baseValue = value / rates[fromUnit];
    return baseValue * rates[toUnit];
  }, [value, fromUnit, toUnit, category]);

  const converted = result !== null ? parseFloat(result.toFixed(6)) : 0;

  const allConversions = useMemo(() => {
    const rates = conversionRates[category];
    if (!rates) return [];
    
    const baseValue = category === 'temperature' 
      ? value 
      : value / rates[fromUnit];
    
    return Object.keys(rates).map(unit => ({
      unit,
      value: category === 'temperature' 
        ? convertTemperature(value, fromUnit, unit) 
        : (baseValue * rates[unit]),
    }));
  }, [value, fromUnit, category]);

  return (
    <CalculatorLayout
      title="Unit Converter"
      description="Convert between different units of measurement"
      icon="📏"
      results={[
        { label: 'Result', value: `${converted} ${toUnit}`, primary: true },
      ]}
    >
      <div className="mb-6">
        <label className="label">Category</label>
        <div className="flex flex-wrap gap-2">
          {Object.keys(conversionRates).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                const units = Object.keys(conversionRates[cat]);
                setFromUnit(units[0]);
                setToUnit(units[1] || units[0]);
              }}
              className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                category === cat ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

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
            className="input-field capitalize"
          >
            {Object.keys(conversionRates[category]).map((unit) => (
              <option key={unit} value={unit} className="capitalize">
                {unit}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">To</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="input-field capitalize"
          >
            {Object.keys(conversionRates[category]).map((unit) => (
              <option key={unit} value={unit} className="capitalize">
                {unit}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          All Conversions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {allConversions.map((item) => (
            <div key={item.unit} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
              <div className="text-xs text-gray-500 capitalize">{item.unit}</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">
                {item.value !== null ? parseFloat(item.value.toFixed(6)) : 'N/A'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </CalculatorLayout>
  );
}

function convertTemperature(value: number, from: string, to: string): number {
  let celsius: number;
  
  // Convert to Celsius first
  if (from === 'celsius') celsius = value;
  else if (from === 'fahrenheit') celsius = (value - 32) * 5/9;
  else if (from === 'kelvin') celsius = value - 273.15;
  else return 0;
  
  // Convert from Celsius to target
  if (to === 'celsius') return celsius;
  if (to === 'fahrenheit') return celsius * 9/5 + 32;
  if (to === 'kelvin') return celsius + 273.15;
  return 0;
}