import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ExponentCalculator() {
  const [base, setBase] = useState<number>(2);
  const [exponent, setExponent] = useState<number>(3);

  const result = useMemo(() => {
    const power = Math.pow(base, exponent);
    const square = Math.pow(base, 2);
    const cube = Math.pow(base, 3);
    const sqrt = Math.sqrt(base);
    const cbrt = Math.cbrt(base);

    return {
      power,
      square,
      cube,
      sqrt,
      cbrt,
    };
  }, [base, exponent]);

  return (
    <CalculatorLayout
      title="Exponent Calculator"
      description="Calculate powers, squares, cubes, and roots"
      icon="🔢"
      results={[
        { label: `${base}^${exponent}`, value: result.power.toLocaleString(), primary: true },
        { label: `${base}²`, value: result.square.toLocaleString() },
        { label: `${base}³`, value: result.cube.toLocaleString() },
        { label: `√${base}`, value: result.sqrt.toFixed(6) },
        { label: `∛${base}`, value: result.cbrt.toFixed(6) },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Base (b)</label>
          <input
            type="number"
            value={base}
            onChange={(e) => setBase(Number(e.target.value))}
            className="input-field"
            placeholder="2"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Exponent (n)</label>
          <input
            type="number"
            value={exponent}
            onChange={(e) => setExponent(Number(e.target.value))}
            className="input-field"
            placeholder="3"
            step="0.1"
          />
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Results
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">b<sup>n</sup></div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.power.toLocaleString()}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">b²</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{result.square.toLocaleString()}</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">b³</div>
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.cube.toLocaleString()}</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">√b</div>
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{result.sqrt.toFixed(6)}</div>
          </div>
          <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">∛b</div>
            <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{result.cbrt.toFixed(6)}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Exponent Rules
        </h3>
        <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Product Rule:</span>
            <span className="font-mono">b<sup>m</sup> × b<sup>n</sup> = b<sup>m+n</sup></span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Quotient Rule:</span>
            <span className="font-mono">b<sup>m</sup> / b<sup>n</sup> = b<sup>m-n</sup></span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Power Rule:</span>
            <span className="font-mono">(b<sup>m</sup>)<sup>n</sup> = b<sup>m×n</sup></span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Negative Exponent:</span>
            <span className="font-mono">b<sup>-n</sup> = 1/b<sup>n</sup></span>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}