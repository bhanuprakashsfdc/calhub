import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function AnnuityCalculator() {
  const [principal, setPrincipal] = useState<number>(100000);
  const [annualRate, setAnnualRate] = useState<number>(5);
  const [years, setYears] = useState<number>(20);
  const [paymentFrequency, setPaymentFrequency] = useState<'monthly' | 'quarterly' | 'annually'>('monthly');
  const [annuityType, setAnnuityType] = useState<'immediate' | 'deferred'>('immediate');
  const [deferYears, setDeferYears] = useState<number>(10);

  const result = useMemo(() => {
    const paymentsPerYear = paymentFrequency === 'monthly' ? 12 : paymentFrequency === 'quarterly' ? 4 : 1;
    const totalPayments = years * paymentsPerYear;
    const ratePerPeriod = annualRate / 100 / paymentsPerYear;

    if (ratePerPeriod === 0) {
      const payment = principal / totalPayments;
      return { payment, totalPayout: principal, totalInterest: 0, principal };
    }

    // Present value of annuity formula
    const payment = principal * (ratePerPeriod * Math.pow(1 + ratePerPeriod, totalPayments)) / (Math.pow(1 + ratePerPeriod, totalPayments) - 1);
    const totalPayout = payment * totalPayments;
    const totalInterest = totalPayout - principal;

    // Future value if deferred
    const futureValue = annuityType === 'deferred' ? principal * Math.pow(1 + annualRate / 100, deferYears) : principal;

    return { payment, totalPayout, totalInterest, principal, futureValue };
  }, [principal, annualRate, years, paymentFrequency, annuityType, deferYears]);

  const frequencyLabels = { monthly: 'Monthly', quarterly: 'Quarterly', annually: 'Annually' };

  return (
    <CalculatorLayout
      title="Annuity Calculator"
      description="Calculate annuity payments for immediate or deferred income streams"
      icon="📋"
      results={[
        { label: `${frequencyLabels[paymentFrequency]} Payment`, value: `$${result.payment.toFixed(2)}`, primary: true },
        { label: 'Total Payout', value: `$${result.totalPayout.toLocaleString()}` },
        { label: 'Total Interest', value: `$${result.totalInterest.toLocaleString()}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Principal ($)</label><input type="number" value={principal} onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100000" min="0" /></div>
        <div><label className="label">Annual Rate (%)</label><input type="number" value={annualRate} onChange={(e) => setAnnualRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5" min="0" step="0.1" /></div>
        <div><label className="label">Payout Years</label><input type="number" value={years} onChange={(e) => setYears(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="20" min="1" max="50" /></div>
        <div><label className="label">Payment Frequency</label><select value={paymentFrequency} onChange={(e) => setPaymentFrequency(e.target.value as 'monthly' | 'quarterly' | 'annually')} className="input-field"><option value="monthly">Monthly</option><option value="quarterly">Quarterly</option><option value="annually">Annually</option></select></div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div><label className="label">Annuity Type</label><select value={annuityType} onChange={(e) => setAnnuityType(e.target.value as 'immediate' | 'deferred')} className="input-field"><option value="immediate">Immediate</option><option value="deferred">Deferred</option></select></div>
        {annuityType === 'deferred' && (
          <div><label className="label">Deferral Years</label><input type="number" value={deferYears} onChange={(e) => setDeferYears(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="10" min="1" max="30" /></div>
        )}
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Annuity Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Principal</div><div className="text-xl font-bold">${principal.toLocaleString()}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Payment</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.payment.toFixed(0)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Payout</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.totalPayout.toLocaleString()}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Interest</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.totalInterest.toLocaleString()}</div></div>
        </div>
      </div>

      {annuityType === 'deferred' && (
        <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
          <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Deferred Annuity</h3>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            With a deferred annuity, your <strong>${principal.toLocaleString()}</strong> will grow to <strong>${(result.futureValue || principal).toLocaleString()}</strong> over {deferYears} years before payouts begin. This provides a larger income stream when you need it most.
          </p>
        </div>
      )}
    </CalculatorLayout>
  );
}