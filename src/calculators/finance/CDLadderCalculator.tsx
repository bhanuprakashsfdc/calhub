import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CDLadderCalculator() {
  const [totalInvestment, setTotalInvestment] = useState<number>(10000);
  const [rungs, setRungs] = useState<number>(5);
  const [rates, setRates] = useState<number[]>([4.0, 4.2, 4.4, 4.6, 4.8]);

  const result = useMemo(() => {
    const investmentPerRung = totalInvestment / rungs;
    const ladderSchedule = [];
    
    for (let i = 0; i < rungs; i++) {
      const term = i + 1;
      const rate = rates[i] || 4.0;
      const maturity = investmentPerRung * Math.pow(1 + rate / 100, term);
      const interest = maturity - investmentPerRung;
      
      ladderSchedule.push({
        rung: i + 1,
        term,
        rate,
        investment: investmentPerRung,
        maturity,
        interest
      });
    }

    const totalMaturity = ladderSchedule.reduce((sum, r) => sum + r.maturity, 0);
    const totalInterest = ladderSchedule.reduce((sum, r) => sum + r.interest, 0);
    const avgRate = ladderSchedule.reduce((sum, r) => sum + r.rate, 0) / rungs;

    return { ladderSchedule, totalMaturity, totalInterest, avgRate, investmentPerRung };
  }, [totalInvestment, rungs, rates]);

  const updateRate = (index: number, value: number) => {
    const newRates = [...rates];
    newRates[index] = value;
    setRates(newRates);
  };

  return (
    <CalculatorLayout
      title="CD Ladder Calculator"
      description="Build a CD ladder strategy to maximize returns while maintaining liquidity"
      icon="🏦"
      results={[
        { label: 'Investment per Rung', value: `$${result.investmentPerRung.toFixed(2)}`, primary: true },
        { label: 'Total at Maturity', value: `$${result.totalMaturity.toFixed(2)}` },
        { label: 'Total Interest', value: `$${result.totalInterest.toFixed(2)}` },
        { label: 'Average Rate', value: `${result.avgRate.toFixed(2)}%` },
      ]}
    >
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div><label className="label">Total Investment ($)</label><input type="number" value={totalInvestment} onChange={(e) => setTotalInvestment(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="10000" min="0" /></div>
        <div><label className="label">Number of Rungs</label><input type="number" value={rungs} onChange={(e) => { const v = Math.max(2, Math.min(10, Number(e.target.value))); setRungs(v); setRates(rates.slice(0, v)); }} className="input-field" placeholder="5" min="2" max="10" /></div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Interest Rates by Term</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Array.from({ length: rungs }, (_, i) => (
            <div key={i}>
              <label className="label">{i + 1} Year CD (%)</label>
              <input type="number" value={rates[i] || 4.0} onChange={(e) => updateRate(i, Number(e.target.value))} className="input-field" placeholder="4.0" min="0" step="0.1" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">CD Ladder Schedule</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="text-left py-2 px-3">Rung</th>
                <th className="text-right py-2 px-3">Term</th>
                <th className="text-right py-2 px-3">Rate</th>
                <th className="text-right py-2 px-3">Investment</th>
                <th className="text-right py-2 px-3">Interest</th>
                <th className="text-right py-2 px-3">Maturity</th>
              </tr>
            </thead>
            <tbody>
              {result.ladderSchedule.map((rung) => (
                <tr key={rung.rung} className="border-b dark:border-gray-800">
                  <td className="py-2 px-3">{rung.rung}</td>
                  <td className="text-right py-2 px-3">{rung.term} year{rung.term > 1 ? 's' : ''}</td>
                  <td className="text-right py-2 px-3 font-bold text-blue-600">{rung.rate}%</td>
                  <td className="text-right py-2 px-3">${rung.investment.toFixed(0)}</td>
                  <td className="text-right py-2 px-3 text-green-600">${rung.interest.toFixed(0)}</td>
                  <td className="text-right py-2 px-3 font-bold">${rung.maturity.toFixed(0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 CD Ladder Strategy</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          A CD ladder spreads your investment across multiple terms, giving you regular access to funds while earning higher rates on longer terms. Each year, one CD matures and can be reinvested or used as needed.
        </p>
      </div>
    </CalculatorLayout>
  );
}