import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function LogCalculator() {
  const [value, setValue] = useState<number>(100);
  const [base, setBase] = useState<number>(10);

  const result = useMemo(() => {
    if (value <= 0 || base <= 0 || base === 1) return null;
    
    const logBase = Math.log(value) / Math.log(base);
    const log10 = Math.log10(value);
    const ln = Math.log(value);
    const log2 = Math.log2(value);

    return {
      logBase,
      log10,
      ln,
      log2,
    };
  }, [value, base]);

  return (
    <CalculatorLayout
      title="Logarithm Calculator"
      description="Calculate logarithms with any base"
      icon="📊"
      results={result ? [
        { label: `log${base}(${value})`, value: result.logBase.toFixed(6), primary: true },
        { label: `log₁₀(${value})`, value: result.log10.toFixed(6) },
        { label: `ln(${value})`, value: result.ln.toFixed(6) },
        { label: `log₂(${value})`, value: result.log2.toFixed(6) },
      ] : [{ label: 'Error', value: 'Invalid input (value must be > 0, base must be > 0 and ≠ 1)', primary: true }]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Value (x)</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="input-field"
            placeholder="100"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Base (b)</label>
          <input
            type="number"
            value={base}
            onChange={(e) => setBase(Number(e.target.value))}
            className="input-field"
            placeholder="10"
            step="0.1"
          />
        </div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              All Logarithm Values
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">log<sub>{base}</sub>({value})</div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.logBase.toFixed(6)}</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">log₁₀({value})</div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{result.log10.toFixed(6)}</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">ln({value})</div>
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.ln.toFixed(6)}</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">log₂({value})</div>
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{result.log2.toFixed(6)}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
              Logarithm Formula
            </h3>
            <div className="text-center py-2">
              <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">
                log<sub>{base}</sub>({value}) = {result.logBase.toFixed(4)}
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                Because: {base}<sup>{result.logBase.toFixed(4)}</sup> ≈ {value}
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Logarithm Properties
            </h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <span>Product Rule:</span>
                <span className="font-mono">log<sub>b</sub>(xy) = log<sub>b</sub>(x) + log<sub>b</sub>(y)</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <span>Quotient Rule:</span>
                <span className="font-mono">log<sub>b</sub>(x/y) = log<sub>b</sub>(x) - log<sub>b</sub>(y)</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <span>Power Rule:</span>
                <span className="font-mono">log<sub>b</sub>(x<sup>n</sup>) = n × log<sub>b</sub>(x)</span>
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}