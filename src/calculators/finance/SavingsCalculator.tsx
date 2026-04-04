import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function SavingsCalculator() {
  const [initialDeposit, setInitialDeposit] = useState<number>(5000);
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(200);
  const [interestRate, setInterestRate] = useState<number>(4);
  const [years, setYears] = useState<number>(10);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const r = interestRate / 100 / 12;
    const n = years * 12;
    
    const futureValueInitial = initialDeposit * Math.pow(1 + r, n);
    const futureValueMonthly = monthlyDeposit * ((Math.pow(1 + r, n) - 1) / r);
    const totalValue = futureValueInitial + futureValueMonthly;
    
    const totalDeposited = initialDeposit + (monthlyDeposit * n);
    const interestEarned = totalValue - totalDeposited;

    setResult({
      totalValue: totalValue,
      totalDeposited: totalDeposited,
      interestEarned: interestEarned,
      futureValueInitial: futureValueInitial,
      futureValueMonthly: futureValueMonthly
    });
  }, [initialDeposit, monthlyDeposit, interestRate, years]);

  return (
    <CalculatorLayout
      title="Savings Calculator"
      description="Calculate savings growth with regular deposits"
      icon="🐷"
      results={result ? [
        { label: 'Total Savings', value: `$${result.totalValue.toFixed(2)}`, primary: true },
        { label: 'Total Deposited', value: `$${result.totalDeposited.toFixed(2)}` },
        { label: 'Interest Earned', value: `$${result.interestEarned.toFixed(2)}` },
        { label: 'From Initial', value: `$${result.futureValueInitial.toFixed(2)}` },
        { label: 'From Deposits', value: `$${result.futureValueMonthly.toFixed(2)}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Initial Deposit ($)</label>
          <input
            type="number"
            value={initialDeposit}
            onChange={(e) => setInitialDeposit(Number(e.target.value))}
            className="input-field"
            placeholder="5000"
          />
        </div>
        <div>
          <label className="label">Monthly Deposit ($)</label>
          <input
            type="number"
            value={monthlyDeposit}
            onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
            className="input-field"
            placeholder="200"
          />
        </div>
        <div>
          <label className="label">Interest Rate (%)</label>
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="input-field"
            placeholder="4"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Period (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="input-field"
            placeholder="10"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}