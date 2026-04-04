import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function HouseAffordabilityCalculator() {
  const [annualIncome, setAnnualIncome] = useState<number>(100000);
  const [monthlyDebts, setMonthlyDebts] = useState<number>(500);
  const [downPayment, setDownPayment] = useState<number>(60000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [propertyTax, setPropertyTax] = useState<number>(1.2);
  const [homeInsurance, setHomeInsurance] = useState<number>(100);
  const [hoaFees, setHoaFees] = useState<number>(0);

  const result = useMemo(() => {
    const monthlyIncome = annualIncome / 12;
    
    // Using 28/36 rule - housing should be max 28% of income, total debts max 36%
    const maxHousingPayment = monthlyIncome * 0.28;
    const maxTotalDebt = monthlyIncome * 0.36;
    const availableForHousing = Math.min(maxHousingPayment, maxTotalDebt - monthlyDebts - hoaFees);
    
    // Calculate how much loan this payment supports
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;
    
    if (monthlyRate === 0) {
      const maxLoan = availableForHousing * totalPayments;
      return { maxHomePrice: maxLoan + downPayment, maxLoan, monthlyPayment: availableForHousing };
    }
    
    const maxLoan = availableForHousing * (Math.pow(1 + monthlyRate, totalPayments) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalPayments));
    const maxHomePrice = maxLoan + downPayment;
    
    return { maxHomePrice, maxLoan, monthlyPayment: availableForHousing };
  }, [annualIncome, monthlyDebts, downPayment, interestRate, loanTerm, propertyTax, homeInsurance, hoaFees]);

  return (
    <CalculatorLayout
      title="House Affordability Calculator"
      description="Calculate how much home you can afford based on your income and debts"
      icon="🏡"
      results={[
        { label: 'Max Home Price', value: `$${result.maxHomePrice.toLocaleString()}`, primary: true },
        { label: 'Max Loan Amount', value: `$${result.maxLoan.toLocaleString()}` },
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(0)}` },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Income & Debts</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Annual Income ($)</label><input type="number" value={annualIncome} onChange={(e) => setAnnualIncome(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100000" min="0" /></div>
          <div><label className="label">Monthly Debts ($)</label><input type="number" value={monthlyDebts} onChange={(e) => setMonthlyDebts(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="500" min="0" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Loan Details</h3>
        <div className="grid grid-cols-3 gap-4">
          <div><label className="label">Down Payment ($)</label><input type="number" value={downPayment} onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="60000" min="0" /></div>
          <div><label className="label">Interest Rate (%)</label><input type="number" value={interestRate} onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="6.5" min="0" step="0.1" /></div>
          <div><label className="label">Loan Term (Years)</label><input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Additional Costs</h3>
        <div className="grid grid-cols-3 gap-4">
          <div><label className="label">Property Tax (%)</label><input type="number" value={propertyTax} onChange={(e) => setPropertyTax(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="1.2" min="0" step="0.1" /></div>
          <div><label className="label">Home Insurance ($)</label><input type="number" value={homeInsurance} onChange={(e) => setHomeInsurance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100" min="0" /></div>
          <div><label className="label">HOA Fees ($)</label><input type="number" value={hoaFees} onChange={(e) => setHoaFees(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="0" min="0" /></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">Affordability Analysis</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-100/50 dark:bg-blue-900/30 rounded-lg">
            <div className="text-sm text-blue-600 dark:text-blue-400">Max Home Price</div>
            <div className="text-3xl font-bold text-blue-700 dark:text-blue-300">${result.maxHomePrice.toLocaleString()}</div>
          </div>
          <div className="text-center p-4 bg-green-100/50 dark:bg-green-900/30 rounded-lg">
            <div className="text-sm text-green-600 dark:text-green-400">Max Loan</div>
            <div className="text-3xl font-bold text-green-700 dark:text-green-300">${result.maxLoan.toLocaleString()}</div>
          </div>
        </div>
        <div className="mt-4 text-sm text-blue-800 dark:text-blue-200">
          <p>Based on the 28/36 rule, your maximum monthly housing payment should be <strong>${result.monthlyPayment.toFixed(0)}</strong>.</p>
        </div>
      </div>
    </CalculatorLayout>
  );
}