import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState<number>(10000);
  const [rate, setRate] = useState<number>(7);
  const [years, setYears] = useState<number>(10);
  const [compoundFrequency, setCompoundFrequency] = useState<number>(12);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(100);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const r = rate / 100;
    const n = compoundFrequency;
    const t = years;
    const p = principal;
    const pmt = monthlyContribution;

    // Future value of principal with compound interest
    const fvPrincipal = p * Math.pow(1 + r / n, n * t);

    // Future value of series (monthly contributions)
    const fvSeries = pmt * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));

    const totalValue = fvPrincipal + fvSeries;
    const totalPrincipal = p + (pmt * 12 * t);
    const totalInterest = totalValue - totalPrincipal;

    setResult({
      totalValue: Math.round(totalValue),
      totalPrincipal,
      totalInterest: Math.round(totalInterest),
      fvPrincipal: Math.round(fvPrincipal)
    });
  }, [principal, rate, years, compoundFrequency, monthlyContribution]);

  return (
    <CalculatorLayout
      title="Compound Interest Calculator"
      description="Calculate compound interest on savings and investments"
      icon="💰"
      results={result ? [
        { label: 'Future Value', value: `$${result.totalValue.toLocaleString()}`, primary: true },
        { label: 'Total Principal', value: `$${result.totalPrincipal.toLocaleString()}` },
        { label: 'Total Interest', value: `$${result.totalInterest.toLocaleString()}` },
        { label: 'Return on Investment', value: `${((result.totalInterest / result.totalPrincipal) * 100).toFixed(1)}%` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Initial Investment ($)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="input-field"
            placeholder="10000"
          />
        </div>
        <div>
          <label className="label">Annual Interest Rate (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="input-field"
            placeholder="7"
            step="0.1"
          />
        </div>
        <div>
          <label className="label">Time Period (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="input-field"
            placeholder="10"
          />
        </div>
        <div>
          <label className="label">Compounding Frequency</label>
          <select
            value={compoundFrequency}
            onChange={(e) => setCompoundFrequency(Number(e.target.value))}
            className="input-field"
          >
            <option value={1}>Annually (1x/year)</option>
            <option value={4}>Quarterly (4x/year)</option>
            <option value={12}>Monthly (12x/year)</option>
            <option value={365}>Daily (365x/year)</option>
          </select>
        </div>
        <div>
          <label className="label">Monthly Contribution ($)</label>
          <input
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
            className="input-field"
            placeholder="100"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}