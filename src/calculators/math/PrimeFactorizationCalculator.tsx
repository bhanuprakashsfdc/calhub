import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PrimeFactorizationCalculator() {
  const [number, setNumber] = useState<number>(60);

  const result = useMemo(() => {
    if (number < 2) return null;

    const factors: number[] = [];
    const factorCounts: Record<number, number> = {};
    let n = number;

    // Check for 2
    while (n % 2 === 0) {
      factors.push(2);
      factorCounts[2] = (factorCounts[2] || 0) + 1;
      n /= 2;
    }

    // Check for odd factors
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
      while (n % i === 0) {
        factors.push(i);
        factorCounts[i] = (factorCounts[i] || 0) + 1;
        n /= i;
      }
    }

    // If n is still greater than 1, it's a prime factor
    if (n > 1) {
      factors.push(n);
      factorCounts[n] = 1;
    }

    const isPrime = factors.length === 1 && factors[0] === number;
    const factorization = Object.entries(factorCounts)
      .map(([prime, count]) => count > 1 ? `${prime}^${count}` : prime)
      .join(' × ');

    return {
      factors,
      factorCounts,
      factorization,
      isPrime,
      uniqueFactors: Object.keys(factorCounts).map(Number),
    };
  }, [number]);

  return (
    <CalculatorLayout
      title="Prime Factorization Calculator"
      description="Find prime factors of any number"
      icon="🔢"
      results={result ? [
        { label: 'Prime Factorization', value: result.factorization, primary: true },
        { label: 'Is Prime?', value: result.isPrime ? 'Yes' : 'No' },
        { label: 'Total Factors', value: result.factors.length.toString() },
      ] : [{ label: 'Error', value: 'Please enter a number ≥ 2', primary: true }]}
    >
      <div className="mb-4">
        <label className="label">Number</label>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(Math.max(1, Math.floor(Number(e.target.value))))}
          className="input-field w-32"
          placeholder="60"
          min="1"
        />
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Prime Factorization
            </h3>
            <div className="text-center py-4">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {number} = {result.factorization}
              </div>
              {result.isPrime && (
                <div className="text-green-600 dark:text-green-400">✓ {number} is a prime number!</div>
              )}
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Factor Tree
            </h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {result.factors.map((factor, index) => (
                <div
                  key={index}
                  className="w-12 h-12 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 rounded-lg text-lg font-bold text-blue-600 dark:text-blue-400"
                >
                  {factor}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Factor Breakdown
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">All Prime Factors</div>
                <div className="text-lg font-bold">{result.factors.join(', ')}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">Unique Prime Factors</div>
                <div className="text-lg font-bold">{result.uniqueFactors.join(', ')}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">Number of Factors</div>
                <div className="text-lg font-bold">{result.factors.length}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-500">Product Check</div>
                <div className="text-lg font-bold">{result.factors.reduce((a, b) => a * b, 1)} = {number}</div>
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}