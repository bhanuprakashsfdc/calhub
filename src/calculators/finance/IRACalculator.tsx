import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function IRACalculator() {
  const [currentBalance, setCurrentBalance] = useState<number>(25000);
  const [annualContribution, setAnnualContribution] = useState<number>(6500);
  const [annualReturn, setAnnualReturn] = useState<number>(7);
  const [years, setYears] = useState<number>(20);
  const [currentAge, setCurrentAge] = useState<number>(35);
  const [iraType, setIraType] = useState<'traditional' | 'roth'>('traditional');
  const [taxRateNow, setTaxRateNow] = useState<number>(24);
  const [taxRateRetirement, setTaxRateRetirement] = useState<number>(22);

  const result = useMemo(() => {
    const monthlyRate = annualReturn / 100 / 12;
    const totalMonths = years * 12;

    const futureCurrent = currentBalance * Math.pow(1 + monthlyRate, totalMonths);
    const futureContributions = (annualContribution / 12) * (Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate;
    const totalFutureValue = futureCurrent + futureContributions;
    const totalContributions = currentBalance + annualContribution * years;
    const totalGrowth = totalFutureValue - totalContributions;

    let afterTaxValue;
    if (iraType === 'roth') {
      afterTaxValue = totalFutureValue;
    } else {
      afterTaxValue = totalFutureValue * (1 - taxRateRetirement / 100);
    }

    const breakdown = [];
    let balance = currentBalance;
    for (let year = 1; year <= years; year++) {
      balance = balance * (1 + annualReturn / 100) + annualContribution;
      breakdown.push({ year, age: currentAge + year, balance });
    }

    return { totalFutureValue, totalContributions, totalGrowth, afterTaxValue, breakdown };
  }, [currentBalance, annualContribution, annualReturn, years, currentAge, iraType, taxRateNow, taxRateRetirement]);

  return (
    <CalculatorLayout
      title="IRA Calculator"
      description="Calculate your IRA retirement savings growth with tax advantages"
      icon="🏦"
      results={[
        { label: 'Future Value', value: `$${result.totalFutureValue.toLocaleString()}`, primary: true },
        { label: 'After-Tax Value', value: `$${result.afterTaxValue.toLocaleString()}` },
        { label: 'Total Growth', value: `$${result.totalGrowth.toLocaleString()}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Current Situation</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Current Balance ($)</label><input type="number" value={currentBalance} onChange={(e) => setCurrentBalance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="25000" min="0" /></div>
          <div><label className="label">Current Age</label><input type="number" value={currentAge} onChange={(e) => setCurrentAge(Math.max(18, Number(e.target.value)))} className="input-field" placeholder="35" min="18" max="100" /></div>
          <div><label className="label">Years to Grow</label><input type="number" value={years} onChange={(e) => setYears(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="20" min="1" max="50" /></div>
          <div><label className="label">Annual Return (%)</label><input type="number" value={annualReturn} onChange={(e) => setAnnualReturn(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="7" min="0" step="0.5" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">IRA Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Annual Contribution ($)</label><input type="number" value={annualContribution} onChange={(e) => setAnnualContribution(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6500" min="0" max="7000" /></div>
          <div><label className="label">IRA Type</label><select value={iraType} onChange={(e) => setIraType(e.target.value as 'traditional' | 'roth')} className="input-field"><option value="traditional">Traditional</option><option value="roth">Roth</option></select></div>
          <div><label className="label">Tax Rate Now (%)</label><input type="number" value={taxRateNow} onChange={(e) => setTaxRateNow(Math.max(0, Math.min(100, Number(e.target.value))))} className="input-field" placeholder="24" min="0" max="100" /></div>
          <div><label className="label">Tax Rate in Retirement (%)</label><input type="number" value={taxRateRetirement} onChange={(e) => setTaxRateRetirement(Math.max(0, Math.min(100, Number(e.target.value))))} className="input-field" placeholder="22" min="0" max="100" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Retirement Projection</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Contributions</div><div className="text-xl font-bold">${result.totalContributions.toLocaleString()}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Growth</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.totalGrowth.toLocaleString()}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Future Value</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.totalFutureValue.toLocaleString()}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">After-Tax Value</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.afterTaxValue.toLocaleString()}</div></div>
        </div>
      </div>

      {iraType === 'roth' ? (
        <div className="mt-6 card bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">💡 Roth IRA Benefits</h3>
          <p className="text-sm text-green-800 dark:text-green-200">
            With a Roth IRA, your contributions are made with after-tax dollars, but qualified withdrawals in retirement are <strong>tax-free</strong>. Your after-tax value equals your total future value of <strong>${result.totalFutureValue.toLocaleString()}</strong>.
          </p>
        </div>
      ) : (
        <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
          <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Traditional IRA Benefits</h3>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            With a Traditional IRA, you may get a tax deduction now, but withdrawals in retirement are taxed as ordinary income. Your estimated after-tax value is <strong>${result.afterTaxValue.toLocaleString()}</strong> (assuming {taxRateRetirement}% tax rate in retirement).
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}