import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ProbabilityCalculator() {
  const [totalOutcomes, setTotalOutcomes] = useState<number>(52);
  const [favorableOutcomes, setFavorableOutcomes] = useState<number>(4);
  // probabilityType reserved for future expansion (single/and/or modes)
  const [probA, setProbA] = useState<number>(0.5);
  const [probB, setProbB] = useState<number>(0.3);
  const [areMutuallyExclusive, setAreMutuallyExclusive] = useState<boolean>(false);
  const [areIndependent, setAreIndependent] = useState<boolean>(true);
  // probabilityType is used for future expansion

  const result = useMemo(() => {
    const probability = favorableOutcomes / totalOutcomes;
    const complement = 1 - probability;
    const odds = favorableOutcomes > 0 ? `${favorableOutcomes}:${totalOutcomes - favorableOutcomes}` : '0:0';
    const percentage = probability * 100;

    // P(A and B)
    let pAandB = 0;
    if (areIndependent) {
      pAandB = probA * probB;
    } else {
      pAandB = Math.min(probA, probB) * 0.5; // Default assumption
    }

    // P(A or B)
    let pAorB = 0;
    if (areMutuallyExclusive) {
      pAorB = probA + probB;
    } else {
      pAorB = probA + probB - pAandB;
    }

    // P(A not B)
    const pAnotB = probA - pAandB;

    // P(not A and not B)
    const pNotAandNotB = 1 - pAorB;

    return {
      probability, complement, odds, percentage,
      pAandB, pAorB, pAnotB, pNotAandNotB
    };
  }, [totalOutcomes, favorableOutcomes, probA, probB, areMutuallyExclusive, areIndependent]);

  return (
    <CalculatorLayout
      title="Probability Calculator"
      description="Calculate probability, odds, and compound event probabilities"
      icon="🎲"
      results={[
        { label: 'Probability', value: result.probability.toFixed(4), primary: true },
        { label: 'Percentage', value: `${result.percentage.toFixed(2)}%` },
        { label: 'Odds', value: result.odds },
        { label: 'Complement P(not A)', value: result.complement.toFixed(4) },
      ]}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Single Event Probability</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Total Possible Outcomes</label><input type="number" value={totalOutcomes} onChange={(e) => setTotalOutcomes(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="52" min="1" /></div>
          <div><label className="label">Favorable Outcomes</label><input type="number" value={favorableOutcomes} onChange={(e) => setFavorableOutcomes(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="4" min="0" /></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Compound Events</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">P(A)</label><input type="number" value={probA} onChange={(e) => setProbA(Math.max(0, Math.min(1, Number(e.target.value))))} className="input-field" placeholder="0.5" min="0" max="1" step="0.01" /></div>
          <div><label className="label">P(B)</label><input type="number" value={probB} onChange={(e) => setProbB(Math.max(0, Math.min(1, Number(e.target.value))))} className="input-field" placeholder="0.3" min="0" max="1" step="0.01" /></div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <label className="flex items-center"><input type="checkbox" checked={areIndependent} onChange={(e) => setAreIndependent(e.target.checked)} className="mr-2" />Events are Independent</label>
          <label className="flex items-center"><input type="checkbox" checked={areMutuallyExclusive} onChange={(e) => setAreMutuallyExclusive(e.target.checked)} className="mr-2" />Events are Mutually Exclusive</label>
        </div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Probability Results</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">P(A)</div><div className="text-xl font-bold">{result.probability.toFixed(4)}</div></div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">P(not A)</div><div className="text-xl font-bold">{result.complement.toFixed(4)}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">P(A and B)</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.pAandB.toFixed(4)}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">P(A or B)</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.pAorB.toFixed(4)}</div></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Probability Formulas</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 list-disc list-inside space-y-1">
          <li><strong>P(A)</strong> = Favorable Outcomes / Total Outcomes</li>
          <li><strong>P(not A)</strong> = 1 - P(A)</li>
          <li><strong>P(A and B)</strong> = P(A) × P(B) (if independent)</li>
          <li><strong>P(A or B)</strong> = P(A) + P(B) - P(A and B)</li>
        </ul>
      </div>
    </CalculatorLayout>
  );
}