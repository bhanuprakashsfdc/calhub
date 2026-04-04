import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  futureValue: number;
  totalContributions: number;
  totalGrowth: number;
}

export default function RothIRACalculator() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentBalance, setCurrentBalance] = useState(0);
  const [annualContribution, setAnnualContribution] = useState(7000);
  const [interestRate, setInterestRate] = useState(7);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const months = (retirementAge - currentAge) * 12;
    const monthlyRate = interestRate / 100 / 12;
    const monthlyContribution = annualContribution / 12;
    
    let balance = currentBalance;
    for (let i = 0; i < months; i++) {
      balance = balance * (1 + monthlyRate) + monthlyContribution;
    }
    
    const totalContributions = currentBalance + (annualContribution * (retirementAge - currentAge));
    const totalGrowth = balance - totalContributions;
    
    setResult({
      futureValue: balance,
      totalContributions,
      totalGrowth
    });
  }, [currentAge, retirementAge, currentBalance, annualContribution, interestRate]);

  return (
    <CalculatorLayout
      title="Roth IRA Calculator"
      description="Calculate your Roth IRA growth and retirement savings with tax-free withdrawals."
      icon="🏦"
      results={result ? [
        { label: 'Future Value', value: `$${result.futureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`, primary: true },
        { label: 'Total Contributions', value: `$${result.totalContributions.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
        { label: 'Total Growth', value: `$${result.totalGrowth.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Current Age</label>
          <input
            type="number"
            className="input-field"
            value={currentAge}
            onChange={(e) => setCurrentAge(Number(e.target.value))}
            min="18"
            max="100"
          />
        </div>
        <div>
          <label className="label">Retirement Age</label>
          <input
            type="number"
            className="input-field"
            value={retirementAge}
            onChange={(e) => setRetirementAge(Number(e.target.value))}
            min="19"
            max="100"
          />
        </div>
        <div>
          <label className="label">Current Roth IRA Balance ($)</label>
          <input
            type="number"
            className="input-field"
            value={currentBalance}
            onChange={(e) => setCurrentBalance(Number(e.target.value))}
            min="0"
          />
        </div>
        <div>
          <label className="label">Annual Contribution ($)</label>
          <input
            type="number"
            className="input-field"
            value={annualContribution}
            onChange={(e) => setAnnualContribution(Number(e.target.value))}
            min="0"
            max="7000"
          />
          <p className="text-xs text-gray-500 mt-1">2024 limit: $7,000 ($8,000 if 50+)</p>
        </div>
        <div>
          <label className="label">Expected Annual Return (%)</label>
          <input
            type="number"
            className="input-field"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            min="0"
            max="20"
            step="0.1"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}