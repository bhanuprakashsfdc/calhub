import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function OneRepMaxCalculator() {
  const [weight, setWeight] = useState<number>(225);
  const [reps, setReps] = useState<number>(5);

  const result = useMemo(() => {
    // Epley formula: 1RM = weight * (1 + reps/30)
    const epley = weight * (1 + reps / 30);
    
    // Brzycki formula: 1RM = weight * (36 / (37 - reps))
    const brzycki = reps < 37 ? weight * (36 / (37 - reps)) : epley;
    
    // Lander formula: 1RM = weight * (100 / (101.3 - 2.67123 * reps))
    const lander = weight * (100 / (101.3 - 2.67123 * reps));
    
    // Average of all formulas
    const average = (epley + brzycki + lander) / 3;
    
    // Training percentages
    const percentages = [95, 90, 85, 80, 75, 70, 65, 60];
    const trainingWeights = percentages.map(p => ({
      percent: p,
      weight: average * (p / 100)
    }));

    return { epley, brzycki, lander, average, trainingWeights };
  }, [weight, reps]);

  return (
    <CalculatorLayout
      title="One Rep Max Calculator"
      description="Calculate your one rep max (1RM) and training percentages"
      icon="🏋️"
      results={[
        { label: 'Estimated 1RM', value: `${result.average.toFixed(0)} lbs`, primary: true },
        { label: 'Epley Formula', value: `${result.epley.toFixed(0)} lbs` },
        { label: 'Brzycki Formula', value: `${result.brzycki.toFixed(0)} lbs` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Weight Lifted (lbs)</label><input type="number" value={weight} onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="225" min="0" /></div>
        <div><label className="label">Repetitions Completed</label><input type="number" value={reps} onChange={(e) => setReps(Math.max(1, Math.min(15, Number(e.target.value))))} className="input-field" placeholder="5" min="1" max="15" /></div>
      </div>

      <div className="mt-4">
        <label className="label">Quick Rep Selection:</label>
        <div className="flex gap-2 flex-wrap">
          {[1, 2, 3, 5, 8, 10, 12].map((r) => (
            <button key={r} onClick={() => setReps(r)} className={`px-3 py-1 rounded-lg transition-colors ${reps === r ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
              {r} reps
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">1RM Formulas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Epley</div><div className="text-xl font-bold">${result.epley.toFixed(0)} lbs</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Brzycki</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">${result.brzycki.toFixed(0)} lbs</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Lander</div><div className="text-xl font-bold text-green-600 dark:text-green-400">${result.lander.toFixed(0)} lbs</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Average</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">${result.average.toFixed(0)} lbs</div></div>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Training Percentages</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="text-left py-2 px-3">Intensity</th>
                <th className="text-right py-2 px-3">Weight</th>
                <th className="text-right py-2 px-3">Recommended Reps</th>
                <th className="text-right py-2 px-3">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {result.trainingWeights.map((tw) => (
                <tr key={tw.percent} className="border-b dark:border-gray-800">
                  <td className="py-2 px-3">{tw.percent}%</td>
                  <td className="text-right py-2 px-3 font-bold">${tw.weight.toFixed(0)} lbs</td>
                  <td className="text-right py-2 px-3">
                    {tw.percent >= 90 ? '1-3' : tw.percent >= 80 ? '3-6' : tw.percent >= 70 ? '6-10' : '10-15'}
                  </td>
                  <td className="text-right py-2 px-3 text-gray-500">
                    {tw.percent >= 90 ? 'Max Strength' : tw.percent >= 80 ? 'Strength' : tw.percent >= 70 ? 'Hypertrophy' : 'Endurance'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">⚠️ Important Note</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          These calculations are estimates based on submaximal lifts. Actual 1RM may vary. Always warm up properly and use a spotter when attempting maximal lifts. These formulas are most accurate for reps between 2-10.
        </p>
      </div>
    </CalculatorLayout>
  );
}