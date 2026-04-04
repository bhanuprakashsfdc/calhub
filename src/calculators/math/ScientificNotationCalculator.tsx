import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ScientificNotationCalculator() {
  const [number, setNumber] = useState<number>(123456789);

  const result = useMemo(() => {
    if (number === 0) return { scientific: '0 × 10⁰', eNotation: '0e0', decimal: '0' };
    
    const exponent = Math.floor(Math.log10(Math.abs(number)));
    const coefficient = number / Math.pow(10, exponent);
    
    return {
      scientific: `${coefficient.toFixed(4)} × 10^${exponent}`,
      eNotation: `${coefficient.toFixed(4)}e${exponent}`,
      decimal: number.toLocaleString(),
      wordForm: numberToWords(Math.abs(Math.round(number))),
    };
  }, [number]);

  return (
    <CalculatorLayout
      title="Scientific Notation Calculator"
      description="Convert numbers to scientific notation and E-notation"
      icon="🔬"
      results={[
        { label: 'Scientific Notation', value: result.scientific, primary: true },
        { label: 'E-Notation', value: result.eNotation },
        { label: 'Decimal Form', value: result.decimal },
      ]}
    >
      <div className="mb-4">
        <label className="label">Number</label>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value))}
          className="input-field"
          placeholder="123456789"
        />
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Conversions
        </h3>
        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Scientific Notation</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono">{result.scientific}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">E-Notation</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400 font-mono">{result.eNotation}</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Decimal Form</div>
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{result.decimal}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          About Scientific Notation
        </h3>
        <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
          <p>Scientific notation expresses numbers as a coefficient times 10 raised to an exponent.</p>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>Format:</span>
            <span className="font-mono">a × 10^n (where 1 {'<='} |a| {'<'} 10)</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
            <span>E-Notation:</span>
            <span className="font-mono">aen (e.g., 1.23e5)</span>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}

function numberToWords(num: number): string {
  if (num === 0) return 'zero';
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  
  if (num < 10) return ones[num];
  if (num < 20) return teens[num - 10];
  if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 !== 0 ? '-' + ones[num % 10] : '');
  if (num < 1000) return ones[Math.floor(num / 100)] + ' hundred' + (num % 100 !== 0 ? ' ' + numberToWords(num % 100) : '');
  if (num < 1000000) return numberToWords(Math.floor(num / 1000)) + ' thousand' + (num % 1000 !== 0 ? ' ' + numberToWords(num % 1000) : '');
  return numberToWords(Math.floor(num / 1000000)) + ' million' + (num % 1000000 !== 0 ? ' ' + numberToWords(num % 1000000) : '');
}
