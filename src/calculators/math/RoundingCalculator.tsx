import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RoundingCalculator() {
  const [number, setNumber] = useState<number>(123.456789);
  const [decimals, setDecimals] = useState<number>(2);

  const result = useMemo(() => {
    return {
      rounded: Number(number.toFixed(decimals)),
      floor: Math.floor(number),
      ceil: Math.ceil(number),
      trunc: Math.trunc(number),
      nearest10: Math.round(number / 10) * 10,
      nearest100: Math.round(number / 100) * 100,
    };
  }, [number, decimals]);

  return (
    <CalculatorLayout
      title="Rounding Calculator"
      description="Round numbers to any decimal place or nearest ten/hundred"
      icon="🔢"
      results={[
        { label: `Rounded (${decimals} decimals)`, value: result.rounded.toString(), primary: true },
        { label: 'Floor', value: result.floor.toString() },
        { label: 'Ceil', value: result.ceil.toString() },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Number</label><input type="number" value={number} onChange={(e) => setNumber(Number(e.target.value))} className="input-field" placeholder="123.456789" step="0.0001" /></div>
        <div><label className="label">Decimal Places</label><input type="number" value={decimals} onChange={(e) => setDecimals(Math.max(0, Math.min(10, Number(e.target.value))))} className="input-field" placeholder="2" min="0" max="10" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Rounding Results</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Rounded</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.rounded}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Floor</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.floor}</div></div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Ceil</div><div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.ceil}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Truncate</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.trunc}</div></div>
          <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Nearest 10</div><div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">{result.nearest10}</div></div>
          <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Nearest 100</div><div className="text-xl font-bold text-pink-600 dark:text-pink-400">{result.nearest100}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}