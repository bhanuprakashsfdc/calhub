import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function FourZeroOneKCalculator() {
  const [currentBalance, setCurrentBalance] = useState<number>(50000);
  const [annualContribution, setAnnualContribution] = useState<number>(19500);
  const [employerMatch, setEmployerMatch] = useState<number>(5000);
  const [annualReturn, setAnnualReturn] = useState<number>(7);
  const [years, setYears] = useState<number>(20);
  const [currentAge, setCurrentAge] = useState<number>(35);

  const result = useMemo(() => {
    const monthlyContribution = (annualContribution + employerMatch) / 12;
    const monthlyRate = annualReturn / 100 / 12;
    const totalMonths = years * 12;

    // Future value of current balance
    const futureCurrent = currentBalance * Math.pow(1 + monthlyRate, totalMonths);
    
    // Future value of monthly contributions
    const futureContributions = monthlyContribution * (Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate;
    
    const totalFutureValue = futureCurrent + futureContributions;
    const totalContributions = currentBalance + (annualContribution + employerMatch) * years;
    const totalGrowth = totalFutureValue - totalContributions;

    // Year by year breakdown
    const breakdown = [];
    let balance = currentBalance;
    for (let year = 1; year <= years; year++) {
      const yearEndBalance = balance * Math.pow(1 + annualReturn / 100, 1) + (annualContribution + employerMatch);
      breakdown.push({
        year,
        age: currentAge + year,
        balance: yearEndBalance,
        contributions: currentBalance + (annualContribution + employerMatch) * year,
        growth: yearEndBalance - (currentBalance + (annualContribution + employerMatch) * year)
      });
      balance = yearEndBalance;
    }

    return { totalFutureValue, totalContributions, totalGrowth, breakdown };
  }, [currentBalance, annualContribution, employerMatch, annualReturn, years, currentAge]);

  return (
    <CalculatorLayout
      title="401(k) Calculator"
      description="Calculate your 401(k) retirement savings growth over time"
      icon="🏦"
      results={[
        { label: 'Future Value', value: `$${result.totalFutureValue.toLocaleString()}`, primary: true },
        { label: 'Total Contributions', value: `$${result.totalContributions.toLocaleString()}` },
        { label: 'Total Growth', value: `$${result.totalGrowth.toLocaleString()}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Current Situation</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Current Balance ($)</label><input type="number" value={currentBalance} onChange={(e) => setCurrentBalance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="50000" min="0" /></div>
          <div><label className="label">Current Age</label><input type="number" value={currentAge} onChange={(e) => setCurrentAge(Math.max(18, Number(e.target.value)))} className="input-field" placeholder="35" min="18" max="100" /></div>
          <div><label className="label">Years to Grow</label><input type="number" value={years} onChange={(e) => setYears(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="20" min="1" max="50" /></div>
          <div><label className="label">Annual Return (%)</label><input type="number" value={annualReturn} onChange={(e) => setAnnualReturn(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="7" min="0" step="0.5" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Contributions</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Annual Contribution ($)</label><input type="number" value={annualContribution} onChange={(e) => setAnnualContribution(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="19500" min="0" /></div>
          <div><label className="label">Employer Match ($)</label><input type="number" value={employerMatch} onChange={(e) => setEmployerMatch(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5000" min="0" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Retirement Projection</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Contributions</div><div className="text-xl font-bold">${result.totalContributions.toLocaleString()}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Growth</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.totalGrowth.toLocaleString()}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Future Value</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.totalFutureValue.toLocaleString()}</div></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Year-by-Year Growth</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="text-left py-2 px-3">Year</th>
                <th className="text-left py-2 px-3">Age</th>
                <th className="text-right py-2 px-3">Balance</th>
                <th className="text-right py-2 px-3">Contributions</th>
                <th className="text-right py-2 px-3">Growth</th>
              </tr>
            </thead>
            <tbody>
              {result.breakdown.filter((_, i) => i % Math.ceil(years / 10) === 0 || i === years - 1).map((row) => (
                <tr key={row.year} className="border-b dark:border-gray-800">
                  <td className="py-2 px-3">{row.year}</td>
                  <td className="py-2 px-3">{row.age}</td>
                  <td className="text-right py-2 px-3 font-bold">${row.balance.toLocaleString()}</td>
                  <td className="text-right py-2 px-3">${row.contributions.toLocaleString()}</td>
                  <td className="text-right py-2 px-3 text-green-600">${row.growth.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CalculatorLayout>
  );
}