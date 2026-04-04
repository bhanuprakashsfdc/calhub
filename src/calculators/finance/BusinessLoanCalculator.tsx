import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function BusinessLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(100000);
  const [interestRate, setInterestRate] = useState<number>(8.0);
  const [loanTerm, setLoanTerm] = useState<number>(10);
  const [paymentFrequency, setPaymentFrequency] = useState<'monthly' | 'quarterly' | 'annually'>('monthly');

  const result = useMemo(() => {
    const principal = loanAmount;
    const paymentsPerYear = paymentFrequency === 'monthly' ? 12 : paymentFrequency === 'quarterly' ? 4 : 1;
    const totalPayments = loanTerm * paymentsPerYear;
    const ratePerPeriod = interestRate / 100 / paymentsPerYear;

    if (ratePerPeriod === 0) {
      const paymentPerPeriod = principal / totalPayments;
      return { paymentPerPeriod, totalPayment: principal, totalInterest: 0, loanAmount: principal };
    }

    const paymentPerPeriod = principal * (ratePerPeriod * Math.pow(1 + ratePerPeriod, totalPayments)) / (Math.pow(1 + ratePerPeriod, totalPayments) - 1);
    const totalPayment = paymentPerPeriod * totalPayments;
    const totalInterest = totalPayment - principal;

    return { paymentPerPeriod, totalPayment, totalInterest, loanAmount: principal };
  }, [loanAmount, interestRate, loanTerm, paymentFrequency]);

  return (
    <CalculatorLayout
      title="Business Loan Calculator"
      description="Calculate payments for business loans with flexible frequency"
      icon="🏢"
      results={[
        { label: `${paymentFrequency.charAt(0).toUpperCase() + paymentFrequency.slice(1)} Payment`, value: `$${result.paymentPerPeriod.toFixed(2)}`, primary: true },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'Total Payment', value: `$${result.totalPayment.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Loan Amount ($)</label><input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="8.0" min="0" step="0.1" /></div>
        <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="10" min="1" max="30" /></div>
        <div><label className="label">Payment Frequency</label><select value={paymentFrequency} onChange={(e) => setPaymentFrequency(e.target.value as 'monthly' | 'quarterly' | 'annually')} className="input-field"><option value="monthly">Monthly</option><option value="quarterly">Quarterly</option><option value="annually">Annually</option></select></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Loan Summary</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Loan Amount</div><div className="text-xl font-bold">${loanAmount.toLocaleString()}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Payment</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.paymentPerPeriod.toFixed(0)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Interest</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.totalInterest.toFixed(0)}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Cost</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.totalPayment.toFixed(0)}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}