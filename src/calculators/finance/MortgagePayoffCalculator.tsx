import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MortgagePayoffCalculator() {
  const [loanBalance, setLoanBalance] = useState<number>(200000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [remainingTerm, setRemainingTerm] = useState<number>(25);
  const [extraPayment, setExtraPayment] = useState<number>(200);

  const result = useMemo(() => {
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = remainingTerm * 12;
    
    // Current monthly payment
    if (monthlyRate === 0) {
      const monthlyPayment = loanBalance / totalPayments;
      return { monthlyPayment, newPayoffTime: totalPayments, interestSaved: 0, originalInterest: 0 };
    }
    
    const currentPayment = loanBalance * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalPaymentWithExtra = currentPayment + extraPayment;
    
    // Calculate new payoff time with extra payments
    let balance = loanBalance;
    let totalInterestOriginal = 0;
    let totalInterestNew = 0;
    let months = 0;
    
    // Original schedule
    let origBalance = loanBalance;
    for (let i = 0; i < totalPayments; i++) {
      const interest = origBalance * monthlyRate;
      origBalance -= (currentPayment - interest);
      totalInterestOriginal += interest;
    }
    
    // New schedule with extra payments
    while (balance > 0 && months < totalPayments * 2) {
      const interest = balance * monthlyRate;
      const principalPayment = totalPaymentWithExtra - interest;
      balance -= principalPayment;
      totalInterestNew += interest;
      months++;
    }
    
    const interestSaved = totalInterestOriginal - totalInterestNew;
    const timeSaved = totalPayments - months;

    return { monthlyPayment: currentPayment, newPayoffTime: months, interestSaved, originalInterest: totalInterestOriginal, timeSaved: timeSaved || 0 };
  }, [loanBalance, interestRate, remainingTerm, extraPayment]);

  return (
    <CalculatorLayout
      title="Mortgage Payoff Calculator"
      description="Calculate how extra payments can accelerate your mortgage payoff"
      icon="🏠"
      results={[
        { label: 'Current Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'With Extra $${extraPayment}', value: `Pay off ${Math.floor((result.timeSaved || 0) / 12)}y ${(result.timeSaved || 0) % 12}m early` },
        { label: 'Interest Saved', value: `$${result.interestSaved.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Loan Balance ($)</label><input type="number" value={loanBalance} onChange={(e) => setLoanBalance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="200000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" /></div>
        <div><label className="label">Remaining Term (Years)</label><input type="number" value={remainingTerm} onChange={(e) => setRemainingTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="25" min="1" /></div>
        <div><label className="label">Extra Monthly ($)</label><input type="number" value={extraPayment} onChange={(e) => setExtraPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="200" min="0" /></div>
      </div>

      <div className="mt-4">
        <label className="label">Quick Extra Payment Options:</label>
        <div className="flex gap-2 flex-wrap">
          {[0, 50, 100, 200, 500, 1000].map((amt) => (
            <button key={amt} onClick={() => setExtraPayment(amt)} className={`px-3 py-1 rounded-lg transition-colors ${extraPayment === amt ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              +${amt}/mo
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Payoff Comparison</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500 mb-2">Without Extra Payments</div>
            <div className="text-2xl font-bold">${result.monthlyPayment.toFixed(0)}/mo</div>
            <div className="text-sm text-gray-400 mt-1">{remainingTerm} years</div>
            <div className="text-sm text-gray-400">Interest: ${result.originalInterest.toLocaleString()}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500 mb-2">With Extra ${extraPayment}/mo</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">${(result.monthlyPayment + extraPayment).toFixed(0)}/mo</div>
            <div className="text-sm text-gray-400 mt-1">{Math.floor(result.newPayoffTime / 12)}y {result.newPayoffTime % 12}m</div>
            <div className="text-sm text-green-600 dark:text-green-400 font-bold">Save ${result.interestSaved.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {extraPayment > 0 && (
        <div className="mt-6 card bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">🎉 Great Strategy!</h3>
          <p className="text-sm text-green-800 dark:text-green-200">
            By paying an extra <strong>${extraPayment}/month</strong>, you'll pay off your mortgage <strong>{Math.floor((result.timeSaved || 0) / 12)} years {(result.timeSaved || 0) % 12} months</strong> earlier and save <strong>${result.interestSaved.toLocaleString()}</strong> in interest!
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}