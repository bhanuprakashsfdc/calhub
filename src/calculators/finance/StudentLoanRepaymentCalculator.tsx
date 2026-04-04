import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function StudentLoanRepaymentCalculator() {
  const [loanBalance, setLoanBalance] = useState<number>(30000);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [loanTerm, setLoanTerm] = useState<number>(10);
  const [extraPayment, setExtraPayment] = useState<number>(0);

  const result = useMemo(() => {
    const principal = loanBalance;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      const monthlyPayment = principal / totalPayments;
      return { monthlyPayment, totalInterest: 0, payoffTime: totalPayments, interestSaved: 0 };
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalPaymentWithExtra = monthlyPayment + extraPayment;
    
    // Calculate payoff time with extra payments
    let balance = principal;
    let totalInterest = 0;
    let months = 0;
    
    while (balance > 0 && months < totalPayments * 2) {
      const interest = balance * monthlyRate;
      const principalPayment = totalPaymentWithExtra - interest;
      balance -= principalPayment;
      totalInterest += interest;
      months++;
    }

    const originalTotalInterest = (monthlyPayment * totalPayments) - principal;
    const interestSaved = originalTotalInterest - totalInterest;

    return { monthlyPayment, totalInterest, payoffTime: months, interestSaved, originalTotalInterest };
  }, [loanBalance, interestRate, loanTerm, extraPayment]);

  return (
    <CalculatorLayout
      title="Student Loan Repayment Calculator"
      description="Calculate student loan payoff with extra payments strategy"
      icon="🎓"
      results={[
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Payoff Time', value: `${Math.floor(result.payoffTime / 12)} years ${result.payoffTime % 12} months` },
        { label: 'Interest Saved', value: `$${result.interestSaved.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Loan Balance ($)</label><input type="number" value={loanBalance} onChange={(e) => setLoanBalance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="30000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5.5" min="0" step="0.1" /></div>
        <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="10" min="1" max="30" /></div>
        <div><label className="label">Extra Monthly ($)</label><input type="number" value={extraPayment} onChange={(e) => setExtraPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0" min="0" /></div>
      </div>

      <div className="mt-4">
        <label className="label">Quick Extra Payment Options:</label>
        <div className="flex gap-2 flex-wrap">
          {[0, 50, 100, 200, 500].map((amt) => (
            <button key={amt} onClick={() => setExtraPayment(amt)} className={`px-3 py-1 rounded-lg transition-colors ${extraPayment === amt ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              +${amt}/mo
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Repayment Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Monthly Payment</div><div className="text-xl font-bold">${result.monthlyPayment.toFixed(0)}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">With Extra ${extraPayment}</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${(result.monthlyPayment + extraPayment).toFixed(0)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Payoff Time</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{Math.floor(result.payoffTime / 12)}y {result.payoffTime % 12}m</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Interest Saved</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.interestSaved.toFixed(0)}</div></div>
        </div>
      </div>

      {extraPayment > 0 && (
        <div className="mt-6 card bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">🎉 Great Strategy!</h3>
          <p className="text-sm text-green-800 dark:text-green-200">
            By paying an extra <strong>${extraPayment}/month</strong>, you'll pay off your loan <strong>{Math.floor((loanTerm * 12 - result.payoffTime) / 12)} years {(loanTerm * 12 - result.payoffTime) % 12} months</strong> earlier and save <strong>${result.interestSaved.toFixed(0)}</strong> in interest!
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}