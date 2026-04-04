import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function BinaryCalculator() {
  const [binary1, setBinary1] = useState<string>('1010');
  const [binary2, setBinary2] = useState<string>('1100');
  const [operation, setOperation] = useState<'add' | 'subtract' | 'multiply' | 'divide' | 'and' | 'or' | 'xor'>('add');

  const result = useMemo(() => {
    const num1 = parseInt(binary1, 2);
    const num2 = parseInt(binary2, 2);

    if (isNaN(num1) || isNaN(num2)) return null;

    let decimalResult: number;
    let binaryResult: string;
    let operationSymbol = '+';

    switch (operation) {
      case 'add':
        decimalResult = num1 + num2;
        operationSymbol = '+';
        break;
      case 'subtract':
        decimalResult = num1 - num2;
        operationSymbol = '-';
        break;
      case 'multiply':
        decimalResult = num1 * num2;
        operationSymbol = '×';
        break;
      case 'divide':
        if (num2 === 0) return null;
        decimalResult = Math.floor(num1 / num2);
        operationSymbol = '÷';
        break;
      case 'and':
        decimalResult = num1 & num2;
        operationSymbol = 'AND';
        break;
      case 'or':
        decimalResult = num1 | num2;
        operationSymbol = 'OR';
        break;
      case 'xor':
        decimalResult = num1 ^ num2;
        operationSymbol = 'XOR';
        break;
      default:
        decimalResult = 0;
    }

    binaryResult = decimalResult >= 0 ? decimalResult.toString(2) : 'Negative';

    return {
      num1,
      num2,
      decimalResult,
      binaryResult,
      operationSymbol,
    };
  }, [binary1, binary2, operation]);

  return (
    <CalculatorLayout
      title="Binary Calculator"
      description="Perform arithmetic and bitwise operations on binary numbers"
      icon="🔢"
      results={result ? [
        { label: 'Binary Result', value: result.binaryResult, primary: true },
        { label: 'Decimal Result', value: result.decimalResult.toString() },
      ] : [{ label: 'Error', value: 'Invalid binary input or division by zero', primary: true }]}
    >
      <div className="mb-4">
        <label className="label">Operation</label>
        <div className="flex flex-wrap gap-2">
          {(['add', 'subtract', 'multiply', 'divide', 'and', 'or', 'xor'] as const).map((op) => (
            <button
              key={op}
              onClick={() => setOperation(op)}
              className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                operation === op ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {op}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Binary Number 1</label>
          <input
            type="text"
            value={binary1}
            onChange={(e) => setBinary1(e.target.value.replace(/[^01]/g, ''))}
            className="input-field font-mono"
            placeholder="1010"
          />
          <div className="text-xs text-gray-500 mt-1">= {parseInt(binary1, 2) || 0} in decimal</div>
        </div>
        <div>
          <label className="label">Binary Number 2</label>
          <input
            type="text"
            value={binary2}
            onChange={(e) => setBinary2(e.target.value.replace(/[^01]/g, ''))}
            className="input-field font-mono"
            placeholder="1100"
          />
          <div className="text-xs text-gray-500 mt-1">= {parseInt(binary2, 2) || 0} in decimal</div>
        </div>
      </div>

      {result && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Calculation Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
              <span className="text-gray-600 dark:text-gray-400">Binary:</span>
              <span className="font-mono text-lg">{binary1} {result.operationSymbol} {binary2} = {result.binaryResult}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
              <span className="text-gray-600 dark:text-gray-400">Decimal:</span>
              <span className="font-mono text-lg">{result.num1} {result.operationSymbol} {result.num2} = {result.decimalResult}</span>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Bitwise Operations
        </h3>
        <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>AND:</span>
            <span className="font-mono">1 if both bits are 1</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>OR:</span>
            <span className="font-mono">1 if either bit is 1</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>XOR:</span>
            <span className="font-mono">1 if bits are different</span>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}