import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState<number>(5000);
  const [interestRate, setInterestRate] = useState<number>(18.0);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(150);

  const result = useMemo(() => {
    const monthlyRate = interestRate / 100 / 12;
    
    if (monthlyRate === 0) {
      const months = Math.ceil(balance / monthlyPayment);
      return { months, totalPayment: balance, totalInterest: 0 };
    }

    // Calculate months to pay off
    let remaining = balance;
    let months = 0;
    let totalInterest = 0;

    while (remaining > 0 && months < 600) {
      const interest = remaining * monthlyRate;
      totalInterest += interest;
      remaining += interest - monthlyPayment;
      months++;
    }

    const totalPayment = balance + totalInterest;

    return { months, totalPayment, totalInterest };
  }, [balance, interestRate, monthlyPayment]);

  return (
    <CalculatorLayout
      title="Credit Card Payoff Calculator"
      description="Calculate how long it will take to pay off your credit card debt"
      icon="💳"
      results={[
        { label: 'Time to Pay Off', value: result.months > 600 ? 'Never' : `${Math.floor(result.months / 12)} years ${result.months % 12} months`, primary: true },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'Total Payment', value: `$${result.totalPayment.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Balance ($)</label><input type="number" value={balance} onChange={(e) => setBalance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="18.0" min="0" step="0.1" /></div>
        <div><label className="label">Monthly Payment ($)</label><input type="number" value={monthlyPayment} onChange={(e) => setMonthlyPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="150" min="0" /></div>
      </div>

      <div className="mt-4">
        <label className="label">Quick Payment Options:</label>
        <div className="flex gap-2 flex-wrap">
          {[50, 100, 150, 200, 250, 500].map((amt) => (
            <button key={amt} onClick={() => setMonthlyPayment(amt)} className={`px-3 py-1 rounded-lg transition-colors ${monthlyPayment === amt ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              ${amt}/mo
            </button>
          ))}
        </div>
      </div>

      {result.months > 600 ? (
        <div className="mt-6 card bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <h3 className="text-sm font-semibold text-red-900 dark:text-red-100 mb-2">⚠️ Warning</h3>
          <p className="text-sm text-red-800 dark:text-red-200">
            Your monthly payment of <strong>${monthlyPayment}</strong> is less than the minimum required to pay off this debt. The balance will continue to grow. Consider increasing your payment to at least <strong>${(balance * (interestRate / 100 / 12) * 1.1).toFixed(0)}</strong> per month.
          </p>
        </div>
      ) : (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Payoff Summary</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Balance</div><div className="text-xl font-bold">${balance.toLocaleString()}</div></div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Time to Pay Off</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{Math.floor(result.months / 12)}y {result.months % 12}m</div></div>
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Interest</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.totalInterest.toFixed(0)}</div></div>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}