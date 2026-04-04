import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  squareFeet: number;
  squareMeters: number;
  squareYards: number;
  acres: number;
}

export default function SquareFootageCalculator() {
  const [length, setLength] = useState(20);
  const [width, setWidth] = useState(15);
  const [unit, setUnit] = useState<'ft' | 'm' | 'yd'>('ft');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let lengthFt = length;
    let widthFt = width;
    
    if (unit === 'm') {
      lengthFt = length * 3.28084;
      widthFt = width * 3.28084;
    } else if (unit === 'yd') {
      lengthFt = length * 3;
      widthFt = width * 3;
    }
    
    const squareFeet = lengthFt * widthFt;
    const squareMeters = squareFeet * 0.092903;
    const squareYards = squareFeet / 9;
    const acres = squareFeet / 43560;
    
    setResult({
      squareFeet,
      squareMeters,
      squareYards,
      acres
    });
  }, [length, width, unit]);

  return (
    <CalculatorLayout
      title="Square Footage Calculator"
      description="Calculate the square footage of a room or area for flooring, painting, or real estate purposes."
      icon="📐"
      results={result ? [
        { label: 'Square Feet', value: `${result.squareFeet.toFixed(2)} sq ft`, primary: true },
        { label: 'Square Meters', value: `${result.squareMeters.toFixed(2)} m²` },
        { label: 'Square Yards', value: `${result.squareYards.toFixed(2)} sq yd` },
        { label: 'Acres', value: `${result.acres.toFixed(4)} acres` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Unit</label>
          <select
            className="input-field"
            value={unit}
            onChange={(e) => setUnit(e.target.value as typeof unit)}
          >
            <option value="ft">Feet</option>
            <option value="m">Meters</option>
            <option value="yd">Yards</option>
          </select>
        </div>
        <div>
          <label className="label">Length ({unit})</label>
          <input
            type="number"
            className="input-field"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Width ({unit})</label>
          <input
            type="number"
            className="input-field"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            min="0"
            step="0.1"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}