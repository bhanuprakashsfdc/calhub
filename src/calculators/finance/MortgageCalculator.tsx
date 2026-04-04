import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState<number>(300000);
  const [downPayment, setDownPayment] = useState<number>(60000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [propertyTax, setPropertyTax] = useState<number>(3600);
  const [homeInsurance, setHomeInsurance] = useState<number>(1200);
  const [result, setResult] = useState<any>(null);

  // Auto-calculate when values change
  useEffect(() => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;

    // Monthly principal & interest
    const monthlyPI = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);

    // Monthly tax and insurance
    const monthlyTax = propertyTax / 12;
    const monthlyInsurance = homeInsurance / 12;

    // Total monthly payment
    const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance;

    // Total interest
    const totalInterest = (monthlyPI * numPayments) - principal;

    // Total cost
    const totalCost = principal + totalInterest + propertyTax * loanTerm + homeInsurance * loanTerm;

    setResult({
      monthlyPayment: totalMonthly,
      principalAndInterest: monthlyPI,
      monthlyTax,
      monthlyInsurance,
      loanAmount: principal,
      totalInterest,
      totalCost,
      downPaymentPercent: (downPayment / homePrice) * 100
    });
  }, [homePrice, downPayment, interestRate, loanTerm, propertyTax, homeInsurance]);

  return (
    <CalculatorLayout
      title="Mortgage Calculator"
      description="Calculate monthly mortgage payments with taxes and insurance"
      icon="🏠"
      results={result ? [
        { label: 'Monthly Payment', value: `$${result.monthlyPayment.toFixed(2)}`, primary: true },
        { label: 'Principal & Interest', value: `$${result.principalAndInterest.toFixed(2)}` },
        { label: 'Monthly Property Tax', value: `$${result.monthlyTax.toFixed(2)}` },
        { label: 'Monthly Insurance', value: `$${result.monthlyInsurance.toFixed(2)}` },
        { label: 'Loan Amount', value: `$${result.loanAmount.toFixed(2)}` },
        { label: 'Down Payment', value: `${result.downPaymentPercent.toFixed(1)}%` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'Total Cost', value: `$${result.totalCost.toFixed(2)}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Home Price ($)</label>
          <input
            type="number"
            value={homePrice}
            onChange={(e) => setHomePrice(Number(e.target.value))}
            className="input-field"
            placeholder="300000"
          />
        </div>
        <div>
          <label className="label">Down Payment ($)</label>
          <input
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="input-field"
            placeholder="60000"
          />
        </div>
        <div>
          <label className="label">Interest Rate (%)</label>
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="input-field"
            placeholder="6.5"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Loan Term (Years)</label>
          <select
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="input-field"
          >
            <option value={10}>10 Years</option>
            <option value={15}>15 Years</option>
            <option value={20}>20 Years</option>
            <option value={30}>30 Years</option>
          </select>
        </div>
        <div>
          <label className="label">Annual Property Tax ($)</label>
          <input
            type="number"
            value={propertyTax}
            onChange={(e) => setPropertyTax(Number(e.target.value))}
            className="input-field"
            placeholder="3600"
          />
        </div>
        <div>
          <label className="label">Annual Home Insurance ($)</label>
          <input
            type="number"
            value={homeInsurance}
            onChange={(e) => setHomeInsurance(Number(e.target.value))}
            className="input-field"
            placeholder="1200"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}
