import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PercentOffCalculator() {
  const [originalPrice, setOriginalPrice] = useState<number>(100);
  const [percentOff, setPercentOff] = useState<number>(20);
  const [salesTax, setSalesTax] = useState<number>(0);

  const result = useMemo(() => {
    const discountAmount = originalPrice * (percentOff / 100);
    const salePrice = originalPrice - discountAmount;
    const taxAmount = salePrice * (salesTax / 100);
    const finalPrice = salePrice + taxAmount;

    return { discountAmount, salePrice, taxAmount, finalPrice };
  }, [originalPrice, percentOff, salesTax]);

  return (
    <CalculatorLayout
      title="Percent Off Calculator"
      description="Calculate the final price after a percentage discount"
      icon="🏷️"
      results={[
        { label: 'Sale Price', value: `$${result.salePrice.toFixed(2)}`, primary: true },
        { label: 'You Save', value: `$${result.discountAmount.toFixed(2)}` },
        { label: 'Final Price', value: `$${result.finalPrice.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Original Price ($)</label><input type="number" value={originalPrice} onChange={(e) => setOriginalPrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100" min="0" /></div>
        <div><label className="label">Percent Off (%)</label><input type="number" value={percentOff} onChange={(e) => setPercentOff(Math.max(0, Math.min(100, Number(e.target.value))))} className="input-field" placeholder="20" min="0" max="100" /></div>
        <div><label className="label">Sales Tax (%)</label><input type="number" value={salesTax} onChange={(e) => setSalesTax(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0" min="0" step="0.1" /></div>
      </div>

      <div className="mt-4">
        <label className="label">Quick Discount Options:</label>
        <div className="flex gap-2 flex-wrap">
          {[10, 15, 20, 25, 30, 50, 75].map((pct) => (
            <button key={pct} onClick={() => setPercentOff(pct)} className={`px-3 py-1 rounded-lg transition-colors ${percentOff === pct ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              {pct}% off
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Price Breakdown</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Original Price</span>
            <span className="font-bold">${originalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-green-600 dark:text-green-400">
            <span>-{percentOff}% Discount</span>
            <span className="font-bold">-${result.discountAmount.toFixed(2)}</span>
          </div>
          <div className="border-t dark:border-gray-700 pt-3 flex justify-between items-center">
            <span className="font-semibold">Sale Price</span>
            <span className="font-bold text-lg">${result.salePrice.toFixed(2)}</span>
          </div>
          {salesTax > 0 && (
            <>
              <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
                <span>+Sales Tax ({salesTax}%)</span>
                <span className="font-bold">${result.taxAmount.toFixed(2)}</span>
              </div>
              <div className="border-t dark:border-gray-700 pt-3 flex justify-between items-center bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                <span className="font-semibold text-lg">Final Price</span>
                <span className="font-bold text-xl text-blue-600 dark:text-blue-400">${result.finalPrice.toFixed(2)}</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Shopping Tip</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          You're saving <strong>${result.discountAmount.toFixed(2)}</strong> on this purchase! That's <strong>{percentOff}%</strong> off the original price. If you pay with cash, you might save even more at some stores.
        </p>
      </div>
    </CalculatorLayout>
  );
}