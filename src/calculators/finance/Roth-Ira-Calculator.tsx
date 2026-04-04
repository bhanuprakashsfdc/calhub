import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RothIRACalculator() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [annualContribution, setAnnualContribution] = useState(7000);
  const [annualReturn, setAnnualReturn] = useState(7);
  const [taxRateNow, setTaxRateNow] = useState(24);
  const [taxRateRetirement, setTaxRateRetirement] = useState(22);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [currentAge, retirementAge, annualContribution, annualReturn, taxRateNow, taxRateRetirement]);

  const calculate = () => {
    const years = retirementAge - currentAge;
    const r = annualReturn / 100;
    const rothValue = annualContribution * ((Math.pow(1 + r, years) - 1) / r);
    const totalContributed = annualContribution * years;
    const rothGrowth = rothValue - totalContributed;
    const traditionalAfterTax = rothValue * (1 - taxRateRetirement / 100);
    const rothAdvantage = rothValue - traditionalAfterTax;

    setResult({
      rothValue,
      totalContributed,
      rothGrowth,
      traditionalAfterTax,
      rothAdvantage,
    });
  };

  return (
    <CalculatorLayout
      title="Roth IRA Calculator"
      description="Calculate Roth IRA growth and compare with traditional IRA"
      icon="🏦"
      results={result ? [
        { label: 'Roth IRA Value', value: `$${Math.round(result.rothValue).toLocaleString()}`, primary: true },
        { label: 'Total Contributions', value: `$${result.totalContributed.toLocaleString()}` },
        { label: 'Tax-Free Growth', value: `$${Math.round(result.rothGrowth).toLocaleString()}` },
        { label: 'Traditional IRA (After Tax)', value: `$${Math.round(result.traditionalAfterTax).toLocaleString()}` },
        { label: 'Roth Advantage', value: `$${Math.round(result.rothAdvantage).toLocaleString()}` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Current Age</label>
          <input type="number" className="input-field" value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value))} min="18" max="100" />
        </div>
        <div>
          <label className="label">Retirement Age</label>
          <input type="number" className="input-field" value={retirementAge} onChange={(e) => setRetirementAge(Number(e.target.value))} min="30" max="100" />
        </div>
        <div>
          <label className="label">Annual Contribution ($)</label>
          <input type="number" className="input-field" value={annualContribution} onChange={(e) => setAnnualContribution(Number(e.target.value))} min="0" />
        </div>
        <div>
          <label className="label">Annual Return (%)</label>
          <input type="number" className="input-field" value={annualReturn} onChange={(e) => setAnnualReturn(Number(e.target.value))} min="0" max="20" step="0.1" />
        </div>
        <div>
          <label className="label">Current Tax Rate (%)</label>
          <input type="number" className="input-field" value={taxRateNow} onChange={(e) => setTaxRateNow(Number(e.target.value))} min="0" max="50" />
        </div>
        <div>
          <label className="label">Tax Rate in Retirement (%)</label>
          <input type="number" className="input-field" value={taxRateRetirement} onChange={(e) => setTaxRateRetirement(Number(e.target.value))} min="0" max="50" />
        </div>
      </div>
    </CalculatorLayout>
  );
}