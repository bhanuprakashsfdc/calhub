import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  roman: string;
  arabic: number;
  isValid: boolean;
  error?: string;
}

export default function RomanNumeralConverter() {
  const [input, setInput] = useState('2024');
  const [mode, setMode] = useState<'toRoman' | 'toArabic'>('toRoman');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (mode === 'toRoman') {
      const num = parseInt(input);
      if (isNaN(num) || num < 1 || num > 3999) {
        setResult({ roman: '', arabic: 0, isValid: false, error: 'Enter a number between 1 and 3999' });
        return;
      }
      
      const roman = toRoman(num);
      setResult({ roman, arabic: num, isValid: true });
    } else {
      const roman = input.toUpperCase().trim();
      if (!roman || !/^[IVXLCDM]+$/.test(roman)) {
        setResult({ roman: '', arabic: 0, isValid: false, error: 'Enter a valid Roman numeral (I, V, X, L, C, D, M)' });
        return;
      }
      
      const arabic = fromRoman(roman);
      setResult({ roman, arabic, isValid: true });
    }
  }, [input, mode]);

  return (
    <CalculatorLayout
      title="Roman Numeral Converter"
      description="Convert between Arabic numbers and Roman numerals."
      icon="🏛️"
      results={result ? [
        { label: mode === 'toRoman' ? 'Roman Numeral' : 'Arabic Number', value: mode === 'toRoman' ? result.roman : result.arabic.toString(), primary: true },
        { label: mode === 'toRoman' ? 'Arabic Number' : 'Roman Numeral', value: mode === 'toRoman' ? result.arabic.toString() : result.roman },
      ] : []}
    >
      <div className="mb-4">
        <label className="label">Conversion Mode</label>
        <div className="flex gap-2">
          <button
            type="button"
            className={`btn ${mode === 'toRoman' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setMode('toRoman'); setInput('2024'); }}
          >
            Number → Roman
          </button>
          <button
            type="button"
            className={`btn ${mode === 'toArabic' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setMode('toArabic'); setInput('MMXXIV'); }}
          >
            Roman → Number
          </button>
        </div>
      </div>
      
      <div>
        <label className="label">{mode === 'toRoman' ? 'Enter a Number (1-3999)' : 'Enter a Roman Numeral'}</label>
        <input
          type={mode === 'toRoman' ? 'number' : 'text'}
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === 'toRoman' ? 'e.g., 2024' : 'e.g., MMXXIV'}
        />
      </div>
      
      {result && !result.isValid && result.error && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-800 dark:text-red-200">{result.error}</p>
        </div>
      )}
      
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Roman Numeral Reference:</h4>
        <div className="grid grid-cols-3 gap-2 text-xs text-gray-600 dark:text-gray-400">
          <div>I = 1</div>
          <div>V = 5</div>
          <div>X = 10</div>
          <div>L = 50</div>
          <div>C = 100</div>
          <div>D = 500</div>
          <div>M = 1000</div>
        </div>
      </div>
    </CalculatorLayout>
  );
}

function toRoman(num: number): string {
  const romanNumerals: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];
  
  let result = '';
  for (const [value, numeral] of romanNumerals) {
    while (num >= value) {
      result += numeral;
      num -= value;
    }
  }
  return result;
}

function fromRoman(roman: string): number {
  const values: Record<string, number> = {
    I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000
  };
  
  let result = 0;
  let prevValue = 0;
  
  for (let i = roman.length - 1; i >= 0; i--) {
    const value = values[roman[i]];
    if (value < prevValue) {
      result -= value;
    } else {
      result += value;
    }
    prevValue = value;
  }
  
  return result;
}