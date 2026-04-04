import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MarriageTaxCalculator() {
  const [income1, setIncome1] = useState<number>(60000);
  const [income2, setIncome2] = useState<number>(50000);
  const [filingStatus, setFilingStatus] = useState<'single' | 'married_jointly' | 'married_separately'>('married_jointly');
  const [deductions1, setDeductions1] = useState<number>(12550);
  const [deductions2, setDeductions2] = useState<number>(12550);

  const result = useMemo(() => {
    // 2024 US Tax Brackets (simplified)
    const taxBrackets = {
      single: [
        { min: 0, max: 11600, rate: 0.10 },
        { min: 11600, max: 47150, rate: 0.12 },
        { min: 47150, max: 100525, rate: 0.22 },
        { min: 100525, max: 191950, rate: 0.24 },
        { min: 191950, max: 243725, rate: 0.32 },
        { min: 243725, max: 609350, rate: 0.35 },
        { min: 609350, max: Infinity, rate: 0.37 },
      ],
      married_jointly: [
        { min: 0, max: 23200, rate: 0.10 },
        { min: 23200, max: 94300, rate: 0.12 },
        { min: 94300, max: 201050, rate: 0.22 },
        { min: 201050, max: 383900, rate: 0.24 },
        { min: 383900, max: 487450, rate: 0.32 },
        { min: 487450, max: 731200, rate: 0.35 },
        { min: 731200, max: Infinity, rate: 0.37 },
      ],
      married_separately: [
        { min: 0, max: 11600, rate: 0.10 },
        { min: 11600, max: 47150, rate: 0.12 },
        { min: 47150, max: 100525, rate: 0.22 },
        { min: 100525, max: 191950, rate: 0.24 },
        { min: 191950, max: 243725, rate: 0.32 },
        { min: 243725, max: 365600, rate: 0.35 },
        { min: 365600, max: Infinity, rate: 0.37 },
      ],
    };

      const calculateTax = (income: number, deductions: number, status: 'single' | 'married_jointly' | 'married_separately') => {
        const taxableIncome = Math.max(0, income - deductions);
        const brackets = taxBrackets[status];
        let tax = 0;

        for (const bracket of brackets) {
        if (taxableIncome > bracket.min) {
          const taxableInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
          tax += taxableInBracket * bracket.rate;
        }
      }

      return { taxableIncome, tax, effectiveRate: income > 0 ? (tax / income) * 100 : 0 };
    };

    const singleTax1 = calculateTax(income1, deductions1, 'single');
    const singleTax2 = calculateTax(income2, deductions2, 'single');
    const totalSingleTax = singleTax1.tax + singleTax2.tax;

    let marriedTax;
    if (filingStatus === 'married_jointly') {
      marriedTax = calculateTax(income1 + income2, deductions1 + deductions2, 'married_jointly');
    } else {
      const m1 = calculateTax(income1, deductions1, 'married_separately');
      const m2 = calculateTax(income2, deductions2, 'married_separately');
      marriedTax = { taxableIncome: m1.taxableIncome + m2.taxableIncome, tax: m1.tax + m2.tax, effectiveRate: ((m1.tax + m2.tax) / (income1 + income2)) * 100 };
    }

    const marriageBonus = totalSingleTax - marriedTax.tax;

    return {
      income1, income2,
      singleTax1, singleTax2, totalSingleTax,
      marriedTax,
      marriageBonus,
      filingStatus
    };
  }, [income1, income2, filingStatus, deductions1, deductions2]);

  return (
    <CalculatorLayout
      title="Marriage Tax Calculator"
      description="Calculate the tax impact of filing jointly vs separately as a married couple"
      icon="💑"
      results={[
        { label: 'Married Tax', value: `$${result.marriedTax.tax.toFixed(0)}`, primary: true },
        { label: 'Single Combined Tax', value: `$${result.totalSingleTax.toFixed(0)}` },
        { label: result.marriageBonus >= 0 ? 'Marriage Bonus' : 'Marriage Penalty', value: `${result.marriageBonus >= 0 ? '+' : ''}$${result.marriageBonus.toFixed(0)}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Spouse 1 Income</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Annual Income ($)</label><input type="number" value={income1} onChange={(e) => setIncome1(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="60000" min="0" /></div>
          <div><label className="label">Deductions ($)</label><input type="number" value={deductions1} onChange={(e) => setDeductions1(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="12550" min="0" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Spouse 2 Income</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Annual Income ($)</label><input type="number" value={income2} onChange={(e) => setIncome2(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="50000" min="0" /></div>
          <div><label className="label">Deductions ($)</label><input type="number" value={deductions2} onChange={(e) => setDeductions2(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="12550" min="0" /></div>
        </div>
      </div>

      <div className="mb-6">
        <label className="label">Filing Status</label>
        <select value={filingStatus} onChange={(e) => setFilingStatus(e.target.value as 'single' | 'married_jointly' | 'married_separately')} className="input-field">
          <option value="married_jointly">Married Filing Jointly</option>
          <option value="married_separately">Married Filing Separately</option>
        </select>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Tax Comparison</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center">
            <h4 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-3">If Single</h4>
            <div className="text-2xl font-bold mb-1">${result.totalSingleTax.toFixed(0)}</div>
            <p className="text-sm text-gray-500">Combined tax: ${result.singleTax1.tax.toFixed(0)} + ${result.singleTax2.tax.toFixed(0)}</p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 text-center">
            <h4 className="text-lg font-bold text-blue-700 dark:text-blue-300 mb-3">Married {result.filingStatus === 'married_jointly' ? 'Jointly' : 'Separately'}</h4>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">${result.marriedTax.tax.toFixed(0)}</div>
            <p className="text-sm text-gray-500">Effective rate: {result.marriedTax.effectiveRate.toFixed(1)}%</p>
          </div>
        </div>
      </div>

      {result.marriageBonus > 0 ? (
        <div className="mt-6 card bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">🎉 Marriage Bonus!</h3>
          <p className="text-sm text-green-800 dark:text-green-200">
            By filing as married, you'll save <strong>${result.marriageBonus.toFixed(0)}</strong> compared to filing as single. This is because your combined income pushes you into lower tax brackets.
          </p>
        </div>
      ) : result.marriageBonus < 0 ? (
        <div className="mt-6 card bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <h3 className="text-sm font-semibold text-red-900 dark:text-red-100 mb-2">⚠️ Marriage Penalty</h3>
          <p className="text-sm text-red-800 dark:text-red-200">
            By filing as married, you'll pay <strong>${Math.abs(result.marriageBonus).toFixed(0)}</strong> more than if you were single. This often happens when both spouses have similar high incomes.
          </p>
        </div>
      ) : (
        <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
          <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">ℹ️ No Difference</h3>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Your tax liability is the same whether you file as single or married. This is a neutral tax situation.
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}