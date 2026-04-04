import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function InvestmentCalculator() {
  const [initialInvestment, setInitialInvestment] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [annualReturn, setAnnualReturn] = useState<number>(7);
  const [years, setYears] = useState<number>(30);
  const [inflationRate, setInflationRate] = useState<number>(2.5);

  const result = useMemo(() => {
    const monthlyRate = annualReturn / 100 / 12;
    const totalMonths = years * 12;
    
    let balance = initialInvestment;
    let totalContributions = initialInvestment;
    const yearlyBreakdown = [];

    for (let month = 1; month <= totalMonths; month++) {
      balance *= (1 + monthlyRate);
      if (month > 1 || monthlyContribution > 0) {
        balance += monthlyContribution;
        totalContributions += monthlyContribution;
      }
      
      if (month % 12 === 0) {
        const year = month / 12;
        const inflationAdjusted = balance / Math.pow(1 + inflationRate / 100, year);
        yearlyBreakdown.push({
          year,
          balance,
          contributions: totalContributions,
          interest: balance - totalContributions,
          inflationAdjusted,
        });
      }
    }

    const finalBalance = balance;
    const totalInterest = finalBalance - totalContributions;
    const inflationAdjustedValue = finalBalance / Math.pow(1 + inflationRate / 100, years);

    return {
      finalBalance,
      totalContributions,
      totalInterest,
      inflationAdjustedValue,
      yearlyBreakdown,
    };
  }, [initialInvestment, monthlyContribution, annualReturn, years, inflationRate]);

  return (
    <CalculatorLayout
      title="Investment Calculator"
      description="Calculate investment returns with compound growth and regular contributions"
      icon="📈"
      results={result ? [
        { label: 'Initial Investment', value: `$${initialInvestment.toLocaleString()}` },
        { label: 'Total Contributions', value: `$${result.totalContributions.toLocaleString(undefined, { minimumFractionDigits: 0 })}` },
        { label: 'Total Interest Earned', value: `$${result.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 0 })}`, primary: true },
        { label: 'Final Balance', value: `$${result.finalBalance.toLocaleString(undefined, { minimumFractionDigits: 0 })}` },
        { label: 'Inflation-Adjusted Value', value: `$${result.inflationAdjustedValue.toLocaleString(undefined, { minimumFractionDigits: 0 })} (in today's dollars)` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="label">Initial Investment ($)</label>
          <input
            type="number"
            value={initialInvestment}
            onChange={(e) => setInitialInvestment(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="10000"
            min="0"
          />
        </div>
        <div>
          <label className="label">Monthly Contribution ($)</label>
          <input
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="500"
            min="0"
          />
        </div>
        <div>
          <label className="label">Annual Return (%)</label>
          <input
            type="number"
            value={annualReturn}
            onChange={(e) => setAnnualReturn(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="7"
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Investment Period (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Math.max(1, Math.min(50, Number(e.target.value))))}
            className="input-field"
            placeholder="30"
            min="1"
            max="50"
          />
        </div>
        <div>
          <label className="label">Inflation Rate (%)</label>
          <input
            type="number"
            value={inflationRate}
            onChange={(e) => setInflationRate(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="2.5"
            min="0"
            step="0.1"
          />
        </div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Investment Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Initial Investment</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  ${initialInvestment.toLocaleString()}
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Contributions</div>
                <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                  ${result.totalContributions.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Interest</div>
                <div className="text-xl font-bold text-green-600 dark:text-green-400">
                  ${result.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                </div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Final Balance</div>
                <div className="text-xl font-bold text-purple-600 dark:text-purple-400">
                  ${result.finalBalance.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Year-by-Year Breakdown
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 px-3 text-gray-600 dark:text-gray-400">Year</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Balance</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Contributions</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Interest</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Inflation-Adjusted</th>
                  </tr>
                </thead>
                <tbody>
                  {result.yearlyBreakdown.filter((_, i) => i % 5 === 0 || i === result.yearlyBreakdown.length - 1).map((item) => (
                    <tr key={item.year} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-2 px-3">Year {item.year}</td>
                      <td className="py-2 px-3 text-right font-medium">${item.balance.toLocaleString(undefined, { minimumFractionDigits: 0 })}</td>
                      <td className="py-2 px-3 text-right">${item.contributions.toLocaleString(undefined, { minimumFractionDigits: 0 })}</td>
                      <td className="py-2 px-3 text-right text-green-600 dark:text-green-400">${item.interest.toLocaleString(undefined, { minimumFractionDigits: 0 })}</td>
                      <td className="py-2 px-3 text-right text-gray-500">${item.inflationAdjusted.toLocaleString(undefined, { minimumFractionDigits: 0 })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}