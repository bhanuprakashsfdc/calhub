import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function RatioCalculator() {
  const [mode, setMode] = useState<'simplify' | 'solve' | 'compare'>('simplify');
  const [a, setA] = useState<number>(4);
  const [b, setB] = useState<number>(8);
  const [c, setC] = useState<number | ''>('');
  const [d, setD] = useState<number | ''>('');
  const [unknown, setUnknown] = useState<'c' | 'd'>('c');

  const gcd = (x: number, y: number): number => {
    return y === 0 ? x : gcd(y, x % y);
  };

  const simplifyResult = useMemo(() => {
    if (a === 0 || b === 0) return null;
    const divisor = gcd(Math.abs(a), Math.abs(b));
    const simplifiedA = a / divisor;
    const simplifiedB = b / divisor;
    return {
      original: `${a}:${b}`,
      simplified: `${simplifiedA}:${simplifiedB}`,
      divisor,
      fraction: `${simplifiedA}/${simplifiedB}`,
      decimal: (a / b).toFixed(4),
      percentage: ((a / b) * 100).toFixed(2) + '%',
    };
  }, [a, b]);

  const solveResult = useMemo(() => {
    if (b === 0) return { error: 'B cannot be zero' };
    
    let solvedC: number | null = null;
    let solvedD: number | null = null;

    if (unknown === 'c' && d !== '' && d !== 0) {
      // a/b = c/d → c = (a * d) / b
      solvedC = (a * d) / b;
    } else if (unknown === 'd' && c !== '' && a !== 0) {
      // a/b = c/d → d = (b * c) / a
      solvedD = (b * c) / b;
    }

    if (solvedC !== null) {
      return {
        proportion: `${a}:${b} = ${solvedC}:${d}`,
        solvedValue: solvedC,
        solvedVariable: 'C',
        check: `(${a} × ${d}) / ${b} = ${solvedC}`,
      };
    } else if (solvedD !== null) {
      return {
        proportion: `${a}:${b} = ${c}:${solvedD}`,
        solvedValue: solvedD,
        solvedVariable: 'D',
        check: `(${b} × ${c}) / ${a} = ${solvedD}`,
      };
    }

    return null;
  }, [a, b, c, d, unknown]);

  const compareResult = useMemo(() => {
    if (b === 0 || d === 0 || c === '' || d === 0) return { error: 'All values must be provided and non-zero' };
    
    const ratio1 = a / b;
    const ratio2 = (c as number) / (d as number);
    const diff = ratio1 - ratio2;
    
    let comparison: string;
    if (Math.abs(diff) < 0.0001) {
      comparison = 'equal';
    } else if (diff > 0) {
      comparison = 'greater';
    } else {
      comparison = 'less';
    }

    return {
      ratio1: `${a}:${b} = ${ratio1.toFixed(4)}`,
      ratio2: `${c}:${d} = ${ratio2.toFixed(4)}`,
      comparison,
      difference: Math.abs(diff).toFixed(4),
      areEquivalent: comparison === 'equal',
    };
  }, [a, b, c, d]);

  return (
    <CalculatorLayout
      title="Ratio Calculator"
      description="Simplify ratios, solve proportions, and compare ratios"
      icon="⚖️"
      results={
        mode === 'simplify' && simplifyResult ? [
          { label: 'Simplified Ratio', value: simplifyResult.simplified, primary: true },
          { label: 'Fraction', value: simplifyResult.fraction },
          { label: 'Decimal', value: simplifyResult.decimal },
          { label: 'Percentage', value: simplifyResult.percentage },
        ] :
        mode === 'solve' && solveResult && !('error' in solveResult) ? [
          { label: 'Proportion', value: solveResult.proportion, primary: true },
          { label: `${solveResult.solvedVariable} =`, value: solveResult.solvedValue?.toFixed(4) || '' },
          { label: 'Check', value: solveResult.check },
        ] :
        mode === 'compare' && compareResult && !('error' in compareResult) ? [
          { label: 'Comparison', value: `${compareResult.ratio1} ${compareResult.comparison === 'equal' ? '=' : compareResult.comparison === 'greater' ? '>' : '<'} ${compareResult.ratio2}`, primary: true },
          { label: 'Are Equivalent?', value: compareResult.areEquivalent ? 'Yes ✓' : 'No ✗' },
          { label: 'Difference', value: compareResult.difference },
        ] : []
      }
    >
      {/* Mode Selection */}
      <div className="mb-6">
        <label className="label">Mode</label>
        <div className="flex flex-wrap gap-2">
          {(['simplify', 'solve', 'compare'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === m ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {m === 'simplify' ? 'Simplify Ratio' : m === 'solve' ? 'Solve Proportion' : 'Compare Ratios'}
            </button>
          ))}
        </div>
      </div>

      {/* Simplify Mode */}
      {mode === 'simplify' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">A (first number)</label>
            <input
              type="number"
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="input-field"
              placeholder="4"
            />
          </div>
          <div>
            <label className="label">B (second number)</label>
            <input
              type="number"
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="input-field"
              placeholder="8"
            />
          </div>
        </div>
      )}

      {/* Solve Mode */}
      {mode === 'solve' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">A</label>
              <input
                type="number"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="input-field"
                placeholder="4"
              />
            </div>
            <div>
              <label className="label">B</label>
              <input
                type="number"
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="input-field"
                placeholder="8"
              />
            </div>
          </div>
          <div className="text-center text-gray-500">=</div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">
                C {unknown === 'c' && <span className="text-blue-500">(unknown)</span>}
              </label>
              <input
                type="number"
                value={c}
                onChange={(e) => setC(e.target.value === '' ? '' : Number(e.target.value))}
                className="input-field"
                placeholder={unknown === 'c' ? '?' : '10'}
                disabled={unknown === 'c'}
              />
            </div>
            <div>
              <label className="label">
                D {unknown === 'd' && <span className="text-blue-500">(unknown)</span>}
              </label>
              <input
                type="number"
                value={d}
                onChange={(e) => setD(e.target.value === '' ? '' : Number(e.target.value))}
                className="input-field"
                placeholder={unknown === 'd' ? '?' : '20'}
                disabled={unknown === 'd'}
              />
            </div>
          </div>
          <div>
            <label className="label">Solve for:</label>
            <div className="flex gap-4 mt-2">
              <button
                onClick={() => setUnknown('c')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  unknown === 'c' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Solve for C
              </button>
              <button
                onClick={() => setUnknown('d')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  unknown === 'd' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Solve for D
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compare Mode */}
      {mode === 'compare' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">A</label>
              <input
                type="number"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="input-field"
                placeholder="4"
              />
            </div>
            <div>
              <label className="label">B</label>
              <input
                type="number"
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="input-field"
                placeholder="8"
              />
            </div>
          </div>
          <div className="text-center text-gray-500">vs</div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">C</label>
              <input
                type="number"
                value={c}
                onChange={(e) => setC(e.target.value === '' ? '' : Number(e.target.value))}
                className="input-field"
                placeholder="6"
              />
            </div>
            <div>
              <label className="label">D</label>
              <input
                type="number"
                value={d}
                onChange={(e) => setD(e.target.value === '' ? '' : Number(e.target.value))}
                className="input-field"
                placeholder="12"
              />
            </div>
          </div>
        </div>
      )}

      {/* Results and explanations */}
      {mode === 'simplify' && simplifyResult && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Simplification Details
          </h3>
          <div className="space-y-3">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Original Ratio</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{simplifyResult.original}</div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Simplified Ratio (÷{simplifyResult.divisor})</div>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">{simplifyResult.simplified}</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">As Fraction</div>
                <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{simplifyResult.fraction}</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">As Decimal</div>
                <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{simplifyResult.decimal}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'solve' && solveResult && 'error' in solveResult && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400">{solveResult.error}</p>
        </div>
      )}

      {mode === 'compare' && compareResult && 'error' in compareResult && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400">{compareResult.error}</p>
        </div>
      )}

      {/* Formula explanation */}
      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          About Ratios
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400 space-y-3">
          <p>
            A <strong>ratio</strong> compares two quantities. It can be written as A:B, A/B, or "A to B".
          </p>
          <p>
            <strong>To simplify a ratio:</strong> Divide both numbers by their greatest common divisor (GCD).
            For example, 4:8 simplifies to 1:2 (both divided by 4).
          </p>
          <p>
            <strong>To solve a proportion:</strong> If A:B = C:D, then A×D = B×C (cross multiplication).
            This allows you to find any missing value when the other three are known.
          </p>
        </div>
      </div>
    </CalculatorLayout>
  );
}