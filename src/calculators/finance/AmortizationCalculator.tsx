import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function AmortizationCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(250000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);

  const result = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      const monthlyPayment = principal / totalPayments;
      return { monthlyPayment, totalInterest: 0, schedule: [] };
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const schedule = [];
    let balance = principal;
    let totalInterest = 0;

    for (let i = 1; i <= totalPayments; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      balance -= principalPayment;
      totalInterest += interestPayment;
      if (i <= 12 || i % 12 === 0 || i === totalPayments) {
        schedule.push({ month: i, interest: interestPayment, principal: principalPayment, balance: Math.max(0, balance) });
      }
    }

    return { monthlyPayment, totalInterest, schedule };
  }, [loanAmount, interestRate, loanTerm]);

  return (
    <CalculatorLayout
      title="Amortization Calculator"
      description="Calculate loan amortization schedule with detailed breakdown"
      icon="📊"
      results={[
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'Total Payment', value: `$${(loanAmount + result.totalInterest).toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Loan Amount ($)</label><input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="250000" min="0" /></div>
        <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" /></div>
        <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Amortization Schedule</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="text-left py-2 px-3">Month</th>
                <th className="text-right py-2 px-3">Payment</th>
                <th className="text-right py-2 px-3">Principal</th>
                <th className="text-right py-2 px-3">Interest</th>
                <th className="text-right py-2 px-3">Balance</th>
              </tr>
            </thead>
            <tbody>
              {result.schedule.map((row) => (
                <tr key={row.month} className="border-b dark:border-gray-800">
                  <td className="py-2 px-3">{row.month}</td>
                  <td className="text-right py-2 px-3">${result.monthlyPayment.toFixed(2)}</td>
                  <td className="text-right py-2 px-3 text-green-600">${row.principal.toFixed(2)}</td>
                  <td className="text-right py-2 px-3 text-red-600">${row.interest.toFixed(2)}</td>
                  <td className="text-right py-2 px-3 font-bold">${row.balance.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CalculatorLayout>
  );
}