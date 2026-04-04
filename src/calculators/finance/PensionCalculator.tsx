import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PensionCalculator() {
  const [currentAge, setCurrentAge] = useState<number>(40);
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [currentSalary, setCurrentSalary] = useState<number>(75000);
  const [yearsOfService, setYearsOfService] = useState<number>(15);
  const [benefitFactor, setBenefitFactor] = useState<number>(1.5);
  const [lifeExpectancy, setLifeExpectancy] = useState<number>(85);
  const [inflationRate, setInflationRate] = useState<number>(2.5);

  const result = useMemo(() => {
    const yearsToRetirement = retirementAge - currentAge;
    const totalYearsOfService = yearsOfService + yearsToRetirement;
    
    // Calculate final salary with inflation
    const finalSalary = currentSalary * Math.pow(1 + inflationRate / 100, yearsToRetirement);
    
    // Pension calculation: benefit factor * years of service * final salary
    const annualPension = (benefitFactor / 100) * totalYearsOfService * finalSalary;
    const monthlyPension = annualPension / 12;
    
    // Total pension received over retirement
    const yearsInRetirement = lifeExpectancy - retirementAge;
    const totalPensionReceived = annualPension * yearsInRetirement;
    
    // Present value of pension (discounted)
    const presentValue = totalPensionReceived / Math.pow(1 + inflationRate / 100, yearsToRetirement);

    return {
      yearsToRetirement,
      totalYearsOfService,
      finalSalary,
      annualPension,
      monthlyPension,
      yearsInRetirement,
      totalPensionReceived,
      presentValue
    };
  }, [currentAge, retirementAge, currentSalary, yearsOfService, benefitFactor, lifeExpectancy, inflationRate]);

  return (
    <CalculatorLayout
      title="Pension Calculator"
      description="Estimate your pension benefits based on salary, years of service, and benefit factor"
      icon="🏦"
      results={[
        { label: 'Monthly Pension', value: `$${result.monthlyPension.toFixed(2)}`, primary: true },
        { label: 'Annual Pension', value: `$${result.annualPension.toLocaleString()}` },
        { label: 'Final Salary', value: `$${result.finalSalary.toLocaleString()}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Personal Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Current Age</label><input type="number" value={currentAge} onChange={(e) => setCurrentAge(Math.max(18, Number(e.target.value)))} className="input-field" placeholder="40" min="18" max="100" /></div>
          <div><label className="label">Retirement Age</label><input type="number" value={retirementAge} onChange={(e) => setRetirementAge(Math.max(currentAge + 1, Number(e.target.value)))} className="input-field" placeholder="65" min="50" max="100" /></div>
          <div><label className="label">Life Expectancy</label><input type="number" value={lifeExpectancy} onChange={(e) => setLifeExpectancy(Math.max(retirementAge + 1, Number(e.target.value)))} className="input-field" placeholder="85" min="60" max="120" /></div>
          <div><label className="label">Current Salary ($)</label><input type="number" value={currentSalary} onChange={(e) => setCurrentSalary(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="75000" min="0" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Pension Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div><label className="label">Years of Service</label><input type="number" value={yearsOfService} onChange={(e) => setYearsOfService(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="15" min="0" /></div>
          <div><label className="label">Benefit Factor (%)</label><input type="number" value={benefitFactor} onChange={(e) => setBenefitFactor(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1.5" min="0" step="0.1" /></div>
          <div><label className="label">Inflation Rate (%)</label><input type="number" value={inflationRate} onChange={(e) => setInflationRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="2.5" min="0" step="0.1" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Pension Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Years to Retirement</div><div className="text-xl font-bold">{result.yearsToRetirement}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Service Years</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.totalYearsOfService}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Final Salary</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.finalSalary.toLocaleString()}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Years in Retirement</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.yearsInRetirement}</div></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Pension Income</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500 mb-2">Monthly Pension</div>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">${result.monthlyPension.toFixed(0)}</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500 mb-2">Annual Pension</div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">${result.annualPension.toFixed(0)}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Pension Formula</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          Your pension is calculated as: <strong>{benefitFactor}% × {result.totalYearsOfService} years × ${result.finalSalary.toLocaleString()} (final salary)</strong> = <strong>${result.annualPension.toLocaleString()}/year</strong>. This provides a guaranteed income for life starting at age {retirementAge}.
        </p>
      </div>
    </CalculatorLayout>
  );
}