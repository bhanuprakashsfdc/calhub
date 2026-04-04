import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState<number>(10000);
  const [rate, setRate] = useState<number>(5);
  const [time, setTime] = useState<number>(3);
  const [timeUnit, setTimeUnit] = useState<'years' | 'months'>('years');

  const result = useMemo(() => {
    const timeInYears = timeUnit === 'months' ? time / 12 : time;
    const interest = principal * (rate / 100) * timeInYears;
    const total = principal + interest;

    // Year-by-year breakdown
    const breakdown = [];
    for (let year = 1; year <= Math.ceil(timeInYears); year++) {
      const yearInterest = principal * (rate / 100) * Math.min(year, timeInYears);
      breakdown.push({
        year,
        interest: yearInterest,
        total: principal + yearInterest,
      });
    }

    return {
      principal,
      interest,
      total,
      breakdown,
      timeInYears,
    };
  }, [principal, rate, time, timeUnit]);

  return (
    <CalculatorLayout
      title="Simple Interest Calculator"
      description="Calculate simple interest on loans and deposits"
      icon="🏦"
      results={[
        { label: 'Principal', value: `$${principal.toLocaleString()}`, primary: false },
        { label: 'Total Interest', value: `$${result.interest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, primary: true },
        { label: 'Total Amount', value: `$${result.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Principal Amount ($)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="10000"
            min="0"
          />
        </div>
        <div>
          <label className="label">Interest Rate (% per year)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="5"
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Time Period</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={time}
              onChange={(e) => setTime(Math.max(0, Number(e.target.value)))}
              className="input-field flex-1"
              placeholder="3"
              min="0"
            />
            <select
              value={timeUnit}
              onChange={(e) => setTimeUnit(e.target.value as 'years' | 'months')}
              className="input-field w-32"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Calculation Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Principal (P)</div>
            <div className="text-xl font-bold text-gray-900 dark:text-white">${result.principal.toLocaleString()}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Interest (I = P × R × T)</div>
            <div className="text-xl font-bold text-green-600 dark:text-green-400">
              ${result.interest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Amount (A = P + I)</div>
            <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
              ${result.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
                <th className="text-left py-2 px-3 text-gray-600 dark:text-gray-400">Period</th>
                <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Interest Earned</th>
                <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {result.breakdown.map((item) => (
                <tr key={item.year} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-2 px-3">Year {item.year}</td>
                  <td className="py-2 px-3 text-right">${item.interest.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="py-2 px-3 text-right font-medium">${item.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Simple Interest Formula
        </h3>
        <div className="text-center py-2">
          <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">
            I = P × R × T
          </div>
          <div className="text-sm text-blue-600 dark:text-blue-400 mt-2">
            Where: I = Interest, P = Principal, R = Rate (%), T = Time (years)
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}