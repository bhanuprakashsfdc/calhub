import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RootCalculator() {
  const [radicand, setRadicand] = useState<number>(8);
  const [index, setIndex] = useState<number>(3);

  const result = useMemo(() => {
    if (radicand < 0 && index % 2 === 0) return null;
    
    const root = Math.pow(radicand, 1 / index);
    const squareRoot = Math.sqrt(radicand);
    const cubeRoot = Math.cbrt(radicand);
    const fourthRoot = Math.pow(radicand, 1/4);

    return {
      root,
      squareRoot,
      cubeRoot,
      fourthRoot,
    };
  }, [radicand, index]);

  return (
    <CalculatorLayout
      title="Root Calculator"
      description="Calculate nth root of any number"
      icon="🌿"
      results={result ? [
        { label: `√[${index}]${radicand}`, value: result.root.toFixed(6), primary: true },
        { label: `√${radicand}`, value: result.squareRoot.toFixed(6) },
        { label: `∛${radicand}`, value: result.cubeRoot.toFixed(6) },
        { label: `∜${radicand}`, value: result.fourthRoot.toFixed(6) },
      ] : [{ label: 'Error', value: 'Even roots of negative numbers are not real', primary: true }]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Radicand (number)</label>
          <input
            type="number"
            value={radicand}
            onChange={(e) => setRadicand(Number(e.target.value))}
            className="input-field"
            placeholder="8"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Index (root degree)</label>
          <input
            type="number"
            value={index}
            onChange={(e) => setIndex(Math.max(2, Number(e.target.value)))}
            className="input-field"
            placeholder="3"
            min="2"
          />
        </div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Root Results
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{index}th Root</div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.root.toFixed(6)}</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Square Root</div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{result.squareRoot.toFixed(6)}</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Cube Root</div>
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.cubeRoot.toFixed(6)}</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Fourth Root</div>
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{result.fourthRoot.toFixed(6)}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
              Formula
            </h3>
            <div className="text-center py-2">
              <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">
                {index}√{radicand} = {result.root.toFixed(6)}
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                Because: {result.root.toFixed(4)}<sup>{index}</sup> ≈ {radicand}
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}