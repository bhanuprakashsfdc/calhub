import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Debt {
  id: number;
  name: string;
  balance: number;
  interestRate: number;
  minPayment: number;
}

export default function DebtConsolidationCalculator() {
  const [debts, setDebts] = useState<Debt[]>([
    { id: 1, name: 'Credit Card 1', balance: 5000, interestRate: 18, minPayment: 150 },
    { id: 2, name: 'Credit Card 2', balance: 3000, interestRate: 22, minPayment: 90 },
    { id: 3, name: 'Personal Loan', balance: 7000, interestRate: 12, minPayment: 200 },
  ]);
  const [consolidationRate, setConsolidationRate] = useState<number>(8.5);
  const [consolidationTerm, setConsolidationTerm] = useState<number>(5);
  const [consolidationFee, setConsolidationFee] = useState<number>(3);

  const result = useMemo(() => {
    const totalDebt = debts.reduce((sum, d) => sum + d.balance, 0);
    const currentMonthlyPayment = debts.reduce((sum, d) => sum + d.minPayment, 0);
    const weightedAvgRate = totalDebt > 0 ? debts.reduce((sum, d) => sum + (d.interestRate * d.balance), 0) / totalDebt : 0;
    
    // Consolidation loan payment
    const monthlyRate = consolidationRate / 100 / 12;
    const totalPayments = consolidationTerm * 12;
    const loanAmount = totalDebt * (1 + consolidationFee / 100);
    
    if (monthlyRate === 0) {
      const payment = loanAmount / totalPayments;
      return { totalDebt, currentMonthlyPayment, weightedAvgRate, consolidationPayment: payment, totalConsolidationCost: loanAmount, totalInterest: 0, monthlySavings: currentMonthlyPayment - payment };
    }
    
    const consolidationPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalConsolidationCost = consolidationPayment * totalPayments;
    const totalInterest = totalConsolidationCost - loanAmount;
    const monthlySavings = currentMonthlyPayment - consolidationPayment;
    
    // Time to pay off current debts (rough estimate)
    let currentTotalInterest = 0;
    debts.forEach(d => {
      const r = d.interestRate / 100 / 12;
      if (r > 0) {
        const n = -Math.log(1 - (r * d.balance) / d.minPayment) / Math.log(1 + r);
        currentTotalInterest += (d.minPayment * n) - d.balance;
      }
    });

    return {
      totalDebt,
      currentMonthlyPayment,
      weightedAvgRate,
      consolidationPayment,
      totalConsolidationCost,
      totalInterest,
      monthlySavings,
      loanAmount,
      currentTotalInterest
    };
  }, [debts, consolidationRate, consolidationTerm, consolidationFee]);

  const addDebt = () => {
    setDebts([...debts, { id: Date.now(), name: `Debt ${debts.length + 1}`, balance: 0, interestRate: 0, minPayment: 0 }]);
  };

  const updateDebt = (id: number, field: keyof Debt, value: any) => {
    setDebts(debts.map(d => d.id === id ? { ...d, [field]: value } : d));
  };

  const removeDebt = (id: number) => {
    setDebts(debts.filter(d => d.id !== id));
  };

  return (
    <CalculatorLayout
      title="Debt Consolidation Calculator"
      description="See if consolidating your debts into one loan can save you money"
      icon="💳"
      results={[
        { label: 'Total Debt', value: `$${result.totalDebt.toFixed(2)}`, primary: true },
        { label: 'New Monthly Payment', value: `$${result.consolidationPayment.toFixed(2)}` },
        { label: 'Monthly Savings', value: `$${result.monthlySavings.toFixed(2)}` },
      ]}
    >
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Your Current Debts</h3>
          <button onClick={addDebt} className="px-3 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">+ Add Debt</button>
        </div>
        <div className="space-y-3">
          {debts.map((debt) => (
            <div key={debt.id} className="grid grid-cols-5 gap-2 items-end">
              <div><label className="label text-xs">Name</label><input type="text" value={debt.name} onChange={(e) => updateDebt(debt.id, 'name', e.target.value)} className="input-field text-sm" /></div>
              <div><label className="label text-xs">Balance ($)</label><input type="number" value={debt.balance} onChange={(e) => updateDebt(debt.id, 'balance', Math.max(0, Number(e.target.value)))} className="input-field text-sm" /></div>
              <div><label className="label text-xs">Rate (%)</label><input type="number" value={debt.interestRate} onChange={(e) => updateDebt(debt.id, 'interestRate', Math.max(0, Number(e.target.value)))} className="input-field text-sm" /></div>
              <div><label className="label text-xs">Min Pay ($)</label><input type="number" value={debt.minPayment} onChange={(e) => updateDebt(debt.id, 'minPayment', Math.max(0, Number(e.target.value)))} className="input-field text-sm" /></div>
              <button onClick={() => removeDebt(debt.id)} className="px-2 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600">✕</button>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Consolidation Loan Terms</h3>
        <div className="grid grid-cols-3 gap-4">
          <div><label className="label">Interest Rate (%)</label><input type="number" value={consolidationRate} onChange={(e) => setConsolidationRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="8.5" min="0" step="0.1" /></div>
          <div><label className="label">Loan Term (Years)</label><input type="number" value={consolidationTerm} onChange={(e) => setConsolidationTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="5" min="1" max="30" /></div>
          <div><label className="label">Origination Fee (%)</label><input type="number" value={consolidationFee} onChange={(e) => setConsolidationFee(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="3" min="0" max="10" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Comparison</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center">
            <h4 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-3">Current Situation</h4>
            <div className="text-2xl font-bold mb-2">${result.currentMonthlyPayment.toFixed(0)}/mo</div>
            <p className="text-sm text-gray-500">Avg Rate: {result.weightedAvgRate.toFixed(1)}%</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 text-center">
            <h4 className="text-lg font-bold text-green-700 dark:text-green-300 mb-3">With Consolidation</h4>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">${result.consolidationPayment.toFixed(0)}/mo</div>
            <p className="text-sm text-gray-500">Rate: {consolidationRate}% for {consolidationTerm} years</p>
          </div>
        </div>
      </div>

      {result.monthlySavings > 0 ? (
        <div className="mt-6 card bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">✅ Consolidation May Help</h3>
          <p className="text-sm text-green-800 dark:text-green-200">
            You could save <strong>${result.monthlySavings.toFixed(0)}/month</strong> by consolidating. Over {consolidationTerm} years, you'd pay <strong>${result.totalInterest.toLocaleString()}</strong> in interest on the new loan.
          </p>
        </div>
      ) : (
        <div className="mt-6 card bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <h3 className="text-sm font-semibold text-red-900 dark:text-red-100 mb-2">⚠️ Consolidation May Not Help</h3>
          <p className="text-sm text-red-800 dark:text-red-200">
            Your monthly payment would increase by <strong>${Math.abs(result.monthlySavings).toFixed(0)}</strong>. Consider a longer term or lower rate to reduce the payment.
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}