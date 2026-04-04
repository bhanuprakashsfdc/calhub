import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function FractionCalculator() {
  const [operation, setOperation] = useState<'add' | 'subtract' | 'multiply' | 'divide'>('add');
  const [num1, setNum1] = useState<number>(1);
  const [den1, setDen1] = useState<number>(2);
  const [num2, setNum2] = useState<number>(1);
  const [den2, setDen2] = useState<number>(4);
  const [result, setResult] = useState<any>(null);

  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
  };

  const lcm = (a: number, b: number): number => {
    return Math.abs(a * b) / gcd(a, b);
  };

  const simplify = (num: number, den: number) => {
    const divisor = gcd(Math.abs(num), Math.abs(den));
    return { num: num / divisor, den: den / divisor };
  };

  const calculate = () => {
    if (den1 === 0 || den2 === 0) {
      setResult({ error: 'Denominator cannot be zero' });
      return;
    }

    let resultNum: number;
    let resultDen: number;

    switch (operation) {
      case 'add':
        resultDen = lcm(den1, den2);
        resultNum = (num1 * (resultDen / den1)) + (num2 * (resultDen / den2));
        break;
      case 'subtract':
        resultDen = lcm(den1, den2);
        resultNum = (num1 * (resultDen / den1)) - (num2 * (resultDen / den2));
        break;
      case 'multiply':
        resultNum = num1 * num2;
        resultDen = den1 * den2;
        break;
      case 'divide':
        if (num2 === 0) {
          setResult({ error: 'Cannot divide by zero' });
          return;
        }
        resultNum = num1 * den2;
        resultDen = den1 * num2;
        break;
      default:
        return;
    }

    const simplified = simplify(resultNum, resultDen);
    const decimal = resultNum / resultDen;
    const percentage = decimal * 100;

    // Convert to mixed number if improper fraction
    let mixedWhole = 0;
    let mixedNum = Math.abs(simplified.num);
    const mixedDen = Math.abs(simplified.den);
    if (Math.abs(simplified.num) >= Math.abs(simplified.den)) {
      mixedWhole = Math.floor(Math.abs(simplified.num) / Math.abs(simplified.den));
      mixedNum = Math.abs(simplified.num) % Math.abs(simplified.den);
    }

    setResult({
      resultNum,
      resultDen,
      simplifiedNum: simplified.num,
      simplifiedDen: simplified.den,
      decimal: Math.round(decimal * 1000000) / 1000000,
      percentage: Math.round(percentage * 100) / 100,
      mixedWhole,
      mixedNum,
      mixedDen,
      isMixed: mixedWhole > 0 && mixedNum > 0,
    });
  };

  const formatFraction = (num: number, den: number) => {
    if (den === 1) return `${num}`;
    return `${num}/${den}`;
  };

  return (
    <CalculatorLayout
      title="Fraction Calculator"
      description="Add, subtract, multiply, and divide fractions with step-by-step solutions"
      icon="🍰"
      results={result && !result.error ? [
        { label: 'Result (Simplified)', value: formatFraction(result.simplifiedNum, result.simplifiedDen), primary: true },
        { label: 'Decimal', value: `${result.decimal}` },
        { label: 'Percentage', value: `${result.percentage}%` },
        ...(result.isMixed ? [{ label: 'Mixed Number', value: `${result.mixedWhole} ${result.mixedNum}/${result.mixedDen}` }] : []),
      ] : result?.error ? [{ label: 'Error', value: result.error, primary: true }] : []}
    >
      <div className="mb-4">
        <label className="label">Operation</label>
        <div className="flex flex-wrap gap-2">
          {(['add', 'subtract', 'multiply', 'divide'] as const).map((op) => (
            <button
              key={op}
              type="button"
              onClick={() => setOperation(op)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                operation === op ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {op === 'add' ? '+ Add' : op === 'subtract' ? '− Subtract' : op === 'multiply' ? '× Multiply' : '÷ Divide'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mb-6">
        {/* First Fraction */}
        <div className="flex flex-col items-center">
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value))}
            className="input-field w-24 text-center"
            placeholder="Num"
          />
          <div className="w-24 h-px bg-gray-300 dark:bg-gray-600 my-2"></div>
          <input
            type="number"
            value={den1}
            onChange={(e) => setDen1(Number(e.target.value) || 1)}
            className="input-field w-24 text-center"
            placeholder="Den"
          />
        </div>

        {/* Operation Symbol */}
        <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">
          {operation === 'add' ? '+' : operation === 'subtract' ? '−' : operation === 'multiply' ? '×' : '÷'}
        </div>

        {/* Second Fraction */}
        <div className="flex flex-col items-center">
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value))}
            className="input-field w-24 text-center"
            placeholder="Num"
          />
          <div className="w-24 h-px bg-gray-300 dark:bg-gray-600 my-2"></div>
          <input
            type="number"
            value={den2}
            onChange={(e) => setDen2(Number(e.target.value) || 1)}
            className="input-field w-24 text-center"
            placeholder="Den"
          />
        </div>

        {/* Equals */}
        <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">=</div>

        {/* Calculate Button */}
        <button
          onClick={calculate}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Calculate
        </button>
      </div>

      {result && !result.error && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Calculation Details
          </h3>
          <div className="space-y-4">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Original Result</div>
              <div className="text-xl font-mono text-gray-900 dark:text-white">
                {result.resultNum} / {result.resultDen}
              </div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Simplified Fraction</div>
              <div className="text-xl font-mono text-green-600 dark:text-green-400">
                {formatFraction(result.simplifiedNum, result.simplifiedDen)}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Decimal</div>
                <div className="text-xl font-mono text-blue-600 dark:text-blue-400">
                  {result.decimal}
                </div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Percentage</div>
                <div className="text-xl font-mono text-purple-600 dark:text-purple-400">
                  {result.percentage}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {result && result.error && (
        <div className="mt-6 card bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <div className="text-red-600 dark:text-red-400 text-center py-4">
            <span className="text-2xl">⚠️</span>
            <p className="mt-2 font-medium">{result.error}</p>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}