import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CollegeSavingsCalculator() {
  const [childAge, setChildAge] = useState<number>(0);
  const [collegeAge, setCollegeAge] = useState<number>(18);
  const [currentSavings, setCurrentSavings] = useState<number>(5000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(300);
  const [interestRate, setInterestRate] = useState<number>(5);
  const [currentTuition, setCurrentTuition] = useState<number>(25000);
  const [tuitionInflation, setTuitionInflation] = useState<number>(4);

  const result = useMemo(() => {
    const yearsToCollege = collegeAge - childAge;
    const monthsToCollege = yearsToCollege * 12;
    
    // Future value of current savings
    const monthlyRate = interestRate / 100 / 12;
    const futureCurrentSavings = currentSavings * Math.pow(1 + monthlyRate, monthsToCollege);
    
    // Future value of monthly contributions
    const futureContributions = monthlyContribution * (Math.pow(1 + monthlyRate, monthsToCollege) - 1) / monthlyRate;
    const totalSavings = futureCurrentSavings + futureContributions;
    
    // Future tuition cost
    const futureTuition = currentTuition * Math.pow(1 + tuitionInflation / 100, yearsToCollege);
    const fourYearCost = futureTuition * 4;
    
    // Shortfall or surplus
    const difference = totalSavings - fourYearCost;
    const percentageCovered = fourYearCost > 0 ? (totalSavings / fourYearCost) * 100 : 100;
    
    // Required monthly contribution to meet goal
    const requiredTotal = fourYearCost - futureCurrentSavings;
    const requiredMonthly = requiredTotal > 0 ? requiredTotal * monthlyRate / (Math.pow(1 + monthlyRate, monthsToCollege) - 1) : 0;

    return {
      yearsToCollege,
      futureCurrentSavings,
      futureContributions,
      totalSavings,
      futureTuition,
      fourYearCost,
      difference,
      percentageCovered,
      requiredMonthly
    };
  }, [childAge, collegeAge, currentSavings, monthlyContribution, interestRate, currentTuition, tuitionInflation]);

  return (
    <CalculatorLayout
      title="College Savings Calculator"
      description="Plan for college expenses with 529 plan or other savings strategies"
      icon="🎓"
      results={[
        { label: 'Total Savings at College', value: `$${result.totalSavings.toLocaleString()}`, primary: true },
        { label: '4-Year College Cost', value: `$${result.fourYearCost.toLocaleString()}` },
        { label: 'Coverage', value: `${result.percentageCovered.toFixed(1)}%` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Child & Savings Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Child's Current Age</label><input type="number" value={childAge} onChange={(e) => setChildAge(Math.max(0, Math.min(17, Number(e.target.value))))} className="input-field" placeholder="0" min="0" max="17" /></div>
          <div><label className="label">College Starting Age</label><input type="number" value={collegeAge} onChange={(e) => setCollegeAge(Math.max(childAge + 1, Number(e.target.value)))} className="input-field" placeholder="18" min="16" max="25" /></div>
          <div><label className="label">Current Savings ($)</label><input type="number" value={currentSavings} onChange={(e) => setCurrentSavings(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5000" min="0" /></div>
          <div><label className="label">Monthly Contribution ($)</label><input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="300" min="0" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Growth & Tuition Assumptions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Annual Return (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5" min="0" step="0.5" /></div>
          <div><label className="label">Current Annual Tuition ($)</label><input type="number" value={currentTuition} onChange={(e) => setCurrentTuition(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="25000" min="0" /></div>
          <div><label className="label">Tuition Inflation (%)</label><input type="number" value={tuitionInflation} onChange={(e) => setTuitionInflation(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="4" min="0" step="0.5" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">College Cost Projection</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Years to College</div><div className="text-xl font-bold">{result.yearsToCollege}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Future Tuition/Year</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.futureTuition.toLocaleString()}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">4-Year Cost</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.fourYearCost.toLocaleString()}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Savings</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.totalSavings.toLocaleString()}</div></div>
        </div>
      </div>

      {result.difference < 0 ? (
        <div className="mt-6 card bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <h3 className="text-sm font-semibold text-red-900 dark:text-red-100 mb-2">⚠️ Funding Gap</h3>
          <p className="text-sm text-red-800 dark:text-red-200">
            You may have a shortfall of <strong>${Math.abs(result.difference).toLocaleString()}</strong>. Consider increasing your monthly contribution to <strong>${result.requiredMonthly.toFixed(0)}</strong> to fully cover college costs.
          </p>
        </div>
      ) : (
        <div className="mt-6 card bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">🎉 On Track!</h3>
          <p className="text-sm text-green-800 dark:text-green-200">
            Great news! Your savings plan is projected to cover <strong>{result.percentageCovered.toFixed(1)}%</strong> of college costs, with a surplus of <strong>${result.difference.toLocaleString()}</strong>.
          </p>
        </div>
      )}

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 529 Plan Benefits</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 list-disc list-inside space-y-1">
          <li>Tax-free growth and withdrawals for qualified education expenses</li>
          <li>High contribution limits (varies by state)</li>
          <li>Can be used for K-12 tuition (up to $10,000/year)</li>
          <li>No income limits for contributors</li>
        </ul>
      </div>
    </CalculatorLayout>
  );
}