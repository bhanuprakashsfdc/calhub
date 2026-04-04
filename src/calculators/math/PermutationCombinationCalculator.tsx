import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PermutationCombinationCalculator() {
  const [n, setN] = useState<number>(10);
  const [r, setR] = useState<number>(3);
  const [withRepetition, setWithRepetition] = useState<boolean>(false);

  const factorial = (num: number): bigint => {
    if (num <= 1) return 1n;
    let result = 1n;
    for (let i = 2n; i <= BigInt(num); i++) result *= i;
    return result;
  };

  const result = useMemo(() => {
    if (n < 0 || r < 0 || r > n) return null;

    // Permutations without repetition: P(n,r) = n! / (n-r)!
    const permutations = factorial(n) / factorial(n - r);
    
    // Permutations with repetition: n^r
    const permutationsRep = BigInt(Math.pow(n, r));

    // Combinations without repetition: C(n,r) = n! / (r! * (n-r)!)
    const combinations = factorial(n) / (factorial(r) * factorial(n - r));

    // Combinations with repetition: C(n+r-1, r)
    const combinationsRep = factorial(n + r - 1) / (factorial(r) * factorial(n - 1));

    return {
      n, r,
      permutations: permutations.toString(),
      permutationsRep: permutationsRep.toString(),
      combinations: combinations.toString(),
      combinationsRep: combinationsRep.toString(),
    };
  }, [n, r, withRepetition]);

  return (
    <CalculatorLayout
      title="Permutation & Combination Calculator"
      description="Calculate permutations and combinations with or without repetition"
      icon="🔢"
      results={result ? [
        { label: 'Permutations P(n,r)', value: result.permutations, primary: true },
        { label: 'Combinations C(n,r)', value: result.combinations },
        { label: 'With Repetition', value: `P=${result.permutationsRep}, C=${result.combinationsRep}` },
      ] : []}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Total Items (n)</label><input type="number" value={n} onChange={(e) => setN(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="10" min="0" max="100" /></div>
        <div><label className="label">Items Selected (r)</label><input type="number" value={r} onChange={(e) => setR(Math.max(0, Math.min(n, Number(e.target.value))))} className="input-field" placeholder="3" min="0" max={n} /></div>
      </div>

      <div className="mt-4">
        <label className="flex items-center"><input type="checkbox" checked={withRepetition} onChange={(e) => setWithRepetition(e.target.checked)} className="mr-2" />Allow repetition</label>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Results</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 text-center">
                <h4 className="text-lg font-bold text-blue-700 dark:text-blue-300 mb-3">Permutations</h4>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">{result.permutations}</div>
                <p className="text-sm text-gray-500">P(n,r) = n! / (n-r)!</p>
                <p className="text-sm text-gray-500 mt-1">Order matters</p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 text-center">
                <h4 className="text-lg font-bold text-green-700 dark:text-green-300 mb-3">Combinations</h4>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">{result.combinations}</div>
                <p className="text-sm text-gray-500">C(n,r) = n! / (r! × (n-r)!)</p>
                <p className="text-sm text-gray-500 mt-1">Order does not matter</p>
              </div>
            </div>
          </div>

          {withRepetition && (
            <div className="mt-6 card">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">With Repetition</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-500 mb-1">Permutations (n^r)</div>
                  <div className="text-xl font-bold">{result.permutationsRep}</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-500 mb-1">Combinations C(n+r-1,r)</div>
                  <div className="text-xl font-bold">{result.combinationsRep}</div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Formulas</h3>
            <ul className="text-sm text-blue-800 dark:text-blue-200 list-disc list-inside space-y-1">
              <li><strong>Permutation:</strong> P(n,r) = {n}! / ({n}-{r})! = {n}! / {n-r}! = {result.permutations}</li>
              <li><strong>Combination:</strong> C(n,r) = {n}! / ({r}! × {n-r}!) = {result.combinations}</li>
              <li>Use permutations when <strong>order matters</strong> (e.g., arranging books on a shelf)</li>
              <li>Use combinations when <strong>order doesn't matter</strong> (e.g., selecting team members)</li>
            </ul>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}