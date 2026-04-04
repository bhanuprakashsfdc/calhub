import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RentVsBuyCalculator() {
  const [homePrice, setHomePrice] = useState<number>(300000);
  const [downPayment, setDownPayment] = useState<number>(60000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [monthlyRent, setMonthlyRent] = useState<number>(1800);
  const [propertyTax, setPropertyTax] = useState<number>(1.2);
  const [homeInsurance, setHomeInsurance] = useState<number>(100);
  const [maintenance, setMaintenance] = useState<number>(0.5);
  const [years, setYears] = useState<number>(5);

  const result = useMemo(() => {
    const loanAmount = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;
    
    // Monthly mortgage payment
    const monthlyMortgage = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    
    // Monthly costs for buying
    const monthlyPropertyTax = (homePrice * propertyTax / 100) / 12;
    const monthlyMaintenanceCost = (homePrice * maintenance / 100) / 12;
    const totalMonthlyBuying = monthlyMortgage + monthlyPropertyTax + homeInsurance + monthlyMaintenanceCost;
    
    // Total costs over years
    const totalBuyingCost = totalMonthlyBuying * years * 12 + downPayment;
    const totalRentingCost = monthlyRent * years * 12;
    
    // Difference
    const difference = totalBuyingCost - totalRentingCost;
    const breakEven = totalMonthlyBuying > monthlyRent ? (downPayment / ((totalMonthlyBuying - monthlyRent) * 12)) : 0;
    
    return { monthlyMortgage, totalMonthlyBuying, totalBuyingCost, totalRentingCost, difference, breakEven };
  }, [homePrice, downPayment, interestRate, loanTerm, monthlyRent, propertyTax, homeInsurance, maintenance, years]);

  return (
    <CalculatorLayout
      title="Rent vs Buy Calculator"
      description="Compare the costs of renting vs buying a home over time"
      icon="🏠"
      results={[
        { label: 'Monthly Buying Cost', value: `$${result.monthlyMortgage.toFixed(0) + (result.totalMonthlyBuying - result.monthlyMortgage).toFixed(0)}`, primary: true },
        { label: 'Monthly Rent', value: `$${monthlyRent}`, primary: false },
        { label: `${years} Year Cost (Buy)`, value: `$${result.totalBuyingCost.toLocaleString()}` },
        { label: `${years} Year Cost (Rent)`, value: `$${result.totalRentingCost.toLocaleString()}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Home Purchase Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Home Price ($)</label><input type="number" value={homePrice} onChange={(e) => setHomePrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="300000" min="0" /></div>
          <div><label className="label">Down Payment ($)</label><input type="number" value={downPayment} onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="60000" min="0" /></div>
          <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" /></div>
          <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Monthly Costs</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Monthly Rent ($)</label><input type="number" value={monthlyRent} onChange={(e) => setMonthlyRent(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1800" min="0" /></div>
          <div><label className="label">Property Tax (%)</label><input type="number" value={propertyTax} onChange={(e) => setPropertyTax(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1.2" min="0" step="0.1" /></div>
          <div><label className="label">Home Insurance ($)</label><input type="number" value={homeInsurance} onChange={(e) => setHomeInsurance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100" min="0" /></div>
          <div><label className="label">Maintenance (%)</label><input type="number" value={maintenance} onChange={(e) => setMaintenance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0.5" min="0" step="0.1" /></div>
        </div>
      </div>

      <div className="mb-4">
        <label className="label">Compare Over (Years)</label>
        <input type="number" value={years} onChange={(e) => setYears(Math.max(1, Number(e.target.value)))} className="input-field w-32" placeholder="5" min="1" max="30" />
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Comparison Results</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Buying</div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">${result.totalMonthlyBuying.toFixed(0)}/mo</div>
            <div className="text-sm text-gray-500 mt-2">${result.totalBuyingCost.toLocaleString()} over {years} years</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Renting</div>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">${monthlyRent}/mo</div>
            <div className="text-sm text-gray-500 mt-2">${result.totalRentingCost.toLocaleString()} over {years} years</div>
          </div>
        </div>
        
        <div className={`mt-6 p-4 rounded-lg text-center ${result.difference > 0 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-blue-50 dark:bg-blue-900/20'}`}>
          <div className="text-sm text-gray-600 dark:text-gray-400">Over {years} years, buying is</div>
          <div className={`text-2xl font-bold ${result.difference > 0 ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}`}>
            {result.difference > 0 ? 'more expensive' : 'less expensive'} by ${Math.abs(result.difference).toLocaleString()}
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}