import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RetirementCalculator() {
  const [currentSavings, setCurrentSavings] = useState<number>(50000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [annualReturn, setAnnualReturn] = useState<number>(7);
  const [yearsToRetirement, setYearsToRetirement] = useState<number>(30);
  const [inflationRate, setInflationRate] = useState<number>(2.5);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (currentSavings < 0 || monthlyContribution < 0 || yearsToRetirement <= 0) {
      setResult(null);
      return;
    }

    const monthlyRate = annualReturn / 100 / 12;
    const totalMonths = yearsToRetirement * 12;

    // Future value of current savings
    const fvCurrentSavings = currentSavings * Math.pow(1 + monthlyRate, totalMonths);

    // Future value of monthly contributions (annuity formula)
    const fvContributions = monthlyContribution * (Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate;

    // Total retirement corpus
    const totalCorpus = fvCurrentSavings + fvContributions;

    // Total contributions made
    const totalContributions = currentSavings + (monthlyContribution * totalMonths);

    // Total interest earned
    const totalInterest = totalCorpus - totalContributions;

    // Adjusted for inflation (real value)
    const inflationMonthlyRate = inflationRate / 100 / 12;
    const realValue = totalCorpus / Math.pow(1 + inflationMonthlyRate, totalMonths);

    // 4% rule - sustainable annual withdrawal
    const sustainableAnnualWithdrawal = totalCorpus * 0.04;
    const sustainableMonthlyWithdrawal = sustainableAnnualWithdrawal / 12;

    // Adjusted for inflation
    const realSustainableWithdrawal = sustainableAnnualWithdrawal / Math.pow(1 + inflationRate / 100, yearsToRetirement);

    setResult({
      totalCorpus,
      fvCurrentSavings,
      fvContributions,
      totalContributions,
      totalInterest,
      realValue,
      sustainableAnnualWithdrawal,
      sustainableMonthlyWithdrawal,
      realSustainableWithdrawal,
    });
  }, [currentSavings, monthlyContribution, annualReturn, yearsToRetirement, inflationRate]);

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
      title="Retirement Calculator"
      description="Plan your retirement savings and calculate your future nest egg"
      icon="🎯"
      results={result ? [
        { label: 'Total Retirement Corpus', value: formatCurrency(result.totalCorpus), primary: true },
        { label: 'From Current Savings', value: formatCurrency(result.fvCurrentSavings) },
        { label: 'From Monthly Contributions', value: formatCurrency(result.fvContributions) },
        { label: 'Total Contributions', value: formatCurrency(result.totalContributions) },
        { label: 'Total Interest Earned', value: formatCurrency(result.totalInterest) },
        { label: 'Inflation-Adjusted Value', value: formatCurrency(result.realValue) },
        { label: 'Sustainable Annual Withdrawal (4%)', value: formatCurrency(result.sustainableAnnualWithdrawal) },
        { label: 'Sustainable Monthly Withdrawal', value: formatCurrency(result.sustainableMonthlyWithdrawal) },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Current Savings ($)</label>
          <input
            type="number"
            value={currentSavings}
            onChange={(e) => setCurrentSavings(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="50000"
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
          <label className="label">Annual Return Rate (%)</label>
          <input
            type="number"
            value={annualReturn}
            onChange={(e) => setAnnualReturn(Number(e.target.value))}
            className="input-field"
            placeholder="7"
            step="0.1"
            min="0"
            max="30"
          />
          <p className="text-xs text-gray-500 mt-1">Historical stock market average: ~7-10%</p>
        </div>

        <div>
          <label className="label">Years Until Retirement</label>
          <input
            type="number"
            value={yearsToRetirement}
            onChange={(e) => setYearsToRetirement(Math.max(1, Number(e.target.value)))}
            className="input-field"
            placeholder="30"
            min="1"
            max="60"
          />
        </div>

        <div>
          <label className="label">Inflation Rate (%)</label>
          <input
            type="number"
            value={inflationRate}
            onChange={(e) => setInflationRate(Number(e.target.value))}
            className="input-field"
            placeholder="2.5"
            step="0.1"
            min="0"
            max="10"
          />
          <p className="text-xs text-gray-500 mt-1">Historical average: ~2-3%</p>
        </div>
      </div>

      {result && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Retirement Breakdown
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">From Current Savings</div>
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {formatCurrency(result.fvCurrentSavings)}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {((result.fvCurrentSavings / result.totalCorpus) * 100).toFixed(1)}% of total
              </div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">From Contributions</div>
              <div className="text-xl font-bold text-green-600 dark:text-green-400">
                {formatCurrency(result.fvContributions)}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {((result.fvContributions / result.totalCorpus) * 100).toFixed(1)}% of total
              </div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Interest Earned</div>
              <div className="text-xl font-bold text-purple-600 dark:text-purple-400">
                {formatCurrency(result.totalInterest)}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {((result.totalInterest / result.totalContributions) * 100).toFixed(1)}% return
              </div>
            </div>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}