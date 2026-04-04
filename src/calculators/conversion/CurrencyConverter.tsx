import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');

  // Mock exchange rates (in real app, these would come from an API)
  const rates: Record<string, number> = {
    USD: 1, EUR: 0.85, GBP: 0.73, JPY: 110.0, CAD: 1.25, AUD: 1.35, CHF: 0.92, CNY: 6.45, INR: 74.5, MXN: 20.0,
  };

  const result = useMemo(() => {
    const fromRate = rates[fromCurrency] || 1;
    const toRate = rates[toCurrency] || 1;
    const converted = (amount / fromRate) * toRate;
    return { converted, fromRate, toRate };
  }, [amount, fromCurrency, toCurrency]);

  return (
    <CalculatorLayout
      title="Currency Converter"
      description="Convert between major world currencies"
      icon="💱"
      results={[
        { label: `${toCurrency}`, value: result.converted.toFixed(2), primary: true },
        { label: 'Rate', value: `1 ${fromCurrency} = ${(result.toRate / result.fromRate).toFixed(4)} ${toCurrency}` },
      ]}
    >
      <div className="grid grid-cols-3 gap-4">
        <div><label className="label">Amount</label><input type="number" value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100" min="0" /></div>
        <div><label className="label">From</label><select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} className="input-field">{Object.keys(rates).map(c => <option key={c} value={c}>{c}</option>)}</select></div>
        <div><label className="label">To</label><select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className="input-field">{Object.keys(rates).map(c => <option key={c} value={c}>{c}</option>)}</select></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Conversion Result</h3>
        <div className="text-center py-4">
          <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
            {result.converted.toFixed(2)} {toCurrency}
          </div>
          <div className="text-sm text-gray-500 mt-2">
            {amount} {fromCurrency} = {result.converted.toFixed(2)} {toCurrency}
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">Popular Conversions</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {Object.entries(rates).filter(([k]) => k !== fromCurrency).slice(0, 6).map(([currency, rate]) => (
            <div key={currency} className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded">
              <span>1 {fromCurrency}</span>
              <span className="font-mono">{(rate / rates[fromCurrency]).toFixed(4)} {currency}</span>
            </div>
          ))}
        </div>
      </div>
    </CalculatorLayout>
  );
}