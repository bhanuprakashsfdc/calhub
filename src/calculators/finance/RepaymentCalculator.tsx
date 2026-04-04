import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RepaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(30000);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [loanTerm, setLoanTerm] = useState<number>(5);
  const [extraPayment, setExtraPayment] = useState<number>(100);
  const [paymentFrequency, setPaymentFrequency] = useState<'monthly' | 'biweekly' | 'weekly'>('monthly');

  const result = useMemo(() => {
    const paymentsPerYear = paymentFrequency === 'monthly' ? 12 : paymentFrequency === 'biweekly' ? 26 : 52;
    const totalPayments = loanTerm * paymentsPerYear;
    const ratePerPeriod = interestRate / 100 / paymentsPerYear;
    
    if (ratePerPeriod === 0) {
      const payment = loanAmount / totalPayments;
      return { payment, totalPayment: loanAmount, totalInterest: 0, payoffTime: totalPayments, interestSaved: 0 };
    }
    
    // Standard payment
    const standardPayment = loanAmount * (ratePerPeriod * Math.pow(1 + ratePerPeriod, totalPayments)) / (Math.pow(1 + ratePerPeriod, totalPayments) - 1);
    const totalPayment = standardPayment * totalPayments;
    const totalInterest = totalPayment - loanAmount;
    
    // With extra payment
    const paymentWithExtra = standardPayment + extraPayment;
    let balance = loanAmount;
    let months = 0;
    let interestWithExtra = 0;
    
    while (balance > 0 && months < totalPayments * 2) {
      const interest = balance * ratePerPeriod;
      interestWithExtra += interest;
      const principalPayment = paymentWithExtra - interest;
      balance -= principalPayment;
      months++;
    }
    
    const interestSaved = totalInterest - interestWithExtra;

    return {
      payment: standardPayment,
      totalPayment,
      totalInterest,
      payoffTime: months,
      interestSaved,
      paymentWithExtra
    };
  }, [loanAmount, interestRate, loanTerm, extraPayment, paymentFrequency]);

  const frequencyLabels = { monthly: 'Monthly', biweekly: 'Bi-weekly', weekly: 'Weekly' };

  return (
    <CalculatorLayout
      title="Repayment Calculator"
      description="Calculate loan repayment with extra payments to save on interest"
      icon="💰"
      results={[
        { label: `${frequencyLabels[paymentFrequency]} Payment`, value: `$${result.payment.toFixed(2)}`, primary: true },
        { label: 'With Extra $${extraPayment}', value: `Pay off ${Math.floor(result.payoffTime / 12)}y ${(result.payoffTime % 12)}m early` },
        { label: 'Interest Saved', value: `$${result.interestSaved.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Loan Amount ($)</label><input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="30000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5.5" min="0" step="0.1" /></div>
        <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="5" min="1" max="30" /></div>
        <div><label className="label">Payment Frequency</label><select value={paymentFrequency} onChange={(e) => setPaymentFrequency(e.target.value as 'monthly' | 'biweekly' | 'weekly')} className="input-field"><option value="monthly">Monthly</option><option value="biweekly">Bi-weekly</option><option value="weekly">Weekly</option></select></div>
      </div>

      <div className="mt-4">
        <label className="label">Extra Payment per Period ($)</label>
        <input type="number" value={extraPayment} onChange={(e) => setExtraPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100" min="0" />
      </div>

      <div className="mt-4">
        <label className="label">Quick Extra Payment Options:</label>
        <div className="flex gap-2 flex-wrap">
          {[0, 50, 100, 200, 500].map((amt) => (
            <button key={amt} onClick={() => setExtraPayment(amt)} className={`px-3 py-1 rounded-lg transition-colors ${extraPayment === amt ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              +${amt}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Repayment Comparison</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500 mb-2">Without Extra Payments</div>
            <div className="text-2xl font-bold">${result.payment.toFixed(0)}/{paymentFrequency === 'monthly' ? 'mo' : paymentFrequency === 'biweekly' ? '2w' : 'wk'}</div>
            <div className="text-sm text-gray-400 mt-1">{loanTerm} years</div>
            <div className="text-sm text-gray-400">Interest: ${result.totalInterest.toLocaleString()}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500 mb-2">With Extra ${extraPayment}</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">${(result.payment + extraPayment).toFixed(0)}/{paymentFrequency === 'monthly' ? 'mo' : paymentFrequency === 'biweekly' ? '2w' : 'wk'}</div>
            <div className="text-sm text-gray-400 mt-1">{Math.floor(result.payoffTime / 12)}y {result.payoffTime % 12}m</div>
            <div className="text-sm text-green-600 dark:text-green-400 font-bold">Save ${result.interestSaved.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {extraPayment > 0 && (
        <div className="mt-6 card bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">🎉 Great Strategy!</h3>
          <p className="text-sm text-green-800 dark:text-green-200">
            By paying an extra <strong>${extraPayment}</strong> per period, you'll pay off your loan <strong>{Math.floor((loanTerm * 12 - result.payoffTime) / 12)} years {(loanTerm * 12 - result.payoffTime) % 12} months</strong> earlier and save <strong>${result.interestSaved.toLocaleString()}</strong> in interest!
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}