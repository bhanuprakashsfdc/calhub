import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RentCalculator() {
  const [monthlyRent, setMonthlyRent] = useState<number>(1500);
  const [securityDeposit, setSecurityDeposit] = useState<number>(1500);
  const [brokerFee, setBrokerFee] = useState<number>(0);
  const [movingCost, setMovingCost] = useState<number>(500);
  const [utilities, setUtilities] = useState<number>(150);
  const [rentersInsurance, setRentersInsurance] = useState<number>(25);

  const result = useMemo(() => {
    const firstMonthTotal = monthlyRent + securityDeposit + brokerFee + movingCost;
    const monthlyTotal = monthlyRent + utilities + rentersInsurance;
    const annualCost = monthlyTotal * 12 + brokerFee;
    
    return { firstMonthTotal, monthlyTotal, annualCost };
  }, [monthlyRent, securityDeposit, brokerFee, movingCost, utilities, rentersInsurance]);

  return (
    <CalculatorLayout
      title="Rent Calculator"
      description="Calculate total moving and monthly rental costs"
      icon="🏠"
      results={[
        { label: 'Move-In Cost', value: `$${result.firstMonthTotal.toFixed(2)}`, primary: true },
        { label: 'Monthly Cost', value: `$${result.monthlyTotal.toFixed(2)}` },
        { label: 'Annual Cost', value: `$${result.annualCost.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><label className="label">Monthly Rent ($)</label><input type="number" value={monthlyRent} onChange={(e) => setMonthlyRent(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1500" min="0" /></div>
        <div><label className="label">Security Deposit ($)</label><input type="number" value={securityDeposit} onChange={(e) => setSecurityDeposit(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1500" min="0" /></div>
        <div><label className="label">Broker Fee ($)</label><input type="number" value={brokerFee} onChange={(e) => setBrokerFee(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0" min="0" /></div>
        <div><label className="label">Moving Cost ($)</label><input type="number" value={movingCost} onChange={(e) => setMovingCost(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="500" min="0" /></div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div><label className="label">Monthly Utilities ($)</label><input type="number" value={utilities} onChange={(e) => setUtilities(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="150" min="0" /></div>
        <div><label className="label">Renters Insurance ($)</label><input type="number" value={rentersInsurance} onChange={(e) => setRentersInsurance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="25" min="0" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Cost Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Move-In Total</div><div className="text-xl font-bold">${result.firstMonthTotal.toFixed(0)}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Monthly Total</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.monthlyTotal.toFixed(0)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Annual Cost</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.annualCost.toFixed(0)}</div></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Rent Affordability Tip</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          Financial experts recommend spending no more than <strong>30%</strong> of your gross monthly income on rent. For a ${monthlyRent}/month apartment, you should earn at least <strong>${(monthlyRent / 0.3).toFixed(0)}</strong> per month (${(monthlyRent / 0.3 * 12).toFixed(0)}/year).
        </p>
      </div>
    </CalculatorLayout>
  );
}