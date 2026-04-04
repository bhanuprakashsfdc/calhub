import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function HexCalculator() {
  const [hex1, setHex1] = useState<string>('1A');
  const [hex2, setHex2] = useState<string>('2B');
  const [operation, setOperation] = useState<'add' | 'subtract' | 'multiply' | 'divide'>('add');

  const result = useMemo(() => {
    const num1 = parseInt(hex1, 16);
    const num2 = parseInt(hex2, 16);

    if (isNaN(num1) || isNaN(num2)) return null;

    let decimalResult: number;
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
      default:
        decimalResult = 0;
    }

    const hexResult = decimalResult.toString(16).toUpperCase();
    const binaryResult = decimalResult.toString(2);

    return {
      num1,
      num2,
      decimalResult,
      hexResult,
      binaryResult,
      operationSymbol,
    };
  }, [hex1, hex2, operation]);

  const toBinary = (dec: number) => dec.toString(2);
  const toOctal = (dec: number) => dec.toString(8);

  return (
    <CalculatorLayout
      title="Hex Calculator"
      description="Perform arithmetic operations on hexadecimal numbers"
      icon="🔠"
      results={result ? [
        { label: 'Hex Result', value: result.hexResult, primary: true },
        { label: 'Decimal Result', value: result.decimalResult.toString() },
        { label: 'Binary Result', value: result.binaryResult },
      ] : [{ label: 'Error', value: 'Invalid hex input or division by zero', primary: true }]}
    >
      <div className="mb-4">
        <label className="label">Operation</label>
        <div className="flex flex-wrap gap-2">
          {(['add', 'subtract', 'multiply', 'divide'] as const).map((op) => (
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
          <label className="label">Hex Number 1</label>
          <input
            type="text"
            value={hex1}
            onChange={(e) => setHex1(e.target.value.replace(/[^0-9A-Fa-f]/g, '').toUpperCase())}
            className="input-field font-mono uppercase"
            placeholder="1A"
          />
          <div className="text-xs text-gray-500 mt-1">= {parseInt(hex1, 16) || 0} in decimal</div>
        </div>
        <div>
          <label className="label">Hex Number 2</label>
          <input
            type="text"
            value={hex2}
            onChange={(e) => setHex2(e.target.value.replace(/[^0-9A-Fa-f]/g, '').toUpperCase())}
            className="input-field font-mono uppercase"
            placeholder="2B"
          />
          <div className="text-xs text-gray-500 mt-1">= {parseInt(hex2, 16) || 0} in decimal</div>
        </div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Calculation Details
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <span className="text-gray-600 dark:text-gray-400">Hex:</span>
                <span className="font-mono text-lg">{hex1} {result.operationSymbol} {hex2} = {result.hexResult}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <span className="text-gray-600 dark:text-gray-400">Decimal:</span>
                <span className="font-mono text-lg">{result.num1} {result.operationSymbol} {result.num2} = {result.decimalResult}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <span className="text-gray-600 dark:text-gray-400">Binary:</span>
                <span className="font-mono text-lg">{toBinary(result.num1)} {result.operationSymbol} {toBinary(result.num2)} = {result.binaryResult}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Number System Conversions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">Decimal</div>
                <div className="text-xl font-bold">{result.decimalResult}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">Hexadecimal</div>
                <div className="text-xl font-bold">{result.hexResult}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">Binary</div>
                <div className="text-xl font-bold">{result.binaryResult}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">Octal</div>
                <div className="text-xl font-bold">{toOctal(result.decimalResult)}</div>
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}