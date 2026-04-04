import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function DebtToIncomeCalculator() {
  const [grossMonthlyIncome, setGrossMonthlyIncome] = useState<number>(8000);
  const [mortgagePayment, setMortgagePayment] = useState<number>(1500);
  const [autoLoan, setAutoLoan] = useState<number>(350);
  const [studentLoan, setStudentLoan] = useState<number>(200);
  const [creditCardPayment, setCreditCardPayment] = useState<number>(150);
  const [otherDebt, setOtherDebt] = useState<number>(0);

  const result = useMemo(() => {
    const totalMonthlyDebt = mortgagePayment + autoLoan + studentLoan + creditCardPayment + otherDebt;
    const housingRatio = grossMonthlyIncome > 0 ? (mortgagePayment / grossMonthlyIncome) * 100 : 0;
    const dtiRatio = grossMonthlyIncome > 0 ? (totalMonthlyDebt / grossMonthlyIncome) * 100 : 0;
    
    let dtiStatus = 'Excellent';
    if (dtiRatio > 43) dtiStatus = 'Poor - May have difficulty getting loans';
    else if (dtiRatio > 36) dtiStatus = 'Fair - Consider reducing debt';
    else if (dtiRatio > 28) dtiStatus = 'Good - Within acceptable range';
    
    return { totalMonthlyDebt, housingRatio, dtiRatio, dtiStatus };
  }, [grossMonthlyIncome, mortgagePayment, autoLoan, studentLoan, creditCardPayment, otherDebt]);

  return (
    <CalculatorLayout
      title="Debt-to-Income Calculator"
      description="Calculate your debt-to-income ratio to assess financial health"
      icon="⚖️"
      results={[
        { label: 'Monthly Debt', value: `$${result.totalMonthlyDebt.toFixed(2)}`, primary: false },
        { label: 'DTI Ratio', value: `${result.dtiRatio.toFixed(1)}%`, primary: true },
        { label: 'Status', value: result.dtiStatus, primary: false },
      ]}
    >
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Income</h3>
        <div><label className="label">Gross Monthly Income ($)</label><input type="number" value={grossMonthlyIncome} onChange={(e) => setGrossMonthlyIncome(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="8000" min="0" /></div>
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Monthly Debts</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Mortgage/Rent ($)</label><input type="number" value={mortgagePayment} onChange={(e) => setMortgagePayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1500" min="0" /></div>
          <div><label className="label">Auto Loan ($)</label><input type="number" value={autoLoan} onChange={(e) => setAutoLoan(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="350" min="0" /></div>
          <div><label className="label">Student Loan ($)</label><input type="number" value={studentLoan} onChange={(e) => setStudentLoan(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="200" min="0" /></div>
          <div><label className="label">Credit Cards ($)</label><input type="number" value={creditCardPayment} onChange={(e) => setCreditCardPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="150" min="0" /></div>
          <div><label className="label">Other Debt ($)</label><input type="number" value={otherDebt} onChange={(e) => setOtherDebt(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0" min="0" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">DTI Analysis</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Housing Ratio</div><div className="text-2xl font-bold">{result.housingRatio.toFixed(1)}%</div></div>
          <div className={`rounded-lg p-4 text-center ${result.dtiRatio <= 36 ? 'bg-green-50 dark:bg-green-900/20' : result.dtiRatio <= 43 ? 'bg-yellow-50 dark:bg-yellow-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
            <div className="text-sm text-gray-500 mb-1">DTI Ratio</div>
            <div className={`text-2xl font-bold ${result.dtiRatio <= 36 ? 'text-green-600' : result.dtiRatio <= 43 ? 'text-yellow-600' : 'text-red-600'}`}>{result.dtiRatio.toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">DTI Guidelines</h3>
        <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded"><span>Excellent:</span><span>≤ 28%</span></div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded"><span>Good:</span><span>29-36%</span></div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded"><span>Fair:</span><span>37-43%</span></div>
          <div className="flex justify-between p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded"><span>Poor:</span><span>{'>'} 43%</span></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}