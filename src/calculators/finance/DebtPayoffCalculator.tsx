import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Debt {
  id: number;
  name: string;
  balance: number;
  interestRate: number;
  minPayment: number;
}

export default function DebtPayoffCalculator() {
  const [debts, setDebts] = useState<Debt[]>([
    { id: 1, name: 'Credit Card', balance: 5000, interestRate: 18, minPayment: 150 },
    { id: 2, name: 'Personal Loan', balance: 10000, interestRate: 12, minPayment: 250 },
  ]);
  const [extraPayment, setExtraPayment] = useState<number>(200);
  const [method, setMethod] = useState<'avalanche' | 'snowball'>('avalanche');

  const result = useMemo(() => {
    const sortedDebts = [...debts];
    
    if (method === 'snowball') {
      sortedDebts.sort((a, b) => a.balance - b.balance);
    } else {
      sortedDebts.sort((a, b) => b.interestRate - a.interestRate);
    }

    let totalBalance = 0;
    let totalInterest = 0;
    let months = 0;
    const schedule: { month: number; payment: number; balance: number }[] = [];

    const debtStates = sortedDebts.map(d => ({
      ...d,
      remaining: d.balance,
      paid: 0,
      interestPaid: 0,
    }));

    let monthlyPayment = debtStates.reduce((sum, d) => sum + d.minPayment, 0) + extraPayment;

    while (debtStates.some(d => d.remaining > 0) && months < 360) {
      months++;
      let monthPayment = monthlyPayment;
      let monthInterest = 0;

      for (const debt of debtStates) {
        if (debt.remaining <= 0) continue;
        
        const interest = debt.remaining * (debt.interestRate / 100 / 12);
        monthInterest += interest;
        debt.interestPaid += interest;
        
        const principalPayment = Math.min(monthPayment, debt.remaining + interest) - interest;
        debt.remaining -= principalPayment;
        debt.paid += principalPayment;
        monthPayment -= (principalPayment + interest);
        
        if (debt.remaining <= 0) {
          monthlyPayment += debt.minPayment - (debt.remaining + interest);
          debt.remaining = 0;
        }
      }

      totalBalance = debtStates.reduce((sum, d) => sum + d.remaining, 0);
      schedule.push({ month: months, payment: monthlyPayment, balance: totalBalance });
    }

    totalInterest = debtStates.reduce((sum, d) => sum + d.interestPaid, 0);

    return { months, totalInterest, totalBalance: 0, schedule, debtStates };
  }, [debts, extraPayment, method]);

  const addDebt = () => {
    setDebts([...debts, { id: Date.now(), name: `Debt ${debts.length + 1}`, balance: 0, interestRate: 0, minPayment: 0 }]);
  };

  const updateDebt = (id: number, field: keyof Debt, value: any) => {
    setDebts(debts.map(d => d.id === id ? { ...d, [field]: value } : d));
  };

  const removeDebt = (id: number) => {
    setDebts(debts.filter(d => d.id !== id));
  };

  const totalDebt = debts.reduce((sum, d) => sum + d.balance, 0);

  return (
    <CalculatorLayout
      title="Debt Payoff Calculator"
      description="Create a plan to become debt-free with avalanche or snowball method"
      icon="💳"
      results={[
        { label: 'Total Debt', value: `$${totalDebt.toFixed(2)}`, primary: true },
        { label: 'Debt-Free Date', value: `${Math.floor(result.months / 12)}y ${result.months % 12}m` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
      ]}
    >
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Your Debts</h3>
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

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div><label className="label">Extra Monthly Payment ($)</label><input type="number" value={extraPayment} onChange={(e) => setExtraPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="200" min="0" /></div>
        <div><label className="label">Payoff Method</label><select value={method} onChange={(e) => setMethod(e.target.value as 'avalanche' | 'snowball')} className="input-field"><option value="avalanche">Avalanche (Highest Rate)</option><option value="snowball">Snowball (Lowest Balance)</option></select></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Payoff Summary</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Debt</div><div className="text-xl font-bold">${totalDebt.toFixed(0)}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Time to Debt-Free</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{Math.floor(result.months / 12)}y {result.months % 12}m</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Interest</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.totalInterest.toFixed(0)}</div></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Debt Progress</h3>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6">
          <div className="bg-blue-500 h-6 rounded-full transition-all" style={{ width: '100%' }}></div>
        </div>
        <p className="text-sm text-gray-500 mt-2 text-center">Starting balance: ${totalDebt.toFixed(0)} → $0 in {result.months} months</p>
      </div>
    </CalculatorLayout>
  );
}