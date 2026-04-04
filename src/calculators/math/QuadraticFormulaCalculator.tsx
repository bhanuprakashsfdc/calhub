import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function QuadraticFormulaCalculator() {
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(-5);
  const [c, setC] = useState<number>(6);

  const result = useMemo(() => {
    const discriminant = b * b - 4 * a * c;
    
    if (discriminant > 0) {
      const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
      const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
      return {
        discriminant,
        type: 'Two Real Roots',
        x1: Math.round(x1 * 10000) / 10000,
        x2: Math.round(x2 * 10000) / 10000,
        solutions: [x1, x2],
      };
    } else if (discriminant === 0) {
      const x = -b / (2 * a);
      return {
        discriminant,
        type: 'One Real Root',
        x1: Math.round(x * 10000) / 10000,
        x2: null,
        solutions: [x],
      };
    } else {
      const realPart = -b / (2 * a);
      const imagPart = Math.sqrt(-discriminant) / (2 * a);
      return {
        discriminant,
        type: 'Complex Roots',
        x1: { real: Math.round(realPart * 10000) / 10000, imag: Math.round(imagPart * 10000) / 10000 },
        x2: { real: Math.round(realPart * 10000) / 10000, imag: -Math.round(imagPart * 10000) / 10000 },
        solutions: null,
      };
    }
  }, [a, b, c]);

  const vertex = useMemo(() => {
    const h = -b / (2 * a);
    const k = a * h * h + b * h + c;
    return { x: Math.round(h * 10000) / 10000, y: Math.round(k * 10000) / 10000 };
  }, [a, b, c]);

  return (
    <CalculatorLayout
      title="Quadratic Formula Calculator"
      description="Solve quadratic equations using the quadratic formula"
      icon="📐"
      results={result ? [
        { label: 'Type', value: result.type, primary: false },
        { label: 'Discriminant', value: result.discriminant.toString(), primary: false },
        ...(result.solutions ? [
          { label: 'x₁', value: result.x1.toString(), primary: true },
          ...(result.x2 !== null ? [{ label: 'x₂', value: result.x2.toString(), primary: true }] : []),
        ] : [
          { label: 'x₁', value: `${result.x1.real} + ${result.x1.imag}i`, primary: true },
          { label: 'x₂', value: `${result.x2.real} - ${result.x2.imag}i`, primary: true },
        ]),
      ] : []}
    >
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
          ax² + bx + c = 0
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label">a</label>
            <input
              type="number"
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="input-field"
              placeholder="1"
            />
          </div>
          <div>
            <label className="label">b</label>
            <input
              type="number"
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="input-field"
              placeholder="-5"
            />
          </div>
          <div>
            <label className="label">c</label>
            <input
              type="number"
              value={c}
              onChange={(e) => setC(Number(e.target.value))}
              className="input-field"
              placeholder="6"
            />
          </div>
        </div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Solutions
            </h3>
            <div className="text-center py-4">
              {result.solutions ? (
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  x = {result.x1}{result.x2 !== null ? ` or x = ${result.x2}` : ''}
                </div>
              ) : (
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  x = {result.x1.real} ± {result.x1.imag}i
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Vertex Form
            </h3>
            <div className="text-center py-4">
              <div className="text-xl text-gray-600 dark:text-gray-400 mb-2">Vertex: ({vertex.x}, {vertex.y})</div>
              <div className="text-lg text-gray-500">
                y = {a}(x - {vertex.x})² + {vertex.y}
              </div>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
              Quadratic Formula
            </h3>
            <div className="text-center py-2">
              <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">
                x = (-b ± √(b² - 4ac)) / 2a
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                Discriminant: b² - 4ac = {result.discriminant}
              </div>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}