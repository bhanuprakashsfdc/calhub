import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CommissionCalculator() {
  const [saleAmount, setSaleAmount] = useState<number>(10000);
  const [commissionRate, setCommissionRate] = useState<number>(5);
  const [baseSalary, setBaseSalary] = useState<number>(3000);

  const result = useMemo(() => {
    const commission = saleAmount * (commissionRate / 100);
    const totalPay = baseSalary + commission;
    return { commission, totalPay };
  }, [saleAmount, commissionRate, baseSalary]);

  return (
    <CalculatorLayout
      title="Commission Calculator"
      description="Calculate commission earnings based on sales"
      icon="💼"
      results={[
        { label: 'Commission Earned', value: `$${result.commission.toFixed(2)}`, primary: true },
        { label: 'Total Pay', value: `$${result.totalPay.toFixed(2)}`, primary: true },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Sale Amount ($)</label><input type="number" value={saleAmount} onChange={(e) => setSaleAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="10000" min="0" /></div>
        <div><label className="label">Commission Rate (%)</label><input type="number" value={commissionRate} onChange={(e) => setCommissionRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5" min="0" step="0.1" /></div>
        <div><label className="label">Base Salary ($)</label><input type="number" value={baseSalary} onChange={(e) => setBaseSalary(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="3000" min="0" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Earnings Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Base Salary</div><div className="text-xl font-bold">${baseSalary.toLocaleString()}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Commission</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.commission.toFixed(2)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Pay</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.totalPay.toFixed(2)}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}