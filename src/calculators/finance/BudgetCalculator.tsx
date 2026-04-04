import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface BudgetCategory {
  name: string;
  allocated: number;
  spent: number;
  color: string;
}

export default function BudgetCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState<number>(5000);
  const [categories, setCategories] = useState<BudgetCategory[]>([
    { name: 'Housing', allocated: 1500, spent: 1500, color: 'bg-blue-500' },
    { name: 'Food & Groceries', allocated: 600, spent: 500, color: 'bg-green-500' },
    { name: 'Transportation', allocated: 400, spent: 350, color: 'bg-yellow-500' },
    { name: 'Utilities', allocated: 300, spent: 280, color: 'bg-red-500' },
    { name: 'Entertainment', allocated: 200, spent: 150, color: 'bg-purple-500' },
    { name: 'Savings', allocated: 500, spent: 500, color: 'bg-emerald-500' },
    { name: 'Other', allocated: 500, spent: 400, color: 'bg-gray-500' },
  ]);

  const result = useMemo(() => {
    const totalAllocated = categories.reduce((sum, c) => sum + c.allocated, 0);
    const totalSpent = categories.reduce((sum, c) => sum + c.spent, 0);
    const remaining = monthlyIncome - totalSpent;
    const savingsRate = ((monthlyIncome - totalSpent) / monthlyIncome * 100);

    const categoryAnalysis = categories.map(c => ({
      ...c,
      percentage: (c.spent / monthlyIncome * 100).toFixed(1),
      variance: c.spent - c.allocated,
      status: c.spent <= c.allocated ? 'under' : 'over',
    }));

    return {
      monthlyIncome,
      totalAllocated,
      totalSpent,
      remaining,
      savingsRate,
      categoryAnalysis,
    };
  }, [monthlyIncome, categories]);

  const updateCategory = (index: number, field: keyof BudgetCategory, value: any) => {
    const updated = [...categories];
    updated[index] = { ...updated[index], [field]: value };
    setCategories(updated);
  };

  return (
    <CalculatorLayout
      title="Budget Calculator"
      description="Create and track your monthly budget with category breakdown"
      icon="📊"
      results={result ? [
        { label: 'Monthly Income', value: `$${monthlyIncome.toLocaleString()}` },
        { label: 'Total Spent', value: `$${result.totalSpent.toLocaleString()}` },
        { label: 'Remaining', value: `$${result.remaining.toLocaleString()}`, primary: result.remaining >= 0 },
        { label: 'Savings Rate', value: `${result.savingsRate.toFixed(1)}%` },
      ] : []}
    >
      <div className="mb-6">
        <label className="label">Monthly Income ($)</label>
        <input
          type="number"
          value={monthlyIncome}
          onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
          className="input-field"
          placeholder="5000"
          min="0"
        />
      </div>

      <div className="space-y-4">
        {result.categoryAnalysis.map((category, index) => (
          <div key={category.name} className="card p-4">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{category.name}</h4>
              </div>
              <span className={`text-sm px-2 py-1 rounded ${
                category.status === 'under' 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}>
                {category.status === 'under' ? '✓ Under Budget' : '✗ Over Budget'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="label text-xs">Allocated ($)</label>
                <input
                  type="number"
                  value={category.allocated}
                  onChange={(e) => updateCategory(index, 'allocated', Math.max(0, Number(e.target.value)))}
                  className="input-field text-sm"
                  min="0"
                />
              </div>
              <div>
                <label className="label text-xs">Spent ($)</label>
                <input
                  type="number"
                  value={category.spent}
                  onChange={(e) => updateCategory(index, 'spent', Math.max(0, Number(e.target.value)))}
                  className="input-field text-sm"
                  min="0"
                />
              </div>
              <div>
                <label className="label text-xs">Variance</label>
                <div className={`input-field text-sm ${category.variance <= 0 ? 'bg-green-50 dark:bg-green-900/20 text-green-600' : 'bg-red-50 dark:bg-red-900/20 text-red-600'}`}>
                  {category.variance >= 0 ? '+' : ''}{category.variance.toFixed(0)}
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>{category.percentage}% of income</span>
                <span>${category.allocated} budgeted</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${category.color}`}
                  style={{ width: `${Math.min((category.spent / monthlyIncome) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Budget Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Income</div>
            <div className="text-xl font-bold text-gray-900 dark:text-white">${result.monthlyIncome.toLocaleString()}</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Spent</div>
            <div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.totalSpent.toLocaleString()}</div>
          </div>
          <div className={`rounded-lg p-4 ${result.remaining >= 0 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Remaining</div>
            <div className={`text-xl font-bold ${result.remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              ${result.remaining.toLocaleString()}
            </div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Savings Rate</div>
            <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.savingsRate.toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          50/30/20 Budget Rule
        </h3>
        <div className="grid grid-cols-3 gap-4 text-sm text-blue-800 dark:text-blue-200">
          <div className="text-center">
            <div className="text-2xl font-bold">50%</div>
            <div className="text-xs">Needs</div>
            <div className="text-lg">${(monthlyIncome * 0.5).toFixed(0)}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">30%</div>
            <div className="text-xs">Wants</div>
            <div className="text-lg">${(monthlyIncome * 0.3).toFixed(0)}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">20%</div>
            <div className="text-xs">Savings</div>
            <div className="text-lg">${(monthlyIncome * 0.2).toFixed(0)}</div>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}