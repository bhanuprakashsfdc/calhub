import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function IncomeTaxCalculator() {
  const [filingStatus, setFilingStatus] = useState<'single' | 'married' | 'head'>('single');
  const [income, setIncome] = useState<number>(75000);
  const [deductions, setDeductions] = useState<number>(13850);
  const [state, setState] = useState<string>('none');
  const [result, setResult] = useState<any>(null);

  // 2024 Federal Tax Brackets
  const taxBrackets = {
    single: [
      { min: 0, max: 11600, rate: 0.10 },
      { min: 11601, max: 47150, rate: 0.12 },
      { min: 47151, max: 100525, rate: 0.22 },
      { min: 100526, max: 191950, rate: 0.24 },
      { min: 191951, max: 243725, rate: 0.32 },
      { min: 243726, max: 609350, rate: 0.35 },
      { min: 609351, max: Infinity, rate: 0.37 },
    ],
    married: [
      { min: 0, max: 23200, rate: 0.10 },
      { min: 23201, max: 94300, rate: 0.12 },
      { min: 94301, max: 201050, rate: 0.22 },
      { min: 201051, max: 383900, rate: 0.24 },
      { min: 383901, max: 487450, rate: 0.32 },
      { min: 487451, max: 731200, rate: 0.35 },
      { min: 731201, max: Infinity, rate: 0.37 },
    ],
    head: [
      { min: 0, max: 16550, rate: 0.10 },
      { min: 16551, max: 63100, rate: 0.12 },
      { min: 63101, max: 100500, rate: 0.22 },
      { min: 100501, max: 191950, rate: 0.24 },
      { min: 191951, max: 243700, rate: 0.32 },
      { min: 243701, max: 609350, rate: 0.35 },
      { min: 609351, max: Infinity, rate: 0.37 },
    ],
  };

  // State tax rates (simplified flat rates for demonstration)
  const stateTaxRates: Record<string, number> = {
    none: 0,
    california: 0.06,
    texas: 0,
    florida: 0,
    newyork: 0.055,
    washington: 0,
    nevada: 0,
  };

  useEffect(() => {
    if (income <= 0) {
      setResult(null);
      return;
    }

    const brackets = taxBrackets[filingStatus];
    const taxableIncome = Math.max(0, income - deductions);
    
    // Calculate federal tax using progressive brackets
    let federalTax = 0;
    let bracketBreakdown = [];
    let remainingIncome = taxableIncome;

    for (const bracket of brackets) {
      if (remainingIncome <= 0) break;
      
      const bracketWidth = bracket.max - bracket.min + 1;
      const incomeInBracket = Math.min(remainingIncome, bracketWidth);
      const taxForBracket = incomeInBracket * bracket.rate;
      
      federalTax += taxForBracket;
      bracketBreakdown.push({
        bracket: `${(bracket.rate * 100).toFixed(0)}%`,
        income: incomeInBracket,
        tax: taxForBracket,
      });
      
      remainingIncome -= incomeInBracket;
    }

    // Calculate state tax
    const stateRate = stateTaxRates[state] || 0;
    const stateTax = taxableIncome * stateRate;

    // Calculate FICA (Social Security + Medicare)
    const socialSecurityTax = Math.min(income, 168600) * 0.062;
    const medicareTax = income * 0.0145;
    const ficaTax = socialSecurityTax + medicareTax;

    const totalTax = federalTax + stateTax + ficaTax;
    const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;
    const takeHomePay = income - totalTax;

    setResult({
      taxableIncome,
      federalTax,
      stateTax,
      ficaTax,
      socialSecurityTax,
      medicareTax,
      totalTax,
      effectiveRate,
      marginalRate: brackets.find(b => taxableIncome >= b.min && taxableIncome <= b.max)?.rate || 0.37,
      takeHomePay,
      bracketBreakdown,
    });
  }, [income, deductions, filingStatus, state]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <CalculatorLayout
      title="Income Tax Calculator"
      description="Calculate your federal and state income tax with detailed breakdown"
      icon="🏛️"
      results={result ? [
        { label: 'Total Tax', value: formatCurrency(result.totalTax), primary: true },
        { label: 'Taxable Income', value: formatCurrency(result.taxableIncome) },
        { label: 'Federal Tax', value: formatCurrency(result.federalTax) },
        { label: 'State Tax', value: formatCurrency(result.stateTax) },
        { label: 'FICA Tax', value: formatCurrency(result.ficaTax) },
        { label: 'Effective Tax Rate', value: `${result.effectiveRate.toFixed(1)}%` },
        { label: 'Marginal Tax Rate', value: `${(result.marginalRate * 100).toFixed(0)}%` },
        { label: 'Take Home Pay', value: formatCurrency(result.takeHomePay) },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Filing Status</label>
          <select
            value={filingStatus}
            onChange={(e) => setFilingStatus(e.target.value as 'single' | 'married' | 'head')}
            className="input-field"
          >
            <option value="single">Single</option>
            <option value="married">Married Filing Jointly</option>
            <option value="head">Head of Household</option>
          </select>
        </div>

        <div>
          <label className="label">Gross Annual Income ($)</label>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="input-field"
            placeholder="75000"
            min="0"
          />
        </div>

        <div>
          <label className="label">Deductions ($)</label>
          <input
            type="number"
            value={deductions}
            onChange={(e) => setDeductions(Number(e.target.value))}
            className="input-field"
            placeholder="13850"
            min="0"
          />
          <p className="text-xs text-gray-500 mt-1">
            Standard deduction: $13,850 (Single), $27,700 (Married)
          </p>
        </div>

        <div>
          <label className="label">State</label>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="input-field"
          >
            <option value="none">No State Tax</option>
            <option value="california">California (~6%)</option>
            <option value="texas">Texas (0%)</option>
            <option value="florida">Florida (0%)</option>
            <option value="newyork">New York (~5.5%)</option>
            <option value="washington">Washington (0%)</option>
            <option value="nevada">Nevada (0%)</option>
          </select>
        </div>
      </div>

      {result && result.bracketBreakdown && result.bracketBreakdown.length > 0 && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Federal Tax Bracket Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead>
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Bracket</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Income</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Tax</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {result.bracketBreakdown.map((item: { bracket: string; income: number; tax: number }, index: number) => (
                  <tr key={index}>
                    <td className="px-3 py-2 text-sm text-gray-900 dark:text-white">{item.bracket}</td>
                    <td className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400">{formatCurrency(item.income)}</td>
                    <td className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400">{formatCurrency(item.tax)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}