import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RentalPropertyCalculator() {
  const [purchasePrice, setPurchasePrice] = useState<number>(250000);
  const [downPayment, setDownPayment] = useState<number>(50000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [monthlyRent, setMonthlyRent] = useState<number>(2000);
  const [propertyTax, setPropertyTax] = useState<number>(1.2);
  const [insurance, setInsurance] = useState<number>(100);
  const [maintenance, setMaintenance] = useState<number>(0.5);
  const [vacancy, setVacancy] = useState<number>(5);
  const [propertyManagement, setPropertyManagement] = useState<number>(8);

  const result = useMemo(() => {
    const loanAmount = purchasePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;
    
    const mortgagePayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const monthlyPropertyTax = (purchasePrice * propertyTax / 100) / 12;
    const monthlyMaintenance = (purchasePrice * maintenance / 100) / 12;
    const monthlyVacancy = monthlyRent * (vacancy / 100);
    const monthlyPM = monthlyRent * (propertyManagement / 100);
    
    const totalMonthlyExpenses = mortgagePayment + monthlyPropertyTax + insurance + monthlyMaintenance + monthlyVacancy + monthlyPM;
    const monthlyCashFlow = monthlyRent - totalMonthlyExpenses;
    const annualCashFlow = monthlyCashFlow * 12;
    const cashOnCashReturn = downPayment > 0 ? (annualCashFlow / downPayment) * 100 : 0;
    const capRate = purchasePrice > 0 ? ((monthlyRent * 12 - (monthlyPropertyTax + insurance + monthlyMaintenance + monthlyVacancy + monthlyPM) * 12) / purchasePrice) * 100 : 0;

    return { mortgagePayment, monthlyPropertyTax, monthlyMaintenance, monthlyVacancy, monthlyPM, totalMonthlyExpenses, monthlyCashFlow, annualCashFlow, cashOnCashReturn, capRate };
  }, [purchasePrice, downPayment, interestRate, loanTerm, monthlyRent, propertyTax, insurance, maintenance, vacancy, propertyManagement]);

  return (
    <CalculatorLayout
      title="Rental Property Calculator"
      description="Analyze rental property investment returns and cash flow"
      icon="🏘️"
      results={[
        { label: 'Monthly Cash Flow', value: `$${result.monthlyCashFlow.toFixed(2)}`, primary: true },
        { label: 'Cash on Cash Return', value: `${result.cashOnCashReturn.toFixed(2)}%` },
        { label: 'Cap Rate', value: `${result.capRate.toFixed(2)}%` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Property Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Purchase Price ($)</label><input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="250000" min="0" /></div>
          <div><label className="label">Down Payment ($)</label><input type="number" value={downPayment} onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="50000" min="0" /></div>
          <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" /></div>
          <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Income & Expenses</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><label className="label">Monthly Rent ($)</label><input type="number" value={monthlyRent} onChange={(e) => setMonthlyRent(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="2000" min="0" /></div>
          <div><label className="label">Property Tax (%)</label><input type="number" value={propertyTax} onChange={(e) => setPropertyTax(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1.2" min="0" step="0.1" /></div>
          <div><label className="label">Insurance ($)</label><input type="number" value={insurance} onChange={(e) => setInsurance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100" min="0" /></div>
          <div><label className="label">Maintenance (%)</label><input type="number" value={maintenance} onChange={(e) => setMaintenance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0.5" min="0" step="0.1" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Additional Costs</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Vacancy Rate (%)</label><input type="number" value={vacancy} onChange={(e) => setVacancy(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="5" min="0" max="100" /></div>
          <div><label className="label">Property Management (%)</label><input type="number" value={propertyManagement} onChange={(e) => setPropertyManagement(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="8" min="0" max="100" /></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Investment Analysis</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Monthly Income</div><div className="text-xl font-bold">${monthlyRent}</div></div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Monthly Expenses</div><div className="text-xl font-bold text-red-600 dark:text-red-400">${result.totalMonthlyExpenses.toFixed(0)}</div></div>
          <div className={`rounded-lg p-4 text-center ${result.monthlyCashFlow >= 0 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
            <div className="text-sm text-gray-500 mb-1">Monthly Cash Flow</div>
            <div className={`text-xl font-bold ${result.monthlyCashFlow >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>${result.monthlyCashFlow.toFixed(0)}</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Cash on Cash</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.cashOnCashReturn.toFixed(1)}%</div></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Expense Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3"><div className="text-xs text-gray-500">Mortgage</div><div className="text-lg font-bold">${result.mortgagePayment.toFixed(0)}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3"><div className="text-xs text-gray-500">Property Tax</div><div className="text-lg font-bold">${result.monthlyPropertyTax.toFixed(0)}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3"><div className="text-xs text-gray-500">Insurance</div><div className="text-lg font-bold">${insurance}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3"><div className="text-xs text-gray-500">Maintenance</div><div className="text-lg font-bold">${result.monthlyMaintenance.toFixed(0)}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3"><div className="text-xs text-gray-500">Vacancy</div><div className="text-lg font-bold">${result.monthlyVacancy.toFixed(0)}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3"><div className="text-xs text-gray-500">PM Fee</div><div className="text-lg font-bold">${result.monthlyPM.toFixed(0)}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}