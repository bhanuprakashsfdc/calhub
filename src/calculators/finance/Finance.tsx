import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function FinanceCalculator() {
  const [revenue, setRevenue] = useState(100000);
  const [costs, setCosts] = useState(75000);
  const [investment, setInvestment] = useState(50000);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [revenue, costs, investment]);

  const calculate = () => {
    const profit = revenue - costs;
    const profitMargin = (profit / revenue) * 100;
    const roi = ((profit - investment) / investment) * 100;
    const breakEvenRevenue = costs / (1 - (costs / revenue));

    setResult({
      profit,
      profitMargin,
      roi,
      breakEven: breakEvenRevenue,
    });
  };

  return (
    <CalculatorLayout
      title="Finance Calculator"
      description="Calculate various financial metrics including ROI, profit margin, and break-even"
      icon="📊"
      results={result ? [
        { label: 'Profit', value: `$${result.profit.toLocaleString()}`, primary: true },
        { label: 'Profit Margin', value: `${result.profitMargin.toFixed(2)}%` },
        { label: 'Return on Investment', value: `${result.roi.toFixed(2)}%` },
        { label: 'Break-Even Revenue', value: `$${Math.round(result.breakEven).toLocaleString()}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Revenue</label>
          <input
            type="number"
            className="input-field"
            value={revenue}
            onChange={(e) => setRevenue(Number(e.target.value))}
            min="0"
          />
        </div>
        <div>
          <label className="label">Total Costs</label>
          <input
            type="number"
            className="input-field"
            value={costs}
            onChange={(e) => setCosts(Number(e.target.value))}
            min="0"
          />
        </div>
        <div>
          <label className="label">Initial Investment</label>
          <input
            type="number"
            className="input-field"
            value={investment}
            onChange={(e) => setInvestment(Number(e.target.value))}
            min="0"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}