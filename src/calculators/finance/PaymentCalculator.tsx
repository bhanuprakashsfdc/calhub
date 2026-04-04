import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(250000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [paymentFrequency, setPaymentFrequency] = useState<'monthly' | 'biweekly' | 'weekly'>('monthly');

  const result = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      return {
        monthlyPayment: principal / totalPayments,
        totalPayment: principal,
        totalInterest: 0,
        biweeklyPayment: (principal / totalPayments) / 2,
        weeklyPayment: (principal / totalPayments) / 4,
      };
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalPayment = monthlyPayment * totalPayments;
    const totalInterest = totalPayment - principal;

    return {
      monthlyPayment,
      totalPayment,
      totalInterest,
      biweeklyPayment: monthlyPayment / 2,
      weeklyPayment: monthlyPayment / 4,
    };
  }, [loanAmount, interestRate, loanTerm, paymentFrequency]);

  const getPayment = () => {
    switch (paymentFrequency) {
      case 'monthly': return result.monthlyPayment;
      case 'biweekly': return result.biweeklyPayment;
      case 'weekly': return result.weeklyPayment;
    }
  };

  return (
    <CalculatorLayout
      title="Payment Calculator"
      description="Calculate loan payments with different frequencies"
      icon="💳"
      results={[
        { label: `${paymentFrequency.charAt(0).toUpperCase() + paymentFrequency.slice(1)} Payment`, value: `$${getPayment().toFixed(2)}`, primary: true },
        { label: 'Total Payment', value: `$${result.totalPayment.toFixed(2)}` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Loan Amount ($)</label>
          <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="250000" min="0" />
        </div>
        <div>
          <label className="label">Interest Rate (%)</label>
          <input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" />
        </div>
        <div>
          <label className="label">Loan Term (Years)</label>
          <input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" />
        </div>
      </div>

      <div className="mt-4">
        <label className="label">Payment Frequency</label>
        <div className="flex gap-2">
          {(['monthly', 'biweekly', 'weekly'] as const).map((freq) => (
            <button key={freq} onClick={() => setPaymentFrequency(freq)} className={`px-4 py-2 rounded-lg capitalize transition-colors ${paymentFrequency === freq ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              {freq}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Payment Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Monthly Payment</div>
            <div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.monthlyPayment.toFixed(2)}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Biweekly Payment</div>
            <div className="text-xl font-bold text-green-600 dark:text-green-400">${result.biweeklyPayment.toFixed(2)}</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Weekly Payment</div>
            <div className="text-xl font-bold text-purple-600 dark:text-purple-400">${result.weeklyPayment.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}