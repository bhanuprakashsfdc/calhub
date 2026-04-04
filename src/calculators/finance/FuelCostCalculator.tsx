import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function FuelCostCalculator() {
  const [distance, setDistance] = useState<number>(300);
  const [fuelEfficiency, setFuelEfficiency] = useState<number>(30);
  const [fuelPrice, setFuelPrice] = useState<number>(3.50);

  const result = useMemo(() => {
    const fuelNeeded = distance / fuelEfficiency;
    const totalCost = fuelNeeded * fuelPrice;
    const costPerMile = totalCost / distance;
    return { fuelNeeded, totalCost, costPerMile };
  }, [distance, fuelEfficiency, fuelPrice]);

  return (
    <CalculatorLayout
      title="Fuel Cost Calculator"
      description="Calculate fuel cost for a trip based on distance and fuel efficiency"
      icon="⛽"
      results={[
        { label: 'Fuel Needed', value: `${result.fuelNeeded.toFixed(1)} gallons`, primary: false },
        { label: 'Total Cost', value: `$${result.totalCost.toFixed(2)}`, primary: true },
        { label: 'Cost per Mile', value: `$${result.costPerMile.toFixed(2)}` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Distance (miles)</label><input type="number" value={distance} onChange={(e) => setDistance(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="300" min="0" /></div>
        <div><label className="label">Fuel Efficiency (MPG)</label><input type="number" value={fuelEfficiency} onChange={(e) => setFuelEfficiency(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
        <div><label className="label">Fuel Price ($/gallon)</label><input type="number" value={fuelPrice} onChange={(e) => setFuelPrice(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="3.50" min="0" step="0.01" /></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Trip Cost Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Fuel Needed</div><div className="text-xl font-bold">{result.fuelNeeded.toFixed(1)} gal</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Total Cost</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.totalCost.toFixed(2)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Cost/Mile</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.costPerMile.toFixed(2)}</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}