import { useState, useEffect, useCallback } from 'react';

interface PercentageResult {
  result: number;
  formula: string;
}

type CalculationType = 'percentage-of' | 'what-percent' | 'percentage-change';

export default function PercentageCalculator() {
  const [calcType, setCalcType] = useState<CalculationType>('percentage-of');
  const [value1, setValue1] = useState<number>(20);
  const [value2, setValue2] = useState<number>(100);
  const [result, setResult] = useState<PercentageResult | null>(null);

  const calculate = useCallback(() => {
    let res: number;
    let formula: string;

    switch (calcType) {
      case 'percentage-of':
        // What is X% of Y?
        if (value1 === 0 || value2 === 0) {
          setResult(null);
          return;
        }
        res = (value1 / 100) * value2;
        formula = `(${value1} / 100) × ${value2} = ${res.toFixed(2)}`;
        break;

      case 'what-percent':
        // X is what percent of Y?
        if (value1 === 0 || value2 === 0) {
          setResult(null);
          return;
        }
        res = (value1 / value2) * 100;
        formula = `(${value1} / ${value2}) × 100 = ${res.toFixed(2)}%`;
        break;

      case 'percentage-change':
        // Percentage increase/decrease from X to Y
        if (value1 === 0) {
          setResult(null);
          return;
        }
        res = ((value2 - value1) / Math.abs(value1)) * 100;
        const direction = res >= 0 ? 'increase' : 'decrease';
        formula = `((${value2} - ${value1}) / |${value1}|) × 100 = ${res.toFixed(2)}% ${direction}`;
        break;

      default:
        setResult(null);
        return;
    }

    setResult({
      result: Math.round(res * 100) / 100,
      formula,
    });
  }, [calcType, value1, value2]);

  useEffect(() => {
    calculate();
  }, [calculate]);

  const getCalculationTypeLabel = (type: CalculationType) => {
    switch (type) {
      case 'percentage-of':
        return 'What is X% of Y?';
      case 'what-percent':
        return 'X is what % of Y?';
      case 'percentage-change':
        return '% Increase/Decrease';
    }
  };

  return (
    <div className="space-y-6">
      {/* Calculation Type Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['percentage-of', 'what-percent', 'percentage-change'] as CalculationType[]).map(
          (type) => (
            <button
              key={type}
              onClick={() => setCalcType(type)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                calcType === type
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
              }`}
            >
              {getCalculationTypeLabel(type)}
            </button>
          )
        )}
      </div>

      {/* Inputs based on calculation type */}
      {calcType === 'percentage-of' && (
        <>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Percentage (%)
            </label>
            <input
              type="number"
              value={value1}
              onChange={(e) => setValue1(Number(e.target.value))}
              className="input-field"
              placeholder="Enter percentage"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Of Value
            </label>
            <input
              type="number"
              value={value2}
              onChange={(e) => setValue2(Number(e.target.value))}
              className="input-field"
              placeholder="Enter value"
            />
          </div>
        </>
      )}

      {calcType === 'what-percent' && (
        <>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Part (X)
            </label>
            <input
              type="number"
              value={value1}
              onChange={(e) => setValue1(Number(e.target.value))}
              className="input-field"
              placeholder="Enter part value"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Whole (Y)
            </label>
            <input
              type="number"
              value={value2}
              onChange={(e) => setValue2(Number(e.target.value))}
              className="input-field"
              placeholder="Enter whole value"
            />
          </div>
        </>
      )}

      {calcType === 'percentage-change' && (
        <>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Original Value (X)
            </label>
            <input
              type="number"
              value={value1}
              onChange={(e) => setValue1(Number(e.target.value))}
              className="input-field"
              placeholder="Enter original value"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              New Value (Y)
            </label>
            <input
              type="number"
              value={value2}
              onChange={(e) => setValue2(Number(e.target.value))}
              className="input-field"
              placeholder="Enter new value"
            />
          </div>
        </>
      )}

      {/* Results */}
      {result && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="text-center mb-6">
            <div className="text-sm text-slate-400 mb-1">Result</div>
            <div className="text-4xl font-bold text-white">
              {calcType === 'what-percent' || calcType === 'percentage-change'
                ? `${result.result}%`
                : result.result}
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="text-sm text-slate-400 mb-2">Formula</div>
            <div className="text-lg font-mono text-accent-400">{result.formula}</div>
          </div>
        </div>
      )}
    </div>
  );
}