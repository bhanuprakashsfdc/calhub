import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function BasicCalculator() {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);
  const [result, setResult] = useState<string | null>(null);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
    setResult(null);
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
    setResult(null);
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(-value));
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(display);
    } else if (operation) {
      const currentValue = parseFloat(previousValue);
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(String(newValue));
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
    setResult(null);
  };

  const calculate = (left: number, right: number, op: string): number => {
    switch (op) {
      case '+': return left + right;
      case '-': return left - right;
      case '×': return left * right;
      case '÷': return right !== 0 ? left / right : NaN;
      default: return right;
    }
  };

  const handleEquals = () => {
    if (!operation || previousValue === null) return;

    const inputValue = parseFloat(display);
    const currentValue = parseFloat(previousValue);
    const newValue = calculate(currentValue, inputValue, operation);

    setResult(`${currentValue} ${operation} ${inputValue} = ${newValue}`);
    setDisplay(String(newValue));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  const buttons = [
    { label: 'C', onClick: clear, className: 'bg-red-500 hover:bg-red-600 text-white' },
    { label: '±', onClick: toggleSign, className: 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500' },
    { label: '%', onClick: inputPercent, className: 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500' },
    { label: '÷', onClick: () => performOperation('÷'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    { label: '7', onClick: () => inputDigit('7'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '8', onClick: () => inputDigit('8'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '9', onClick: () => inputDigit('9'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '×', onClick: () => performOperation('×'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    { label: '4', onClick: () => inputDigit('4'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '5', onClick: () => inputDigit('5'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '6', onClick: () => inputDigit('6'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '−', onClick: () => performOperation('-'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    { label: '1', onClick: () => inputDigit('1'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '2', onClick: () => inputDigit('2'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '3', onClick: () => inputDigit('3'), className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '+', onClick: () => performOperation('+'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    { label: '0', onClick: () => inputDigit('0'), className: 'col-span-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '.', onClick: inputDecimal, className: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' },
    { label: '=', onClick: handleEquals, className: 'bg-blue-500 hover:bg-blue-600 text-white' },
  ];

  return (
    <CalculatorLayout
      title="Basic Calculator"
      description="Simple arithmetic calculator for everyday calculations"
      icon="🔢"
      results={result ? [{ label: 'Result', value: result, primary: true }] : []}
    >
      <div className="max-w-sm mx-auto">
        {/* Display */}
        <div className="bg-gray-900 dark:bg-black rounded-t-2xl p-6 mb-1">
          <div className="text-right">
            {previousValue && operation && (
              <div className="text-gray-500 text-sm mb-1">
                {previousValue} {operation}
              </div>
            )}
            <div className="text-white text-4xl font-light truncate">
              {display}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-1 bg-gray-800 dark:bg-gray-900 rounded-b-2xl overflow-hidden">
          {buttons.map((btn) => (
            <button
              key={btn.label}
              onClick={btn.onClick}
              className={`py-4 text-xl font-medium transition-colors ${btn.className} ${
                btn.label === '0' ? 'col-span-2' : ''
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard shortcuts info */}
      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
          Keyboard Shortcuts
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600 dark:text-gray-400">
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">0-9</kbd> Input numbers</div>
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">+</kbd> Addition</div>
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">-</kbd> Subtraction</div>
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">*</kbd> Multiplication</div>
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">/</kbd> Division</div>
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">Enter</kbd> Equals</div>
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">Esc</kbd> Clear</div>
          <div><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">.</kbd> Decimal</div>
        </div>
      </div>
    </CalculatorLayout>
  );
}