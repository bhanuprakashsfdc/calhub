import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function SalaryCalculator() {
  const [salary, setSalary] = useState<number>(75000);
  const [salaryType, setSalaryType] = useState<'annual' | 'monthly' | 'hourly'>('annual');
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(40);
  const [weeksPerYear, setWeeksPerYear] = useState<number>(52);

  const result = useMemo(() => {
    let annualSalary = salary;
    if (salaryType === 'monthly') annualSalary = salary * 12;
    else if (salaryType === 'hourly') annualSalary = salary * hoursPerWeek * weeksPerYear;

    const monthly = annualSalary / 12;
    const biweekly = annualSalary / 26;
    const weekly = annualSalary / weeksPerYear;
    const daily = annualSalary / (weeksPerYear * 5);
    const hourly = annualSalary / (weeksPerYear * hoursPerWeek);

    return { annualSalary, monthly, biweekly, weekly, daily, hourly };
  }, [salary, salaryType, hoursPerWeek, weeksPerYear]);

  return (
    <CalculatorLayout
      title="Salary Calculator"
      description="Convert salary between annual, monthly, weekly, and hourly rates"
      icon="💰"
      results={[
        { label: 'Annual Salary', value: `$${result.annualSalary.toLocaleString()}`, primary: true },
        { label: 'Monthly', value: `$${result.monthly.toLocaleString()}` },
        { label: 'Hourly', value: `$${result.hourly.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Salary Amount</label><input type="number" value={salary} onChange={(e) => setSalary(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="75000" min="0" /></div>
        <div><label className="label">Salary Type</label><select value={salaryType} onChange={(e) => setSalaryType(e.target.value as any)} className="input-field"><option value="annual">Annual</option><option value="monthly">Monthly</option><option value="hourly">Hourly</option></select></div>
        <div><label className="label">Hours/Week</label><input type="number" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="40" min="1" /></div>
        <div><label className="label">Weeks/Year</label><input type="number" value={weeksPerYear} onChange={(e) => setWeeksPerYear(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="52" min="1" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Salary Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4"><div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Annual</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.annualSalary.toLocaleString()}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4"><div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Monthly</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.monthly.toLocaleString()}</div></div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4"><div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Biweekly</div><div className="text-xl font-bold text-purple-600 dark:text-purple-400">${result.biweekly.toLocaleString()}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4"><div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Weekly</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.weekly.toLocaleString()}</div></div>
          <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4"><div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Daily</div><div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">${result.daily.toLocaleString()}</div></div>
          <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-4"><div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Hourly</div><div className="text-xl font-bold text-pink-600 dark:text-pink-400">${result.hourly.toFixed(2)}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}