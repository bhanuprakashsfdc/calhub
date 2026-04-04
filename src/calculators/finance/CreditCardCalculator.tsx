import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CreditCardCalculator() {
  const [balance, setBalance] = useState<number>(5000);
  const [apr, setApr] = useState<number>(18);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(150);

  const result = useMemo(() => {
    if (balance <= 0 || apr <= 0 || monthlyPayment <= 0) return null;

    const monthlyRate = apr / 100 / 12;
    let remaining = balance;
    let months = 0;
    let totalInterest = 0;
    const schedule = [];

    while (remaining > 0 && months < 360) {
      months++;
      const interest = remaining * monthlyRate;
      totalInterest += interest;
      remaining += interest - monthlyPayment;
      
      if (remaining < 0) {
        schedule.push({ month: months, payment: monthlyPayment + remaining, interest, principal: monthlyPayment + remaining - interest, remaining: 0 });
        remaining = 0;
      } else {
        schedule.push({ month: months, payment: monthlyPayment, interest, principal: monthlyPayment - interest, remaining });
      }
    }

    const years = months / 12;
    const totalPaid = balance + totalInterest;

    // Minimum payment scenario (typically 2-3% of balance)
    const minPaymentRate = 0.025;
    let minMonths = 0;
    let minTotalInterest = 0;
    let minRemaining = balance;
    
    while (minRemaining > 0 && minMonths < 600) {
      minMonths++;
      const minPayment = Math.max(minRemaining, balance * minPaymentRate);
      const interest = minRemaining * monthlyRate;
      minTotalInterest += interest;
      minRemaining += interest - minPayment;
      if (minRemaining < 0) minRemaining = 0;
    }

    return {
      months,
      years: years.toFixed(1),
      totalInterest,
      totalPaid,
      schedule: schedule.slice(0, 24), // First 24 months
      minMonths,
      minTotalInterest,
      minYears: (minMonths / 12).toFixed(1),
    };
  }, [balance, apr, monthlyPayment]);

  return (
    <CalculatorLayout
      title="Credit Card Calculator"
      description="Calculate credit card payoff time and total interest"
      icon="💳"
      results={result ? [
        { label: 'Time to Payoff', value: `${result.years} years (${result.months} months)`, primary: true },
        { label: 'Total Interest', value: `$${result.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
        { label: 'Total Paid', value: `$${result.totalPaid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Current Balance ($)</label>
          <input
            type="number"
            value={balance}
            onChange={(e) => setBalance(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="5000"
            min="0"
          />
        </div>
        <div>
          <label className="label">APR (%)</label>
          <input
            type="number"
            value={apr}
            onChange={(e) => setApr(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="18"
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Monthly Payment ($)</label>
          <input
            type="number"
            value={monthlyPayment}
            onChange={(e) => setMonthlyPayment(Math.max(0, Number(e.target.value)))}
            className="input-field"
            placeholder="150"
            min="0"
          />
        </div>
      </div>

      {result && result.months >= 360 && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400">
            ⚠️ Your monthly payment is too low to pay off the balance. Increase your payment to avoid infinite debt.
          </p>
        </div>
      )}

      {result && result.months < 360 && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Payoff Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Time to Payoff</div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {result.years} years
                </div>
                <div className="text-sm text-gray-500">{result.months} months</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Interest</div>
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  ${result.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Paid</div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  ${result.totalPaid.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Minimum Payment Comparison
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">With Your Payment</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">{result.years} years</div>
                <div className="text-sm text-gray-500">Interest: ${result.totalInterest.toFixed(0)}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">With Min Payment (2.5%)</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">{result.minYears} years</div>
                <div className="text-sm text-gray-500">Interest: ${result.minTotalInterest.toFixed(0)}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Payment Schedule (First 24 Months)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 px-3 text-gray-600 dark:text-gray-400">Month</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Payment</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Interest</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Principal</th>
                    <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.schedule.map((item) => (
                    <tr key={item.month} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-2 px-3">{item.month}</td>
                      <td className="py-2 px-3 text-right">${item.payment.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right">${item.interest.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right">${item.principal.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right">${item.remaining.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}