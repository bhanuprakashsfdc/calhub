import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function InflationCalculator() {
  const [presentValue, setPresentValue] = useState<number>(100000);
  const [inflationRate, setInflationRate] = useState<number>(3);
  const [years, setYears] = useState<number>(10);

  const result = useMemo(() => {
    const futureValue = presentValue * Math.pow(1 + inflationRate / 100, years);
    const purchasingPower = presentValue / Math.pow(1 + inflationRate / 100, years);
    const totalInflation = ((futureValue - presentValue) / presentValue) * 100;
    const yearlyBreakdown = [];
    for (let i = 1; i <= years; i++) {
      const fv = presentValue * Math.pow(1 + inflationRate / 100, i);
      const pp = presentValue / Math.pow(1 + inflationRate / 100, i);
      yearlyBreakdown.push({ year: i, futureValue: fv, purchasingPower: pp });
    }
    return { futureValue, purchasingPower, totalInflation, yearlyBreakdown };
  }, [presentValue, inflationRate, years]);

  return (
    <CalculatorLayout
      title="Inflation Calculator"
      description="Calculate the impact of inflation on purchasing power over time"
      icon="📈"
      results={[
        { label: 'Future Value Needed', value: `$${result.futureValue.toFixed(2)}`, primary: true },
        { label: 'Purchasing Power', value: `$${result.purchasingPower.toFixed(2)}` },
        { label: 'Total Inflation', value: `${result.totalInflation.toFixed(1)}%` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Present Value ($)</label><input type="number" value={presentValue} onChange={(e) => setPresentValue(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="100000" min="0" /></div>
        <div><label className="label">Inflation Rate (%)</label><input type="number" value={inflationRate} onChange={(e) => setInflationRate(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="3" min="0" step="0.1" /></div>
        <div><label className="label">Time Period (Years)</label><input type="number" value={years} onChange={(e) => setYears(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="10" min="1" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Yearly Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b dark:border-gray-700"><th className="text-left py-2 px-3">Year</th><th className="text-right py-2 px-3">Future Value Needed</th><th className="text-right py-2 px-3">Purchasing Power</th></tr></thead>
            <tbody>
              {result.yearlyBreakdown.map((row) => (
                <tr key={row.year} className="border-b dark:border-gray-800">
                  <td className="py-2 px-3">Year {row.year}</td>
                  <td className="text-right py-2 px-3">${row.futureValue.toFixed(2)}</td>
                  <td className="text-right py-2 px-3 text-green-600">${row.purchasingPower.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CalculatorLayout>
  );
}