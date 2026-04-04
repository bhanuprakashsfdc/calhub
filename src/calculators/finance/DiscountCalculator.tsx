import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState<number>(100);
  const [discountPercent, setDiscountPercent] = useState<number>(20);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const discountAmount = originalPrice * (discountPercent / 100);
    const finalPrice = originalPrice - discountAmount;

    setResult({
      discountAmount,
      finalPrice,
      originalPrice,
      savings: discountAmount
    });
  }, [originalPrice, discountPercent]);

  return (
    <CalculatorLayout
      title="Discount Calculator"
      description="Calculate discounted prices and savings"
      icon="🏷️"
      results={result ? [
        { label: 'Final Price', value: `$${result.finalPrice.toFixed(2)}`, primary: true },
        { label: 'Original Price', value: `$${result.originalPrice.toFixed(2)}` },
        { label: 'You Save', value: `$${result.savings.toFixed(2)}` },
        { label: 'Discount', value: `${discountPercent}%` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Original Price ($)</label>
          <input
            type="number"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(Number(e.target.value))}
            className="input-field"
            placeholder="100"
          />
        </div>
        <div>
          <label className="label">Discount (%)</label>
          <input
            type="number"
            value={discountPercent}
            onChange={(e) => setDiscountPercent(Number(e.target.value))}
            className="input-field"
            placeholder="20"
            min="0"
            max="100"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}