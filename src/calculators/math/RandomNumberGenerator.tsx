import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RandomNumberGenerator() {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [count, setCount] = useState<number>(1);
  const [allowDuplicates, setAllowDuplicates] = useState<boolean>(true);
  const [numbers, setNumbers] = useState<number[]>([]);

  const generateNumbers = () => {
    if (min > max) return;
    
    const range = max - min + 1;
    if (!allowDuplicates && count > range) return;

    const result: number[] = [];
    
    if (allowDuplicates) {
      for (let i = 0; i < count; i++) {
        result.push(Math.floor(Math.random() * range) + min);
      }
    } else {
      const available = [];
      for (let i = min; i <= max; i++) {
        available.push(i);
      }
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * available.length);
        result.push(available[randomIndex]);
        available.splice(randomIndex, 1);
      }
    }

    setNumbers(result);
  };

  const stats = numbers.length > 0 ? {
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    avg: numbers.reduce((a, b) => a + b, 0) / numbers.length,
    sum: numbers.reduce((a, b) => a + b, 0),
  } : null;

  return (
    <CalculatorLayout
      title="Random Number Generator"
      description="Generate random numbers within a specified range"
      icon="🎲"
      results={numbers.length > 0 ? [
        { label: 'Generated Numbers', value: numbers.join(', '), primary: true },
      ] : []}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="label">Minimum</label>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number(e.target.value))}
            className="input-field"
            placeholder="1"
          />
        </div>
        <div>
          <label className="label">Maximum</label>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
            className="input-field"
            placeholder="100"
          />
        </div>
        <div>
          <label className="label">Count</label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(Math.max(1, Number(e.target.value)))}
            className="input-field"
            placeholder="1"
            min="1"
            max="1000"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={generateNumbers}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Generate
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={allowDuplicates}
            onChange={(e) => setAllowDuplicates(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">Allow duplicate numbers</span>
        </label>
      </div>

      {numbers.length > 0 && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Generated Numbers
            </h3>
            <div className="flex flex-wrap gap-2">
              {numbers.map((num, index) => (
                <div
                  key={index}
                  className="w-12 h-12 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 rounded-lg text-lg font-bold text-blue-600 dark:text-blue-400"
                >
                  {num}
                </div>
              ))}
            </div>
          </div>

          {stats && (
            <div className="mt-6 card">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                Statistics
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-500">Minimum</div>
                  <div className="text-xl font-bold">{stats.min}</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-500">Maximum</div>
                  <div className="text-xl font-bold">{stats.max}</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-500">Average</div>
                  <div className="text-xl font-bold">{stats.avg.toFixed(2)}</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-500">Sum</div>
                  <div className="text-xl font-bold">{stats.sum}</div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </CalculatorLayout>
  );
}