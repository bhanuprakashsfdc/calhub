import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function SalesTaxCalculator() {
  const [amount, setAmount] = useState<number>(100);
  const [taxRate, setTaxRate] = useState<number>(8.5);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const taxAmount = amount * (taxRate / 100);
    const totalAmount = amount + taxAmount;

    setResult({
      taxAmount,
      totalAmount,
      originalAmount: amount
    });
  }, [amount, taxRate]);

  return (
    <CalculatorLayout
      title="Sales Tax Calculator"
      description="Calculate sales tax and total purchase cost"
      icon="🧾"
      results={result ? [
        { label: 'Total Amount', value: `$${result.totalAmount.toFixed(2)}`, primary: true },
        { label: 'Original Amount', value: `$${result.originalAmount.toFixed(2)}` },
        { label: 'Sales Tax', value: `$${result.taxAmount.toFixed(2)}` },
        { label: 'Tax Rate', value: `${taxRate}%` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Amount ($)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="input-field"
            placeholder="100"
          />
        </div>
        <div>
          <label className="label">Sales Tax Rate (%)</label>
          <input
            type="number"
            value={taxRate}
            onChange={(e) => setTaxRate(Number(e.target.value))}
            className="input-field"
            placeholder="8.5"
            step="0.1"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}