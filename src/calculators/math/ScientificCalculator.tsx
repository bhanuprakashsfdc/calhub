import { useState, useCallback } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ScientificCalculator() {
  const [display, setDisplay] = useState<string>('0');
  const [expression, setExpression] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [isRadians, setIsRadians] = useState<boolean>(true);
  const [history, setHistory] = useState<string[]>([]);

  const handleNumber = useCallback((num: string) => {
    if (display === '0' && num !== '.') {
      setDisplay(num);
    } else if (num === '.' && display.includes('.')) {
      return;
    } else {
      setDisplay(display + num);
    }
  }, [display]);

  const handleOperator = useCallback((op: string) => {
    setExpression(expression + display + ' ' + op + ' ');
    setDisplay('0');
  }, [display, expression]);

  const handleFunction = useCallback((func: string) => {
    const value = parseFloat(display);
    let calcValue = value;

    // Convert to radians if needed for trig functions
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const angleValue = isRadians ? value : toRad(value);

    switch (func) {
      case 'sin':
        calcValue = Math.sin(angleValue);
        break;
      case 'cos':
        calcValue = Math.cos(angleValue);
        break;
      case 'tan':
        calcValue = Math.tan(angleValue);
        break;
      case 'asin':
        calcValue = isRadians ? Math.asin(value) : (Math.asin(value) * 180) / Math.PI;
        break;
      case 'acos':
        calcValue = isRadians ? Math.acos(value) : (Math.acos(value) * 180) / Math.PI;
        break;
      case 'atan':
        calcValue = isRadians ? Math.atan(value) : (Math.atan(value) * 180) / Math.PI;
        break;
      case 'log':
        calcValue = Math.log10(value);
        break;
      case 'ln':
        calcValue = Math.log(value);
        break;
      case 'sqrt':
        calcValue = Math.sqrt(value);
        break;
      case 'cbrt':
        calcValue = Math.cbrt(value);
        break;
      case 'x²':
        calcValue = Math.pow(value, 2);
        break;
      case 'x³':
        calcValue = Math.pow(value, 3);
        break;
      case '1/x':
        calcValue = 1 / value;
        break;
      case 'abs':
        calcValue = Math.abs(value);
        break;
      case 'floor':
        calcValue = Math.floor(value);
        break;
      case 'ceil':
        calcValue = Math.ceil(value);
        break;
      case 'round':
        calcValue = Math.round(value);
        break;
      case 'exp':
        calcValue = Math.exp(value);
        break;
      case '10^x':
        calcValue = Math.pow(10, value);
        break;
      case 'sign':
        calcValue = Math.sign(value);
        break;
      case 'π':
        calcValue = Math.PI;
        break;
      case 'e':
        calcValue = Math.E;
        break;
      case 'rand':
        calcValue = Math.random();
        break;
      case 'fact':
        calcValue = factorial(Math.floor(value));
        break;
      case '+/-':
        calcValue = -value;
        break;
      case '%':
        calcValue = value / 100;
        break;
    }

    const resultStr = Number.isNaN(calcValue) ? 'Error' : String(parseFloat(calcValue.toPrecision(12)));
    setDisplay(resultStr);
    setResult(resultStr);

    // Add to history
    const historyEntry = `${func}(${value}) = ${resultStr}`;
    setHistory(prev => [historyEntry, ...prev.slice(0, 9)]);
  }, [display, isRadians]);

  const factorial = (n: number): number => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    if (n > 170) return Infinity;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  };

  const handleEquals = useCallback(() => {
    try {
      const fullExpression = expression + display;
      // Safe evaluation - only allow numbers and basic operators
      const sanitized = fullExpression.replace(/[^0-9+\-*/().^ ]/g, '');
      // Replace ^ with ** for exponentiation
      const jsExpression = sanitized.replace(/\^/g, '**');
      
      // Use Function constructor for safer evaluation
      const evalResult = new Function('return ' + jsExpression)();
      const resultStr = Number.isNaN(evalResult) ? 'Error' : String(parseFloat(evalResult.toPrecision(12)));
      
      setExpression(fullExpression + ' = ');
      setDisplay(resultStr);
      setResult(resultStr);

      // Add to history
      const historyEntry = `${fullExpression} = ${resultStr}`;
      setHistory(prev => [historyEntry, ...prev.slice(0, 9)]);
    } catch (e) {
      setDisplay('Error');
      setResult('Error');
    }
  }, [display, expression]);

  const handleClear = useCallback(() => {
    setDisplay('0');
    setExpression('');
    setResult('');
  }, []);

  const handleBackspace = useCallback(() => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  }, [display]);

  const handleParenthesis = useCallback((paren: string) => {
    if (paren === '(') {
      setExpression(expression + display + ' * (');
      setDisplay('0');
    } else {
      setExpression(expression + display + ')');
      setDisplay('0');
    }
  }, [display, expression]);

  const copyResult = useCallback(() => {
    if (result) {
      navigator.clipboard.writeText(result);
    }
  }, [result]);

  const scientificButtons = [
    [
      { label: 'sin', type: 'function', value: 'sin' },
      { label: 'cos', type: 'function', value: 'cos' },
      { label: 'tan', type: 'function', value: 'tan' },
      { label: 'log', type: 'function', value: 'log' },
      { label: 'ln', type: 'function', value: 'ln' },
    ],
    [
      { label: 'asin', type: 'function', value: 'asin' },
      { label: 'acos', type: 'function', value: 'acos' },
      { label: 'atan', type: 'function', value: 'atan' },
      { label: 'π', type: 'function', value: 'π' },
      { label: 'e', type: 'function', value: 'e' },
    ],
    [
      { label: 'x²', type: 'function', value: 'x²' },
      { label: 'x³', type: 'function', value: 'x³' },
      { label: 'xʸ', type: 'operator', value: '^' },
      { label: '√', type: 'function', value: 'sqrt' },
      { label: '∛', type: 'function', value: 'cbrt' },
    ],
    [
      { label: '1/x', type: 'function', value: '1/x' },
      { label: '|x|', type: 'function', value: 'abs' },
      { label: 'n!', type: 'function', value: 'fact' },
      { label: 'exp', type: 'function', value: 'exp' },
      { label: '10^x', type: 'function', value: '10^x' },
    ],
  ];

  const numberButtons = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '-'],
    ['0', '.', '±', '+'],
  ];

  return (
    <CalculatorLayout
      title="Scientific Calculator"
      description="Advanced scientific calculator with trigonometric, logarithmic, and exponential functions"
      icon="🧮"
      results={result && result !== 'Error' ? [
        { label: 'Result', value: result, primary: true },
      ] : []}
    >
      <div className="space-y-4">
        {/* Mode Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Angle Mode:</span>
          <button
            onClick={() => setIsRadians(!isRadians)}
            className="px-4 py-1 rounded-lg text-sm font-medium transition-colors bg-primary-600 text-white"
          >
            {isRadians ? 'Radians' : 'Degrees'}
          </button>
        </div>

        {/* Display */}
        <div className="bg-gray-900 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1 h-6 overflow-hidden">
            {expression}
          </div>
          <div className="text-white text-3xl font-mono text-right overflow-hidden">
            {display}
          </div>
        </div>

        {/* Scientific Functions */}
        <div className="space-y-2">
          {scientificButtons.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-5 gap-2">
              {row.map((btn) => (
                <button
                  key={btn.label}
                  onClick={() => {
                    if (btn.type === 'function') {
                      handleFunction(btn.value);
                    } else {
                      handleOperator(btn.value);
                    }
                  }}
                  className="px-2 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={handleClear}
            className="px-4 py-3 bg-red-100 dark:bg-red-900/30 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
          >
            AC
          </button>
          <button
            onClick={handleBackspace}
            className="px-4 py-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-sm font-medium text-yellow-600 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-yellow-900/50 transition-colors"
          >
            ⌫
          </button>
          <button
            onClick={() => handleParenthesis('(')}
            className="px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            (
          </button>
          <button
            onClick={() => handleParenthesis(')')}
            className="px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            )
          </button>
        </div>

        {/* Number Pad */}
        <div className="space-y-2">
          {numberButtons.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-4 gap-2">
              {row.map((btn) => (
                <button
                  key={btn}
                  onClick={() => {
                    if (['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(btn)) {
                      handleNumber(btn);
                    } else if (btn === '.') {
                      handleNumber('.');
                    } else if (btn === '±') {
                      handleFunction('+/-');
                    } else {
                      handleOperator(btn);
                    }
                  }}
                  className={`px-4 py-3 rounded-lg text-lg font-medium transition-colors ${
                    ['÷', '×', '-', '+'].includes(btn)
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Equals and Copy */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleEquals}
            className="px-4 py-3 bg-green-600 text-white rounded-lg text-lg font-medium hover:bg-green-700 transition-colors"
          >
            =
          </button>
          <button
            onClick={copyResult}
            disabled={!result}
            className="px-4 py-3 bg-gray-600 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            📋 Copy Result
          </button>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
              History
            </h3>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {history.map((entry, index) => (
                <div key={index} className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                  {entry}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </CalculatorLayout>
  );
}