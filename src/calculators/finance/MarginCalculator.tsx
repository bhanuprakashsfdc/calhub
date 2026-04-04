import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MarginCalculator() {
  const [revenue, setRevenue] = useState<number>(100000);
  const [cogs, setCogs] = useState<number>(60000);

  const result = useMemo(() => {
    const grossProfit = revenue - cogs;
    const grossMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
    const markup = cogs > 0 ? (grossProfit / cogs) * 100 : 0;
    return { grossProfit, grossMargin, markup };
  }, [revenue, cogs]);

  return (
    <CalculatorLayout
      title="Margin Calculator"
      description="Calculate profit margin and markup percentage"
      icon="💹"
      results={[
        { label: 'Gross Profit', value: `$${result.grossProfit.toFixed(2)}`, primary: true },
        { label: 'Gross Margin', value: `${result.grossMargin.toFixed(1)}%`, primary: true },
        { label: 'Markup', value: `${result.markup.toFixed(1)}%`, primary: false },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Revenue ($)</label><input type="number" value={revenue} onChange={(e) => setRevenue(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100000" min="0" /></div>
        <div><label className="label">Cost of Goods ($)</label><input type="number" value={cogs} onChange={(e) => setCogs(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="60000" min="0" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Profit Analysis</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Revenue</div><div className="text-xl font-bold">${revenue.toLocaleString()}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">COGS</div><div className="text-xl font-bold">${cogs.toLocaleString()}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Gross Profit</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.grossProfit.toLocaleString()}</div></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">Margin vs Markup</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-100/50 dark:bg-blue-900/30 rounded-lg"><div className="text-sm text-blue-600 dark:text-blue-400">Gross Margin</div><div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{result.grossMargin.toFixed(1)}%</div></div>
          <div className="text-center p-4 bg-green-100/50 dark:bg-green-900/30 rounded-lg"><div className="text-sm text-green-600 dark:text-green-400">Markup</div><div className="text-2xl font-bold text-green-700 dark:text-green-300">{result.markup.toFixed(1)}%</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}