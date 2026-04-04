import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function VATCalculator() {
  const [amount, setAmount] = useState<number>(1000);
  const [vatRate, setVatRate] = useState<number>(20);
  const [vatIncluded, setVatIncluded] = useState<boolean>(false);

  const result = useMemo(() => {
    let netAmount, vatAmount, grossAmount;
    if (vatIncluded) {
      netAmount = amount / (1 + vatRate / 100);
      vatAmount = amount - netAmount;
      grossAmount = amount;
    } else {
      netAmount = amount;
      vatAmount = amount * (vatRate / 100);
      grossAmount = amount + vatAmount;
    }
    return { netAmount, vatAmount, grossAmount };
  }, [amount, vatRate, vatIncluded]);

  return (
    <CalculatorLayout
      title="VAT Calculator"
      description="Calculate Value Added Tax (VAT) with or without tax included"
      icon="🧾"
      results={[
        { label: 'Net Amount', value: `$${result.netAmount.toFixed(2)}`, primary: false },
        { label: 'VAT Amount', value: `$${result.vatAmount.toFixed(2)}`, primary: true },
        { label: 'Gross Amount', value: `$${result.grossAmount.toFixed(2)}`, primary: true },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Amount ($)</label><input type="number" value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1000" min="0" /></div>
        <div><label className="label">VAT Rate (%)</label><input type="number" value={vatRate} onChange={(e) => setVatRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="20" min="0" step="0.1" /></div>
      </div>

      <div className="mt-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={vatIncluded} onChange={(e) => setVatIncluded(e.target.checked)} className="w-4 h-4" />
          <span className="text-sm text-gray-600 dark:text-gray-400">VAT is already included in the amount</span>
        </label>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">VAT Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Net Amount</div><div className="text-2xl font-bold">${result.netAmount.toFixed(2)}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">VAT ({vatRate}%)</div><div className="text-2xl font-bold text-blue-600 dark:text-blue-400">${result.vatAmount.toFixed(2)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Gross Amount</div><div className="text-2xl font-bold text-green-600 dark:text-green-400">${result.grossAmount.toFixed(2)}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}