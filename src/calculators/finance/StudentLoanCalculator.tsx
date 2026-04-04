import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function StudentLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(30000);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [loanTerm, setLoanTerm] = useState<number>(10);
  const [extraPayment, setExtraPayment] = useState<number>(0);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (loanAmount <= 0 || interestRate <= 0 || loanTerm <= 0) {
      setResult(null);
      return;
    }

    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;
    const monthlyPayment = extraPayment > 0 ? 
      (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1) + extraPayment :
      (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);

    // Calculate amortization with extra payments
    let remainingBalance = principal;
    let totalInterest = 0;
    let actualPayments = 0;
    const amortizationSchedule = [];

    for (let month = 1; month <= totalPayments * 2 && remainingBalance > 0; month++) {
      const interestPayment = remainingBalance * monthlyRate;
      const principalPayment = Math.min(monthlyPayment - interestPayment, remainingBalance);
      remainingBalance -= principalPayment;
      totalInterest += interestPayment;
      actualPayments++;

      if (month <= 12 || month % 12 === 0 || remainingBalance <= 0) {
        amortizationSchedule.push({
          month,
          payment: monthlyPayment,
          principal: principalPayment,
          interest: interestPayment,
          balance: Math.max(0, remainingBalance),
        });
      }
    }

    const totalPaid = principal + totalInterest;
    const payoffTime = Math.ceil(actualPayments / 12);
    const monthsSaved = totalPayments - actualPayments;
    const interestSaved = (totalPayments * ((principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1))) - totalPaid;

    setResult({
      monthlyPayment,
      totalPaid,
      totalInterest,
      principal,
      payoffTime,
      monthsSaved: Math.max(0, monthsSaved),
      interestSaved: Math.max(0, interestSaved),
      amortizationSchedule,
    });
  }, [loanAmount, interestRate, loanTerm, extraPayment]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <CalculatorLayout
      title="Student Loan Calculator"
      description="Calculate your student loan payments and payoff timeline"
      icon="🎓"
      results={result ? [
        { label: 'Monthly Payment', value: formatCurrency(result.monthlyPayment), primary: true },
        { label: 'Total Amount Paid', value: formatCurrency(result.totalPaid) },
        { label: 'Total Interest', value: formatCurrency(result.totalInterest) },
        { label: 'Payoff Time', value: `${result.payoffTime} years` },
        ...(extraPayment > 0 ? [
          { label: 'Time Saved', value: `${Math.floor(result.monthsSaved / 12)} years ${result.monthsSaved % 12} months` },
          { label: 'Interest Saved', value: formatCurrency(result.interestSaved) },
        ] : []),
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Loan Amount ($)</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="30000"
            min="0"
          />
        </div>

        <div>
          <label className="label">Interest Rate (%)</label>
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="5.5"
            step="0.1"
            min="0"
            max="30"
          />
          <p className="text-xs text-gray-500 mt-1">Federal subsidized: ~4.99%, Unsubsidized: ~6.54%</p>
        </div>

        <div>
          <label className="label">Loan Term (Years)</label>
          <input
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))}
            className="input-field"
            placeholder="10"
            min="1"
            max="30"
          />
          <p className="text-xs text-gray-500 mt-1">Standard: 10 years, Extended: 25 years</p>
        </div>

        <div>
          <label className="label">Extra Monthly Payment ($)</label>
          <input
            type="number"
            value={extraPayment}
            onChange={(e) => setExtraPayment(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="0"
            min="0"
          />
          <p className="text-xs text-gray-500 mt-1">Extra payments reduce total interest</p>
        </div>
      </div>

      {result && result.amortizationSchedule && result.amortizationSchedule.length > 0 && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Amortization Schedule
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Month</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Payment</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Principal</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Interest</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Balance</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                {result.amortizationSchedule.map((row: any) => (
                  <tr key={row.month}>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{row.month}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{formatCurrency(row.payment)}</td>
                    <td className="px-4 py-3 text-sm text-green-600 dark:text-green-400">{formatCurrency(row.principal)}</td>
                    <td className="px-4 py-3 text-sm text-red-600 dark:text-red-400">{formatCurrency(row.interest)}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white font-medium">{formatCurrency(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}