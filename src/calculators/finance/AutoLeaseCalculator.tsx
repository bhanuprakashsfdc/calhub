import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function AutoLeaseCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState<number>(45000);
  const [residualValue, setResidualValue] = useState<number>(27000);
  const [moneyFactor, setMoneyFactor] = useState<number>(0.0025);
  const [leaseTerm, setLeaseTerm] = useState<number>(36);
  const [downPayment, setDownPayment] = useState<number>(3000);
  const [tradeInValue, setTradeInValue] = useState<number>(0);
  const [salesTax, setSalesTax] = useState<number>(8);
  const [acquisitionFee, setAcquisitionFee] = useState<number>(695);

  const result = useMemo(() => {
    const capitalizedCost = vehiclePrice - downPayment - tradeInValue + acquisitionFee;
    const depreciation = capitalizedCost - residualValue;
    const monthlyDepreciation = depreciation / leaseTerm;
    const financeFee = (capitalizedCost + residualValue) * moneyFactor;
    const monthlyPayment = monthlyDepreciation + financeFee;
    const totalMonthlyPayments = monthlyPayment * leaseTerm;
    const totalCost = totalMonthlyPayments + downPayment;
    const effectiveInterestRate = moneyFactor * 2400;

    return {
      capitalizedCost,
      depreciation,
      monthlyDepreciation,
      financeFee,
      monthlyPayment,
      totalMonthlyPayments,
      totalCost,
      effectiveInterestRate
    };
  }, [vehiclePrice, residualValue, moneyFactor, leaseTerm, downPayment, tradeInValue, salesTax, acquisitionFee]);

  return (
    <CalculatorLayout
      title="Auto Lease Calculator"
      description="Calculate monthly lease payments and total cost for vehicle leasing"
      icon="🚗"
      results={[
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Effective APR', value: `${result.effectiveInterestRate.toFixed(1)}%` },
        { label: 'Total Lease Cost', value: `$${result.totalCost.toLocaleString()}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Vehicle Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Vehicle Price ($)</label><input type="number" value={vehiclePrice} onChange={(e) => setVehiclePrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="45000" min="0" /></div>
          <div><label className="label">Residual Value ($)</label><input type="number" value={residualValue} onChange={(e) => setResidualValue(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="27000" min="0" /></div>
          <div><label className="label">Money Factor</label><input type="number" value={moneyFactor} onChange={(e) => setMoneyFactor(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0.0025" min="0" step="0.0001" /></div>
          <div><label className="label">Lease Term (Months)</label><input type="number" value={leaseTerm} onChange={(e) => setLeaseTerm(Math.max(12, Number(e.target.value)))} className="input-field" placeholder="36" min="12" max="60" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Down Payment & Fees</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Down Payment ($)</label><input type="number" value={downPayment} onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="3000" min="0" /></div>
          <div><label className="label">Trade-In Value ($)</label><input type="number" value={tradeInValue} onChange={(e) => setTradeInValue(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0" min="0" /></div>
          <div><label className="label">Acquisition Fee ($)</label><input type="number" value={acquisitionFee} onChange={(e) => setAcquisitionFee(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="695" min="0" /></div>
          <div><label className="label">Sales Tax (%)</label><input type="number" value={salesTax} onChange={(e) => setSalesTax(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="8" min="0" max="15" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Lease Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Cap Cost</div><div className="text-xl font-bold">${result.capitalizedCost.toFixed(0)}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Depreciation</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.depreciation.toFixed(0)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Monthly Dep</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.monthlyDepreciation.toFixed(0)}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Finance Fee</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.financeFee.toFixed(0)}</div></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Lease vs Buy</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          Leasing offers lower monthly payments but you don't build equity. At lease end, you can return the vehicle or purchase it for the residual value. The money factor (0.0025) equals an APR of {result.effectiveInterestRate.toFixed(1)}%.
        </p>
      </div>
    </CalculatorLayout>
  );
}