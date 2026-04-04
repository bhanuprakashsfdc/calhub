import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function LeaseCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState<number>(40000);
  const [downPayment, setDownPayment] = useState<number>(3000);
  const [tradeInValue, setTradeInValue] = useState<number>(0);
  const [residualValue, setResidualValue] = useState<number>(24000);
  const [moneyFactor, setMoneyFactor] = useState<number>(0.0025);
  const [leaseTerm, setLeaseTerm] = useState<number>(36);
  const [salesTax, setSalesTax] = useState<number>(7);

  const result = useMemo(() => {
    const capitalizedCost = vehiclePrice - downPayment - tradeInValue;
    const depreciation = capitalizedCost - residualValue;
    const monthlyDepreciation = depreciation / leaseTerm;
    const financeFee = (capitalizedCost + residualValue) * moneyFactor;
    const monthlyPayment = monthlyDepreciation + financeFee;
    const totalPayment = monthlyPayment * leaseTerm + downPayment;
    const totalCost = totalPayment + (totalPayment * salesTax / 100);
    const effectiveInterestRate = moneyFactor * 2400;

    return { monthlyPayment, totalPayment, totalCost, depreciation, financeFee, effectiveInterestRate, monthlyDepreciation };
  }, [vehiclePrice, downPayment, tradeInValue, residualValue, moneyFactor, leaseTerm, salesTax]);

  return (
    <CalculatorLayout
      title="Lease Calculator"
      description="Calculate monthly lease payments for vehicles"
      icon="🚗"
      results={[
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Total Due at Signing', value: `$${downPayment.toLocaleString()}` },
        { label: 'Total Lease Cost', value: `$${result.totalCost.toLocaleString()}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Vehicle Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Vehicle Price ($)</label><input type="number" value={vehiclePrice} onChange={(e) => setVehiclePrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="40000" min="0" /></div>
          <div><label className="label">Down Payment ($)</label><input type="number" value={downPayment} onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="3000" min="0" /></div>
          <div><label className="label">Trade-In Value ($)</label><input type="number" value={tradeInValue} onChange={(e) => setTradeInValue(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0" min="0" /></div>
          <div><label className="label">Residual Value ($)</label><input type="number" value={residualValue} onChange={(e) => setResidualValue(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="24000" min="0" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Lease Terms</h3>
        <div className="grid grid-cols-3 gap-4">
          <div><label className="label">Money Factor</label><input type="number" value={moneyFactor} onChange={(e) => setMoneyFactor(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0.0025" min="0" step="0.0001" /></div>
          <div><label className="label">Lease Term (Months)</label><input type="number" value={leaseTerm} onChange={(e) => setLeaseTerm(Math.max(12, Number(e.target.value)))} className="input-field" placeholder="36" min="12" max="60" /></div>
          <div><label className="label">Sales Tax (%)</label><input type="number" value={salesTax} onChange={(e) => setSalesTax(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="7" min="0" step="0.1" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Lease Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Monthly Depreciation</div><div className="text-xl font-bold">${result.monthlyDepreciation.toFixed(0)}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Finance Fee</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.financeFee.toFixed(0)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Effective APR</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.effectiveInterestRate.toFixed(1)}%</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Total Cost</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.totalCost.toLocaleString()}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}